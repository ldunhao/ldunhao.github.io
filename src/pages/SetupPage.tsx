import { useT } from '@/i18n/useT'

export function SetupPage() {
  const { t } = useT()

  return (
    <div className="mx-auto max-w-content px-6 pt-28 pb-16">
      <h1 className="font-display text-3xl font-bold tracking-tight">
        {t.setup.hero.title}
      </h1>
    </div>
  )
}
