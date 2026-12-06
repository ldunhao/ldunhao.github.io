import { Link } from 'react-router'
import { useT } from '@/i18n/useT'

export function NotFoundPage() {
  const { t } = useT()

  return (
    <section className="mx-auto flex min-h-screen max-w-content flex-col items-center justify-center px-6 text-center">
      <h1 className="font-display text-2xl font-bold tracking-tight text-fg lg:text-3xl">
        {t.notFound.title}
      </h1>
      <Link
        to="/"
        className="interactive-surface mt-8 inline-flex items-center rounded-md border border-fg/14 bg-fg/4 px-5 py-2.5 text-sm font-medium text-fg"
      >
        {t.common.backHome}
      </Link>
    </section>
  )
}
