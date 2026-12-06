import { describe, expect, it } from 'vitest'
import type { TerminalLine } from '@/data/terminal'
import { sliceLines, totalChars } from './typing'

function flatten(lines: TerminalLine[]): string {
  return lines.map((line) => line.map((seg) => seg.text).join('')).join('|')
}

describe('typing helpers (T24)', () => {
  const sample: TerminalLine[] = [
    [{ text: 'ab', tone: 'command' }],
    [
      { text: 'cd', tone: 'key' },
      { text: 'e', tone: 'string' },
    ],
  ]

  it('computes totalChars and slices across segments and lines', () => {
    expect(totalChars(sample)).toBe(5)
    expect(flatten(sliceLines(sample, -1))).toBe('|')
    expect(flatten(sliceLines(sample, 0))).toBe('|')
    expect(flatten(sliceLines(sample, 1))).toBe('a|')
    expect(flatten(sliceLines(sample, 3))).toBe('ab|c')
    expect(flatten(sliceLines(sample, 5))).toBe('ab|cde')
    expect(flatten(sliceLines(sample, 99))).toBe('ab|cde')
  })
})
