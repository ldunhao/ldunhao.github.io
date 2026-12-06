import { Link } from 'react-router'
import { profile } from '@/data/profile'
import { cn } from '@/lib/utils'

interface LogoProps {
  className?: string
}

export function Logo({ className }: LogoProps) {
  return (
    <Link
      to="/"
      className={cn(
        'font-display text-[20px] font-bold leading-[24px] tracking-tight text-fg',
        className,
      )}
    >
      {profile.logo.base}
      <span className="text-accent">{profile.logo.dot}</span>
    </Link>
  )
}
