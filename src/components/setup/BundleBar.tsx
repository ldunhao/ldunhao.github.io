import { CopyButton } from '@/components/common/CopyButton'
import type { SetupItemId } from '@/data/setup'
import { useT } from '@/i18n/useT'
import { bundleCommand } from '@/lib/bundle'

interface BundleBarProps {
  selection: readonly SetupItemId[]
  onClear: () => void
}

export function BundleBar({ selection, onClear }: BundleBarProps) {
  const { t } = useT()
  const command = bundleCommand(selection)

  if (!command) {
    return null
  }

  return (
    <div
      role="region"
      aria-label={t.setup.bundle.copy}
      className="fixed bottom-4 left-1/2 z-30 w-[calc(100%-40px)] max-w-[350px] -translate-x-1/2 rounded-lg border border-accent/32 bg-bg/88 px-4 py-3 shadow-[0_12px_40px_color-mix(in_srgb,var(--color-bg)_75%,transparent)] backdrop-blur-[20px] lg:max-w-[1020px] lg:px-5 lg:py-3.5"
    >
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between lg:gap-4">
        <div className="flex min-w-0 flex-1 items-center gap-3">
          <span className="inline-flex shrink-0 items-center rounded-pill border border-accent/32 bg-primary/55 px-2.5 py-1 font-mono text-xs leading-4 font-medium text-accent">
            {selection.length} {t.setup.bundle.selected}
          </span>
          <span
            aria-hidden="true"
            className="hidden h-5 w-px shrink-0 bg-fg/14 lg:block"
          />
          <code
            title={`$ ${command}`}
            className="min-w-0 flex-1 truncate font-mono text-xs leading-5 text-fg/88"
          >
            <span className="text-accent">$ </span>
            {command}
          </code>
        </div>

        <div className="flex shrink-0 items-center justify-end gap-2.5">
          <button
            type="button"
            onClick={onClear}
            className="interactive-surface inline-flex cursor-pointer items-center justify-center rounded-sm border border-fg/14 bg-fg/4 px-3.5 py-2 font-sans text-sm leading-tight font-medium text-fg/80 hover:text-fg"
          >
            {t.setup.bundle.clear}
          </button>
          <CopyButton
            text={command}
            label={t.setup.bundle.copy}
            variant="primary"
          />
        </div>
      </div>
    </div>
  )
}
