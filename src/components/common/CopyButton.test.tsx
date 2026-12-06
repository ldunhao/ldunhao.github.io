import { act, fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { LanguageProvider } from '@/i18n/LanguageProvider'
import { CopyButton } from './CopyButton'

describe('CopyButton (T16–T17)', () => {
  it('copies text, shows Copiado ✓ for 2s, and renders no toast (T16)', async () => {
    vi.useFakeTimers()
    const writeText = vi.fn().mockResolvedValue(undefined)
    Object.defineProperty(navigator, 'clipboard', {
      value: { writeText },
      configurable: true,
    })

    render(
      <LanguageProvider>
        <CopyButton text="abc" label="Copiar" />
      </LanguageProvider>,
    )

    const button = screen.getByRole('button', { name: 'Copiar' })
    await act(async () => {
      fireEvent.click(button)
      await Promise.resolve()
    })

    expect(writeText).toHaveBeenCalledWith('abc')
    expect(button).toHaveTextContent('Copiado ✓')
    expect(screen.queryByRole('status')).not.toBeInTheDocument()
    expect(screen.queryByRole('alert')).not.toBeInTheDocument()

    act(() => {
      vi.advanceTimersByTime(2000)
    })
    expect(button).toHaveTextContent('Copiar')
  })

  it('shows Copied ✓ in EN (T17)', async () => {
    localStorage.setItem('ld.lang', 'en')
    const writeText = vi.fn().mockResolvedValue(undefined)
    Object.defineProperty(navigator, 'clipboard', {
      value: { writeText },
      configurable: true,
    })

    render(
      <LanguageProvider>
        <CopyButton text="abc" label="Copy" />
      </LanguageProvider>,
    )

    const button = screen.getByRole('button', { name: 'Copy' })
    await act(async () => {
      fireEvent.click(button)
      await Promise.resolve()
    })

    expect(button).toHaveTextContent('Copied ✓')
  })
})
