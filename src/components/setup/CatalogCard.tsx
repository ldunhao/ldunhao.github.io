import { Chip } from '@/components/common/Chip'
import { CopyButton } from '@/components/common/CopyButton'
import { SelectToggle } from '@/components/setup/SelectToggle'
import type { SetupItem } from '@/data/setup'
import { useT } from '@/i18n/useT'
import { cn } from '@/lib/utils'

interface CatalogCardProps {
  item: SetupItem
  selected: boolean
  onToggle: () => void
  onOpenDrawer: () => void
}

export function CatalogCard({
  item,
  selected,
  onToggle,
  onOpenDrawer,
}: CatalogCardProps) {
  const { t } = useT()
  const copy = t.setup.items[item.id]
  const isSoon = item.status === 'soon'

  return (
    <article
      className={cn(
        'interactive-surface flex flex-col justify-between gap-[18px] rounded-lg border bg-fg/3 p-6',
        selected ? 'border-accent/48' : 'border-fg/10',
      )}
    >
      <div className="flex flex-col gap-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-3">
            {item.selectable && (
              <SelectToggle
                checked={selected}
                onChange={onToggle}
                label={t.a11y.selectForBundle(copy.name)}
              />
            )}
            <h3 className="font-display text-xl leading-[28px] font-semibold tracking-snug text-fg">
              {copy.name}
            </h3>
          </div>
          {copy.tags[0] && <Chip>{copy.tags[0]}</Chip>}
        </div>

        <p className="text-sm leading-relaxed text-fg/64">{copy.description}</p>

        {isSoon ? (
          <div className="pt-1">
            <Chip tone="accent">{t.setup.catalog.comingSoon}</Chip>
          </div>
        ) : (
          <>
            {item.sourcePath && (
              <p className="break-all font-mono text-xs leading-4 text-fg/56">
                {item.sourcePath}
              </p>
            )}

            {item.installCommand && (
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-sm border border-fg/10 bg-bg/60 px-3 py-2">
                <code className="min-w-0 break-words font-mono text-xs leading-5 text-fg/88">
                  <span className="text-accent">$ </span>
                  {item.installCommand}
                </code>
                <CopyButton
                  text={item.installCommand}
                  label={t.common.copy}
                  variant="ghost"
                />
              </div>
            )}
          </>
        )}
      </div>

      {!isSoon && (
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-fg/10 pt-3">
          <div>
            {selected && (
              <span className="font-mono text-xs leading-4 font-medium text-accent">
                {t.setup.catalog.selected}
              </span>
            )}
          </div>
          {item.package && (
            <button
              type="button"
              onClick={onOpenDrawer}
              className="cursor-pointer font-mono text-xs leading-4 font-medium text-accent hover:text-fg"
            >
              {t.setup.catalog.viewFile}
            </button>
          )}
        </div>
      )}
    </article>
  )
}
