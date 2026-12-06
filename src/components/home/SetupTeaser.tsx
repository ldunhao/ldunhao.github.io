import { Link } from 'react-router'
import { Chip } from '@/components/common/Chip'
import { CopyButton } from '@/components/common/CopyButton'
import { Reveal } from '@/components/common/Reveal'
import { SectionHeading } from '@/components/common/SectionHeading'
import { TerminalCard } from '@/components/common/TerminalCard'
import { profile } from '@/data/profile'
import { SECTION_IDS } from '@/data/sections'
import { useT } from '@/i18n/useT'

export function SetupTeaser() {
  const { t } = useT()

  return (
    <Reveal
      as="section"
      id={SECTION_IDS.setup}
      className="border-t border-fg/10 py-20 lg:py-24"
    >
      <div className="mx-auto grid max-w-content grid-cols-1 gap-10 px-5 lg:grid-cols-2 lg:items-center lg:gap-12 lg:px-6">
        <div className="flex flex-col items-start gap-6">
          <SectionHeading
            eyebrow={t.home.teaser.eyebrow}
            title={t.home.teaser.title}
            description={t.home.teaser.description}
          />

          <div className="flex flex-wrap gap-2">
            {profile.teaser.chips.map((chip) => (
              <Chip key={chip} tone="accent">
                {chip}
              </Chip>
            ))}
          </div>

          <Link
            to="/setup"
            className="interactive-surface inline-flex items-center justify-center rounded-sm border border-accent/32 bg-primary px-5 py-2.5 font-sans text-sm leading-tight font-medium text-fg"
          >
            {t.home.teaser.cta}
          </Link>
        </div>

        <TerminalCard
          title={t.home.teaser.terminalTitle}
          showDots={false}
          status={
            <Chip tone="accent" className="px-2 py-0.5 text-[11px]">
              {t.common.cliSoon}
            </Chip>
          }
          className="interactive-surface"
        >
          <div className="flex flex-col gap-4">
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-sm border border-fg/10 bg-bg/60 px-3.5 py-2.5">
              <code className="min-w-0 break-words text-xs leading-5 text-fg">
                <span className="text-accent">$ </span>
                {profile.teaser.npxCommand}
              </code>
              <CopyButton
                text={profile.teaser.npxCommand}
                label={t.common.copy}
                variant="ghost"
              />
            </div>

            <ul className="flex flex-col gap-2 text-xs leading-5 text-fg/68">
              <li>{profile.teaser.checkOrca}</li>
              <li>{t.home.teaser.checkSkills}</li>
              <li>{profile.teaser.checkPermissions}</li>
            </ul>
          </div>
        </TerminalCard>
      </div>
    </Reveal>
  )
}
