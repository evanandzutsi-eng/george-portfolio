export interface KnowledgeDocument {
  id: string
  type: string
  title: string
  aliases?: string[]
  tags?: string[]
  status: string
  visibility: 'public' | 'restricted' | 'private'
  verification: string
  source: string
  content: string
  summary: string
  route?: string
  links?: { label: string; to: string }[]
}
export interface KnowledgeHit {
  document: KnowledgeDocument
  score: number
}
export function tokenizeKnowledge(value?: string): string[]
export function retrieveKnowledge(question: string, options?: { limit?: number }): KnowledgeHit[]
export function knowledgeAnswer(question: string, hit: KnowledgeHit): { text: string; sources: { label: string; to: string }[] } | null
