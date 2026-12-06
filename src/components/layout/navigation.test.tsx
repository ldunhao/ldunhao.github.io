import { act, render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, useLocation } from 'react-router'
import { describe, expect, it, vi } from 'vitest'
import { LanguageProvider } from '@/i18n/LanguageProvider'
import { AppRoutes } from '@/routes'
import { setReducedMotion } from '@/test/media'

function LocationProbe() {
  const loc = useLocation()
  return (
    <output data-testid="loc">
      {loc.pathname}
      {loc.hash}
    </output>
  )
}

function renderApp(initialEntry = '/') {
  return render(
    <LanguageProvider>
      <MemoryRouter initialEntries={[initialEntry]}>
        <AppRoutes />
        <LocationProbe />
      </MemoryRouter>
    </LanguageProvider>,
  )
}

describe('Navigation and header (T11–T15b, T23 header)', () => {
  it('scrolls once to #contact when clicking Contato on Home (T11)', async () => {
    const user = userEvent.setup()
    renderApp('/')

    const header = screen.getByRole('banner')
    await user.click(within(header).getByRole('button', { name: 'Contato' }))

    const scrollMock = Element.prototype.scrollIntoView as ReturnType<typeof vi.fn>
    expect(scrollMock).toHaveBeenCalledTimes(1)
    expect(scrollMock.mock.instances[0]).toBe(document.getElementById('contact'))
  })

  it('navigates from /setup to /#about and scrolls on rAF (T12)', async () => {
    const rafCallbacks: FrameRequestCallback[] = []
    vi.spyOn(window, 'requestAnimationFrame').mockImplementation((cb) => {
      rafCallbacks.push(cb)
      return rafCallbacks.length
    })
    const user = userEvent.setup()
    renderApp('/setup')

    const header = screen.getByRole('banner')
    await user.click(within(header).getByRole('button', { name: 'Sobre' }))

    expect(screen.getByTestId('loc')).toHaveTextContent('/#about')
    expect(
      screen.getByRole('heading', { name: 'Lucas Dunhão' }),
    ).toBeInTheDocument()

    act(() => {
      rafCallbacks.forEach((cb) => cb(0))
    })
    const scrollMock = Element.prototype.scrollIntoView as ReturnType<typeof vi.fn>
    expect(scrollMock).toHaveBeenCalledTimes(1)
    expect(scrollMock.mock.instances[0]).toBe(document.getElementById('about'))
  })

  it('scrolls on direct load with hash and cancels rAF on unmount (T12b)', () => {
    const rafCallbacks = new Map<number, FrameRequestCallback>()
    let nextId = 1
    vi.spyOn(window, 'requestAnimationFrame').mockImplementation((cb) => {
      const id = nextId++
      rafCallbacks.set(id, cb)
      return id
    })
    vi.spyOn(window, 'cancelAnimationFrame').mockImplementation((id) => {
      rafCallbacks.delete(id)
    })

    const { unmount } = renderApp('/#contact')
    act(() => {
      rafCallbacks.forEach((cb) => cb(0))
    })
    const scrollMock = Element.prototype.scrollIntoView as ReturnType<typeof vi.fn>
    expect(scrollMock).toHaveBeenCalledTimes(1)
    expect(scrollMock.mock.instances[0]).toBe(document.getElementById('contact'))
    unmount()

    scrollMock.mockClear()
    rafCallbacks.clear()
    const second = renderApp('/#contact')
    second.unmount()
    expect(rafCallbacks.size).toBe(0)
    expect(scrollMock).not.toHaveBeenCalled()
  })

  it('shows GitHub icon link, active Dev Setup pill on /setup, and single logo/toggle (T12c)', () => {
    const { unmount } = renderApp('/setup')
    const headerSetup = screen.getByRole('banner')

    const ghLink = within(headerSetup).getByRole('link', {
      name: 'Perfil do GitHub de Lucas Dunhão',
    })
    expect(ghLink).toHaveAttribute('href', 'https://github.com/ldunhao')
    expect(
      within(headerSetup).getByRole('link', { name: 'Dev Setup' }),
    ).toHaveAttribute('aria-current', 'page')
    expect(within(headerSetup).getAllByRole('link', { name: 'ld.' })).toHaveLength(1)
    expect(
      within(headerSetup).getAllByRole('group', { name: 'Selecionar idioma' }),
    ).toHaveLength(1)
    unmount()

    renderApp('/')
    const headerHome = screen.getByRole('banner')
    expect(
      within(headerHome).getByRole('link', { name: 'Dev Setup' }),
    ).not.toHaveAttribute('aria-current')
  })

  it('navigates between / and /setup via header Dev Setup and logo (T13, T14, T15b)', async () => {
    const user = userEvent.setup()
    renderApp('/')
    const scrollToMock = window.scrollTo as ReturnType<typeof vi.fn>
    scrollToMock.mockClear()

    const header = screen.getByRole('banner')
    await user.click(within(header).getByRole('link', { name: 'Dev Setup' }))
    expect(
      screen.getByRole('heading', { name: 'Dev Setup & Toolkit' }),
    ).toBeInTheDocument()
    expect(scrollToMock).toHaveBeenCalledWith(0, 0)

    await user.click(within(header).getByRole('link', { name: 'ld.' }))
    expect(
      screen.getByRole('heading', { name: 'Lucas Dunhão' }),
    ).toBeInTheDocument()

    await user.click(
      screen.getAllByRole('link', { name: 'Explorar Dev Setup →' })[0],
    )
    expect(
      screen.getByRole('heading', { name: 'Dev Setup & Toolkit' }),
    ).toBeInTheDocument()
  })

  it('renders 404 in PT and EN and navigates back to Home (T15)', async () => {
    const user = userEvent.setup()
    renderApp('/nope')

    expect(
      screen.getByRole('heading', { name: '404 · Página não encontrada' }),
    ).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'EN' }))
    expect(
      screen.getByRole('heading', { name: '404 · Page not found' }),
    ).toBeInTheDocument()

    await user.click(screen.getByRole('link', { name: '← Back to Home' }))
    expect(
      screen.getByRole('heading', { name: 'Lucas Dunhão' }),
    ).toBeInTheDocument()
  })

  it('immediately shows header scroll overlay under reduced motion (T23 header)', () => {
    setReducedMotion(true)
    Object.defineProperty(window, 'scrollY', {
      value: 0,
      writable: true,
      configurable: true,
    })
    renderApp('/')

    const overlay = screen.getByTestId('header-scroll-overlay')
    act(() => {
      Object.defineProperty(window, 'scrollY', {
        value: 40,
        writable: true,
        configurable: true,
      })
      window.dispatchEvent(new Event('scroll'))
    })
    expect(overlay).toHaveStyle({ opacity: '1' })
  })
})
