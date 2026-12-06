import { Link } from 'react-router'
import { Logo } from '@/components/layout/Logo'
import { useT } from '@/i18n/useT'

export function SetupFooter() {
  const { t } = useT()
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-fg/10 py-10">
      <div className="mx-auto flex max-w-content flex-col items-center justify-between gap-4 px-5 text-center sm:flex-row sm:text-left lg:px-6">
        <div className="flex items-center gap-4">
          <Logo />
          <span className="font-mono text-xs leading-4 text-fg/56">
            {t.footer.copyright(year)}
          </span>
        </div>
        <Link
          to="/"
          className="font-mono text-xs leading-4 font-medium text-accent hover:text-fg"
        >
          {t.setup.footer.backHome}
        </Link>
      </div>
    </footer>
  )
}
