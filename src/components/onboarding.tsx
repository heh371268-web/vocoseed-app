import { Sparkles } from 'lucide-react'

type Props = {
  open: boolean
  onComplete: () => void
}

export function Onboarding({ open, onComplete }: Props) {
  if (!open) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 p-4 sm:items-center"
      role="dialog"
      aria-modal="true"
      aria-labelledby="onboarding-title"
    >
      <div className="w-full max-w-md animate-fade-in rounded-3xl border border-surface-light/20 bg-surface p-6 shadow-2xl">
        <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/20 text-primary">
          <Sparkles className="h-7 w-7" aria-hidden />
        </div>
        <h2 id="onboarding-title" className="font-display text-xl font-bold text-white">
          欢迎来到 VocoSeed
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-surface-light">
          把你的碎片灵感收成「种子」，用对话教练一起发芽、生长。数据默认保存在本机浏览器；配置 API
          密钥后可使用 AI 对话与扩写。
        </p>
        <button
          type="button"
          onClick={onComplete}
          className="mt-6 w-full rounded-xl bg-primary py-3 text-sm font-semibold text-white transition hover:opacity-90"
        >
          开始探索
        </button>
      </div>
    </div>
  )
}
