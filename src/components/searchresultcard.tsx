import type { SearchHit } from '../data/types.ts'
import { ExternalLink } from 'lucide-react'

type Props = {
  hit: SearchHit
}

export function SearchResultCard({ hit }: Props) {
  return (
    <article className="rounded-2xl border border-surface-light/20 bg-surface/60 p-4">
      <div className="flex items-start justify-between gap-2">
        <h3 className="font-medium text-white">{hit.title}</h3>
        {hit.url ? (
          <a
            href={hit.url}
            target="_blank"
            rel="noreferrer noopener"
            className="shrink-0 text-primary"
            aria-label="打开链接"
          >
            <ExternalLink className="h-4 w-4" />
          </a>
        ) : null}
      </div>
      <p className="mt-2 text-sm text-surface-light">{hit.snippet}</p>
      <p className="mt-2 text-xs text-slate-500">来源：{hit.source}</p>
    </article>
  )
}
