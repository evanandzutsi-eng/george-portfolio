import unittest

from knowledge import load_library, search_knowledge
from main import fallback_answer, source_links


class CodeFlowKnowledgeTests(unittest.TestCase):
    def test_codeflow_uses_canonical_project_record(self):
        codeflow = next(item for item in load_library()["documents"] if item["id"] == "project-codeflow")
        self.assertEqual(codeflow["route"], "/projects/codeflow-ai")

    def test_general_codeflow_question_gets_project_specific_answer(self):
        answer = fallback_answer("Tell me about CodeFlow")
        self.assertIn("AI coding and productivity studio", answer)
        self.assertIn("Bridge 4", answer)

    def test_codeflow_stack_question_gets_project_stack(self):
        answer = fallback_answer("What technologies power CodeFlow?")
        self.assertIn("React 19", answer)
        self.assertIn("MongoDB Atlas", answer)
        self.assertIn("Google Gemini", answer)

    def test_codeflow_extension_question_gets_extension_details(self):
        answer = fallback_answer("What about the CodeFlow VS Code extension?")
        self.assertIn("Preview & Apply", answer)
        self.assertIn("WorkspaceEdit", answer)

    def test_codeflow_sources_come_from_the_knowledge_record(self):
        sources = source_links("Tell me about CodeFlow")
        self.assertEqual(sources[0]["to"], "/projects/codeflow-ai")
        self.assertIn("https://codeflow-app-mu.vercel.app/", [source["to"] for source in sources])
        self.assertIn("https://open-vsx.org/extension/georgedev/codeflow-vscode", [source["to"] for source in sources])

    def test_unsupported_question_abstains(self):
        answer = fallback_answer("What is George's favourite football club?")
        self.assertIn("enough verified information", answer)

    def test_prompt_uses_retrieved_evidence_not_a_second_profile_dictionary(self):
        from main import build_prompt
        evidence = [{
            "id": "project-codeflow",
            "type": "project",
            "title": "CodeFlow",
            "status": "live",
            "verification": "user_confirmed",
            "summary": "A multi-model AI studio.",
            "content": "CodeFlow content.",
            "route": "/projects/codeflow-ai",
            "links": [],
            "score": 2.0,
        }]
        prompt = build_prompt("Tell me about CodeFlow", evidence)
        self.assertIn("CodeFlow content", prompt)
        self.assertNotIn("GeorgePay", prompt)


if __name__ == "__main__":
    unittest.main()
