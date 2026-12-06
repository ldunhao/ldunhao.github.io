import { useRef, type ReactNode } from 'react'
import { X } from 'lucide-react'
import { useLocation, useNavigate } from 'react-router'
import { LanguageToggle } from '@/components/layout/LanguageToggle'
import {
  Sheet,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet'
import { SECTION_IDS, type SectionId } from '@/data/sections'
import { useSectionNav } from '@/hooks/useSectionNav'
import { useT } from '@/i18n/useT'
import { cn } from '@/lib/utils'

interface MobileMenuProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  trigger: ReactNode
}

export function MobileMenu({ open, onOpenChange, trigger }: MobileMenuProps) {
  const { t } = useT()
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const { goToSection } = useSectionNav()
  const pendingActionRef = useRef<(() => void) | null>(null)

  const isSetup = pathname === '/setup'

  const runAfterClose = (action: () => void) => {
    pendingActionRef.current = action
    onOpenChange(false)
  }

  const handleSection = (id: SectionId) => {
    runAfterClose(() => goToSection(id))
  }

  const handleSetup = () => {
    runAfterClose(() => navigate('/setup'))
  }

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetTrigger asChild>{trigger}</SheetTrigger>
      <SheetContent
        side="right"
        aria-describedby={undefined}
        className="w-[min(320px,85vw)] border-fg/10 bg-bg/76 p-6 backdrop-blur-[20px]"
        onCloseAutoFocus={(event) => {
          const action = pendingActionRef.current
          pendingActionRef.current = null
          if (action) {
            event.preventDefault()
            action()
          }
        }}
      >
        <SheetTitle className="sr-only">{t.a11y.menuTitle}</SheetTitle>
        <div className="flex items-center justify-end">
          <button
            type="button"
            aria-label={t.a11y.closeMenu}
            onClick={() => onOpenChange(false)}
            className="interactive-surface inline-flex size-8 cursor-pointer items-center justify-center rounded-pill border border-fg/10 bg-fg/7 text-fg"
          >
            <X className="size-4" aria-hidden="true" />
          </button>
        </div>

        <nav className="mt-8 flex flex-col items-start gap-5">
          <button
            type="button"
            onClick={() => handleSection(SECTION_IDS.about)}
            className="cursor-pointer font-display text-xl font-medium text-fg/80 hover:text-fg"
          >
            {t.nav.about}
          </button>
          <button
            type="button"
            onClick={() => handleSection(SECTION_IDS.projects)}
            className="cursor-pointer font-display text-xl font-medium text-fg/80 hover:text-fg"
          >
            {t.nav.projects}
          </button>
          <button
            type="button"
            onClick={handleSetup}
            aria-current={isSetup ? 'page' : undefined}
            className={cn(
              'cursor-pointer font-display text-xl font-medium',
              isSetup
                ? 'rounded-pill border border-accent/32 bg-primary/55 px-3 py-1 text-accent'
                : 'text-fg/80 hover:text-fg',
            )}
          >
            {t.nav.setup}
          </button>
          <button
            type="button"
            onClick={() => handleSection(SECTION_IDS.contact)}
            className="cursor-pointer font-display text-xl font-medium text-fg/80 hover:text-fg"
          >
            {t.nav.contact}
          </button>
        </nav>

        <div className="mt-8 border-t border-fg/10 pt-6">
          <LanguageToggle />
        </div>
      </SheetContent>
    </Sheet>
  )
}
