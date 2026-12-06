import type { TerminalLine } from '@/data/terminal'

export function totalChars(lines: TerminalLine[]): number {
  let count = 0
  for (const line of lines) {
    for (const seg of line) {
      count += seg.text.length
    }
  }
  return count
}

export function sliceLines(
  lines: TerminalLine[],
  chars: number,
): TerminalLine[] {
  let remaining = Math.max(0, chars)
  return lines.map((line) =>
    line.map((segment) => {
      if (remaining <= 0) {
        return { ...segment, text: '' }
      }
      if (remaining >= segment.text.length) {
        remaining -= segment.text.length
        return segment
      }
      const sliced = segment.text.slice(0, remaining)
      remaining = 0
      return { ...segment, text: sliced }
    }),
  )
}
