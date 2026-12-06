import { useCopy } from '@/hooks/useCopy'
import { useT } from '@/i18n/useT'
import { cn } from '@/lib/utils'

type CopyButtonVariant = 'ghost' | 'outline' | 'primary'

interface CopyButtonProps {
  text: string
  label: string
  variant?: CopyButtonVariant
  disabled?: boolean
  className?: string
}

const variantClasses: Record<CopyButtonVariant, string> = {
  ghost:
    'min-w-[84px] rounded-sm border border-fg/10 bg-fg/4 px-3 py-1.5 font-mono text-xs font-medium text-fg/80 interactive-surface',
  outline:
    'min-w-[116px] rounded-sm border border-fg/14 bg-fg/4 px-4 py-2 font-sans text-sm leading-tight font-medium text-fg interactive-surface',
  primary:
    'min-w-[132px] rounded-sm border border-accent/32 bg-primary px-4 py-2 font-sans text-sm leading-tight font-medium text-fg interactive-surface',
}

export function CopyButton({
  text,
  label,
  variant = 'outline',
  disabled = false,
  className,
}: CopyButtonProps) {
  const { t } = useT()
  const { copied, copy } = useCopy()

  return (
    <button
      type="button"
      disabled={disabled}
      onClick={() => {
        void copy(text)
      }}
      className={cn(
        'inline-flex cursor-pointer items-center justify-center whitespace-nowrap disabled:cursor-not-allowed disabled:opacity-45',
        variantClasses[variant],
        copied && 'border-accent/48 text-accent',
        className,
      )}
    >
      <span aria-live="polite">{copied ? t.common.copied : label}</span>
    </button>
  )
}
