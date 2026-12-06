import { useMemo } from 'react'
import { useReducedMotion } from 'motion/react'
import { Chip } from '@/components/common/Chip'
import { TerminalCard } from '@/components/common/TerminalCard'
import {
  buildHeroTerminal,
  HERO_TERMINAL_NPX_LINE_INDEX,
  HERO_TERMINAL_STATUS,
  HERO_TERMINAL_TITLE,
  type Tone,
} from '@/data/terminal'
import { useTypedCount } from '@/hooks/useTypedCount'
import { useT } from '@/i18n/useT'
import { sliceLines, totalChars } from '@/lib/typing'
import { cn } from '@/lib/utils'

const toneClass: Record<Tone, string> = {
  prompt: 'text-accent',
  command: 'text-fg',
  key: 'text-accent',
  string: 'text-fg/88',
  punct: 'text-fg/48',
  muted: 'text-fg/56',
  accent: 'text-accent',
}

export function HeroTerminal() {
  const { t, lang } = useT()
  const reduced = Boolean(useReducedMotion())
  const lines = useMemo(() => buildHeroTerminal(t), [t])
  const total = useMemo(() => totalChars(lines), [lines])
  const typedCount = useTypedCount(total, {
    enabled: !reduced,
    resetKey: lang,
  })
  const sliced = useMemo(() => sliceLines(lines, typedCount), [lines, typedCount])
  const isTyping = !reduced && typedCount > 0 && typedCount < total

  const fullText = useMemo(
    () => lines.map((line) => line.map((seg) => seg.text).join('')).join('\n'),
    [lines],
  )

  const lineBounds = useMemo(() => {
    const bounds: { start: number; end: number }[] = []
    let cursor = 0
    for (const line of lines) {
      const length = line.reduce((sum, seg) => sum + seg.text.length, 0)
      bounds.push({ start: cursor, end: cursor + length })
      cursor += length
    }
    return bounds
  }, [lines])

  return (
    <TerminalCard
      title={HERO_TERMINAL_TITLE}
      status={
        <span className="font-mono text-xs leading-4 font-medium text-accent">
          {HERO_TERMINAL_STATUS}
        </span>
      }
      className="w-full"
    >
      <pre className="sr-only" data-testid="hero-terminal-sr">
        {fullText}
      </pre>
      <div
        aria-hidden="true"
        data-testid="hero-terminal-typed"
        className="flex flex-col gap-1.5 overflow-x-auto"
      >
        {lines.map((line, lineIndex) => {
          const typedLine = sliced[lineIndex]
          const { start, end } = lineBounds[lineIndex]
          const showCursorOnLine =
            isTyping && typedCount > start && typedCount <= end
          const isNpxLine = lineIndex === HERO_TERMINAL_NPX_LINE_INDEX

          return (
            <div
              key={lineIndex}
              className="flex flex-wrap items-center gap-x-2 whitespace-pre"
            >
              <span>
                {line.map((seg, segIndex) => {
                  const visible = typedLine[segIndex].text
                  const rest = seg.text.slice(visible.length)
                  const isCursorHere =
                    showCursorOnLine &&
                    rest.length > 0 &&
                    line
                      .slice(0, segIndex)
                      .every((prev, i) => typedLine[i].text.length === prev.text.length)

                  return (
                    <span key={segIndex} className={toneClass[seg.tone]}>
                      {visible}
                      {isCursorHere && (
                        <span
                          aria-hidden="true"
                          className="inline-block w-0 overflow-visible text-accent"
                        >
                          ▍
                        </span>
                      )}
                      {rest.length > 0 && (
                        <span className="invisible">{rest}</span>
                      )}
                    </span>
                  )
                })}
                {showCursorOnLine && typedCount === end && (
                  <span
                    aria-hidden="true"
                    className="inline-block w-0 overflow-visible text-accent"
                  >
                    ▍
                  </span>
                )}
              </span>
              {isNpxLine && (
                <Chip
                  tone="accent"
                  className={cn(
                    'px-2 py-0.5 text-[11px]',
                    !reduced && typedCount < end && 'invisible',
                  )}
                >
                  {t.common.cliSoon}
                </Chip>
              )}
            </div>
          )
        })}
      </div>
    </TerminalCard>
  )
}
