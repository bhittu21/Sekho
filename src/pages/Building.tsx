import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import { Check, Loader2 } from 'lucide-react'
import { pipeline, lessons, course } from '../data/demo'

const STEP_MS = 1000

function Counter({ to, active, done }: { to: number; active: boolean; done: boolean }) {
  const reduce = useReducedMotion()
  const [n, setN] = useState(0)
  useEffect(() => {
    if (done || (active && reduce)) { setN(to); return }
    if (!active) return
    const t0 = performance.now()
    let raf = 0
    const tick = (t: number) => {
      const p = Math.min(1, (t - t0) / (STEP_MS * 0.85))
      setN(Math.round(to * (1 - Math.pow(1 - p, 3))))
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [active, done, to, reduce])
  return <span className="num font-mono">{n.toLocaleString('en-US')}</span>
}

export default function Building() {
  const navigate = useNavigate()
  const [current, setCurrent] = useState(0)
  useEffect(() => {
    if (current >= pipeline.length) {
      const t = window.setTimeout(() => navigate('/course'), 600)
      return () => window.clearTimeout(t)
    }
    const t = window.setTimeout(() => setCurrent((c) => c + 1), STEP_MS)
    return () => window.clearTimeout(t)
  }, [current, navigate])

  const progress = Math.min(1, current / pipeline.length)
  const filled = Math.round(progress * lessons.length)

  return (
    <section className="container-app max-w-2xl py-10 sm:py-16">
      <p className="text-sm text-muted" aria-live="polite">
        {current < pipeline.length ? `Step ${current + 1} of ${pipeline.length}` : 'Done. Opening your course.'}
      </p>
      <h1 className="mt-1 text-section text-ink">Building {course.title}</h1>

      <div className="mt-8 flex h-8 gap-0.5" aria-hidden="true">
        {lessons.map((l, i) => (
          <span key={l.id} className="relative h-full overflow-hidden rounded-[3px] bg-paper-3" style={{ flexGrow: l.segmentMinutes }}>
            <motion.span
              className="absolute inset-0 origin-left bg-brand"
              initial={false}
              animate={{ scaleX: i < filled ? 1 : 0 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            />
          </span>
        ))}
      </div>
      <p className="mt-2 flex justify-between text-sm text-muted">
        <span>{filled} of {lessons.length} lessons placed</span>
        <span className="num">{Math.round(progress * 100)}%</span>
      </p>

      <ol className="mt-8 divide-y divide-rule rounded-panel border border-rule bg-paper-2">
        {pipeline.map((s, i) => {
          const done = i < current
          const active = i === current
          return (
            <li key={s.id} className={`flex items-center gap-3 px-4 py-3.5 sm:px-5 ${!done && !active ? 'opacity-55' : ''}`} aria-current={active ? 'step' : undefined}>
              <span className="grid size-6 shrink-0 place-items-center">
                {done ? (
                  <Check aria-label="Done" className="size-5 text-done" />
                ) : active ? (
                  <Loader2 aria-label="Working" className="size-5 animate-spin text-accent-text" />
                ) : (
                  <span className="size-2 rounded-full bg-rule" />
                )}
              </span>
              <span className={`min-w-0 flex-1 ${active ? 'text-ink' : 'text-ink-2'}`}>{s.label}</span>
              <span className="shrink-0 text-right text-sm text-muted">
                <span className={active ? 'text-accent-text' : done ? 'text-ink-2' : ''}>
                  <Counter to={s.counterTo} active={active} done={done} />
                </span>{' '}
                <span className="hidden sm:inline">{s.counterLabel}</span>
              </span>
            </li>
          )
        })}
      </ol>
      <p className="mt-4 text-sm text-muted">Prototype: these steps replay a pre-built course. Nothing is searched live.</p>
    </section>
  )
}
