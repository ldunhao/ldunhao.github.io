import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { LanguageToggle } from '@/components/layout/LanguageToggle'
import { en } from './en'
import { LanguageProvider } from './LanguageProvider'
import { pt } from './pt'
import { useT } from './useT'

function Probe() {
  const { t } = useT()
  return (
    <div>
      <LanguageToggle />
      <p data-testid="nav-about">{t.nav.about}</p>
      <p data-testid="hero-tagline">{t.home.hero.tagline}</p>
      <p data-testid="footer-tagline">{t.footer.tagline}</p>
    </div>
  )
}

function assertParity(a: unknown, b: unknown, path = 'root'): void {
  if (typeof a === 'string') {
    expect(typeof b, path).toBe('string')
    expect(a.trim().length, `${path} (pt) non-empty`).toBeGreaterThan(0)
    expect((b as string).trim().length, `${path} (en) non-empty`).toBeGreaterThan(0)
    return
  }

  if (typeof a === 'function') {
    expect(typeof b, path).toBe('function')
    return
  }

  if (Array.isArray(a)) {
    expect(Array.isArray(b), path).toBe(true)
    expect((b as unknown[]).length, `${path} length`).toBe(a.length)
    a.forEach((item, index) => {
      assertParity(item, (b as unknown[])[index], `${path}[${index}]`)
    })
    return
  }

  expect(typeof a, path).toBe('object')
  expect(typeof b, path).toBe('object')
  expect(a, path).not.toBeNull()
  expect(b, path).not.toBeNull()

  const keysA = Object.keys(a as Record<string, unknown>).sort()
  const keysB = Object.keys(b as Record<string, unknown>).sort()
  expect(keysB, `${path} keys`).toEqual(keysA)

  for (const key of keysA) {
    assertParity(
      (a as Record<string, unknown>)[key],
      (b as Record<string, unknown>)[key],
      `${path}.${key}`,
    )
  }
}

describe('i18n (T2–T6)', () => {
  it('defaults to PT and sets html lang and title (T2)', () => {
    render(
      <LanguageProvider>
        <Probe />
      </LanguageProvider>,
    )

    expect(screen.getByTestId('nav-about')).toHaveTextContent('Sobre')
    expect(document.documentElement.lang).toBe('pt-BR')
    expect(document.title).toBe('Lucas Dunhão — Engenheiro de Software')
    expect(screen.getByRole('button', { name: 'PT' })).toHaveAttribute(
      'aria-pressed',
      'true',
    )
  })

  it('switches to EN and updates copy and metadata (T3)', async () => {
    const user = userEvent.setup()
    render(
      <LanguageProvider>
        <Probe />
      </LanguageProvider>,
    )

    await user.click(screen.getByRole('button', { name: 'EN' }))

    expect(screen.getByTestId('nav-about')).toHaveTextContent('About')
    expect(screen.getByTestId('hero-tagline')).toHaveTextContent(
      en.home.hero.tagline,
    )
    expect(screen.getByTestId('footer-tagline')).toHaveTextContent(
      'Software Engineering · Cloud · AI Workflows',
    )
    expect(document.documentElement.lang).toBe('en')
    expect(document.title).toBe('Lucas Dunhão — Software Engineer')
    expect(
      document
        .querySelector('meta[name="description"]')
        ?.getAttribute('content'),
    ).toBe(en.seo.description)
    expect(
      document
        .querySelector('meta[property="og:title"]')
        ?.getAttribute('content'),
    ).toBe(en.seo.title)
    expect(
      document
        .querySelector('meta[property="og:description"]')
        ?.getAttribute('content'),
    ).toBe(en.seo.description)
    expect(screen.getByRole('button', { name: 'EN' })).toHaveAttribute(
      'aria-pressed',
      'true',
    )
  })

  it('persists language choice across remounts (T4)', async () => {
    const user = userEvent.setup()
    const { unmount } = render(
      <LanguageProvider>
        <Probe />
      </LanguageProvider>,
    )

    await user.click(screen.getByRole('button', { name: 'EN' }))
    expect(localStorage.getItem('ld.lang')).toBe('en')
    unmount()

    render(
      <LanguageProvider>
        <Probe />
      </LanguageProvider>,
    )
    expect(screen.getByTestId('nav-about')).toHaveTextContent('About')

    await user.click(screen.getByRole('button', { name: 'PT' }))
    expect(localStorage.getItem('ld.lang')).toBe('pt')
    expect(screen.getByTestId('nav-about')).toHaveTextContent('Sobre')
  })

  it('still toggles to EN when localStorage.setItem throws (T5)', async () => {
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new Error('storage blocked')
    })
    const user = userEvent.setup()
    render(
      <LanguageProvider>
        <Probe />
      </LanguageProvider>,
    )

    await user.click(screen.getByRole('button', { name: 'EN' }))
    expect(screen.getByTestId('nav-about')).toHaveTextContent('About')
  })

  it('keeps pt and en dictionaries strictly in parity (T6)', () => {
    assertParity(pt, en)
  })
})
