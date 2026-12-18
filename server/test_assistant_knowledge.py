import unittest

from main import KNOWLEDGE, fallback_answer, source_links


class CodeFlowKnowledgeTests(unittest.TestCase):
    def test_codeflow_uses_canonical_project_slug(self):
        codeflow = next(project for project in KNOWLEDGE["projects"] if project["title"] == "CodeFlow")
        self.assertEqual(codeflow["slug"], "codeflow-ai")

    def test_general_codeflow_question_gets_project_specific_answer(self):
        answer = fallback_answer("Tell me about CodeFlow")
        self.assertIn("multi-model AI coding and productivity studio", answer)
        self.assertIn("Bridge 4 VS Code extension", answer)

    def test_codeflow_stack_question_gets_project_stack(self):
        answer = fallback_answer("What technologies power CodeFlow?")
        self.assertIn("React 19", answer)
        self.assertIn("MongoDB Atlas", answer)
        self.assertIn("Google Gemini", answer)

    def test_codeflow_extension_question_gets_extension_details(self):
        answer = fallback_answer("What about the CodeFlow VS Code extension?")
        self.assertIn("Preview & Apply", answer)
        self.assertIn("WorkspaceEdit", answer)

    def test_codeflow_sources_use_the_real_case_study_route(self):
        sources = source_links("Tell me about CodeFlow")
        self.assertEqual(sources[0]["to"], "/projects/codeflow-ai")
        self.assertIn("https://www.getcodeflow.com/", [source["to"] for source in sources])
        self.assertIn("https://open-vsx.org/extension/georgedev/codeflow-vscode", [source["to"] for source in sources])


if __name__ == "__main__":
    unittest.main()
