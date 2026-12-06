import { cn } from '@/lib/utils'

interface SectionHeadingProps {
  eyebrow: string
  title: string
  description?: string
  align?: 'left' | 'center'
  className?: string
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        'flex flex-col gap-3',
        align === 'center' && 'items-center text-center',
        className,
      )}
    >
      <p className="font-mono text-xs leading-4 font-medium tracking-wide text-accent uppercase">
        {eyebrow}
      </p>
      <h2 className="font-display text-[30px] leading-[36px] font-bold tracking-[-0.025em] text-fg lg:text-[38px] lg:leading-[44px]">
        {title}
      </h2>
      {description && (
        <p
          className={cn(
            'text-base leading-normal text-fg/64',
            align === 'center' && 'max-w-[580px]',
          )}
        >
          {description}
        </p>
      )}
    </div>
  )
}
