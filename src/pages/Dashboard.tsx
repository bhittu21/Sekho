import { motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, Check, Flame, Lock, Play, Sparkles } from 'lucide-react'
import { course, dashboard, persona } from '../data/demo'
import { useProgress } from '../lib/progress'
import { ButtonLink } from '../components/Button'
import { Card } from '../components/Card'
import { ProgressBar } from '../components/ProgressBar'

export default function Dashboard() {
  const reduce = useReducedMotion()
  const { plan, completed, current } = useProgress()
  const weeks = [...new Set(plan.map((l) => l.week))]
  const doneCount = plan.filter((l) => completed.includes(l.id)).length
  const allDone = doneCount === plan.length
  const maxMin = Math.max(persona.minutesPerDay, ...dashboard.weeklyMinutes)

  return (
    <div className="container-app py-8 lg:py-12">
      <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-muted">Hi {persona.name}</p>
          <h1 className="mt-1 text-section text-ink">
            {allDone ? 'Every lesson done. Time for the exam.' : `Today: ${current.topic}`}
          </h1>
          <p className="mt-2 text-ink-2">{course.title}, {doneCount} of {plan.length} lessons done</p>
        </div>
        <ButtonLink to={allDone ? '/exam' : '/course'} size="lg" className="w-full md:w-auto">
          {allDone ? 'Take the final exam' : 'Continue lesson'}
          <ArrowRight aria-hidden className="size-5" />
        </ButtonLink>
      </div>

      <div className="mt-10 grid grid-cols-[minmax(0,1fr)] gap-6 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-10">
        {/* Day-by-day plan */}
        <section aria-labelledby="plan-h" className="order-2 lg:order-1">
          <h2 id="plan-h" className="text-title text-ink">Your day-by-day plan</h2>
          <p className="mt-1 text-sm text-muted">{persona.minutesPerDay} minutes a day, {course.totalWeeks} weeks</p>
          <ol className="mt-5 grid grid-cols-[minmax(0,1fr)] gap-6">
            {weeks.map((w) => (
              <li key={w}>
                <h3 className="mb-2 text-sm tracking-normal text-muted">Week {w}</h3>
                <ol className="relative grid grid-cols-[minmax(0,1fr)] gap-1 border-l border-rule pl-5">
                  {plan.filter((l) => l.week === w).map((l) => {
                    const done = completed.includes(l.id)
                    const today = l.id === current.id && !done
                    return (
                      <li key={l.id} className={`relative flex items-center justify-between gap-3 rounded-control px-3 py-2.5 ${today ? 'bg-paper-2 ring-1 ring-accent/60' : ''}`}>
                        <span className={`absolute -left-[31px] grid size-5 place-items-center rounded-full ${done ? 'bg-done text-accent-ink' : today ? 'bg-accent text-accent-ink' : 'border border-rule bg-paper text-muted'}`}>
                          {done ? <Check aria-hidden className="size-3" /> : today ? <Play aria-hidden className="size-2.5 fill-current" /> : <Lock aria-hidden className="size-2.5" />}
                        </span>
                        <span className="min-w-0">
                          <span className={`flex items-center gap-1.5 ${done || today ? 'text-ink' : 'text-ink-2'}`}>
                            {l.remedial && <Sparkles aria-hidden className="size-3.5 shrink-0 text-accent-text" />}
                            <span className="truncate">{l.topic}</span>
                          </span>
                          <span className="block text-sm text-muted">Day {l.day}, {l.segmentMinutes} min clip + practice</span>
                        </span>
                        <span className={`shrink-0 text-sm ${done ? 'text-done' : today ? 'text-accent-text' : 'text-muted'}`}>
                          {done ? 'Done' : today ? 'Today' : 'Upcoming'}
                        </span>
                      </li>
                    )
                  })}
                </ol>
              </li>
            ))}
          </ol>
        </section>

        <div className="order-1 grid content-start gap-6 lg:order-2">
          {/* Streak */}
          <Card className="flex items-center gap-4 p-5">
            <span className="grid size-12 shrink-0 place-items-center rounded-full bg-accent-soft">
              <Flame aria-hidden className="size-6 text-accent-text" />
            </span>
            <div>
              <p className="num text-title font-semibold text-ink">{persona.streakDays}-day streak</p>
              <p className="text-sm text-muted">One lesson tomorrow keeps it going.</p>
            </div>
          </Card>

          {/* Weekly progress */}
          <Card className="p-5">
            <h2 className="text-base font-semibold tracking-normal text-ink">Weekly progress</h2>
            <p className="text-sm text-muted">Average minutes a day, goal {persona.minutesPerDay}</p>
            <div className="relative mt-5 flex h-36 items-end gap-3" role="img" aria-label={`Average minutes a day per week: ${dashboard.weeklyMinutes.map((m, i) => `week ${i + 1} ${m}`).join(', ')}`}>
              <span aria-hidden="true" className="absolute inset-x-0 border-t border-dashed border-muted/50" style={{ bottom: `${(persona.minutesPerDay / maxMin) * 100}%` }} />
              {dashboard.weeklyMinutes.map((m, i) => (
                <div key={i} className="flex h-full flex-1 flex-col items-center justify-end gap-1.5">
                  <span className="num text-[0.8125rem] text-muted">{m || ''}</span>
                  <motion.span
                    className={`w-full origin-bottom rounded-t-[4px] ${i + 1 === dashboard.currentWeek ? 'bg-accent' : i + 1 < dashboard.currentWeek ? 'bg-done/70' : 'bg-paper-3'}`}
                    style={{ height: `${Math.max(4, (m / maxMin) * 100)}%` }}
                    initial={reduce ? false : { scaleY: 0 }}
                    animate={{ scaleY: 1 }}
                    transition={{ delay: i * 0.06, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                  />
                </div>
              ))}
            </div>
            <div className="mt-2 flex gap-3 text-center text-[0.8125rem] text-muted" aria-hidden="true">
              {dashboard.weeklyMinutes.map((_, i) => <span key={i} className="flex-1">W{i + 1}</span>)}
            </div>
          </Card>

          {/* Skills */}
          <Card className="p-5">
            <h2 className="text-base font-semibold tracking-normal text-ink">Skills</h2>
            <p className="text-sm text-muted">From your quizzes so far</p>
            <div className="mt-5 grid gap-4">
              {dashboard.skills.map((s) => (
                <ProgressBar key={s.name} label={s.name} value={s.value} tone={s.value >= 70 ? 'done' : 'accent'} />
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}
