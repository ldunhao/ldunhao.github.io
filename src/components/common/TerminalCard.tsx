import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

interface TerminalCardProps {
  title: string
  status?: ReactNode
  showDots?: boolean
  children: ReactNode
  className?: string
}

export function TerminalCard({
  title,
  status,
  showDots = true,
  children,
  className,
}: TerminalCardProps) {
  return (
    <div
      className={cn(
        'overflow-hidden rounded-lg border border-fg/10 bg-fg/3',
        className,
      )}
    >
      <div className="flex items-center justify-between gap-3 border-b border-fg/10 bg-fg/2 px-4 py-3">
        <div className="flex min-w-0 items-center gap-3">
          {showDots && (
            <div className="flex shrink-0 items-center gap-1.5" aria-hidden="true">
              <span className="size-2.5 rounded-pill bg-fg/20" />
              <span className="size-2.5 rounded-pill bg-fg/14" />
              <span className="size-2.5 rounded-pill bg-fg/10" />
            </div>
          )}
          <span className="truncate font-mono text-xs leading-4 font-medium text-fg/56">
            {title}
          </span>
        </div>
        {status && <div className="shrink-0">{status}</div>}
      </div>
      <div className="p-3.5 font-mono text-[11px] leading-tight sm:p-5 sm:text-[13px]">
        {children}
      </div>
    </div>
  )
}
