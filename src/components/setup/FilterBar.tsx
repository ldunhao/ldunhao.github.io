import { Search } from 'lucide-react'
import { useT } from '@/i18n/useT'
import type { Filter } from '@/lib/setupFilter'
import { cn } from '@/lib/utils'

interface FilterBarProps {
  filter: Filter
  onFilterChange: (filter: Filter) => void
  counts: Record<Filter, number>
  query: string
  onQueryChange: (query: string) => void
}

export function FilterBar({
  filter,
  onFilterChange,
  counts,
  query,
  onQueryChange,
}: FilterBarProps) {
  const { t } = useT()

  const chips: { id: Filter; label: string }[] = [
    { id: 'all', label: t.setup.filters.all(counts.all) },
    { id: 'orca', label: t.setup.filters.orca(counts.orca) },
    { id: 'skill', label: t.setup.filters.skill(counts.skill) },
  ]

  return (
    <div className="mx-auto max-w-content px-5 pb-10 lg:px-6">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex items-center gap-2 overflow-x-auto pb-1 lg:pb-0">
          {chips.map((chip) => {
            const active = filter === chip.id
            return (
              <button
                key={chip.id}
                type="button"
                aria-pressed={active}
                onClick={() => onFilterChange(chip.id)}
                className={cn(
                  'shrink-0 cursor-pointer rounded-pill border px-3.5 py-1.5 font-mono text-xs leading-4 font-medium',
                  active
                    ? 'border-accent/44 bg-primary text-fg'
                    : 'interactive-surface border-fg/10 bg-fg/4 text-fg/76 hover:text-fg',
                )}
              >
                {chip.label}
              </button>
            )
          })}
        </div>

        <div className="relative w-full lg:w-[320px]">
          <Search
            className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-fg/48"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(event) => onQueryChange(event.target.value)}
            placeholder={t.setup.search.placeholder}
            aria-label={t.a11y.search}
            className="w-full rounded-sm border border-fg/10 bg-fg/4 py-2 pr-3.5 pl-10 font-sans text-sm leading-tight text-fg placeholder:text-fg/42 hover:border-accent/40"
          />
        </div>
      </div>
    </div>
  )
}
