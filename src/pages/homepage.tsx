import { useMemo } from 'react'
import { Link } from 'react-router-dom'
import { History, Sparkles } from 'lucide-react'
import { Header } from '../components/header.tsx'
import { IdeaCard } from '../components/ideacard.tsx'
import { useApp } from '../context/appcontext.tsx'

export function HomePage() {
  const { ideas, apiConfigured } = useApp()

  const recent = useMemo(
    () => [...ideas].sort((a, b) => b.createdAt - a.createdAt).slice(0, 10),
    [ideas],
  )

  return (
    <div className="min-h-screen">
      <Header title="VocoSeed" showSearch />
      <div className="px-4 pt-2">
        <div className="mb-4 flex items-center justify-between">
          <p className="text-sm text-surface-light">
            {apiConfigured ? 'AI 已就绪' : '未配置 API 时仍可使用本地记录与演示数据'}
          </p>
          <Link
            to="/history"
            className="inline-flex items-center gap-1 rounded-lg bg-surface px-2 py-1.5 text-xs text-surface-light transition hover:text-primary"
          >
            <History className="h-3.5 w-3.5" />
            历史
          </Link>
        </div>
        <div className="mb-4 rounded-2xl border border-primary/20 bg-gradient-to-br from-primary/10 to-transparent p-4">
          <div className="flex items-center gap-2 text-primary">
            <Sparkles className="h-5 w-5" />
            <span className="font-display font-semibold">今日灵感</span>
          </div>
          <p className="mt-1 text-sm text-surface-light">
            先写下来，再让教练帮你拆解下一步。
          </p>
          <Link
            to="/generate"
            className="mt-3 inline-flex rounded-xl bg-primary px-4 py-2 text-sm font-medium text-white transition hover:opacity-90"
          >
            新建创意
          </Link>
        </div>
        <h2 className="mb-3 font-display text-sm font-semibold text-slate-400">最近更新</h2>
        <ul className="flex flex-col gap-3 pb-6">
          {recent.map((idea) => (
            <li key={idea.id}>
              <IdeaCard idea={idea} />
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
