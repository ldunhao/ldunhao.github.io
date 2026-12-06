import { Fragment } from 'react'
import { useT } from '@/i18n/useT'

export function PipelineDiagram() {
  const { t } = useT()

  const nodes = [
    { kind: 'bot' as const, title: 'orchestrator', sub: t.setup.pipeline.orchestrator },
    { kind: 'bot' as const, title: 'scout', sub: t.setup.pipeline.scout },
    { kind: 'gate' as const, title: 'GATE 1' },
    { kind: 'bot' as const, title: 'planner ⇄ plan-reviewer', sub: t.setup.pipeline.planner },
    { kind: 'gate' as const, title: 'GATE 2' },
    { kind: 'bot' as const, title: 'coder ⇄ code-reviewer', sub: t.setup.pipeline.coder },
    { kind: 'gate' as const, title: 'GATE 3' },
  ]

  return (
    <div className="grid grid-cols-2 gap-2.5 rounded-md border border-fg/10 bg-bg/60 p-4 lg:flex lg:items-center lg:justify-between lg:gap-2">
      {nodes.map((node, index) => (
        <Fragment key={node.title}>
          {index > 0 && (
            <span
              aria-hidden="true"
              className="hidden shrink-0 font-mono text-xs text-fg/32 lg:inline"
            >
              →
            </span>
          )}
          {node.kind === 'gate' ? (
            <div className="flex items-center justify-center rounded-sm border border-accent/32 bg-primary/45 px-2.5 py-2 text-center font-mono text-[11px] leading-4 font-semibold tracking-wide text-accent">
              {node.title}
            </div>
          ) : (
            <div className="flex min-w-0 flex-col gap-0.5 rounded-sm border border-fg/10 bg-fg/4 px-3 py-2">
              <span className="font-mono text-xs leading-4 font-medium text-fg">
                {node.title}
              </span>
              <span className="font-mono text-[11px] leading-4 text-fg/56">
                {node.sub}
              </span>
            </div>
          )}
        </Fragment>
      ))}
    </div>
  )
}
