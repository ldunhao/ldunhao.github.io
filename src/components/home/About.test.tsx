import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { LanguageProvider } from '@/i18n/LanguageProvider'
import { About } from './About'

describe('About section (T51)', () => {
  it('renders CV download link pointing to /Resume_LucasDunhao.pdf with download attribute', () => {
    render(
      <LanguageProvider>
        <About />
      </LanguageProvider>,
    )

    const cvLink = screen.getByRole('link', { name: 'Baixar CV (PDF)' })
    expect(cvLink).toHaveAttribute('href', '/Resume_LucasDunhao.pdf')
    expect(cvLink).toHaveAttribute('download')
    expect(screen.getByText('Betha Sistemas')).toBeInTheDocument()
    expect(
      screen.getByText('OWSE — Objects Web & Software Engineering'),
    ).toBeInTheDocument()
    expect(screen.getByText('PostgreSQL')).toBeInTheDocument()
    expect(screen.getByText('Groovy')).toBeInTheDocument()
  })
})
