import { useMemo } from 'react'
import type { FileLoadStatus } from '@/hooks/useFileContent'
import { toNumberedLines } from '@/lib/lines'

interface CodeViewProps {
  status: FileLoadStatus
  content: string
}

export function CodeView({ status, content }: CodeViewProps) {
  const lines = useMemo(
    () => (status === 'ready' ? toNumberedLines(content) : []),
    [content, status],
  )

  return (
    <div
      data-testid="drawer-code-view"
      className="min-h-0 flex-1 overflow-auto bg-bg px-4 py-4"
    >
      {status === 'ready' && (
        <pre className="font-mono text-[13px] leading-tight text-fg/88">
          <div className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-4">
            {lines.map((line) => (
              <div key={line.n} className="contents">
                <span
                  aria-hidden="true"
                  className="text-right text-fg/32 select-none"
                >
                  {line.n}
                </span>
                <span className="whitespace-pre">{line.text || ' '}</span>
              </div>
            ))}
          </div>
        </pre>
      )}
    </div>
  )
}
