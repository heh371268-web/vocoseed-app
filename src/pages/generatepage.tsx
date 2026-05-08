import { useState } from 'react'
import { Wand2 } from 'lucide-react'
import { Header } from '../components/header.tsx'
import { useApp } from '../context/appcontext.tsx'
import { chatCompletion } from '../services/openai.ts'

export function GeneratePage() {
  const { addIdea, apiConfigured } = useApp()
  const [topic, setTopic] = useState('')
  const [loading, setLoading] = useState(false)
  const [err, setErr] = useState<string | null>(null)

  const expand = async () => {
    const t = topic.trim()
    if (!t || loading) return
    if (!apiConfigured) {
      setErr('请配置 VITE_OPENAI_API_KEY')
      return
    }
    setErr(null)
    setLoading(true)
    try {
      const prompt = `用户想做一个创意/项目，主题是：「${t}」。请用中文输出 JSON，字段包括 title（简洁标题）, summary（2-3句说明价值与场景）, tags（3个以内短标签数组）, stage（seed/sprout/grow 三选一，表示成熟度）。只输出 JSON，不要 markdown。`
      const raw = await chatCompletion([{ role: 'user', content: prompt }], {
        temperature: 0.5,
      })
      const jsonMatch = raw.match(/\{[\s\S]*\}/)
      if (!jsonMatch) {
        throw new Error('模型未返回可解析 JSON')
      }
      const data = JSON.parse(jsonMatch[0]) as {
        title?: string
        summary?: string
        tags?: string[]
        stage?: string
      }
      addIdea({
        title: data.title ?? t,
        summary: data.summary ?? raw.slice(0, 200),
        tags: Array.isArray(data.tags) ? data.tags.slice(0, 5) : ['灵感'],
        stage:
          data.stage === 'sprout' || data.stage === 'grow' || data.stage === 'seed'
            ? data.stage
            : 'seed',
      })
      setTopic('')
    } catch (e) {
      setErr(e instanceof Error ? e.message : '生成失败')
    } finally {
      setLoading(false)
    }
  }

  const saveLocalOnly = () => {
    const t = topic.trim()
    if (!t) return
    addIdea({
      title: t.slice(0, 40),
      summary: '尚未扩写，可在配置 API 后重新生成详细版本。',
      tags: ['草稿'],
      stage: 'seed',
    })
    setTopic('')
  }

  return (
    <div className="min-h-screen px-4 pb-28">
      <Header title="新建创意" showBack />
      <div className="mt-4 rounded-2xl border border-surface-light/20 bg-surface/60 p-4">
        <label htmlFor="topic" className="text-sm font-medium text-surface-light">
          一句话描述你的想法
        </label>
        <textarea
          id="topic"
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          rows={4}
          placeholder="例如：帮大学生用语音快速记录课堂灵感，并自动生成复习卡片……"
          className="mt-2 w-full rounded-xl border border-surface-light/30 bg-background px-3 py-2 text-sm text-white placeholder:text-slate-500 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
        />
        {err ? <p className="mt-2 text-xs text-red-300">{err}</p> : null}
        <div className="mt-4 flex flex-col gap-2 sm:flex-row">
          <button
            type="button"
            onClick={() => void expand()}
            disabled={loading || !topic.trim()}
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-primary py-3 text-sm font-semibold text-white transition hover:opacity-90 disabled:opacity-40"
          >
            <Wand2 className="h-4 w-4" />
            {loading ? '生成中…' : 'AI 扩写并保存'}
          </button>
          <button
            type="button"
            onClick={saveLocalOnly}
            disabled={!topic.trim()}
            className="rounded-xl border border-surface-light/40 py-3 text-sm text-surface-light transition hover:border-primary hover:text-primary disabled:opacity-40 sm:px-6"
          >
            仅保存草稿
          </button>
        </div>
        {!apiConfigured ? (
          <p className="mt-3 text-xs text-amber-200/90">
            未配置 API 时「AI 扩写」不可用，仍可「仅保存草稿」。
          </p>
        ) : null}
      </div>
    </div>
  )
}
