import { Link } from 'react-router-dom'
import { LogoMark } from './Logo'

export function Wordmark({ to = '/' }: { to?: string }) {
  return (
    <Link to={to} className="press group inline-flex items-center gap-2 rounded-control py-1" aria-label="Sekho home">
      <LogoMark className="size-8" />
      <span className="font-display text-[1.5rem] leading-none font-semibold tracking-[-0.02em] text-ink">Sekho</span>
      <span className="hidden font-bn-display text-[1.0625rem] leading-none text-muted sm:inline">শেখো</span>
    </Link>
  )
}
