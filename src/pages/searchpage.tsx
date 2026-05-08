import { useMemo, useState } from 'react'
import { Search } from 'lucide-react'
import { Header } from '../components/header.tsx'
import { IdeaCard } from '../components/ideacard.tsx'
import { SearchResultCard } from '../components/searchresultcard.tsx'
import { useApp } from '../context/appcontext.tsx'
import { searchIdeas, searchReferenceSnippets } from '../services/searchservice.ts'

export function SearchPage() {
  const { ideas } = useApp()
  const [q, setQ] = useState('')

  const localHits = useMemo(() => searchIdeas(q, ideas), [q, ideas])
  const refs = useMemo(() => searchReferenceSnippets(q), [q])

  return (
    <div className="min-h-screen px-4 pb-28">
      <Header title="搜索" showBack />
      <div className="relative mt-3">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
        <input
          type="search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="搜索创意标题、标签…"
          className="w-full rounded-2xl border border-surface-light/30 bg-surface py-3 pl-10 pr-4 text-sm text-white placeholder:text-slate-500 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
          autoFocus
        />
      </div>
      <section className="mt-6">
        <h2 className="mb-2 font-display text-sm font-semibold text-slate-400">我的创意</h2>
        {localHits.length === 0 ? (
          <p className="text-sm text-surface-light">无匹配结果</p>
        ) : (
          <ul className="flex flex-col gap-3">
            {localHits.map((idea) => (
              <li key={idea.id}>
                <IdeaCard idea={idea} />
              </li>
            ))}
          </ul>
        )}
      </section>
      <section className="mt-8">
        <h2 className="mb-2 font-display text-sm font-semibold text-slate-400">参考摘要（演示）</h2>
        <div className="flex flex-col gap-3">
          {refs.map((h) => (
            <SearchResultCard key={h.id} hit={h} />
          ))}
        </div>
      </section>
    </div>
  )
}
