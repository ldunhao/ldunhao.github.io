import { act, fireEvent, render, screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router'
import { describe, expect, it, vi } from 'vitest'
import { setupItems } from '@/data/setup'
import { LanguageProvider } from '@/i18n/LanguageProvider'
import { toNumberedLines } from '@/lib/lines'
import * as packageFiles from '@/lib/packageFiles'
import { SetupPage } from '@/pages/SetupPage'
import { FileDrawer } from './FileDrawer'

function renderSetupPage() {
  return render(
    <LanguageProvider>
      <MemoryRouter initialEntries={['/setup']}>
        <SetupPage />
      </MemoryRouter>
    </LanguageProvider>,
  )
}

describe('FileDrawer (T42–T46, T48 drawer, T49)', () => {
  it('opens Orca drawer from both desktop and mobile buttons with 25 files and line 01 (T42)', async () => {
    const user = userEvent.setup()
    const { unmount } = renderSetupPage()

    await user.click(screen.getByRole('button', { name: 'Ver / Copiar arquivo' }))
    const dialog = screen.getByRole('dialog')
    expect(within(dialog).getByText('Orca Bots')).toBeInTheDocument()
    expect(within(dialog).getByText('25 arquivos no pacote')).toBeInTheDocument()

    const options = within(dialog).getAllByRole('option')
    expect(options).toHaveLength(25)
    expect(
      within(dialog).getByRole('option', { name: 'skills/dev-flow/SKILL.md' }),
    ).toHaveAttribute('aria-selected', 'true')
    expect(within(dialog).getByText('Destino:')).toBeInTheDocument()
    expect(
      within(dialog).getByText(
        '~/Templates/orca-dev-flow-bots/skills/dev-flow/SKILL.md',
      ),
    ).toBeInTheDocument()

    const codeView = within(dialog).getByTestId('drawer-code-view')
    await waitFor(() => {
      expect(codeView.textContent).toContain('01')
      expect(codeView.textContent).toContain('name: dev-flow')
    })
    unmount()

    renderSetupPage()
    await user.click(screen.getByRole('button', { name: 'Ver arquivo' }))
    expect(screen.getByRole('dialog')).toBeInTheDocument()
    expect(
      within(screen.getByRole('dialog')).getByText('25 arquivos no pacote'),
    ).toBeInTheDocument()
  })

  it('opens dev-flow drawer with 10 files (T43)', async () => {
    const user = userEvent.setup()
    renderSetupPage()

    await user.click(
      screen.getByRole('button', { name: 'Ver / Copiar arquivo →' }),
    )
    const dialog = screen.getByRole('dialog')
    expect(within(dialog).getByText('10 arquivos no pacote')).toBeInTheDocument()
    expect(within(dialog).getAllByRole('option')).toHaveLength(10)
  })

  it('switches file to install.sh and copies path and exact raw content (T44, T45)', async () => {
    const user = userEvent.setup()
    const writeText = vi.fn().mockResolvedValue(undefined)
    Object.defineProperty(navigator, 'clipboard', {
      value: { writeText },
      configurable: true,
    })

    const installFile = packageFiles
      .filesFor('orca-dev-flow-bots')
      .find((f) => f.path === 'install.sh')!
    const expectedRaw = await installFile.load()

    renderSetupPage()
    await user.click(screen.getByRole('button', { name: 'Ver / Copiar arquivo' }))
    const dialog = screen.getByRole('dialog')

    await user.click(within(dialog).getByRole('option', { name: 'install.sh' }))
    expect(
      within(dialog).getByText('~/Templates/orca-dev-flow-bots/install.sh'),
    ).toBeInTheDocument()

    const copyContentBtn = within(dialog).getByRole('button', {
      name: 'Copiar conteúdo do arquivo',
    })
    await waitFor(() => {
      expect(copyContentBtn).toBeEnabled()
    })
    const codeView = within(dialog).getByTestId('drawer-code-view')
    const expectedLines = toNumberedLines(expectedRaw)
    const renderedSpans = Array.from(codeView.querySelectorAll('pre span')).map(
      (el) => el.textContent ?? '',
    )
    expect(renderedSpans).toHaveLength(expectedLines.length * 2)
    expectedLines.forEach((line, index) => {
      expect(renderedSpans[index * 2]).toBe(line.n)
      expect(renderedSpans[index * 2 + 1]).toBe(line.text || ' ')
    })

    await act(async () => {
      fireEvent.click(within(dialog).getByRole('button', { name: 'Copiar path' }))
      await Promise.resolve()
    })
    expect(writeText).toHaveBeenLastCalledWith(
      '~/Templates/orca-dev-flow-bots/install.sh',
    )

    await act(async () => {
      fireEvent.click(copyContentBtn)
      await Promise.resolve()
    })
    expect(writeText).toHaveBeenLastCalledWith(expectedRaw)
    expect(copyContentBtn).toHaveTextContent('Copiado ✓')

    await user.click(within(dialog).getByRole('option', { name: 'README.md' }))
    expect(
      within(dialog).getByRole('button', {
        name: 'Copiar conteúdo do arquivo',
      }),
    ).toHaveTextContent('Copiar conteúdo do arquivo')
  })

  it('resets selected path immediately when switching from Orca to dev-flow (T44b)', async () => {
    const user = userEvent.setup()
    renderSetupPage()

    await user.click(screen.getByRole('button', { name: 'Ver / Copiar arquivo' }))
    let dialog = screen.getByRole('dialog')
    await user.click(within(dialog).getByRole('option', { name: 'install.sh' }))
    expect(
      within(dialog).getByText('~/Templates/orca-dev-flow-bots/install.sh'),
    ).toBeInTheDocument()

    await user.click(within(dialog).getByRole('button', { name: 'Fechar' }))
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()

    await user.click(
      screen.getByRole('button', { name: 'Ver / Copiar arquivo →' }),
    )
    dialog = screen.getByRole('dialog')
    expect(
      within(dialog).getByText(
        '~/Templates/orca-dev-flow-bots/skills/dev-flow/SKILL.md',
      ),
    ).toBeInTheDocument()
    expect(
      within(dialog).queryByText('~/Templates/orca-dev-flow-bots/install.sh'),
    ).not.toBeInTheDocument()
  })

  it('handles file load rejection gracefully without crashing (T44c)', async () => {
    vi.spyOn(packageFiles, 'filesFor').mockReturnValue([
      {
        path: 'skills/dev-flow/SKILL.md',
        load: () => Promise.reject(new Error('network failure')),
      },
    ])

    const orcaItem = setupItems[0]
    render(
      <LanguageProvider>
        <FileDrawer item={orcaItem} onClose={() => {}} />
      </LanguageProvider>,
    )

    const dialog = screen.getByRole('dialog')
    await waitFor(() => {
      expect(
        within(dialog).getByRole('button', {
          name: 'Copiar conteúdo do arquivo',
        }),
      ).toBeDisabled()
    })
    expect(within(dialog).getByTestId('drawer-code-view')).toBeEmptyDOMElement()
  })

  it('closes on Esc, close button, and overlay click (T46)', async () => {
    const user = userEvent.setup()
    renderSetupPage()

    await user.click(screen.getByRole('button', { name: 'Ver / Copiar arquivo' }))
    expect(screen.getByRole('dialog')).toBeInTheDocument()
    await user.keyboard('{Escape}')
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Ver / Copiar arquivo' }))
    await user.click(
      within(screen.getByRole('dialog')).getByRole('button', { name: 'Fechar' }),
    )
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Ver / Copiar arquivo' }))
    const overlay = document.querySelector('[data-slot="sheet-overlay"]')!
    fireEvent.pointerDown(overlay)
    fireEvent.click(overlay)
    await waitFor(() => {
      expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    })
  })

  it('hides GitHub ↗ by default and shows it for both packages when flag is true (T48)', async () => {
    const { unmount } = render(
      <LanguageProvider>
        <FileDrawer item={setupItems[0]} onClose={() => {}} />
      </LanguageProvider>,
    )
    expect(
      screen.queryByRole('link', { name: 'GitHub ↗' }),
    ).not.toBeInTheDocument()
    unmount()

    vi.resetModules()
    vi.doMock('@/config/site', () => ({
      siteConfig: { showGithubRepoLinks: true },
    }))
    const [{ LanguageProvider: FreshLanguageProvider }, { FileDrawer: FlagDrawer }] =
      await Promise.all([
        import('@/i18n/LanguageProvider'),
        import('./FileDrawer'),
      ])

    for (const item of [setupItems[0], setupItems[1]]) {
      const rendered = render(
        <FreshLanguageProvider>
          <FlagDrawer item={item} onClose={() => {}} />
        </FreshLanguageProvider>,
      )
      const ghLink = screen.getByRole('link', { name: 'GitHub ↗' })
      expect(ghLink).toHaveAttribute(
        'href',
        'https://github.com/ldunhao/orca-dev-flow-bots',
      )
      rendered.unmount()
    }

    vi.doUnmock('@/config/site')
    vi.resetModules()
  })

  it('renders drawer labels in EN (T49)', async () => {
    localStorage.setItem('ld.lang', 'en')
    render(
      <LanguageProvider>
        <FileDrawer item={setupItems[0]} onClose={() => {}} />
      </LanguageProvider>,
    )

    const dialog = screen.getByRole('dialog')
    expect(within(dialog).getByText('25 files in the package')).toBeInTheDocument()
    expect(within(dialog).getByText('Destination:')).toBeInTheDocument()
    expect(
      within(dialog).getByRole('button', { name: 'Copy path' }),
    ).toBeInTheDocument()
    expect(
      within(dialog).getByRole('button', { name: 'Copy file contents' }),
    ).toBeInTheDocument()
  })
})
