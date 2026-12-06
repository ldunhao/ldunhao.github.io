import { act, render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { LanguageProvider } from '@/i18n/LanguageProvider'
import { setReducedMotion } from '@/test/media'
import { RotatingBadge } from './RotatingBadge'

describe('RotatingBadge (T22, T23 badge)', () => {
  it('rotates through all 5 competencies and wraps around (T22)', async () => {
    vi.useFakeTimers()
    render(
      <LanguageProvider>
        <RotatingBadge />
      </LanguageProvider>,
    )

    const slot = screen.getByTestId('rotating-competency')
    expect(slot).toHaveTextContent('Backend & APIs')

    const expected = [
      'Cloud & AWS',
      'Event-Driven Systems',
      'RAG & LLMs',
      'AI Workflows',
      'Backend & APIs',
    ]

    for (const next of expected) {
      await act(async () => {
        vi.advanceTimersByTime(2600)
      })
      await act(async () => {
        vi.advanceTimersByTime(350)
      })
      expect(slot).toHaveTextContent(next)
    }
  })

  it('stays static on AI Workflows under reduced motion (T23 badge)', () => {
    vi.useFakeTimers()
    setReducedMotion(true)

    render(
      <LanguageProvider>
        <RotatingBadge />
      </LanguageProvider>,
    )

    const slot = screen.getByTestId('rotating-competency')
    expect(slot).toHaveTextContent('AI Workflows')

    act(() => {
      vi.advanceTimersByTime(10_000)
    })
    expect(slot).toHaveTextContent('AI Workflows')
  })
})
