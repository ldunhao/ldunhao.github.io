import { act, fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { LanguageProvider } from '@/i18n/LanguageProvider'
import { BundleBar } from './BundleBar'

describe('BundleBar (T33, T37)', () => {
  it('renders nothing when selection is empty (T33)', () => {
    const { container } = render(
      <LanguageProvider>
        <BundleBar selection={[]} onClear={() => {}} />
      </LanguageProvider>,
    )
    expect(container).toBeEmptyDOMElement()
  })

  it('copies the bundle command without $ prefix and shows Copiado ✓ (T37)', async () => {
    const writeText = vi.fn().mockResolvedValue(undefined)
    Object.defineProperty(navigator, 'clipboard', {
      value: { writeText },
      configurable: true,
    })
    const onClear = vi.fn()

    render(
      <LanguageProvider>
        <BundleBar
          selection={['orca-dev-flow-bots', 'dev-flow']}
          onClear={onClear}
        />
      </LanguageProvider>,
    )

    expect(screen.getByText('2 selecionado(s)')).toBeInTheDocument()
    const copyButton = screen.getByRole('button', { name: 'Copiar bundle' })
    await act(async () => {
      fireEvent.click(copyButton)
      await Promise.resolve()
    })

    expect(writeText).toHaveBeenCalledWith(
      'npx ldunhao@latest add orca-dev-flow-bots dev-flow',
    )
    expect(copyButton).toHaveTextContent('Copiado ✓')

    fireEvent.click(screen.getByRole('button', { name: 'Limpar' }))
    expect(onClear).toHaveBeenCalledTimes(1)
  })
})
