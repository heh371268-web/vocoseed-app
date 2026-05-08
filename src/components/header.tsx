import { ArrowLeft, Search } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import { cn } from '../utils/helpers.ts'

type HeaderProps = {
  title: string
  showBack?: boolean
  showSearch?: boolean
  className?: string
}

export function Header({ title, showBack, showSearch, className }: HeaderProps) {
  const navigate = useNavigate()

  return (
    <header
      className={cn(
        'sticky top-0 z-10 flex items-center justify-between border-b border-surface-light/30 bg-background/90 px-4 py-3 backdrop-blur',
        className,
      )}
    >
      <div className="flex min-w-0 flex-1 items-center gap-2">
        {showBack ? (
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-surface-light transition hover:bg-surface hover:text-white"
            aria-label="返回"
          >
            <ArrowLeft className="h-5 w-5" />
          </button>
        ) : (
          <span className="h-9 w-2 shrink-0" aria-hidden />
        )}
        <h1 className="truncate font-display text-lg font-semibold text-white">{title}</h1>
      </div>
      {showSearch ? (
        <Link
          to="/search"
          className="flex h-9 w-9 items-center justify-center rounded-lg text-surface-light transition hover:bg-surface hover:text-primary"
          aria-label="搜索"
        >
          <Search className="h-5 w-5" />
        </Link>
      ) : (
        <span className="h-9 w-9" aria-hidden />
      )}
    </header>
  )
}
