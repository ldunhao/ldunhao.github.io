import { describe, expect, it } from 'vitest'
import { toNumberedLines } from './lines'

describe('toNumberedLines (T47)', () => {
  it('handles empty string, trailing newline, CRLF, and 3-digit padding', () => {
    expect(toNumberedLines('')).toEqual([])

    expect(toNumberedLines('a\nb\n')).toEqual([
      { n: '01', text: 'a' },
      { n: '02', text: 'b' },
    ])

    expect(toNumberedLines('a\r\nb')).toEqual([
      { n: '01', text: 'a' },
      { n: '02', text: 'b' },
    ])

    const many = Array.from({ length: 120 }, (_, i) => `line ${i + 1}`).join('\n')
    const numbered = toNumberedLines(many)
    expect(numbered).toHaveLength(120)
    expect(numbered[0]).toEqual({ n: '001', text: 'line 1' })
    expect(numbered[119]).toEqual({ n: '120', text: 'line 120' })
  })
})
