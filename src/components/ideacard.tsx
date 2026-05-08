import type { Idea } from '../data/types.ts'
import { formatRelativeTime } from '../utils/helpers.ts'
import { Leaf, Sprout, Trees } from 'lucide-react'

const stageIcon = {
  seed: Leaf,
  sprout: Sprout,
  grow: Trees,
} as const

const stageLabel: Record<Idea['stage'], string> = {
  seed: '种子',
  sprout: '发芽',
  grow: '生长',
}

type Props = {
  idea: Idea
  onOpen?: (idea: Idea) => void
}

export function IdeaCard({ idea, onOpen }: Props) {
  const Icon = stageIcon[idea.stage]

  return (
    <button
      type="button"
      onClick={() => onOpen?.(idea)}
      className="w-full rounded-2xl border border-surface-light/20 bg-surface/80 p-4 text-left transition hover:border-primary/40 hover:bg-surface"
    >
      <div className="flex items-start justify-between gap-2">
        <h3 className="font-display text-base font-semibold text-white">{idea.title}</h3>
        <span className="inline-flex items-center gap-1 rounded-full bg-background/60 px-2 py-0.5 text-xs text-secondary">
          <Icon className="h-3.5 w-3.5" aria-hidden />
          {stageLabel[idea.stage]}
        </span>
      </div>
      <p className="mt-2 line-clamp-2 text-sm text-surface-light">{idea.summary}</p>
      <div className="mt-3 flex flex-wrap items-center gap-2">
        {idea.tags.map((t) => (
          <span
            key={t}
            className="rounded-md bg-background/50 px-2 py-0.5 text-xs text-surface-light"
          >
            {t}
          </span>
        ))}
        <span className="ml-auto text-xs text-slate-500">
          {formatRelativeTime(idea.createdAt)}
        </span>
      </div>
    </button>
  )
}
