import { useState, type FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { Header } from '../components/header.tsx'
import { useApp } from '../context/appcontext.tsx'
import { createId } from '../utils/helpers.ts'

export function AuthPage() {
  const { setUser } = useApp()
  const navigate = useNavigate()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')

  const submit = (e: FormEvent) => {
    e.preventDefault()
    const n = name.trim() || '创作者'
    setUser({
      id: createId(),
      displayName: n,
      email: email.trim() || undefined,
      isGuest: true,
    })
    navigate('/', { replace: true })
  }

  return (
    <div className="min-h-screen px-4 pb-12">
      <Header title="本地身份" showBack />
      <form onSubmit={submit} className="mt-8 space-y-4 rounded-2xl border border-surface-light/20 bg-surface/60 p-6">
        <p className="text-sm text-surface-light">
          无需服务器账号，名称仅保存在本机浏览器，用于展示与导出备注。
        </p>
        <div>
          <label htmlFor="name" className="text-sm font-medium text-slate-300">
            称呼
          </label>
          <input
            id="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="mt-1 w-full rounded-xl border border-surface-light/30 bg-background px-3 py-2 text-white focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
            placeholder="例如：小林"
            autoComplete="nickname"
          />
        </div>
        <div>
          <label htmlFor="email" className="text-sm font-medium text-slate-300">
            邮箱（可选）
          </label>
          <input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="mt-1 w-full rounded-xl border border-surface-light/30 bg-background px-3 py-2 text-white focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
            placeholder="方便日后找回导出记录"
            autoComplete="email"
          />
        </div>
        <button
          type="submit"
          className="w-full rounded-xl bg-primary py-3 text-sm font-semibold text-white transition hover:opacity-90"
        >
          保存并返回
        </button>
      </form>
    </div>
  )
}
