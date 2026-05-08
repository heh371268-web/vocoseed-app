/** 简短唯一 id（非加密用途） */
export function createId(): string {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 9)}`
}

export function formatRelativeTime(ts: number): string {
  const d = Date.now() - ts
  const s = Math.floor(d / 1000)
  const m = Math.floor(s / 60)
  const h = Math.floor(m / 60)
  const day = Math.floor(h / 24)
  if (day > 6) {
    return new Date(ts).toLocaleDateString()
  }
  if (day >= 1) return `${day} 天前`
  if (h >= 1) return `${h} 小时前`
  if (m >= 1) return `${m} 分钟前`
  return '刚刚'
}

export function cn(...parts: (string | false | undefined | null)[]): string {
  return parts.filter(Boolean).join(' ')
}
