import { useCallback, useEffect, useRef, useState } from 'react'

export function useCopy(resetMs = 2000) {
  const [copied, setCopied] = useState(false)
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  const clearTimer = useCallback(() => {
    if (timerRef.current !== null) {
      clearTimeout(timerRef.current)
      timerRef.current = null
    }
  }, [])

  useEffect(() => clearTimer, [clearTimer])

  const copy = useCallback(
    async (text: string): Promise<void> => {
      if (typeof navigator === 'undefined' || !navigator.clipboard?.writeText) {
        return
      }

      try {
        await navigator.clipboard.writeText(text)
      } catch {
        return
      }

      setCopied(true)
      clearTimer()
      timerRef.current = setTimeout(() => {
        setCopied(false)
        timerRef.current = null
      }, resetMs)
    },
    [clearTimer, resetMs],
  )

  return { copied, copy }
}
