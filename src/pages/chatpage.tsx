import { useCallback, useEffect, useRef, useState } from 'react'
import { Send } from 'lucide-react'
import { Header } from '../components/header.tsx'
import { ChatBubble } from '../components/chatbubble.tsx'
import { VoiceRecordButton } from '../components/voicerecordbutton.tsx'
import { useApp } from '../context/appcontext.tsx'
import { chatCompletion } from '../services/openai.ts'
import { cn } from '../utils/helpers.ts'

const SYSTEM =
  '你是 VocoSeed 创意教练，语气友善、简洁，用中文回复。帮助用户澄清想法、拆分下一步行动，避免空话。'

export function ChatPage() {
  const { chatMessages, appendChatMessage, apiConfigured } = useApp()
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [err, setErr] = useState<string | null>(null)
  const bottomRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [chatMessages])

  const send = useCallback(async () => {
    const text = input.trim()
    if (!text || loading) return
    if (!apiConfigured) {
      setErr('请先在 .env 配置 VITE_OPENAI_API_KEY')
      return
    }
    setErr(null)
    setInput('')
    setLoading(true)
    const historyForApi = [
      ...chatMessages
        .filter((m) => m.role !== 'system')
        .map((m) => ({ role: m.role as 'user' | 'assistant', content: m.content })),
      { role: 'user' as const, content: text },
    ]
    appendChatMessage({ role: 'user', content: text })
    try {
      const reply = await chatCompletion(
        [{ role: 'system', content: SYSTEM }, ...historyForApi],
        { temperature: 0.6 },
      )
      appendChatMessage({ role: 'assistant', content: reply })
    } catch (e) {
      const msg = e instanceof Error ? e.message : '发送失败'
      setErr(msg)
    } finally {
      setLoading(false)
    }
  }, [apiConfigured, appendChatMessage, chatMessages, input, loading])

  const visible = chatMessages.filter((m) => m.role !== 'system')

  return (
    <div className="flex min-h-screen flex-col">
      <Header title="创意教练" showBack />
      <div className="flex flex-1 flex-col px-3 pb-36 pt-2">
        {!apiConfigured ? (
          <p className="mb-2 rounded-xl bg-amber-500/10 px-3 py-2 text-center text-xs text-amber-200">
            未配置 API 密钥时无法调用模型；可在「设置」查看说明。
          </p>
        ) : null}
        <div className="flex flex-1 flex-col gap-3 overflow-y-auto">
          {visible.length === 0 ? (
            <p className="py-12 text-center text-sm text-surface-light">
              说说你今天在想什么，或试试语音输入。
            </p>
          ) : (
            visible.map((m) => <ChatBubble key={m.id} message={m} />)
          )}
          <div ref={bottomRef} />
        </div>
      </div>
      {err ? (
        <p className="fixed bottom-24 left-4 right-4 z-10 rounded-lg bg-red-500/20 px-3 py-2 text-center text-xs text-red-200">
          {err}
        </p>
      ) : null}
      <div className="fixed bottom-[calc(4.5rem+env(safe-area-inset-bottom,0px))] left-0 right-0 border-t border-surface-light/20 bg-background/95 p-3 backdrop-blur">
        <div className="mx-auto flex max-w-lg items-end gap-2">
          <VoiceRecordButton
            onResult={(t) => setInput((prev) => (prev ? `${prev} ${t}` : t))}
            onError={setErr}
          />
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="输入消息…"
            rows={1}
            className="max-h-32 min-h-[44px] flex-1 resize-none rounded-2xl border border-surface-light/30 bg-surface px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault()
                void send()
              }
            }}
          />
          <button
            type="button"
            onClick={() => void send()}
            disabled={loading || !input.trim()}
            className={cn(
              'flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary text-white transition',
              loading || !input.trim() ? 'opacity-40' : 'hover:opacity-90',
            )}
            aria-label="发送"
          >
            <Send className="h-5 w-5" />
          </button>
        </div>
        {loading ? (
          <p className="mt-2 text-center text-xs text-surface-light">思考中…</p>
        ) : null}
      </div>
    </div>
  )
}
