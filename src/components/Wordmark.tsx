import { Link } from 'react-router-dom'

export function Wordmark({ to = '/' }: { to?: string }) {
  return (
    <Link to={to} className="press group inline-flex items-center gap-2.5 rounded-control py-1" aria-label="Sekho home">
      <span aria-hidden="true" className="relative block h-5 w-7 rounded-[4px] bg-paper-3">
        <span className="absolute inset-y-1 left-2 w-3 rounded-[2px] bg-accent" />
      </span>
      <span className="text-[1.25rem] font-bold tracking-[-0.03em] text-ink">Sekho</span>
      <span className="hidden font-bn text-[1rem] text-muted sm:inline">শেখো</span>
    </Link>
  )
}
