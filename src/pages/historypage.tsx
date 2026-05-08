import { Header } from '../components/header.tsx'
import { IdeaCard } from '../components/ideacard.tsx'
import { useApp } from '../context/appcontext.tsx'

export function HistoryPage() {
  const { ideas } = useApp()
  const sorted = [...ideas].sort((a, b) => b.createdAt - a.createdAt)

  return (
    <div className="min-h-screen px-4 pb-28">
      <Header title="全部创意" showBack />
      <p className="mt-2 text-sm text-surface-light">共 {sorted.length} 条记录</p>
      <ul className="mt-4 flex flex-col gap-3">
        {sorted.map((idea) => (
          <li key={idea.id}>
            <IdeaCard idea={idea} />
          </li>
        ))}
      </ul>
    </div>
  )
}
