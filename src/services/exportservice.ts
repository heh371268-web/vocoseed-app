import type { Idea } from '../data/types.ts'

export function ideasToMarkdown(ideas: Idea[]): string {
  const lines = ideas.map((i) => {
    const when = new Date(i.createdAt).toLocaleString()
    return `## ${i.title}\n\n- 阶段: ${i.stage}\n- 时间: ${when}\n\n${i.summary}\n\n标签: ${i.tags.join(', ')}\n`
  })
  return `# VocoSeed 创意导出\n\n${lines.join('\n---\n\n')}`
}

export function downloadTextFile(filename: string, content: string, mime: string): void {
  const blob = new Blob([content], { type: mime })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  a.rel = 'noopener'
  a.click()
  URL.revokeObjectURL(url)
}
