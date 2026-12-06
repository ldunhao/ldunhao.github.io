import { CopyButton } from '@/components/common/CopyButton'
import { PipelineDiagram } from '@/components/setup/PipelineDiagram'
import { SelectToggle } from '@/components/setup/SelectToggle'
import { ORCA_FILES_STRIP, type SetupItem } from '@/data/setup'
import { useT } from '@/i18n/useT'
import { cn } from '@/lib/utils'

interface OrcaCardProps {
  item: SetupItem
  selected: boolean
  onToggle: () => void
  onOpenDrawer: () => void
}

export function OrcaCard({
  item,
  selected,
  onToggle,
  onOpenDrawer,
}: OrcaCardProps) {
  const { t } = useT()
  const copy = t.setup.items[item.id]

  return (
    <article
      className={cn(
        'interactive-surface flex flex-col gap-6 rounded-lg border bg-fg/3 p-6',
        selected ? 'border-accent/48' : 'border-accent/30',
      )}
    >
      <div className="flex flex-col gap-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-mono text-xs leading-4 font-medium tracking-wide text-accent uppercase">
            {t.setup.orca.eyebrow}
          </span>
          {item.sourcePath && (
            <span className="font-mono text-xs leading-4 text-fg/56">
              {item.sourcePath}
            </span>
          )}
        </div>

        <div className="flex flex-col gap-1.5">
          <div className="flex items-center gap-3">
            <SelectToggle
              checked={selected}
              onChange={onToggle}
              label={t.a11y.selectForBundle(copy.name)}
            />
            <h2 className="font-display text-2xl leading-[32px] font-bold tracking-snug text-fg">
              {copy.name}
            </h2>
          </div>
          {selected && (
            <span className="font-mono text-xs leading-4 font-medium text-accent">
              {t.setup.catalog.selected}
            </span>
          )}
        </div>

        <p className="max-w-[820px] text-sm leading-relaxed text-fg/68">
          {copy.description}
        </p>
      </div>

      <PipelineDiagram />

      <p className="font-mono text-xs leading-5 text-fg/56">
        {ORCA_FILES_STRIP}
      </p>

      <div className="flex flex-col gap-3 border-t border-fg/10 pt-4 lg:flex-row lg:items-center lg:justify-between">
        {item.installCommand && (
          <code className="break-words font-mono text-xs leading-5 text-fg/84">
            <span className="text-accent">$ </span>
            {item.installCommand}
          </code>
        )}

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={onOpenDrawer}
            className="interactive-surface hidden cursor-pointer items-center justify-center rounded-sm border border-fg/14 bg-fg/4 px-4 py-2 font-sans text-sm leading-tight font-medium text-fg lg:inline-flex"
          >
            {t.setup.orca.viewFile}
          </button>
          <button
            type="button"
            onClick={onOpenDrawer}
            className="interactive-surface inline-flex cursor-pointer items-center justify-center rounded-sm border border-fg/14 bg-fg/4 px-4 py-2 font-sans text-sm leading-tight font-medium text-fg lg:hidden"
          >
            {t.setup.orca.viewFileShort}
          </button>
          {item.installCommand && (
            <CopyButton
              text={item.installCommand}
              label={t.setup.orca.copyNpx}
              variant="primary"
            />
          )}
        </div>
      </div>
    </article>
  )
}
