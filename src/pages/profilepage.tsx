import { Link } from 'react-router-dom'
import { ChevronRight, History, LogOut, Settings } from 'lucide-react'
import { Header } from '../components/header.tsx'
import { useApp } from '../context/appcontext.tsx'

export function ProfilePage() {
  const { user, setUser } = useApp()

  return (
    <div className="min-h-screen px-4 pb-28">
      <Header title="我的" />
      <div className="mt-6 flex items-center gap-4 rounded-2xl border border-surface-light/20 bg-surface/60 p-4">
        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary/25 text-lg font-bold text-primary">
          {(user?.displayName ?? '访')[0]}
        </div>
        <div className="min-w-0 flex-1">
          <p className="truncate font-display text-lg font-semibold text-white">
            {user?.displayName ?? '访客'}
          </p>
          <p className="truncate text-sm text-surface-light">
            {user?.email ?? (user?.isGuest ? '本地访客身份' : '未登录')}
          </p>
        </div>
      </div>
      <nav className="mt-6 flex flex-col gap-1 rounded-2xl border border-surface-light/15 bg-surface/40 p-2">
        <Link
          to="/history"
          className="flex items-center justify-between rounded-xl px-3 py-3 text-sm text-white transition hover:bg-surface"
        >
          <span className="flex items-center gap-2">
            <History className="h-4 w-4 text-surface-light" />
            创意历史
          </span>
          <ChevronRight className="h-4 w-4 text-slate-500" />
        </Link>
        <Link
          to="/settings"
          className="flex items-center justify-between rounded-xl px-3 py-3 text-sm text-white transition hover:bg-surface"
        >
          <span className="flex items-center gap-2">
            <Settings className="h-4 w-4 text-surface-light" />
            设置
          </span>
          <ChevronRight className="h-4 w-4 text-slate-500" />
        </Link>
      </nav>
      {user ? (
        <button
          type="button"
          onClick={() => setUser(null)}
          className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl border border-red-500/30 py-3 text-sm text-red-300 transition hover:bg-red-500/10"
        >
          <LogOut className="h-4 w-4" />
          退出本地身份
        </button>
      ) : (
        <Link
          to="/auth"
          className="mt-4 block w-full rounded-xl bg-primary py-3 text-center text-sm font-semibold text-white transition hover:opacity-90"
        >
          设置显示名称
        </Link>
      )}
    </div>
  )
}
