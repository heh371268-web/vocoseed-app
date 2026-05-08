import { Home, MessageCircle, PlusCircle, User } from 'lucide-react'
import { NavLink } from 'react-router-dom'
import { cn } from '../utils/helpers.ts'

const items = [
  { to: '/', label: '首页', icon: Home, end: true },
  { to: '/chat', label: '教练', icon: MessageCircle, end: false },
  { to: '/generate', label: '创作', icon: PlusCircle, end: false },
  { to: '/profile', label: '我的', icon: User, end: false },
] as const

export function BottomNav() {
  return (
    <nav
      className="fixed bottom-0 left-0 right-0 z-20 border-t border-surface-light/30 bg-background/95 pb-[env(safe-area-inset-bottom,0px)] pt-1 backdrop-blur"
      aria-label="主导航"
    >
      <div className="mx-auto flex max-w-lg items-stretch justify-around px-2">
        {items.map(({ to, label, icon: Icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={({ isActive }) =>
              cn(
                'flex flex-1 flex-col items-center gap-0.5 rounded-xl px-2 py-2 text-xs transition',
                isActive ? 'text-primary' : 'text-surface-light hover:text-white',
              )
            }
          >
            <Icon className="h-6 w-6" aria-hidden />
            <span>{label}</span>
          </NavLink>
        ))}
      </div>
    </nav>
  )
}
