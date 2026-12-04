import type { HTMLAttributes } from 'react'

export function Card({ className = '', ...rest }: HTMLAttributes<HTMLDivElement>) {
  return <div className={`rounded-panel border border-rule bg-paper-2 shadow-soft ${className}`} {...rest} />
}
