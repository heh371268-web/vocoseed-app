import { Header } from '../components/header.tsx'
import { useApp } from '../context/appcontext.tsx'
import { ideasToMarkdown, downloadTextFile } from '../services/exportservice.ts'
import { speakText, stopSpeaking } from '../services/texttospeech.ts'

export function SettingsPage() {
  const { apiConfigured, ideas, resetLocalData } = useApp()

  return (
    <div className="min-h-screen px-4 pb-28">
      <Header title="设置" showBack />
      <section className="mt-4 space-y-3 rounded-2xl border border-surface-light/20 bg-surface/50 p-4 text-sm">
        <h2 className="font-display font-semibold text-white">AI 与网络</h2>
        <p className="text-surface-light">
          状态：
          <span className={apiConfigured ? 'text-secondary' : 'text-amber-300'}>
            {apiConfigured ? '已检测到 API 密钥' : '未配置 VITE_OPENAI_API_KEY'}
          </span>
        </p>
        <p className="text-xs leading-relaxed text-slate-500">
          开发环境请求通过 Vite 代理到{' '}
          <code className="rounded bg-background px-1 font-mono">/api</code>。生产部署需自行配置网关或
          CORS。密钥以 VITE_ 前缀注入前端，请勿在公开仓库泄露。
        </p>
      </section>
      <section className="mt-4 space-y-2 rounded-2xl border border-surface-light/20 bg-surface/50 p-4">
        <h2 className="font-display text-sm font-semibold text-white">数据</h2>
        <button
          type="button"
          onClick={() => {
            const md = ideasToMarkdown(ideas)
            downloadTextFile(`vocoseed-${Date.now()}.md`, md, 'text/markdown;charset=utf-8')
          }}
          className="w-full rounded-xl bg-primary/90 py-3 text-sm font-medium text-white transition hover:opacity-90"
        >
          导出全部创意为 Markdown
        </button>
        <button
          type="button"
          onClick={() => speakText('这是语音朗读测试，可在教练页收听回复。')}
          className="w-full rounded-xl border border-surface-light/40 py-3 text-sm text-surface-light transition hover:border-primary hover:text-primary"
        >
          朗读测试（系统 TTS）
        </button>
        <button
          type="button"
          onClick={() => stopSpeaking()}
          className="w-full rounded-xl py-2 text-xs text-slate-500 hover:text-white"
        >
          停止朗读
        </button>
        <button
          type="button"
          onClick={() => {
            if (window.confirm('将清空本地创意、对话与身份，是否继续？')) {
              resetLocalData()
            }
          }}
          className="w-full rounded-xl border border-red-500/40 py-3 text-sm text-red-300 transition hover:bg-red-500/10"
        >
          清空本机数据
        </button>
      </section>
    </div>
  )
}
