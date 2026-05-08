import { useEffect } from 'react'

export function useMobileOptimization() {
  useEffect(() => {
    // 防止双击缩放
    let lastTouchEnd = 0
    const handleTouchEnd = (e: TouchEvent) => {
      const now = Date.now()
      if (now - lastTouchEnd <= 300) {
        e.preventDefault()
      }
      lastTouchEnd = now
    }

    // 防止橡皮筋效果（iOS 滚动回弹）
    const handleTouchMove = (e: TouchEvent) => {
      if (e.touches.length > 1) return
      const touch = e.touches[0]
      const el = document.scrollingElement
      if (!el) return
      
      if (el.scrollTop === 0 && touch.clientY > 0) {
        e.preventDefault()
      }
    }

    document.addEventListener('touchend', handleTouchEnd, { passive: false })
    document.addEventListener('touchmove', handleTouchMove, { passive: false })

    // 设置安全区域 CSS 变量
    document.documentElement.style.setProperty(
      '--safe-area-inset-top',
      'env(safe-area-inset-top)'
    )
    document.documentElement.style.setProperty(
      '--safe-area-inset-bottom',
      'env(safe-area-inset-bottom)'
    )

    return () => {
      document.removeEventListener('touchend', handleTouchEnd)
      document.removeEventListener('touchmove', handleTouchMove)
    }
  }, [])
}
