import { useT } from '@/i18n/useT'
import { cn } from '@/lib/utils'

interface LanguageToggleProps {
  className?: string
}

export function LanguageToggle({ className }: LanguageToggleProps) {
  const { lang, setLang, t } = useT()

  return (
    <div
      role="group"
      aria-label={t.a11y.language}
      className={cn(
        'inline-flex items-center gap-1.5 rounded-pill border border-fg/10 bg-fg/7 px-3 py-[5px] font-mono text-xs font-medium leading-4',
        className,
      )}
    >
      <button
        type="button"
        aria-pressed={lang === 'pt'}
        onClick={() => setLang('pt')}
        className={cn(
          'cursor-pointer',
          lang === 'pt' ? 'text-fg' : 'text-fg/42 hover:text-fg/80',
        )}
      >
        PT
      </button>
      <span aria-hidden="true" className="text-fg/42">
        /
      </span>
      <button
        type="button"
        aria-pressed={lang === 'en'}
        onClick={() => setLang('en')}
        className={cn(
          'cursor-pointer',
          lang === 'en' ? 'text-fg' : 'text-fg/42 hover:text-fg/80',
        )}
      >
        EN
      </button>
    </div>
  )
}
