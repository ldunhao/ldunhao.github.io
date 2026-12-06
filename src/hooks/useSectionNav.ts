import { useCallback } from 'react'
import { useReducedMotion } from 'motion/react'
import { useLocation, useNavigate } from 'react-router'
import type { SectionId } from '@/data/sections'
import { scrollToId } from '@/lib/scroll'

export function useSectionNav() {
  const location = useLocation()
  const navigate = useNavigate()
  const reduced = Boolean(useReducedMotion())

  const goToSection = useCallback(
    (id: SectionId) => {
      if (location.pathname === '/') {
        scrollToId(id, reduced)
        navigate(
          { pathname: '/', hash: `#${id}` },
          { replace: true, state: { scrolled: true } },
        )
      } else {
        navigate({ pathname: '/', hash: `#${id}` })
      }
    },
    [location.pathname, navigate, reduced],
  )

  return { goToSection }
}
