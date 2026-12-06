import { Link } from 'react-router'
import { ExternalLink } from '@/components/common/ExternalLink'
import { HeroTerminal } from '@/components/home/HeroTerminal'
import { RotatingBadge } from '@/components/home/RotatingBadge'
import { profile } from '@/data/profile'
import { SECTION_IDS } from '@/data/sections'
import { useSectionNav } from '@/hooks/useSectionNav'
import { useT } from '@/i18n/useT'

export function Hero() {
  const { t } = useT()
  const { goToSection } = useSectionNav()

  return (
    <section className="relative overflow-x-clip pt-32 pb-16 lg:pt-40 lg:pb-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 -z-10 h-[420px] w-[780px] -translate-x-1/2 rounded-pill bg-[radial-gradient(ellipse_at_center,color-mix(in_srgb,var(--color-primary)_36%,transparent)_0%,transparent_70%)]"
      />
      <div className="mx-auto grid max-w-content grid-cols-1 gap-10 px-5 lg:grid-cols-[minmax(0,1fr)_470px] lg:items-center lg:gap-12 lg:px-6">
        <div className="flex flex-col items-start gap-6">
          <RotatingBadge />

          <div className="flex flex-col gap-4">
            <h1 className="font-display text-[42px] leading-[48px] font-bold tracking-tight text-fg lg:text-[62px] lg:leading-[66px]">
              {profile.name}
            </h1>
            <p className="max-w-[540px] text-base leading-relaxed text-fg/64">
              {t.home.hero.tagline}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => goToSection(SECTION_IDS.projects)}
              className="interactive-surface inline-flex cursor-pointer items-center justify-center rounded-sm border border-accent/32 bg-primary px-5 py-2.5 font-sans text-sm leading-tight font-medium text-fg"
            >
              {t.home.hero.viewProjects}
            </button>
            <Link
              to="/setup"
              className="interactive-surface inline-flex items-center justify-center rounded-sm border border-fg/14 bg-fg/4 px-5 py-2.5 font-sans text-sm leading-tight font-medium text-fg"
            >
              {t.home.hero.exploreSetup}
            </Link>
          </div>

          <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 font-mono text-xs leading-4 text-fg/56">
            <ExternalLink
              href={profile.links.github}
              className="hover:text-accent"
            >
              {profile.links.githubDisplay}
            </ExternalLink>
            <span aria-hidden="true" className="text-fg/32">
              ·
            </span>
            <ExternalLink
              href={profile.links.linkedin}
              className="hover:text-accent"
            >
              {profile.links.linkedinDisplay}
            </ExternalLink>
            <span aria-hidden="true" className="text-fg/32">
              ·
            </span>
            <a
              href={`mailto:${profile.email}`}
              className="hover:text-accent"
            >
              {profile.email}
            </a>
          </div>
        </div>

        <HeroTerminal />
      </div>
    </section>
  )
}
