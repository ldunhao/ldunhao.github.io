import { act, fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { LanguageToggle } from '@/components/layout/LanguageToggle'
import { LanguageProvider } from '@/i18n/LanguageProvider'
import { setReducedMotion } from '@/test/media'
import { HeroTerminal } from './HeroTerminal'

function visibleTypedText(container: HTMLElement): string {
  const clone = container.cloneNode(true) as HTMLElement
  clone.querySelectorAll('.invisible, [aria-hidden="true"]').forEach((node) => {
    node.remove()
  })
  return clone.textContent ?? ''
}

describe('HeroTerminal (T23 terminal, T25)', () => {
  it('types lines over time, keeps sr-only full text, and restarts on language switch (T25)', () => {
    vi.useFakeTimers()
    render(
      <LanguageProvider>
        <LanguageToggle />
        <HeroTerminal />
      </LanguageProvider>,
    )

    const sr = screen.getByTestId('hero-terminal-sr')
    const typed = screen.getByTestId('hero-terminal-typed')

    expect(sr.textContent).toContain('"role": "Engenheiro de Software",')
    expect(visibleTypedText(typed)).not.toContain('cat profile.json')
    expect(screen.getByText('CLI em breve')).toHaveClass('invisible')

    act(() => {
      vi.runAllTimers()
    })
    expect(visibleTypedText(typed)).toContain('"role": "Engenheiro de Software",')
    expect(visibleTypedText(typed)).toContain('↳ 6 bots Orca · agent skills')
    expect(screen.getByText('CLI em breve')).not.toHaveClass('invisible')

    act(() => {
      fireEvent.click(screen.getByRole('button', { name: 'EN' }))
    })
    expect(visibleTypedText(typed)).not.toContain('Software Engineer')

    act(() => {
      vi.runAllTimers()
    })
    expect(visibleTypedText(typed)).toContain('"role": "Software Engineer",')
    expect(visibleTypedText(typed)).toContain('↳ 6 Orca bots · agent skills')
  })

  it('shows all lines immediately on first render under reduced motion (T23 terminal)', () => {
    setReducedMotion(true)
    render(
      <LanguageProvider>
        <HeroTerminal />
      </LanguageProvider>,
    )

    const typed = screen.getByTestId('hero-terminal-typed')
    expect(visibleTypedText(typed)).toContain('"role": "Engenheiro de Software",')
    expect(visibleTypedText(typed)).toContain('↳ 6 bots Orca · agent skills')
  })
})
