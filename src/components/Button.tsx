import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { Link } from 'react-router-dom'

type Variant = 'primary' | 'secondary' | 'ghost' | 'glass-dark' | 'cream'
type Size = 'md' | 'lg'

const base =
  'press btn-shine inline-flex items-center justify-center gap-2 rounded-full font-semibold select-none whitespace-nowrap hover:-translate-y-0.5 disabled:opacity-50 disabled:hover:translate-y-0'
const variants: Record<Variant, string> = {
  primary: 'btn-primary bg-brand text-accent-ink hover:brightness-110',
  secondary: 'glass text-ink hover:border-accent/40',
  ghost: 'text-ink-2 hover:text-ink hover:bg-paper-2/60',
  'glass-dark': 'glass-dark on-brand text-on-brand hover:border-on-brand/50',
  cream: 'btn-primary on-brand bg-paper-2 text-ink hover:bg-sheet',
}
const sizes: Record<Size, string> = {
  md: 'min-h-11 px-5 text-[0.9375rem]',
  lg: 'min-h-13 px-7 text-base',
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
