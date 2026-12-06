import { Chip } from '@/components/common/Chip'
import { ExternalLink } from '@/components/common/ExternalLink'
import { Reveal } from '@/components/common/Reveal'
import { SectionHeading } from '@/components/common/SectionHeading'
import { siteConfig } from '@/config/site'
import { profile } from '@/data/profile'
import { SECTION_IDS } from '@/data/sections'
import { useT } from '@/i18n/useT'

export function Projects() {
  const { t } = useT()

  return (
    <Reveal
      as="section"
      id={SECTION_IDS.projects}
      className="border-t border-fg/10 py-20 lg:py-24"
    >
      <div className="mx-auto flex max-w-content flex-col items-center gap-12 px-5 lg:px-6">
        <SectionHeading
          align="center"
          eyebrow={t.home.projects.eyebrow}
          title={t.home.projects.title}
          description={t.home.projects.description}
        />

        <article className="interactive-surface w-full max-w-card overflow-hidden rounded-[18px] border border-accent/26 bg-fg/3">
          <div className="flex aspect-video flex-col justify-between border-b border-fg/10 bg-gradient-to-br from-primary via-primary/50 to-bg p-6 font-mono text-xs leading-4">
            <span className="font-medium text-fg/84">
              {profile.secondBrain.slug}
            </span>
            <span className="text-fg/48">
              {t.home.projects.previewComment}
            </span>
            <span className="text-accent">
              {profile.secondBrain.npxCommand}
            </span>
          </div>

          <div className="flex flex-col gap-4 p-6">
            <div>
              <Chip tone="accent">{t.home.projects.inProgress}</Chip>
            </div>

            <div className="flex flex-col gap-2">
              <h3 className="font-display text-2xl leading-[32px] font-bold tracking-snug text-fg">
                {profile.secondBrain.name}
              </h3>
              <p className="text-sm leading-relaxed text-fg/64">
                {t.home.projects.secondBrainDescription}
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {profile.secondBrain.chips.map((chip) => (
                <Chip key={chip}>{chip}</Chip>
              ))}
            </div>

            <div className="mt-1 flex flex-wrap items-center justify-between gap-3 border-t border-fg/10 pt-4">
              <span className="font-mono text-xs leading-4 text-fg/56">
                {profile.secondBrain.repoText}
              </span>
              {siteConfig.showGithubRepoLinks && (
                <ExternalLink
                  href={profile.repos.secondBrain}
                  className="font-mono text-xs leading-4 font-medium text-accent hover:text-fg"
                >
                  {t.home.projects.viewOnGithub}
                </ExternalLink>
              )}
            </div>
          </div>
        </article>

        <ExternalLink
          href={profile.links.githubAllRepos}
          className="font-mono text-sm leading-tight font-medium text-accent hover:text-fg"
        >
          {t.home.projects.allRepos}
        </ExternalLink>
      </div>
    </Reveal>
  )
}
