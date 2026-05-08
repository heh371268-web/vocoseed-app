import { useCallback, useEffect, useRef, useState } from 'react'
import { Mic, MicOff } from 'lucide-react'
import { getSpeechRecognitionCtor, isSpeechRecognitionSupported } from '../services/speechrecognition.ts'
import { cn } from '../utils/helpers.ts'

type Props = {
  onResult: (text: string) => void
  onError?: (err: string) => void
  className?: string
  lang?: string
}

export function VoiceRecordButton({ onResult, onError, className, lang = 'zh-CN' }: Props) {
  const [listening, setListening] = useState(false)
  const recRef = useRef<SpeechRecognition | null>(null)
  const supported = isSpeechRecognitionSupported()

  const stop = useCallback(() => {
    recRef.current?.stop()
    setListening(false)
  }, [])

  useEffect(() => {
    return () => {
      recRef.current?.stop()
    }
  }, [])

  const start = useCallback(() => {
    const Ctor = getSpeechRecognitionCtor()
    if (!Ctor) {
      onError?.('当前浏览器不支持语音识别')
      return
    }
    const rec = new Ctor()
    rec.lang = lang
    rec.continuous = false
    rec.interimResults = false
    rec.onresult = (ev: SpeechRecognitionEvent) => {
      const text = ev.results[0]?.[0]?.transcript?.trim()
      if (text) onResult(text)
      stop()
    }
    rec.onerror = () => {
      onError?.('语音识别出错，请重试')
      stop()
    }
    rec.onend = () => setListening(false)
    recRef.current = rec
    rec.start()
    setListening(true)
  }, [lang, onError, onResult, stop])

  if (!supported) {
    return (
      <span className={cn('text-xs text-slate-500', className)} title="浏览器不支持语音输入">
        <MicOff className="inline h-5 w-5 align-middle opacity-50" aria-hidden />
      </span>
    )
  }

  return (
    <button
      type="button"
      onClick={() => (listening ? stop() : start())}
      className={cn(
        'flex h-11 w-11 items-center justify-center rounded-full border transition',
        listening
          ? 'border-accent bg-accent/20 text-accent animate-pulse-ring'
          : 'border-surface-light/40 bg-surface text-surface-light hover:border-primary hover:text-primary',
        className,
      )}
      aria-label={listening ? '停止录音' : '语音输入'}
      aria-pressed={listening}
    >
      <Mic className="h-5 w-5" />
    </button>
  )
}
