import { useEffect, useRef } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Check, Lock, Play, Sparkles } from 'lucide-react'
import type { Lesson } from '../data/demo'
import { CutBar } from './CutBar'
import { ProgressBar } from './ProgressBar'

type Props = {
  title: string
  plan: Lesson[]
  completed: string[]
  currentId: string
  onSelect: (id: string) => void
}

export function Sidebar({ title, plan, completed, currentId, onSelect }: Props) {
  const reduce = useReducedMotion()
  const navRef = useRef<HTMLElement>(null)
  // On desktop the sidebar scrolls on its own: keep the current lesson in view.
  useEffect(() => {
    if (!window.matchMedia('(min-width: 1024px)').matches) return
    const t = window.setTimeout(() => {
      const box = navRef.current?.parentElement
      const el = navRef.current?.querySelector('[aria-current="step"]')
      if (!box || !el) return
      // Scroll only the sidebar box, never the page.
      const top = el.getBoundingClientRect().top - box.getBoundingClientRect().top + box.scrollTop - box.clientHeight / 3
      box.scrollTo({ top, behavior: reduce ? 'auto' : 'smooth' })
    }, 260)
    return () => window.clearTimeout(t)
  }, [currentId, plan.length, reduce])
  const weeks = [...new Set(plan.map((l) => l.week))]
  const doneCount = plan.filter((l) => completed.includes(l.id)).length
  return (
    <nav ref={navRef} aria-label="Course lessons" className="glass rounded-panel">
      <div className="border-b border-rule p-4 sm:p-5">
        <p className="text-title font-semibold text-ink">{title}</p>
        <ProgressBar className="mt-4" value={doneCount} max={plan.length} label={`${doneCount} of ${plan.length} lessons done`} />
      </div>
      <div className="p-2 sm:p-3">
        {weeks.map((w) => (
          <section key={w} className="mb-2 last:mb-0" aria-labelledby={`week-${w}`}>
            <h2 id={`week-${w}`} className="px-2 pt-2 pb-1 text-sm tracking-normal text-muted">Week {w}</h2>
            <ul>
              <AnimatePresence initial={false}>
                {plan.filter((l) => l.week === w).map((l) => {
                  const done = completed.includes(l.id)
                  const current = l.id === currentId
                  const locked = !done && !current
                  return (
                    <motion.li
                      key={l.id}
                      layout={!reduce}
                      initial={l.remedial && !reduce ? { opacity: 0, x: -16 } : false}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                    >
                      <button
                        onClick={() => !locked && onSelect(l.id)}
                        disabled={locked}
                        aria-current={current ? 'step' : undefined}
                        className={`press group flex w-full items-start gap-3 rounded-control px-2 py-2.5 text-left disabled:cursor-default ${current ? 'bg-paper-2 shadow-soft ring-1 ring-accent/30' : 'hover:bg-paper-2/70'} ${l.remedial ? 'ring-1 ring-accent/60' : ''}`}
                      >
                        <span className={`mt-0.5 grid size-6 shrink-0 place-items-center rounded-full ${done ? 'bg-done/15 text-done' : current ? 'bg-accent text-accent-ink' : 'bg-paper-3 text-muted'}`}>
                          {done ? <Check aria-label="Completed" className="size-3.5" /> : current ? <Play aria-label="Current lesson" className="size-3 fill-current" /> : <Lock aria-label="Locked" className="size-3" />}
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className={`flex items-center gap-1.5 ${locked ? 'text-muted' : 'text-ink'}`}>
                            {l.remedial && <Sparkles aria-hidden className="size-3.5 shrink-0 text-accent-text" />}
                            <span className="truncate">{l.topic}</span>
                          </span>
                          <span className="mt-0.5 block text-sm text-muted">
                            {l.segmentMinutes} min of a {l.fullVideoMinutes} min video
                          </span>
                          <CutBar className="mt-2" start={l.start} end={l.end} fullMinutes={l.fullVideoMinutes} done={done} dim={locked} />
                        </span>
                      </button>
                    </motion.li>
                  )
                })}
              </AnimatePresence>
            </ul>
          </section>
        ))}
      </div>
    </nav>
  )
}
