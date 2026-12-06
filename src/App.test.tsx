import { render, screen, within } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import { describe, expect, it } from 'vitest'
import { LanguageProvider } from '@/i18n/LanguageProvider'
import { AppRoutes } from './routes'

describe('AppRoutes smoke (T1)', () => {
  it('renders header logo and hero name at /', () => {
    render(
      <LanguageProvider>
        <MemoryRouter initialEntries={['/']}>
          <AppRoutes />
        </MemoryRouter>
      </LanguageProvider>,
    )

    expect(
      within(screen.getByRole('banner')).getByRole('link', { name: 'ld.' }),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('heading', { name: 'Lucas Dunhão' }),
    ).toBeInTheDocument()
  })
})
