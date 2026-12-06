import { useT } from '@/i18n/useT'
import type { PackageFile } from '@/lib/packageFiles'
import { cn } from '@/lib/utils'

interface FileListProps {
  files: readonly PackageFile[]
  selectedPath: string
  onSelect: (path: string) => void
}

export function FileList({ files, selectedPath, onSelect }: FileListProps) {
  const { t } = useT()

  return (
    <div
      role="listbox"
      aria-label={t.a11y.packageFiles}
      className="flex max-h-[30vh] flex-col gap-1 overflow-y-auto border-b border-fg/10 bg-bg/50 px-4 py-3"
    >
      {files.map((file) => {
        const selected = file.path === selectedPath
        return (
          <button
            key={file.path}
            type="button"
            role="option"
            aria-selected={selected}
            onClick={() => onSelect(file.path)}
            className={cn(
              'w-full cursor-pointer rounded-sm border px-3 py-1.5 text-left font-mono text-xs leading-5 break-all',
              selected
                ? 'border-accent/44 bg-primary/55 text-accent'
                : 'border-fg/0 bg-fg/0 text-fg/68 hover:border-fg/10 hover:bg-fg/4 hover:text-fg',
            )}
          >
            {file.path}
          </button>
        )
      })}
    </div>
  )
}
