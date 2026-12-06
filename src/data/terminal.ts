import type { Dictionary } from '@/i18n/pt'

export type Tone =
  | 'prompt'
  | 'command'
  | 'key'
  | 'string'
  | 'punct'
  | 'muted'
  | 'accent'

export interface Segment {
  text: string
  tone: Tone
}

export type TerminalLine = Segment[]

export const HERO_TERMINAL_TITLE = '~/lucas-dunhao — zsh'
export const HERO_TERMINAL_STATUS = 'ready'
export const HERO_TERMINAL_NPX_LINE_INDEX = 6

export function buildHeroTerminal(t: Dictionary): TerminalLine[] {
  return [
    [
      { text: '$ ', tone: 'accent' },
      { text: 'cat profile.json', tone: 'command' },
    ],
    [{ text: '{', tone: 'punct' }],
    [
      { text: '  ', tone: 'punct' },
      { text: '"role"', tone: 'key' },
      { text: ': ', tone: 'punct' },
      { text: `"${t.home.terminal.role}"`, tone: 'string' },
      { text: ',', tone: 'punct' },
    ],
    [
      { text: '  ', tone: 'punct' },
      { text: '"core"', tone: 'key' },
      { text: ': [', tone: 'punct' },
      { text: '"Java"', tone: 'string' },
      { text: ', ', tone: 'punct' },
      { text: '"AWS"', tone: 'string' },
      { text: ', ', tone: 'punct' },
      { text: '"Kafka"', tone: 'string' },
      { text: ', ', tone: 'punct' },
      { text: '"RAG"', tone: 'string' },
      { text: '],', tone: 'punct' },
    ],
    [
      { text: '  ', tone: 'punct' },
      { text: '"agents"', tone: 'key' },
      { text: ': ', tone: 'punct' },
      { text: '"orca-dev-flow-bots"', tone: 'string' },
    ],
    [{ text: '}', tone: 'punct' }],
    [
      { text: '$ ', tone: 'accent' },
      { text: 'npx ldunhao@latest init', tone: 'command' },
    ],
    [{ text: t.home.terminal.npxNote, tone: 'muted' }],
  ]
}
