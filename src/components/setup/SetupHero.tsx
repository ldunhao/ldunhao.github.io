import { Link } from 'react-router'
import { Chip } from '@/components/common/Chip'
import { CopyButton } from '@/components/common/CopyButton'
import { NPX_INIT } from '@/data/setup'
import { useT } from '@/i18n/useT'

export function SetupHero() {
  const { t } = useT()

  return (
    <section className="relative overflow-x-clip pt-32 pb-10 lg:pt-36 lg:pb-12">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 -z-10 h-[360px] w-[720px] -translate-x-1/2 rounded-pill bg-[radial-gradient(ellipse_at_center,color-mix(in_srgb,var(--color-primary)_34%,transparent)_0%,transparent_70%)]"
      />
      <div className="mx-auto flex max-w-content flex-col gap-6 px-5 lg:px-6">
        <div className="flex flex-wrap items-center gap-3">
          <nav
            aria-label={t.a11y.breadcrumb}
            className="flex items-center gap-2 font-mono text-xs leading-4 text-fg/56"
          >
            <Link to="/" className="hover:text-accent">
              {t.setup.hero.breadcrumbHome}
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-fg/84">{t.setup.hero.breadcrumbCurrent}</span>
          </nav>
          <Chip tone="accent" className="px-2.5 py-0.5 text-[11px]">
            {t.common.cliSoon}
          </Chip>
        </div>

        <div className="flex max-w-[760px] flex-col gap-3">
          <h1 className="font-display text-[36px] leading-[42px] font-bold tracking-tight text-fg lg:text-[48px] lg:leading-[54px]">
            {t.setup.hero.title}
          </h1>
          <p className="text-base leading-relaxed text-fg/64">
            {t.setup.hero.description}
          </p>
        </div>

        <div className="interactive-surface flex flex-col gap-4 rounded-lg border border-fg/12 bg-fg/3 p-4 lg:flex-row lg:items-center lg:justify-between lg:px-5 lg:py-4">
          <div className="flex min-w-0 flex-col gap-1 font-mono text-xs leading-5 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3 lg:text-[13px]">
            <code className="text-fg">
              <span className="text-accent">$ </span>
              {NPX_INIT}
            </code>
            <span className="text-fg/48">{t.setup.hero.npxComment}</span>
          </div>
          <CopyButton
            text={NPX_INIT}
            label={t.setup.hero.copyCommand}
            variant="primary"
          />
        </div>
      </div>
    </section>
  )
}
