# George Knowledge Engine

This directory is the portfolio assistant's single source of truth. It contains public-safe, curated facts about George, his experience, projects, skills and services.

## Design

- `library.json` is the canonical knowledge source consumed by both the React assistant and FastAPI backend.
- Each record is a retrievable knowledge document with aliases, tags, lifecycle status, visibility, verification metadata, a concise summary, detailed content and optional source links.
- The first retrieval implementation uses deterministic lexical ranking (token matching, inverse document frequency, field weighting and exact-phrase boosts). It has no external vector database, embedding API or additional runtime dependency.
- The backend sends only relevant public records to the LLM. If retrieval finds no sufficiently relevant evidence, the assistant abstains rather than inventing an answer.
- Vector embeddings and hybrid vector/BM25 retrieval are intentionally deferred until the library size and evaluation results justify them.

## Record governance

- `public`: eligible for visitor-facing retrieval.
- `restricted` / `private`: excluded from public retrieval.
- `user_confirmed`: explicitly confirmed profile information.
- `portfolio_documented`: represented in the portfolio or project documentation, with the status caveats preserved.
- `experimental`: not yet established as completed work.
- `archived`: historical information that should not be presented as current.

A project status is part of its evidence. For example, a prototype or reference implementation must not be described as a production customer deployment.

## Updating the library

1. Edit `library.json`.
2. Keep IDs stable and unique.
3. Add aliases visitors may naturally use.
4. Keep the summary short and content factual.
5. Set the correct visibility, verification and status.
6. Run the frontend and backend test suites.

The JSON schema is in `schema.json`. Backend validation runs at startup and in CI.

## Tests

From the repository root:

```bash
npm test
python -m unittest discover -s server -p "test_*.py"
```
