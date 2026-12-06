import { useEffect } from 'react'
import { useReducedMotion } from 'motion/react'
import { useLocation } from 'react-router'
import { scrollToId } from '@/lib/scroll'

export function ScrollManager() {
  const { key, hash, state } = useLocation()
  const reduced = Boolean(useReducedMotion())
  const alreadyScrolled = Boolean(
    (state as { scrolled?: boolean } | null)?.scrolled,
  )

  useEffect(() => {
    if (alreadyScrolled) {
      return
    }

    if (hash) {
      const id = hash.slice(1)
      const rafId = requestAnimationFrame(() => {
        scrollToId(id, reduced)
      })
      return () => {
        cancelAnimationFrame(rafId)
      }
    }

    window.scrollTo(0, 0)
  }, [key, hash, alreadyScrolled, reduced])

  return null
}
