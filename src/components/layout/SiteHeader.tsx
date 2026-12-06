import { useState } from 'react'
import { Menu } from 'lucide-react'
import { motion, useReducedMotion } from 'motion/react'
import { Link, useLocation } from 'react-router'
import { GithubIcon } from '@/components/icons/GithubIcon'
import { LanguageToggle } from '@/components/layout/LanguageToggle'
import { Logo } from '@/components/layout/Logo'
import { MobileMenu } from '@/components/layout/MobileMenu'
import { profile } from '@/data/profile'
import { SECTION_IDS } from '@/data/sections'
import { useScrolled } from '@/hooks/useScrolled'
import { useSectionNav } from '@/hooks/useSectionNav'
import { useT } from '@/i18n/useT'
import { cn } from '@/lib/utils'

export function SiteHeader() {
  const { t } = useT()
  const { pathname } = useLocation()
  const { goToSection } = useSectionNav()
  const scrolled = useScrolled(24)
  const reduced = Boolean(useReducedMotion())
  const [menuOpen, setMenuOpen] = useState(false)

  const isSetup = pathname === '/setup'

  return (
    <header className="fixed top-4 left-1/2 z-40 isolate flex w-[calc(100%-40px)] max-w-[350px] -translate-x-1/2 items-center justify-between rounded-pill border border-fg/14 bg-bg/72 px-4 py-2.5 backdrop-blur-[20px] lg:max-w-[920px] lg:px-[22px] lg:py-3">
      {reduced ? (
        <div
          aria-hidden="true"
          data-testid="header-scroll-overlay"
          style={{ opacity: scrolled ? 1 : 0 }}
          className="pointer-events-none absolute inset-0 -z-10 rounded-[inherit] bg-bg/88 shadow-[0_8px_32px_color-mix(in_srgb,var(--color-bg)_60%,transparent)]"
        />
      ) : (
        <motion.div
          aria-hidden="true"
          data-testid="header-scroll-overlay"
          initial={false}
          animate={{ opacity: scrolled ? 1 : 0 }}
          transition={{ duration: 0.3 }}
          className="pointer-events-none absolute inset-0 -z-10 rounded-[inherit] bg-bg/88 shadow-[0_8px_32px_color-mix(in_srgb,var(--color-bg)_60%,transparent)]"
        />
      )}

      <Logo />

      <nav className="hidden items-center gap-[28px] lg:flex">
        <button
          type="button"
          onClick={() => goToSection(SECTION_IDS.about)}
          className="cursor-pointer font-sans text-sm leading-tight font-medium text-fg/68 hover:text-fg"
        >
          {t.nav.about}
        </button>
        <button
          type="button"
          onClick={() => goToSection(SECTION_IDS.projects)}
          className="cursor-pointer font-sans text-sm leading-tight font-medium text-fg/68 hover:text-fg"
        >
          {t.nav.projects}
        </button>
        <Link
          to="/setup"
          aria-current={isSetup ? 'page' : undefined}
          className={cn(
            'font-sans text-sm leading-tight font-medium',
            isSetup
              ? 'rounded-pill border border-accent/32 bg-primary/55 px-3 py-1 text-accent'
              : 'text-fg/68 hover:text-fg',
          )}
        >
          {t.nav.setup}
        </Link>
        <button
          type="button"
          onClick={() => goToSection(SECTION_IDS.contact)}
          className="cursor-pointer font-sans text-sm leading-tight font-medium text-fg/68 hover:text-fg"
        >
          {t.nav.contact}
        </button>
      </nav>

      <div className="flex items-center gap-3">
        <LanguageToggle />
        <a
          href={profile.links.github}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={t.a11y.githubProfile}
          className="interactive-surface hidden size-8 shrink-0 items-center justify-center rounded-pill border border-fg/10 bg-fg/7 text-fg lg:flex"
        >
          <GithubIcon />
        </a>
        <MobileMenu
          open={menuOpen}
          onOpenChange={setMenuOpen}
          trigger={
            <button
              type="button"
              aria-label={t.a11y.openMenu}
              aria-expanded={menuOpen}
              className="interactive-surface flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-pill border border-fg/10 bg-fg/7 text-fg lg:hidden"
            >
              <Menu className="size-4" aria-hidden="true" />
            </button>
          }
        />
      </div>
    </header>
  )
}
