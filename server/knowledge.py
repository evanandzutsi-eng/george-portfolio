from __future__ import annotations

import json
import math
import re
from functools import lru_cache
from pathlib import Path
from typing import Any

LIBRARY_PATH = Path(__file__).resolve().parents[1] / "knowledge" / "library.json"
TOKEN_PATTERN = re.compile(r"[a-z0-9]+", re.IGNORECASE)
STOP_WORDS = {"a", "an", "and", "are", "about", "can", "do", "does", "for", "from", "he", "her", "his", "how", "i", "in", "is", "it", "me", "of", "on", "or", "the", "their", "them", "there", "this", "to", "what", "when", "where", "which", "who", "why", "with", "you", "your", "tell", "please", "george"}
PUBLIC_VISIBILITY = "public"


def tokenize(value: str) -> list[str]:
    return [token.lower() for token in TOKEN_PATTERN.findall(value or "") if len(token) > 1 and token.lower() not in STOP_WORDS]


@lru_cache(maxsize=1)
def load_library() -> dict[str, Any]:
    """Load and validate the canonical repository knowledge library."""
    with LIBRARY_PATH.open("r", encoding="utf-8") as handle:
        library = json.load(handle)

    if not isinstance(library, dict) or not isinstance(library.get("documents"), list):
        raise ValueError("Knowledge library must contain a documents array.")

    seen: set[str] = set()
    required = ("id", "type", "title", "aliases", "tags", "status", "visibility",
                "verification", "source", "content", "summary")
    for index, document in enumerate(library["documents"]):
        if not isinstance(document, dict):
            raise ValueError(f"Knowledge document at index {index} must be an object.")
        missing = [field for field in required if field not in document]
        if missing:
            raise ValueError(f"Knowledge document at index {index} is missing: {', '.join(missing)}")
        document_id = document["id"]
        if not isinstance(document_id, str) or not document_id:
            raise ValueError(f"Knowledge document at index {index} has an invalid id.")
        if document_id in seen:
            raise ValueError(f"Duplicate knowledge document id: {document_id}")
        seen.add(document_id)
        if document["visibility"] not in {"public", "restricted", "private"}:
            raise ValueError(f"Invalid visibility for knowledge document: {document_id}")
        if not isinstance(document["content"], str) or not document["content"].strip():
            raise ValueError(f"Knowledge document has empty content: {document_id}")
        if not isinstance(document["summary"], str) or not document["summary"].strip():
            raise ValueError(f"Knowledge document has empty summary: {document_id}")
    return library


def _document_text(document: dict[str, Any]) -> str:
    return " ".join([
        document.get("title", ""),
        " ".join(document.get("aliases", [])),
        " ".join(document.get("tags", [])),
        document.get("summary", ""),
        document.get("content", ""),
    ])


def search_knowledge(query: str, limit: int = 5) -> list[dict[str, Any]]:
    """Rank public knowledge records using weighted lexical retrieval.

    This intentionally dependency-free first stage combines field boosts,
    inverse document frequency, term frequency and exact-phrase matching.
    """
    query_tokens = list(dict.fromkeys(tokenize(query)))
    documents = [
        item for item in load_library()["documents"]
        if item.get("visibility") == PUBLIC_VISIBILITY and item.get("verification") != "archived"
    ]
    if not documents:
        return []

    tokenized = [tokenize(_document_text(item)) for item in documents]
    document_frequency: dict[str, int] = {}
    for token in query_tokens:
        document_frequency[token] = sum(1 for terms in tokenized if token in terms)

    query_lower = re.sub(r"\s+", " ", query.lower()).strip()
    ranked: list[dict[str, Any]] = []

    for document, all_terms in zip(documents, tokenized):
        frequencies: dict[str, int] = {}
        for token in all_terms:
            frequencies[token] = frequencies.get(token, 0) + 1

        content_terms = tokenize(document.get("content", "") + " " + document.get("summary", ""))
        title_terms = tokenize(document.get("title", ""))
        alias_terms = tokenize(" ".join(document.get("aliases", [])))
        tag_terms = tokenize(" ".join(document.get("tags", [])))

        score = 0.0
        for token in query_tokens:
            df = document_frequency[token]
            if df == 0:
                continue
            idf = math.log(1 + (len(documents) - df + 0.5) / (df + 0.5))
            tf = frequencies.get(token, 0)
            score += idf * (tf * 2.2) / (tf + 1.2)
            if token in title_terms:
                score += idf * 2.4
            if token in alias_terms:
                score += idf * 2.0
            if token in tag_terms:
                score += idf * 0.9
            if token in content_terms:
                score += idf * 0.35

        title_and_aliases = [document.get("title", ""), *document.get("aliases", [])]
        if any(value and value.lower() in query_lower for value in title_and_aliases):
            score += 4.0
        if document.get("type") == "experience" and any(term in query_tokens for term in ("role", "responsibility", "responsibilities", "experience", "team", "lead")):
            score += 3.0
        if document.get("type") == "skills" and any(term in query_tokens for term in ("skill", "skills", "stack", "technology", "technologies", "programming", "language", "languages", "framework", "frameworks", "tools")):
            score += 3.0
        if document.get("type") == "project" and any(term in query_tokens for term in ("project", "built", "build", "stack", "technology", "technologies", "architecture", "features")):
            score += 1.5

        if score > 0:
            ranked.append({"document": document, "score": round(score, 4)})

    ranked.sort(key=lambda item: item["score"], reverse=True)
    return ranked[:max(1, min(limit, 10))]


def public_evidence(query: str, limit: int = 5) -> list[dict[str, Any]]:
    """Return compact, public-safe evidence records for prompt construction."""
    return [
        {
            "id": hit["document"]["id"],
            "type": hit["document"]["type"],
            "title": hit["document"]["title"],
            "status": hit["document"]["status"],
            "verification": hit["document"]["verification"],
            "summary": hit["document"]["summary"],
            "content": hit["document"]["content"],
            "route": hit["document"].get("route"),
            "links": hit["document"].get("links", []),
            "score": hit["score"],
        }
        for hit in search_knowledge(query, limit)
    ]


def knowledge_sources(evidence: list[dict[str, Any]]) -> list[dict[str, str]]:
    """Build visitor-facing links only from retrieved public evidence."""
    sources: list[dict[str, str]] = []
    seen: set[str] = set()
    for item in evidence:
        route = item.get("route")
        if route and route not in seen:
            sources.append({"label": item["title"], "to": route})
            seen.add(route)
        for link in item.get("links", []):
            destination = link.get("to")
            if destination and destination not in seen:
                sources.append({"label": link.get("label", item["title"]), "to": destination})
                seen.add(destination)
        if len(sources) >= 4:
            break
    return sources[:4]
