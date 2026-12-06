import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { profile } from '@/data/profile'
import { useT } from '@/i18n/useT'

const INTERVAL_MS = 2600

export function RotatingBadge() {
  const { t } = useT()
  const reduced = Boolean(useReducedMotion())
  const items = profile.rotatingCompetencies
  const [index, setIndex] = useState(0)

  useEffect(() => {
    if (reduced) {
      return
    }
    const id = setInterval(() => {
      setIndex((prev) => (prev + 1) % items.length)
    }, INTERVAL_MS)
    return () => {
      clearInterval(id)
    }
  }, [items.length, reduced])

  const activeItem = reduced ? items[items.length - 1] : items[index]

  return (
    <div className="inline-flex max-w-full flex-wrap items-center gap-x-1.5 gap-y-0.5 rounded-pill border border-accent/26 bg-primary/35 px-3 py-1.5 font-mono text-[11px] leading-4 font-medium sm:flex-nowrap sm:gap-x-2 sm:px-3.5 sm:text-xs">
      <span className="shrink-0 whitespace-nowrap text-fg">
        {t.home.hero.badgeRole}
      </span>
      <span aria-hidden="true" className="shrink-0 text-fg/42">
        ·
      </span>
      <span className="sr-only">{items.join(', ')}</span>
      <span
        aria-live="off"
        data-testid="rotating-competency"
        className="relative inline-flex min-w-[132px] items-center overflow-hidden whitespace-nowrap text-accent sm:min-w-[148px]"
      >
        {reduced ? (
          <span>{activeItem}</span>
        ) : (
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={activeItem}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3 }}
            >
              {activeItem}
            </motion.span>
          </AnimatePresence>
        )}
      </span>
    </div>
  )
}
