import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

type ChipTone = 'default' | 'accent' | 'active'

interface ChipProps {
  children: ReactNode
  tone?: ChipTone
  className?: string
}

const toneClasses: Record<ChipTone, string> = {
  default: 'border-fg/10 bg-fg/4 text-fg/76',
  accent: 'border-accent/26 bg-primary/40 text-accent',
  active: 'border-accent/44 bg-primary text-fg',
}

export function Chip({ children, tone = 'default', className }: ChipProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-pill border px-2.5 py-1 font-mono text-xs leading-4 font-medium',
        toneClasses[tone],
        className,
      )}
    >
      {children}
    </span>
  )
}
