import { useMemo } from 'react'
import { motion, useReducedMotion } from 'framer-motion'

const tones = ['bg-accent', 'bg-done', 'bg-ink', 'bg-warm', 'bg-accent-soft']

/** Used only when the exam is passed. Skipped entirely for reduced motion. */
export function Confetti({ count = 70 }: { count?: number }) {
  const reduce = useReducedMotion()
  const pieces = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        delay: Math.random() * 0.5,
        duration: 1.8 + Math.random() * 1.4,
        rotate: (Math.random() - 0.5) * 720,
        drift: (Math.random() - 0.5) * 160,
        w: 6 + Math.random() * 6,
        tone: tones[i % tones.length],
      })),
    [count],
  )
  if (reduce) return null
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-50 overflow-hidden">
      {pieces.map((p) => (
        <motion.span
          key={p.id}
          className={`absolute top-0 block rounded-[2px] ${p.tone}`}
          style={{ left: `${p.left}%`, width: p.w, height: p.w * 0.45 }}
          initial={{ y: -20, x: 0, rotate: 0, opacity: 1 }}
          animate={{ y: '105vh', x: p.drift, rotate: p.rotate, opacity: [1, 1, 0] }}
          transition={{ delay: p.delay, duration: p.duration, ease: 'easeIn' }}
        />
      ))}
    </div>
  )
}
