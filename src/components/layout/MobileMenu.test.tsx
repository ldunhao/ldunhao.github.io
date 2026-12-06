import { render, screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router'
import { describe, expect, it } from 'vitest'
import { LanguageProvider } from '@/i18n/LanguageProvider'
import { AppRoutes } from '@/routes'

function renderAt(path = '/') {
  return render(
    <LanguageProvider>
      <MemoryRouter initialEntries={[path]}>
        <AppRoutes />
      </MemoryRouter>
    </LanguageProvider>,
  )
}

describe('MobileMenu (T7–T10)', () => {
  it('opens, lists 4 links + PT/EN, and restores focus on Esc and close button (T7)', async () => {
    const user = userEvent.setup()
    renderAt('/')

    const menuButton = screen.getByRole('button', { name: 'Abrir menu' })
    await user.click(menuButton)

    const dialog = screen.getByRole('dialog')
    expect(within(dialog).getByRole('button', { name: 'Sobre' })).toBeInTheDocument()
    expect(within(dialog).getByRole('button', { name: 'Projetos' })).toBeInTheDocument()
    expect(within(dialog).getByRole('button', { name: 'Dev Setup' })).toBeInTheDocument()
    expect(within(dialog).getByRole('button', { name: 'Contato' })).toBeInTheDocument()
    expect(within(dialog).getByRole('button', { name: 'PT' })).toBeInTheDocument()
    expect(within(dialog).getByRole('button', { name: 'EN' })).toBeInTheDocument()

    await user.keyboard('{Escape}')
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    expect(menuButton).toHaveFocus()

    await user.click(menuButton)
    const reopened = screen.getByRole('dialog')
    await user.click(within(reopened).getByRole('button', { name: 'Fechar menu' }))
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    expect(menuButton).toHaveFocus()
  })

  it('closes and scrolls to section, and clears pending action on subsequent Esc (T8)', async () => {
    const user = userEvent.setup()
    renderAt('/')

    const menuButton = screen.getByRole('button', { name: 'Abrir menu' })
    await user.click(menuButton)
    const dialog = screen.getByRole('dialog')
    await user.click(within(dialog).getByRole('button', { name: 'Projetos' }))

    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    const scrollMock = Element.prototype.scrollIntoView as ReturnType<typeof import('vitest').vi.fn>
    await waitFor(
      () => {
        expect(scrollMock).toHaveBeenCalledTimes(1)
      },
      { timeout: 3000 },
    )
    expect(scrollMock.mock.instances[0]).toBe(document.getElementById('projects'))

    scrollMock.mockClear()
    await user.click(menuButton)
    await user.keyboard('{Escape}')
    expect(scrollMock).not.toHaveBeenCalled()
  })

  it('navigates to /setup and closes the dialog (T9)', async () => {
    const user = userEvent.setup()
    renderAt('/')

    await user.click(screen.getByRole('button', { name: 'Abrir menu' }))
    const dialog = screen.getByRole('dialog')
    await user.click(within(dialog).getByRole('button', { name: 'Dev Setup' }))

    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    expect(
      await screen.findByRole(
        'heading',
        { name: 'Dev Setup & Toolkit' },
        { timeout: 3000 },
      ),
    ).toBeInTheDocument()
  })

  it('switches menu links to EN when clicking EN inside dialog (T10)', async () => {
    const user = userEvent.setup()
    renderAt('/')

    await user.click(screen.getByRole('button', { name: 'Abrir menu' }))
    const dialog = screen.getByRole('dialog')
    await user.click(within(dialog).getByRole('button', { name: 'EN' }))

    expect(within(dialog).getByRole('button', { name: 'About' })).toBeInTheDocument()
    expect(within(dialog).getByRole('button', { name: 'Projects' })).toBeInTheDocument()
    expect(within(dialog).getByRole('button', { name: 'Dev Setup' })).toBeInTheDocument()
    expect(within(dialog).getByRole('button', { name: 'Contact' })).toBeInTheDocument()
  })
})
