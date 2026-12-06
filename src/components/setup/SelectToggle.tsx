import { Check } from 'lucide-react'
import { cn } from '@/lib/utils'

interface SelectToggleProps {
  checked: boolean
  onChange: () => void
  label: string
}

export function SelectToggle({ checked, onChange, label }: SelectToggleProps) {
  return (
    <button
      type="button"
      role="checkbox"
      aria-checked={checked}
      aria-label={label}
      onClick={onChange}
      className={cn(
        'inline-flex size-4 shrink-0 cursor-pointer items-center justify-center rounded-[4px] border lg:size-[18px]',
        checked
          ? 'border-accent bg-primary text-fg'
          : 'border-fg/24 bg-bg/60 hover:border-accent/64',
      )}
    >
      {checked && <Check className="size-3" aria-hidden="true" />}
    </button>
  )
}
