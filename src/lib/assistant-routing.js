const normalize = (value) => value.toLowerCase().replace(/[^a-z0-9\s]/g, " ").replace(/\s+/g, " ").trim();

function containsPhrase(question, phrase) {
  const q = " " + normalize(question) + " ";
  const candidate = " " + normalize(phrase) + " ";
  return candidate.length > 2 && q.includes(candidate);
}

export function findProjectForQuestion(question, projects) {
  return projects.find((project) => {
    const title = project.title.split(/[—–:-]/, 1)[0].trim();
    const slug = project.slug.replace(/-/g, " ");
    const aliases = [title, slug, ...(project.assistantKeywords ?? [])];
    return aliases.some((alias) => containsPhrase(question, alias));
  });
}

export function projectPath(project) {
  return "/projects/" + encodeURIComponent(project.slug);
}

const CURATED_TERMS = [
  "hire", "hiring", "recruit", "recruiting", "employment", "employ",
  "job offer", "job opening", "work with", "engage", "book a call",
  "consultation", "contact", "email", "phone", "whatsapp", "reach",
  "codeflow", "code flow", "dalacare", "healthcare assistant", "doctor rag",
  "nigeria tax", "lion of ngx", "hugging face", "spaces", "ai projects"
];

export function isCuratedTopic(question) {
  return CURATED_TERMS.some((term) => containsPhrase(question, term));
}

const CODEFLOW_FOLLOW_UP_TERMS = [
  "extension", "vs code", "preview and apply", "stack", "technology",
  "technologies", "built", "build", "contribution", "features",
  "capabilities", "deployment", "deployed", "architecture", "hosting"
];

export function isCodeFlowFollowUp(question, previousAnswer = "") {
  const previous = previousAnswer.toLowerCase();
  const refersToCodeFlow = previous.includes("codeflow is george") || previous.includes("codeflow's bridge 4");
  return refersToCodeFlow && CODEFLOW_FOLLOW_UP_TERMS.some((term) => containsPhrase(question, term));
}
