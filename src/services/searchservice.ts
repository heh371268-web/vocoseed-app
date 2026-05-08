import type { Idea, SearchHit } from '../data/types.ts'
import { mockWebResults } from '../data/mockdata.ts'

/** 在本地创意库中检索 */
export function searchIdeas(query: string, ideas: Idea[]): Idea[] {
  const q = query.trim().toLowerCase()
  if (!q) return ideas
  return ideas.filter((idea) => {
    const blob = `${idea.title} ${idea.summary} ${idea.tags.join(' ')}`.toLowerCase()
    return blob.includes(q)
  })
}

/** 演示用「灵感参考」结果（可替换为真实搜索 API） */
export function searchReferenceSnippets(query: string): SearchHit[] {
  const q = query.trim().toLowerCase()
  if (!q) return mockWebResults
  return mockWebResults.filter(
    (h) =>
      h.title.toLowerCase().includes(q) || h.snippet.toLowerCase().includes(q),
  )
}
