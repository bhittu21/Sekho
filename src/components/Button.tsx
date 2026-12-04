import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { Link } from 'react-router-dom'

type Variant = 'primary' | 'secondary' | 'ghost'
type Size = 'md' | 'lg'

const base =
  'press inline-flex items-center justify-center gap-2 rounded-control font-semibold select-none whitespace-nowrap disabled:opacity-50'
const variants: Record<Variant, string> = {
  primary: 'bg-brand text-accent-ink shadow-soft hover:shadow-lift hover:brightness-110',
  secondary: 'border border-muted/45 bg-paper-2 text-ink hover:border-ink-2 hover:bg-paper',
  ghost: 'text-ink-2 hover:text-ink hover:bg-paper-3/70',
}
const sizes: Record<Size, string> = {
  md: 'min-h-11 px-4 text-[0.9375rem]',
  lg: 'min-h-12 px-6 text-base',
}

type Common = { variant?: Variant; size?: Size; className?: string; children: ReactNode }

export function buttonClass(variant: Variant = 'primary', size: Size = 'md', className = '') {
  return `${base} ${variants[variant]} ${sizes[size]} ${className}`
}

export function Button({ variant = 'primary', size = 'md', className = '', children, ...rest }: Common & ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button className={buttonClass(variant, size, className)} {...rest}>
      {children}
    </button>
  )
}

export function ButtonLink({ to, variant = 'primary', size = 'md', className = '', children }: Common & { to: string }) {
  return (
    <Link to={to} className={buttonClass(variant, size, className)}>
      {children}
    </Link>
  )
}
