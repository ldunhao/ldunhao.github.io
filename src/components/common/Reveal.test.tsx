import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { setReducedMotion } from '@/test/media'
import { Reveal } from './Reveal'

describe('Reveal (T23 reveal, T23b)', () => {
  it('renders a <section> when as="section" with and without reduced motion (T23b)', () => {
    const { unmount } = render(
      <Reveal as="section" id="x">
        <p>hello</p>
      </Reveal>,
    )
    const sectionAnimated = document.getElementById('x')
    expect(sectionAnimated?.tagName).toBe('SECTION')
    unmount()

    setReducedMotion(true)
    render(
      <Reveal as="section" id="x">
        <p>hello</p>
      </Reveal>,
    )
    const sectionReduced = document.getElementById('x')
    expect(sectionReduced?.tagName).toBe('SECTION')
    expect(sectionReduced).not.toHaveStyle({ opacity: '0' })
    expect(screen.getByText('hello')).toBeVisible()
  })
})
