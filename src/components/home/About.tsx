import { Download } from 'lucide-react'
import { Reveal } from '@/components/common/Reveal'
import { SectionHeading } from '@/components/common/SectionHeading'
import { TimelineCard } from '@/components/home/TimelineCard'
import { experience } from '@/data/experience'
import { SECTION_IDS } from '@/data/sections'
import { useT } from '@/i18n/useT'

export function About() {
  const { t } = useT()

  return (
    <Reveal
      as="section"
      id={SECTION_IDS.about}
      className="border-t border-fg/10 py-20 lg:py-24"
    >
      <div className="mx-auto grid max-w-content grid-cols-1 gap-12 px-5 lg:grid-cols-[370px_minmax(0,1fr)] lg:gap-16 lg:px-6">
        <div className="flex flex-col items-start gap-6">
          <SectionHeading
            eyebrow={t.home.about.eyebrow}
            title={t.home.about.title}
          />
          <p className="text-base leading-relaxed text-fg/64">
            {t.home.about.bio}
          </p>
          <p className="font-mono text-xs leading-4 font-medium text-fg/56">
            {t.home.about.education}
          </p>
          <a
            href="/Resume_LucasDunhao.pdf"
            download
            className="interactive-surface inline-flex items-center gap-2 rounded-sm border border-fg/14 bg-fg/4 px-4 py-2.5 font-sans text-sm leading-tight font-medium text-fg"
          >
            <Download className="size-4 text-accent" aria-hidden="true" />
            <span>{t.home.about.downloadCv}</span>
          </a>
        </div>

        <div className="relative flex flex-col gap-6">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-7 bottom-7 left-[5px] w-[2px] bg-fg/14"
          />
          {experience.map((entry, index) => (
            <TimelineCard
              key={entry.id}
              entry={entry}
              current={index === 0}
            />
          ))}
        </div>
      </div>
    </Reveal>
  )
}
