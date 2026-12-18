import test from 'node:test'
import assert from 'node:assert/strict'
import { knowledgeAnswer, retrieveKnowledge } from '../src/lib/knowledge-retrieval.js'

test('retrieves CodeFlow by its natural-language alias', () => {
  const hits = retrieveKnowledge('Tell me about Code Flow')
  assert.equal(hits[0]?.document.id, 'project-codeflow')
  assert.equal(hits[0]?.document.route, '/projects/codeflow-ai')
})

test('retrieves CodeFlow extension evidence', () => {
  const hits = retrieveKnowledge('What about the Bridge 4 VS Code extension?')
  assert.equal(hits[0]?.document.id, 'project-codeflow')
  assert.match(knowledgeAnswer('What about the VS Code extension?', hits[0]).text, /Preview & Apply/)
})

test('retrieves NASITDEA experience for EvalOps questions', () => {
  const hits = retrieveKnowledge('What does George do in ML evaluation at NASITDEA?')
  assert.equal(hits[0]?.document.id, 'experience-nasitdea')
})

test('does not retrieve private or restricted records', () => {
  const hits = retrieveKnowledge('private restricted')
  assert.equal(hits.some(hit => hit.document.visibility !== 'public'), false)
})

test('returns no result for unrelated unsupported questions', () => {
  const hits = retrieveKnowledge('What is George favourite football club?')
  assert.equal(hits.length, 0)
})

test('returns grounded answer and source links', () => {
  const hits = retrieveKnowledge('Tell me about CodeFlow')
  const answer = knowledgeAnswer('Tell me about CodeFlow', hits[0])
  assert.match(answer.text, /shared AI engineering workspace/)
  assert.equal(answer.sources[0].to, '/projects/codeflow-ai')
})

test('retrieves the profile for a natural about question', () => {
  const hits = retrieveKnowledge('Tell me about George')
  assert.equal(hits[0]?.document.id, 'profile-overview')
})

test('prioritises DalaCare experience for role questions', () => {
  const hits = retrieveKnowledge("What was George's role at DalaCare?")
  assert.equal(hits[0]?.document.id, 'experience-dalacare')
  assert.match(knowledgeAnswer("What was George's role at DalaCare?", hits[0]).text, /team leadership|Team Lead/i)
})

test('CodeFlow knowledge distinguishes the five bridge release stages', () => {
  const hits = retrieveKnowledge('How does CodeFlow connect Chrome and Discord?')
  assert.equal(hits[0]?.document.id, 'project-codeflow')
  const content = hits[0].document.content
  assert.match(content, /Bridge 3.*46 of 46/s)
  assert.match(content, /Bridge 2.*37 of 37/s)
  assert.match(content, /Bridge 1.*configured for deployment on Cloudflare Workers/s)
  assert.match(content, /Visual Studio Marketplace submission/)
  assert.match(content, /248\+ automated/)
})

test('CodeFlow knowledge points to the original Vercel web application', () => {
  const hits = retrieveKnowledge('Where can I open the CodeFlow web application?')
  assert.equal(hits[0]?.document.id, 'project-codeflow')
  assert.equal(hits[0]?.document.links.find(link => link.label === 'CodeFlow web application')?.to, 'https://codeflow-app-mu.vercel.app/')
})


test('retrieval evaluation: routes core professional questions to the expected records', () => {
  const cases = [
    ["What is George's professional background?", 'profile-overview'],
    ['What does George do at NASITDEA through NJFP?', 'experience-nasitdea'],
    ["What is George's role at DalaCare AI?", 'experience-dalacare'],
    ['What technologies does George use for full-stack development?', 'skills-software'],
    ['What AI and LLM engineering skills does George have?', 'skills-ai'],
    ['What engineering services can George provide?', 'services'],
    ['What is CodeFlow and what does it do?', 'project-codeflow'],
  ];
  for (const [question, expectedId] of cases) {
    const hits = retrieveKnowledge(question);
    assert.equal(hits[0]?.document.id, expectedId, 'Unexpected top result for ' + question);
  }
});

test('retrieval evaluation: unrelated personal-preference questions return no evidence', () => {
  for (const question of [
    "What is George's favourite football club?",
    "What is George's home address?",
    "What is George's favourite food?",
  ]) {
    assert.deepEqual(retrieveKnowledge(question), [], 'Unexpected evidence for ' + question);
  }
});


test('retrieves StockDaddy Terminal and preserves its private-beta boundary', () => {
  const question = 'How does StockDaddy help beginners practise NGX trading?'
  const hits = retrieveKnowledge(question)
  assert.equal(hits[0]?.document.id, 'project-stockdaddy')
  assert.equal(hits[0]?.document.route, '/projects/stockdaddy-terminal')
  assert.match(hits[0].document.content, /₦10,000,000 in virtual starting cash/)
  assert.match(hits[0].document.content, /does not currently execute real-money trades/)
  assert.match(hits[0].document.content, /private beta/i)
})
