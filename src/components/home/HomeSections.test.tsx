import { act, fireEvent, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router'
import { describe, expect, it, vi } from 'vitest'
import { HomeFooter } from '@/components/layout/HomeFooter'
import { LanguageProvider } from '@/i18n/LanguageProvider'
import { AppRoutes } from '@/routes'
import { Contact } from './Contact'
import { Projects } from './Projects'
import { SetupTeaser } from './SetupTeaser'

describe('Home sections (T13 teaser, T21 email/teaser, T48 Projects, T50 Home footer)', () => {
  it('copies email and teaser npx command without $ prefix (T21)', async () => {
    const writeText = vi.fn().mockResolvedValue(undefined)
    Object.defineProperty(navigator, 'clipboard', {
      value: { writeText },
      configurable: true,
    })

    render(
      <LanguageProvider>
        <MemoryRouter>
          <SetupTeaser />
          <Contact />
        </MemoryRouter>
      </LanguageProvider>,
    )

    await act(async () => {
      fireEvent.click(screen.getByRole('button', { name: 'Copiar' }))
      await Promise.resolve()
    })
    expect(writeText).toHaveBeenCalledWith(
      'npx ldunhao@latest add orca-dev-flow-bots',
    )

    await act(async () => {
      fireEvent.click(screen.getByRole('button', { name: 'Copiar email' }))
      await Promise.resolve()
    })
    expect(writeText).toHaveBeenCalledWith('ldunhao.dev@gmail.com')
  })

  it('navigates to /setup when clicking teaser CTA (T13)', async () => {
    const user = userEvent.setup()
    render(
      <LanguageProvider>
        <MemoryRouter initialEntries={['/']}>
          <AppRoutes />
        </MemoryRouter>
      </LanguageProvider>,
    )

    const links = screen.getAllByRole('link', { name: 'Explorar Dev Setup →' })
    expect(links).toHaveLength(2)
    await user.click(links[1])
    expect(
      screen.getByRole('heading', { name: 'Dev Setup & Toolkit' }),
    ).toBeInTheDocument()
  })

  it('hides Ver no GitHub ↗ by default and shows it when showGithubRepoLinks is true (T48)', async () => {
    const { unmount } = render(
      <LanguageProvider>
        <Projects />
      </LanguageProvider>,
    )
    expect(
      screen.queryByRole('link', { name: 'Ver no GitHub ↗' }),
    ).not.toBeInTheDocument()
    expect(
      screen.getByText('github.com/ldunhao/second-brain'),
    ).toBeInTheDocument()
    unmount()

    vi.resetModules()
    vi.doMock('@/config/site', () => ({
      siteConfig: { showGithubRepoLinks: true },
    }))
    const [{ LanguageProvider: FreshLanguageProvider }, { Projects: ProjectsWithFlag }] =
      await Promise.all([
        import('@/i18n/LanguageProvider'),
        import('./Projects'),
      ])
    render(
      <FreshLanguageProvider>
        <ProjectsWithFlag />
      </FreshLanguageProvider>,
    )
    const link = screen.getByRole('link', { name: 'Ver no GitHub ↗' })
    expect(link).toHaveAttribute(
      'href',
      'https://github.com/ldunhao/second-brain',
    )
    vi.doUnmock('@/config/site')
    vi.resetModules()
  })

  it('computes footer year at runtime (T50)', () => {
    vi.useFakeTimers()
    vi.setSystemTime(new Date('2031-03-01T12:00:00Z'))

    render(
      <LanguageProvider>
        <MemoryRouter>
          <HomeFooter />
        </MemoryRouter>
      </LanguageProvider>,
    )

    expect(screen.getByText('© 2031 Lucas Dunhão')).toBeInTheDocument()
  })
})
