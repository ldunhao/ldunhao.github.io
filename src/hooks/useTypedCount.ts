import { useEffect, useState } from 'react'

interface UseTypedCountOptions {
  charMs?: number
  startDelayMs?: number
  enabled: boolean
  resetKey: string
}

export function useTypedCount(
  total: number,
  { charMs = 24, startDelayMs = 400, enabled, resetKey }: UseTypedCountOptions,
): number {
  const compositeKey = `${resetKey}:${total}`
  const [state, setState] = useState(() => ({ key: compositeKey, count: 0 }))

  useEffect(() => {
    if (!enabled || total <= 0) {
      return
    }

    let current = 0
    let timer: ReturnType<typeof setTimeout> | null = null

    const tick = () => {
      current += 1
      setState({ key: compositeKey, count: current })
      if (current < total) {
        timer = setTimeout(tick, charMs)
      }
    }

    timer = setTimeout(tick, startDelayMs)

    return () => {
      if (timer !== null) {
        clearTimeout(timer)
      }
    }
  }, [charMs, compositeKey, enabled, startDelayMs, total])

  if (!enabled) {
    return total
  }

  return state.key === compositeKey ? state.count : 0
}
