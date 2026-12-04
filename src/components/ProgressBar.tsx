import { motion, useReducedMotion } from 'framer-motion'

type Props = { value: number; max?: number; label: string; tone?: 'accent' | 'done'; showValue?: boolean; className?: string }

export function ProgressBar({ value, max = 100, label, tone = 'accent', showValue = true, className = '' }: Props) {
  const reduce = useReducedMotion()
  const pct = Math.max(0, Math.min(100, (value / max) * 100))
  return (
    <div className={className}>
      <div className="mb-1.5 flex items-baseline justify-between gap-3 text-sm">
        <span className="text-ink-2">{label}</span>
        {showValue && <span className="num text-muted">{Math.round(pct)}%</span>}
      </div>
      <div
        role="progressbar"
        aria-label={label}
        aria-valuenow={Math.round(pct)}
        aria-valuemin={0}
        aria-valuemax={100}
        className="h-2 overflow-hidden rounded-full bg-paper-3"
      >
        <motion.div
          className={`h-full origin-left rounded-full ${tone === 'done' ? 'bg-done' : 'bg-brand'}`}
          initial={reduce ? false : { scaleX: 0 }}
          animate={{ scaleX: pct / 100 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        />
      </div>
    </div>
  )
}
