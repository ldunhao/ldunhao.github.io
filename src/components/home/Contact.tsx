import { CopyButton } from '@/components/common/CopyButton'
import { ExternalLink } from '@/components/common/ExternalLink'
import { Reveal } from '@/components/common/Reveal'
import { SectionHeading } from '@/components/common/SectionHeading'
import { profile } from '@/data/profile'
import { SECTION_IDS } from '@/data/sections'
import { useT } from '@/i18n/useT'

export function Contact() {
  const { t } = useT()

  return (
    <Reveal
      as="section"
      id={SECTION_IDS.contact}
      className="border-t border-fg/10 py-20 lg:py-24"
    >
      <div className="mx-auto flex max-w-content flex-col items-center gap-8 px-5 text-center lg:px-6">
        <SectionHeading
          align="center"
          eyebrow={t.home.contact.eyebrow}
          title={t.home.contact.title}
          description={t.home.contact.description}
        />

        <div className="interactive-surface flex w-full max-w-[520px] flex-col items-center justify-between gap-4 rounded-lg border border-fg/10 bg-fg/3 p-4 sm:flex-row sm:px-5">
          <a
            href={`mailto:${profile.email}`}
            className="font-mono text-sm leading-tight font-medium text-fg hover:text-accent"
          >
            {profile.email}
          </a>
          <CopyButton
            text={profile.email}
            label={t.home.contact.copyEmail}
            variant="primary"
          />
        </div>

        <div className="flex flex-wrap items-center justify-center gap-4">
          <ExternalLink
            href={profile.links.github}
            className="interactive-surface inline-flex items-center rounded-sm border border-fg/10 bg-fg/4 px-4 py-2 font-mono text-xs leading-4 font-medium text-fg/80 hover:text-fg"
          >
            {profile.links.githubContact}
          </ExternalLink>
          <ExternalLink
            href={profile.links.linkedin}
            className="interactive-surface inline-flex items-center rounded-sm border border-fg/10 bg-fg/4 px-4 py-2 font-mono text-xs leading-4 font-medium text-fg/80 hover:text-fg"
          >
            {profile.links.linkedinContact}
          </ExternalLink>
        </div>
      </div>
    </Reveal>
  )
}
