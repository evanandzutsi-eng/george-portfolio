import unittest

from knowledge import knowledge_sources, load_library, search_knowledge


class KnowledgeLibraryTests(unittest.TestCase):
    def test_library_has_unique_ids_and_required_metadata(self):
        documents = load_library()["documents"]
        ids = [document["id"] for document in documents]
        self.assertEqual(len(ids), len(set(ids)))
        self.assertTrue(all(document["title"] and document["content"] and document["summary"] for document in documents))

    def test_codeflow_alias_retrieves_canonical_project(self):
        hits = search_knowledge("Tell me about Code Flow")
        self.assertTrue(hits)
        self.assertEqual(hits[0]["document"]["id"], "project-codeflow")
        self.assertEqual(hits[0]["document"]["route"], "/projects/codeflow-ai")

    def test_codeflow_extension_query_retrieves_extension_evidence(self):
        hits = search_knowledge("What about the Bridge 4 VS Code extension?")
        self.assertTrue(hits)
        self.assertEqual(hits[0]["document"]["id"], "project-codeflow")
        self.assertIn("Preview & Apply", hits[0]["document"]["content"])

    def test_dalacare_role_preserves_team_project_boundary(self):
        hits = search_knowledge("What was George's role at DalaCare?")
        self.assertTrue(hits)
        self.assertEqual(hits[0]["document"]["id"], "experience-dalacare")
        self.assertIn("not clinical practice", hits[0]["document"]["content"])

    def test_stack_questions_prioritise_software_skills_over_experience_records(self):
        hits = search_knowledge("What technologies does George use for full-stack development?")
        self.assertTrue(hits)
        self.assertEqual(hits[0]["document"]["id"], "skills-software")

    def test_stockdaddy_retrieves_simulator_and_private_beta_boundary(self):
        hits = search_knowledge("How does StockDaddy help beginners practise NGX trading?")
        self.assertTrue(hits)
        self.assertEqual(hits[0]["document"]["id"], "project-stockdaddy")
        self.assertEqual(hits[0]["document"]["route"], "/projects/stockdaddy-terminal")
        self.assertIn("₦10,000,000 in virtual starting cash", hits[0]["document"]["content"])
        self.assertIn("does not currently execute real-money trades", hits[0]["document"]["content"])
        self.assertIn("private beta", hits[0]["document"]["content"].lower())

    def test_retrieval_excludes_non_public_records(self):
        library = load_library()
        original = library["documents"][0]["visibility"]
        try:
            library["documents"][0]["visibility"] = "private"
            hits = search_knowledge("George Owulama Andzutsi professional profile")
            self.assertNotIn("profile-overview", [hit["document"]["id"] for hit in hits])
        finally:
            library["documents"][0]["visibility"] = original

    def test_profile_retrieves_for_natural_about_question(self):
        hits = search_knowledge("Tell me about George")
        self.assertTrue(hits)
        self.assertEqual(hits[0]["document"]["id"], "profile-overview")

    def test_sources_come_from_retrieved_records(self):
        hits = search_knowledge("Tell me about CodeFlow")
        sources = knowledge_sources([{
            "title": hits[0]["document"]["title"],
            "route": hits[0]["document"]["route"],
            "links": hits[0]["document"].get("links", []),
        }])
        self.assertEqual(sources[0]["to"], "/projects/codeflow-ai")
        self.assertIn("https://codeflow-app-mu.vercel.app/", [source["to"] for source in sources])

    def test_codeflow_record_preserves_each_bridge_status_and_release_boundary(self):
        hits = search_knowledge("How does CodeFlow connect Chrome and Discord?")
        self.assertTrue(hits)
        content = hits[0]["document"]["content"]
        self.assertIn("46 of 46", content)
        self.assertIn("37 of 37", content)
        self.assertIn("configured for deployment on Cloudflare Workers", content)
        self.assertIn("Visual Studio Marketplace submission", content)
        self.assertIn("248+ automated", content)


if __name__ == "__main__":
    unittest.main()
