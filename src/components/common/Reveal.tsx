import type { ReactNode } from 'react'
import { motion, useReducedMotion } from 'motion/react'

interface RevealProps {
  children: ReactNode
  as?: 'div' | 'section'
  className?: string
  id?: string
}

export function Reveal({
  children,
  as = 'div',
  className,
  id,
}: RevealProps) {
  const reduced = Boolean(useReducedMotion())

  if (reduced) {
    if (as === 'section') {
      return (
        <section id={id} className={className}>
          {children}
        </section>
      )
    }
    return (
      <div id={id} className={className}>
        {children}
      </div>
    )
  }

  const Tag = as === 'section' ? motion.section : motion.div

  return (
    <Tag
      id={id}
      className={className}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
    >
      {children}
    </Tag>
  )
}
