import { Chip } from '@/components/common/Chip'
import type { ExperienceEntry } from '@/data/experience'
import { useT } from '@/i18n/useT'

interface TimelineCardProps {
  entry: ExperienceEntry
  current?: boolean
}

export function TimelineCard({ entry, current = false }: TimelineCardProps) {
  const { t } = useT()
  const copy = t.home.jobs[entry.id]

  return (
    <div className="relative pl-7 lg:pl-9">
      <span
        aria-hidden="true"
        className={
          current
            ? 'absolute top-7 left-0 size-3 rounded-pill border-2 border-accent bg-primary'
            : 'absolute top-7 left-0 size-3 rounded-pill border-2 border-fg/32 bg-bg'
        }
      />
      <article className="interactive-surface flex flex-col gap-5 rounded-lg border border-fg/10 bg-fg/3 p-6">
        <div className="flex flex-col gap-1.5 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
          <div className="flex flex-col gap-1">
            <h3 className="font-display text-xl leading-[28px] font-semibold tracking-snug text-fg">
              {entry.company}
            </h3>
            <p className="text-sm leading-tight text-fg/64">{copy.meta}</p>
          </div>
          <span className="shrink-0 font-mono text-xs leading-4 font-medium text-accent">
            {copy.period}
          </span>
        </div>

        <ul className="flex flex-col gap-2.5 text-sm leading-relaxed text-fg/76">
          {copy.bullets.map((bullet, index) => (
            <li key={index} className="flex gap-2.5">
              <span aria-hidden="true" className="text-accent">
                •
              </span>
              <span>{bullet}</span>
            </li>
          ))}
        </ul>

        <div className="flex flex-wrap gap-2">
          {entry.chips.map((chip) => (
            <Chip key={chip}>{chip}</Chip>
          ))}
        </div>
      </article>
    </div>
  )
}
