import { useMemo, useState } from 'react'
import { X } from 'lucide-react'
import { Chip } from '@/components/common/Chip'
import { CopyButton } from '@/components/common/CopyButton'
import { ExternalLink } from '@/components/common/ExternalLink'
import { CodeView } from '@/components/setup/CodeView'
import { FileList } from '@/components/setup/FileList'
import { Sheet, SheetContent, SheetTitle } from '@/components/ui/sheet'
import { siteConfig } from '@/config/site'
import { profile } from '@/data/profile'
import type { PackageId, SetupItem } from '@/data/setup'
import { useFileContent } from '@/hooks/useFileContent'
import { useT } from '@/i18n/useT'
import { displayPath, filesFor } from '@/lib/packageFiles'

interface FileDrawerProps {
  item: SetupItem | null
  onClose: () => void
}

interface FileDrawerBodyProps {
  item: SetupItem & { package: PackageId }
  onClose: () => void
}

function FileDrawerBody({ item, onClose }: FileDrawerBodyProps) {
  const { t } = useT()
  const pkg = item.package
  const files = useMemo(() => filesFor(pkg), [pkg])
  const [selectedPath, setSelectedPath] = useState(
    () => item.defaultFile ?? files[0]?.path ?? '',
  )

  const activeFile = useMemo(
    () => files.find((f) => f.path === selectedPath) ?? files[0] ?? null,
    [files, selectedPath],
  )

  const { status, content } = useFileContent(activeFile)
  const fullDisplayPath = displayPath(activeFile?.path ?? selectedPath)

  return (
    <div className="flex h-full min-h-0 flex-col">
      <div className="flex items-start justify-between gap-4 border-b border-fg/10 px-5 py-4">
        <div className="flex min-w-0 flex-col gap-1">
          <div className="flex flex-wrap items-center gap-2.5">
            <SheetTitle className="font-display text-xl leading-[28px] font-bold tracking-snug text-fg">
              {t.setup.drawer.title[pkg]}
            </SheetTitle>
            <Chip tone="accent" className="px-2 py-0.5 text-[11px]">
              {item.id}
            </Chip>
          </div>
          <p className="font-mono text-xs leading-4 text-fg/56">
            {t.setup.drawer.fileCount(files.length)}
          </p>
        </div>

        <button
          type="button"
          aria-label={t.a11y.close}
          onClick={onClose}
          className="interactive-surface inline-flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-pill border border-fg/10 bg-fg/7 text-fg"
        >
          <X className="size-4" aria-hidden="true" />
        </button>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-fg/10 bg-fg/3 px-5 py-3">
        <div className="flex min-w-0 flex-1 items-center gap-2 font-mono text-xs leading-4">
          <span className="shrink-0 text-fg/56">
            {t.setup.drawer.destination}
          </span>
          <code className="min-w-0 truncate text-fg/88" title={fullDisplayPath}>
            {fullDisplayPath}
          </code>
        </div>
        <CopyButton
          key={`path:${activeFile?.path ?? selectedPath}`}
          text={fullDisplayPath}
          label={t.setup.drawer.copyPath}
          variant="ghost"
        />
      </div>

      <FileList
        files={files}
        selectedPath={activeFile?.path ?? selectedPath}
        onSelect={setSelectedPath}
      />

      <CodeView status={status} content={content} />

      <div className="flex flex-col gap-3 border-t border-fg/10 bg-bg/90 px-5 py-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <CopyButton
            key={`content:${activeFile?.path ?? selectedPath}`}
            text={content}
            label={t.setup.drawer.copyContent}
            variant="primary"
            disabled={status !== 'ready'}
          />
          {siteConfig.showGithubRepoLinks && (
            <ExternalLink
              href={profile.repos.orca}
              className="interactive-surface inline-flex items-center rounded-sm border border-fg/14 bg-fg/4 px-3.5 py-2 font-mono text-xs leading-4 font-medium text-accent hover:text-fg"
            >
              {t.setup.drawer.github}
            </ExternalLink>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs leading-4 text-fg/64">
          <code className="break-words">
            <span className="text-accent">$ </span>
            {`npx ldunhao@latest add ${pkg}`}
          </code>
          <Chip tone="accent" className="px-2 py-0.5 text-[11px]">
            {t.common.cliSoon}
          </Chip>
        </div>
      </div>
    </div>
  )
}

export function FileDrawer({ item, onClose }: FileDrawerProps) {
  const pkgItem = item?.package
    ? (item as SetupItem & { package: PackageId })
    : null

  return (
    <Sheet
      open={pkgItem !== null}
      onOpenChange={(open) => {
        if (!open) {
          onClose()
        }
      }}
    >
      <SheetContent
        side="none"
        aria-describedby={undefined}
        className="inset-x-0 bottom-0 h-[calc(100dvh-24px)] w-full overflow-hidden rounded-t-[16px] border-t border-fg/12 bg-bg/95 backdrop-blur-[20px] lg:inset-x-auto lg:top-0 lg:right-0 lg:bottom-0 lg:h-full lg:w-[640px] lg:rounded-none lg:border-t-0 lg:border-l"
      >
        {pkgItem && (
          <FileDrawerBody key={pkgItem.id} item={pkgItem} onClose={onClose} />
        )}
      </SheetContent>
    </Sheet>
  )
}
