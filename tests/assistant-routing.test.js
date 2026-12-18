import test from "node:test";
import assert from "node:assert/strict";
import { findProjectForQuestion, isCuratedTopic, isCodeFlowFollowUp, projectPath } from "../src/lib/assistant-routing.js";

const projects = [
  { slug: "codeflow-ai", title: "CodeFlow — Multi-Model AI Coding & Productivity Studio" },
  { slug: "georgepay", title: "GeorgePay — Cross-Border Payments for African SMEs" }
];

test("finds CodeFlow from a natural-language project question", () => {
  assert.equal(findProjectForQuestion("Tell me about CodeFlow", projects)?.slug, "codeflow-ai");
});

test("matches project names without depending on URL slug equality", () => {
  assert.equal(findProjectForQuestion("Can you explain GeorgePay?", projects)?.slug, "georgepay");
});

test("builds project routes from the canonical slug", () => {
  assert.equal(projectPath(projects[0]), "/projects/codeflow-ai");
});

test("protects project questions from remote-answer replacement", () => {
  assert.equal(isCuratedTopic("Tell me about CodeFlow"), true);
  assert.equal(isCuratedTopic("What about its VS Code extension?"), false);
});

test("recognises hiring and other curated intents", () => {
  assert.equal(isCuratedTopic("I want to hire George"), true);
  assert.equal(isCuratedTopic("Show me your Hugging Face projects"), true);
  assert.equal(isCuratedTopic("What technologies do you use?"), false);
});

test("recognises project-specific follow-ups when CodeFlow is the active context", () => {
  const previous = "CodeFlow is George's multi-model AI coding and productivity studio.";
  assert.equal(isCodeFlowFollowUp("What about its VS Code extension?", previous), true);
  assert.equal(isCodeFlowFollowUp("What technologies power it?", previous), true);
  assert.equal(isCodeFlowFollowUp("What technologies power it?", "George is an AI/ML Engineer."), false);
});

test("recognises follow-ups after a knowledge-library CodeFlow summary", () => {
  const previous = "George recovered and expanded CodeFlow into a multi-provider AI coding and productivity studio.";
  assert.equal(isCodeFlowFollowUp("What about its VS Code extension?", previous), true);
});
