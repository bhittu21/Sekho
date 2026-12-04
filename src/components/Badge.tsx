import type { ReactNode } from 'react'

type Tone = 'neutral' | 'accent' | 'done' | 'error'
const tones: Record<Tone, string> = {
  neutral: 'border-rule text-ink-2',
  accent: 'border-accent/60 text-accent-text',
  done: 'border-done/50 text-done',
  error: 'border-error/60 text-error',
}

export function Badge({ tone = 'neutral', children, className = '' }: { tone?: Tone; children: ReactNode; className?: string }) {
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-sm ${tones[tone]} ${className}`}>
      {children}
    </span>
  )
}
