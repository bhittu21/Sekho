import { useId } from 'react'

/** Sekho mark: an open book with a bookmark. Navy to muted-blue gradient, one warm ribbon. */
export function LogoMark({ className = 'size-8', title }: { className?: string; title?: string }) {
  const id = useId().replace(/:/g, '')
  return (
    <svg viewBox="0 0 32 32" className={className} role={title ? 'img' : undefined} aria-hidden={title ? undefined : true} aria-label={title}>
      <defs>
        <linearGradient id={`sk-g-${id}`} x1="2" y1="4" x2="30" y2="28" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="var(--color-ink)" />
          <stop offset="1" stopColor="var(--color-accent)" />
        </linearGradient>
      </defs>
      <path d="M15.2 8.6C11.6 6.3 7.4 5.6 3.2 6.4v18.8c4.3-.8 8.4-.1 12 2.2V8.6Z" fill={`url(#sk-g-${id})`} />
      <path d="M16.8 8.6c3.6-2.3 7.8-3 12-2.2v18.8c-4.3-.8-8.4-.1-12 2.2V8.6Z" fill={`url(#sk-g-${id})`} />
      <path d="M21.5 6.9v7.6l2.1-1.6 2.1 1.6V6.3c-1.5 0-2.9.2-4.2.6Z" fill="var(--color-warm)" />
    </svg>
  )
}
