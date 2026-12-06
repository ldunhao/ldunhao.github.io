import { useMemo, useState } from 'react'
import { Reveal } from '@/components/common/Reveal'
import { SetupFooter } from '@/components/layout/SetupFooter'
import { BundleBar } from '@/components/setup/BundleBar'
import { CatalogCard } from '@/components/setup/CatalogCard'
import { EmptyState } from '@/components/setup/EmptyState'
import { FileDrawer } from '@/components/setup/FileDrawer'
import { FilterBar } from '@/components/setup/FilterBar'
import { OrcaCard } from '@/components/setup/OrcaCard'
import { SetupHero } from '@/components/setup/SetupHero'
import { setupItems, type SetupItem, type SetupItemId } from '@/data/setup'
import { useT } from '@/i18n/useT'
import { toggleSelection } from '@/lib/bundle'
import { countByFilter, filterItems, type Filter } from '@/lib/setupFilter'
import { cn } from '@/lib/utils'

export function SetupPage() {
  const { t } = useT()
  const [filter, setFilter] = useState<Filter>('all')
  const [query, setQuery] = useState('')
  const [selection, setSelection] = useState<SetupItemId[]>([])
  const [drawerItem, setDrawerItem] = useState<SetupItem | null>(null)

  const counts = useMemo(() => countByFilter(setupItems), [])

  const visible = useMemo(() => {
    const textOf = (item: SetupItem) => {
      const copy = t.setup.items[item.id]
      return [copy.name, copy.description, ...copy.tags]
    }
    return filterItems(setupItems, { filter, query, textOf })
  }, [filter, query, t])

  const orcaItem = visible.find((item) => item.id === 'orca-dev-flow-bots')
  const catalogItems = visible.filter(
    (item) => item.id !== 'orca-dev-flow-bots',
  )

  const handleToggle = (id: SetupItemId) => {
    setSelection((prev) => toggleSelection(prev, id, setupItems))
  }

  const handleOpenDrawer = (item: SetupItem) => {
    if (item.package) {
      setDrawerItem(item)
    }
  }

  return (
    <div className={cn(selection.length > 0 && 'pb-32 lg:pb-24')}>
      <SetupHero />
      <FilterBar
        filter={filter}
        onFilterChange={setFilter}
        counts={counts}
        query={query}
        onQueryChange={setQuery}
      />

      {visible.length === 0 ? (
        <EmptyState query={query.trim()} onClear={() => setQuery('')} />
      ) : (
        <div className="flex flex-col gap-12 pb-16">
          {orcaItem && (
            <Reveal as="section" className="mx-auto w-full max-w-content px-5 lg:px-6">
              <OrcaCard
                item={orcaItem}
                selected={selection.includes(orcaItem.id)}
                onToggle={() => handleToggle(orcaItem.id)}
                onOpenDrawer={() => handleOpenDrawer(orcaItem)}
              />
            </Reveal>
          )}

          {catalogItems.length > 0 && (
            <Reveal as="section" className="mx-auto w-full max-w-content px-5 lg:px-6">
              <div className="mb-5 flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                <h2 className="font-mono text-xs leading-4 font-medium tracking-wide text-accent uppercase">
                  {t.setup.catalog.heading}
                </h2>
                <p className="text-xs leading-4 text-fg/56">
                  {t.setup.catalog.hint}
                </p>
              </div>
              <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
                {catalogItems.map((item) => (
                  <CatalogCard
                    key={item.id}
                    item={item}
                    selected={selection.includes(item.id)}
                    onToggle={() => handleToggle(item.id)}
                    onOpenDrawer={() => handleOpenDrawer(item)}
                  />
                ))}
              </div>
            </Reveal>
          )}
        </div>
      )}

      <SetupFooter />
      <BundleBar selection={selection} onClear={() => setSelection([])} />
      <FileDrawer item={drawerItem} onClose={() => setDrawerItem(null)} />
    </div>
  )
}
