import { useT } from '@/i18n/useT'

interface EmptyStateProps {
  query: string
  onClear: () => void
}

export function EmptyState({ query, onClear }: EmptyStateProps) {
  const { t } = useT()

  return (
    <div className="mx-auto max-w-content px-5 py-12 lg:px-6">
      <div className="flex flex-col items-center justify-center gap-4 rounded-lg border border-fg/10 bg-fg/3 px-6 py-12 text-center">
        <p className="text-base leading-normal text-fg/76">
          {t.setup.empty.message(query)}
        </p>
        <button
          type="button"
          onClick={onClear}
          className="interactive-surface inline-flex cursor-pointer items-center justify-center rounded-sm border border-fg/14 bg-fg/4 px-4 py-2 font-sans text-sm leading-tight font-medium text-fg"
        >
          {t.setup.empty.clear}
        </button>
      </div>
    </div>
  )
}
