import library from '../../knowledge/library.json' with { type: 'json' }

const tokenPattern = /[a-z0-9]+/gi
const stopWords = new Set(['a','an','and','are','about','can','do','does','for','from','he','her','his','how','i','in','is','it','me','of','on','or','the','their','them','there','this','to','what','when','where','which','who','why','with','you','your','tell','please','george'])

export function tokenizeKnowledge(value = '') {
  return (String(value).toLowerCase().match(tokenPattern) || []).filter(token => token.length > 1 && !stopWords.has(token))
}

function searchableText(document) {
  return [
    document.title,
    ...(document.aliases || []),
    ...(document.tags || []),
    document.summary,
    document.content,
  ].join(' ')
}

export function retrieveKnowledge(question, { limit = 5 } = {}) {
  const query = String(question || '').trim()
  const queryTokens = [...new Set(tokenizeKnowledge(query))]
  const documents = (library.documents || []).filter(document =>
    document.visibility === 'public' && document.verification !== 'archived'
  )
  const indexed = documents.map(document => ({
    document,
    all: tokenizeKnowledge(searchableText(document)),
    title: tokenizeKnowledge(document.title),
    aliases: tokenizeKnowledge((document.aliases || []).join(' ')),
    tags: tokenizeKnowledge((document.tags || []).join(' ')),
    content: tokenizeKnowledge((document.content || '') + ' ' + (document.summary || '')),
  }))
  const df = new Map(queryTokens.map(token => [
    token,
    indexed.filter(item => item.all.includes(token)).length,
  ]))
  const normalizedQuery = query.toLowerCase().replace(/\s+/g, ' ')

  const ranked = indexed.map(item => {
    const frequencies = new Map()
    for (const token of item.all) frequencies.set(token, (frequencies.get(token) || 0) + 1)
    let score = 0
    for (const token of queryTokens) {
      const count = df.get(token) || 0
      if (!count) continue
      const idf = Math.log(1 + (documents.length - count + 0.5) / (count + 0.5))
      const tf = frequencies.get(token) || 0
      score += idf * (tf * 2.2) / (tf + 1.2)
      if (item.title.includes(token)) score += idf * 2.4
      if (item.aliases.includes(token)) score += idf * 2
      if (item.tags.includes(token)) score += idf * 0.9
      if (item.content.includes(token)) score += idf * 0.35
    }
    const exactFields = [item.document.title, ...(item.document.aliases || [])]
    if (exactFields.some(value => value && normalizedQuery.includes(value.toLowerCase()))) score += 4
    if (item.document.type === "experience" && ["role", "responsibility", "responsibilities", "experience", "team", "lead"].some(term => queryTokens.includes(term))) score += 3
    if (item.document.type === "skills" && ["skill", "skills", "stack", "technology", "technologies", "programming", "language", "languages", "framework", "frameworks", "tools"].some(term => queryTokens.includes(term))) score += 6
    if (item.document.type === "project" && ["project", "built", "build", "stack", "technology", "technologies", "architecture", "features"].some(term => queryTokens.includes(term))) score += 1.5
    return { document: item.document, score: Number(score.toFixed(4)) }
  }).filter(item => item.score > 0)

  return ranked.sort((a, b) => b.score - a.score).slice(0, Math.max(1, Math.min(limit, 10)))
}

export function knowledgeAnswer(question, hit) {
  if (!hit?.document) return null
  const document = hit.document
  const q = String(question || '').toLowerCase()
  const sentences = (document.content || '').split(/(?<=[.!?])\s+/).filter(Boolean)
  let selected = []

  if (/\b(extension|vs code|visual studio code|preview|apply)\b/.test(q)) {
    selected = sentences.filter(sentence => /bridge 4|extension|preview & apply|workspaceedit/i.test(sentence))
  } else if (/\b(stack|technology|technologies|tech|framework|language|database)\b/.test(q)) {
    selected = sentences.filter(sentence => /stack includes|technologies include|uses |using /i.test(sentence))
  } else if (/\b(contribution|contributions|built|build|implemented|developed|work)\b/.test(q)) {
    selected = sentences.filter(sentence => /george |contribution|built|developed|implemented|recovered|migrated|integrated/i.test(sentence))
  }

  const answer = selected.length ? selected.slice(0, 3).join(' ') : document.summary
  return {
    text: answer || document.summary,
    sources: [
      ...(document.route ? [{ label: document.title, to: document.route }] : []),
      ...((document.links || []).map(link => ({ label: link.label, to: link.to }))),
    ].slice(0, 4),
  }
}
