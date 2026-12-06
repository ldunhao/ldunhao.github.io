import { describe, expect, it } from 'vitest'

const files = import.meta.glob('/src/**/*.{ts,tsx,css}', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>

const ALLOWED_TOKEN_LINES = new Set([
  '--color-bg: #09090B;',
  '--color-fg: #F4F4F5;',
  '--color-primary: #311668;',
  '--color-accent: #A78BFA;',
])

const FORBIDDEN_PATTERNS: { name: string; regex: RegExp }[] = [
  { name: 'hex color', regex: /#[0-9a-fA-F]{3,8}\b/ },
  { name: 'rgb/rgba color', regex: /\brgba?\s*\(/i },
  { name: 'hsl/hsla color', regex: /\bhsla?\s*\(/i },
  { name: 'oklch color', regex: /\boklch\s*\(/i },
  { name: 'oklab color', regex: /\boklab\s*\(/i },
  {
    name: 'white/black tailwind class',
    regex:
      /\b(?:bg|text|border|ring|fill|stroke|from|via|to|shadow|outline)-(?:white|black)\b/,
  },
]

describe('palette guard (T52)', () => {
  it('uses only the 4 Paper color tokens across src/**', () => {
    const violations: string[] = []

    for (const [filePath, content] of Object.entries(files)) {
      if (filePath.includes('.test.') || filePath.startsWith('/src/test/')) {
        continue
      }

      const lines = content.split(/\r?\n/)
      lines.forEach((line, index) => {
        const trimmed = line.trim()
        if (
          filePath === '/src/styles/index.css' &&
          ALLOWED_TOKEN_LINES.has(trimmed)
        ) {
          return
        }

        for (const { name, regex } of FORBIDDEN_PATTERNS) {
          if (regex.test(line)) {
            violations.push(`${filePath}:${index + 1} (${name}): ${trimmed}`)
          }
        }
      })
    }

    expect(violations).toEqual([])
  })
})
