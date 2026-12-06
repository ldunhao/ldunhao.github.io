import { act, fireEvent, render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router'
import { describe, expect, it, vi } from 'vitest'
import { LanguageProvider } from '@/i18n/LanguageProvider'
import { AppRoutes } from '@/routes'

function renderSetup() {
  return render(
    <LanguageProvider>
      <MemoryRouter initialEntries={['/setup']}>
        <AppRoutes />
      </MemoryRouter>
    </LanguageProvider>,
  )
}

describe('SetupPage (T14, T21, T27–T31, T38, T50)', () => {
  it('shows computed filter counts in PT and EN (T27)', async () => {
    const user = userEvent.setup()
    renderSetup()

    expect(
      screen.getByRole('button', { name: 'Todos (3)' }),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('button', { name: 'Orca Bots (1)' }),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('button', { name: 'Skills (2)' }),
    ).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'EN' }))
    expect(screen.getByRole('button', { name: 'All (3)' })).toBeInTheDocument()
    expect(
      screen.getByRole('button', { name: 'Orca Bots (1)' }),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('button', { name: 'Skills (2)' }),
    ).toBeInTheDocument()
  })

  it('filters visible items by chip (T28)', async () => {
    const user = userEvent.setup()
    renderSetup()

    await user.click(screen.getByRole('button', { name: 'Skills (2)' }))
    expect(
      screen.queryByRole('heading', { name: 'orca-dev-flow-bots' }),
    ).not.toBeInTheDocument()
    expect(
      screen.getByRole('heading', { name: 'dev-flow' }),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('heading', { name: 'backend-patterns' }),
    ).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Orca Bots (1)' }))
    expect(
      screen.getByRole('heading', { name: 'orca-dev-flow-bots' }),
    ).toBeInTheDocument()
    expect(
      screen.queryByRole('heading', { name: 'CATÁLOGO DE SKILLS' }),
    ).not.toBeInTheDocument()
  })

  it('searches across name, description, tags and combines with chip + clear search (T29–T31)', async () => {
    const user = userEvent.setup()
    renderSetup()

    const search = screen.getByRole('searchbox')
    await user.type(search, 'PROTOCOLO')
    expect(
      screen.getByRole('heading', { name: 'dev-flow' }),
    ).toBeInTheDocument()
    expect(
      screen.queryByRole('heading', { name: 'orca-dev-flow-bots' }),
    ).not.toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Orca Bots (1)' }))
    expect(
      screen.getByText('Nenhum item encontrado para “PROTOCOLO”.'),
    ).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Todos (3)' }))
    await user.clear(search)
    await user.type(search, 'xyz')
    expect(
      screen.getByText('Nenhum item encontrado para “xyz”.'),
    ).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Limpar busca' }))
    expect(search).toHaveValue('')
    expect(
      screen.getByRole('heading', { name: 'orca-dev-flow-bots' }),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('heading', { name: 'dev-flow' }),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('heading', { name: 'backend-patterns' }),
    ).toBeInTheDocument()
  })

  it('renders backend-patterns as Em breve without select, drawer, path or npx (T38)', () => {
    renderSetup()

    const heading = screen.getByRole('heading', { name: 'backend-patterns' })
    const card = heading.closest('article')!
    expect(within(card).getByText('Em breve')).toBeInTheDocument()
    expect(within(card).queryByRole('checkbox')).not.toBeInTheDocument()
    expect(
      within(card).queryByRole('button', { name: /Ver \/ Copiar arquivo/ }),
    ).not.toBeInTheDocument()
    expect(within(card).queryByText(/npx/)).not.toBeInTheDocument()
  })

  it('copies hero, Orca and dev-flow npx commands without $ prefix (T21)', async () => {
    const writeText = vi.fn().mockResolvedValue(undefined)
    Object.defineProperty(navigator, 'clipboard', {
      value: { writeText },
      configurable: true,
    })

    renderSetup()

    await act(async () => {
      fireEvent.click(screen.getByRole('button', { name: 'Copiar comando' }))
      await Promise.resolve()
    })
    expect(writeText).toHaveBeenLastCalledWith('npx ldunhao@latest init')

    await act(async () => {
      fireEvent.click(screen.getByRole('button', { name: 'Copiar npx' }))
      await Promise.resolve()
    })
    expect(writeText).toHaveBeenLastCalledWith(
      'npx ldunhao@latest add orca-dev-flow-bots',
    )

    const devFlowCard = screen
      .getByRole('heading', { name: 'dev-flow' })
      .closest('article')!
    await act(async () => {
      fireEvent.click(within(devFlowCard).getByRole('button', { name: 'Copiar' }))
      await Promise.resolve()
    })
    expect(writeText).toHaveBeenLastCalledWith('npx ldunhao@latest add dev-flow')
  })

  it('navigates back to Home via breadcrumb and footer link and computes footer year (T14, T50)', async () => {
    vi.useFakeTimers()
    vi.setSystemTime(new Date('2031-03-01T12:00:00Z'))
    const { unmount } = renderSetup()
    expect(screen.getByText('© 2031 Lucas Dunhão')).toBeInTheDocument()
    unmount()
    vi.useRealTimers()

    const user = userEvent.setup()
    const first = renderSetup()
    await user.click(screen.getByRole('link', { name: 'Home' }))
    expect(
      screen.getByRole('heading', { name: 'Lucas Dunhão' }),
    ).toBeInTheDocument()
    first.unmount()

    renderSetup()
    await user.click(screen.getByRole('link', { name: '← Voltar para Home' }))
    expect(
      screen.getByRole('heading', { name: 'Lucas Dunhão' }),
    ).toBeInTheDocument()
  })

  it('manages multi-select bundle order, deselect, clear, copy and no persistence (T33–T37, T39)', async () => {
    const user = userEvent.setup()
    const writeText = vi.fn().mockResolvedValue(undefined)
    Object.defineProperty(navigator, 'clipboard', {
      value: { writeText },
      configurable: true,
    })

    const { unmount } = renderSetup()

    expect(
      screen.queryByRole('button', { name: 'Copiar bundle' }),
    ).not.toBeInTheDocument()

    const devFlowCheckbox = screen.getByRole('checkbox', {
      name: 'Selecionar dev-flow para o bundle',
    })
    const orcaCheckbox = screen.getByRole('checkbox', {
      name: 'Selecionar orca-dev-flow-bots para o bundle',
    })

    await user.click(devFlowCheckbox)
    await user.click(orcaCheckbox)

    expect(devFlowCheckbox).toHaveAttribute('aria-checked', 'true')
    expect(orcaCheckbox).toHaveAttribute('aria-checked', 'true')
    expect(screen.getByText('2 selecionado(s)')).toBeInTheDocument()
    const devFlowCard = screen
      .getByRole('heading', { name: 'dev-flow' })
      .closest('article')!
    expect(
      within(devFlowCard).getByText('Selecionado no bundle'),
    ).toBeInTheDocument()
    expect(
      screen.getByTitle('$ npx ldunhao@latest add dev-flow orca-dev-flow-bots'),
    ).toBeInTheDocument()

    await user.click(devFlowCheckbox)
    expect(
      screen.getByTitle('$ npx ldunhao@latest add orca-dev-flow-bots'),
    ).toBeInTheDocument()
    await user.click(orcaCheckbox)
    expect(
      screen.queryByRole('button', { name: 'Copiar bundle' }),
    ).not.toBeInTheDocument()

    await user.click(orcaCheckbox)
    await user.click(devFlowCheckbox)
    const copyBundleButton = screen.getByRole('button', {
      name: 'Copiar bundle',
    })
    await act(async () => {
      fireEvent.click(copyBundleButton)
      await Promise.resolve()
    })
    expect(writeText).toHaveBeenLastCalledWith(
      'npx ldunhao@latest add orca-dev-flow-bots dev-flow',
    )
    expect(copyBundleButton).toHaveTextContent('Copiado ✓')

    await user.click(screen.getByRole('button', { name: 'Limpar' }))
    expect(
      screen.queryByRole('button', { name: 'Copiar bundle' }),
    ).not.toBeInTheDocument()
    expect(devFlowCheckbox).toHaveAttribute('aria-checked', 'false')
    expect(orcaCheckbox).toHaveAttribute('aria-checked', 'false')

    await user.click(devFlowCheckbox)
    unmount()

    renderSetup()
    expect(
      screen.queryByRole('button', { name: 'Copiar bundle' }),
    ).not.toBeInTheDocument()
    const storedKeys = Object.keys(localStorage).filter((k) => k !== 'ld.lang')
    expect(storedKeys).toEqual([])
  })
})
