import { useState, useEffect } from 'react'
import { Download, X } from 'lucide-react'

type BeforeInstallPromptEvent = Event & {
  prompt: () => Promise<void>
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>
}

export function PWAInstallPrompt() {
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null)
  const [showPrompt, setShowPrompt] = useState(false)

  useEffect(() => {
    const handler = (e: Event) => {
      e.preventDefault()
      setDeferredPrompt(e as BeforeInstallPromptEvent)
      // 延迟显示，避免立即弹出
      setTimeout(() => setShowPrompt(true), 2000)
    }

    window.addEventListener('beforeinstallprompt', handler)

    return () => {
      window.removeEventListener('beforeinstallprompt', handler)
    }
  }, [])

  const handleInstall = async () => {
    if (!deferredPrompt) return

    try {
      await deferredPrompt.prompt()
      const { outcome } = await deferredPrompt.userChoice
      
      if (outcome === 'accepted') {
        console.log('用户接受了安装')
      } else {
        console.log('用户拒绝了安装')
      }
    } catch (err) {
      console.error('安装失败:', err)
    } finally {
      setDeferredPrompt(null)
      setShowPrompt(false)
    }
  }

  const handleClose = () => {
    setShowPrompt(false)
  }

  if (!showPrompt || !deferredPrompt) return null

  return (
    <div className="fixed bottom-24 left-4 right-4 z-50 animate-slide-up">
      <div className="rounded-2xl border border-primary/30 bg-surface/95 p-4 shadow-2xl backdrop-blur">
        <button
          onClick={handleClose}
          className="absolute right-2 top-2 rounded-lg p-1 text-surface-light transition hover:text-white"
          aria-label="关闭"
        >
          <X className="h-4 w-4" />
        </button>
        
        <div className="flex items-start gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/20 text-primary">
            <Download className="h-5 w-5" />
          </div>
          
          <div className="flex-1">
            <h3 className="font-display font-semibold text-white">安装 VocoSeed</h3>
            <p className="mt-1 text-xs text-surface-light">
              添加到主屏幕，获得更好的体验
            </p>
          </div>
        </div>

        <button
          onClick={handleInstall}
          className="mt-3 w-full rounded-xl bg-primary py-2.5 text-sm font-semibold text-white transition hover:opacity-90"
        >
          立即安装
        </button>
      </div>
    </div>
  )
}
