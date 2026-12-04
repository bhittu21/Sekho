import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, Check, CircleAlert, Clock, Loader2, Target } from 'lucide-react'
import { exam, course } from '../data/demo'
import { Button, ButtonLink } from '../components/Button'
import { Badge } from '../components/Badge'
import { Card } from '../components/Card'
import { ProgressBar } from '../components/ProgressBar'
import { Confetti } from '../components/Confetti'

type Phase = 'taking' | 'grading' | 'result'
const ease = [0.16, 1, 0.3, 1] as const

function Grading({ onDone }: { onDone: () => void }) {
  const [step, setStep] = useState(0)
  useEffect(() => {
    if (step >= exam.gradingSteps.length) {
      const t = window.setTimeout(onDone, 400)
      return () => window.clearTimeout(t)
    }
    const t = window.setTimeout(() => setStep((s) => s + 1), 900)
    return () => window.clearTimeout(t)
  }, [step, onDone])
  return (
    <section className="container-app max-w-xl py-16" aria-live="polite">
      <h1 className="text-section text-ink">Grading your exam</h1>
      <p className="mt-2 text-ink-2">This takes a few seconds.</p>
      <ol className="mt-8 grid gap-3">
        {exam.gradingSteps.map((s, i) => (
          <li key={s} className={`flex items-center gap-3 ${i > step ? 'opacity-50' : ''}`}>
            <span className="grid size-6 place-items-center">
              {i < step ? <Check aria-label="Done" className="size-5 text-done" /> : i === step ? <Loader2 aria-label="Working" className="size-5 animate-spin text-accent-text" /> : <span className="size-2 rounded-full bg-rule" />}
            </span>
            <span className={i === step ? 'text-ink' : 'text-ink-2'}>{s}</span>
          </li>
        ))}
      </ol>
      <p className="mt-8 text-sm text-muted">Prototype: grading is simulated and the result is pre-filled.</p>
    </section>
  )
}

function Result() {
  const reduce = useReducedMotion()
  const passed = exam.score >= exam.passMark
  const [n, setN] = useState(reduce ? exam.score : 0)
  useEffect(() => {
    if (reduce) return
    const t0 = performance.now()
    let raf = 0
    const tick = (t: number) => {
      const p = Math.min(1, (t - t0) / 900)
      setN(Math.round(exam.score * (1 - Math.pow(1 - p, 3))))
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [reduce])
  return (
    <section className="container-app py-10 lg:py-14">
      {passed && <Confetti />}
      <div className="grid gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-14">
        <div>
          <Badge tone="done">Passed, pass mark {exam.passMark}%</Badge>
          <p className="num mt-4 font-display text-[clamp(5rem,16vw,8.5rem)] leading-none font-semibold tracking-[-0.03em] text-ink">{n}%</p>
          <h1 className="mt-4 text-section text-ink">You passed {course.title}</h1>
          <p className="mt-2 text-ink-2">Your certificate of completion is ready.</p>
          <ButtonLink to="/certificate" size="lg" className="mt-8 w-full sm:w-auto">
            Get your certificate
            <ArrowRight aria-hidden className="size-5" />
          </ButtonLink>
        </div>
        <div className="grid content-start gap-6">
          <Card className="p-5 sm:p-6">
            <h2 className="text-base font-semibold tracking-normal text-ink">Section breakdown</h2>
            <div className="mt-5 grid gap-4">
              {exam.sections.map((s) => (
                <div key={s.name}>
                  <ProgressBar label={`${s.name}, ${s.score} of ${s.max}`} value={s.score} max={s.max} tone="done" />
                </div>
              ))}
            </div>
          </Card>
          <Card className="p-5 sm:p-6">
            <h2 className="text-base font-semibold tracking-normal text-ink">Rubric feedback</h2>
            <ul className="mt-4 grid gap-4">
              {exam.rubric.map((r) => (
                <li key={r.label} className="flex gap-3">
                  {r.good ? <Check aria-label="Strength" className="mt-0.5 size-5 shrink-0 text-done" /> : <CircleAlert aria-label="To improve" className="mt-0.5 size-5 shrink-0 text-accent-text" />}
                  <div>
                    <p className="text-ink">{r.label}</p>
                    <p className="text-ink-2">{r.note}</p>
                  </div>
                </li>
              ))}
            </ul>
          </Card>
        </div>
      </div>
    </section>
  )
}

export default function Exam() {
  const [phase, setPhase] = useState<Phase>('taking')
  const [mcq, setMcq] = useState<Record<string, number>>({})
  const [short, setShort] = useState('')
  const [code, setCode] = useState('')
  const answered = Object.keys(mcq).length + (short.trim() ? 1 : 0) + (code.trim() ? 1 : 0)
  const total = exam.mcq.length + 2

  function fillDemo() {
    setMcq(Object.fromEntries(exam.mcq.map((q, i) => [q.id, i === 3 ? 0 : q.answer])))
    setShort(exam.shortAnswer.demoAnswer)
    setCode(exam.coding.demoAnswer)
  }
  function submit() {
    setPhase('grading')
    window.scrollTo(0, 0)
  }

  return (
    <AnimatePresence mode="wait">
      {phase === 'grading' && (
        <motion.div key="g" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}>
          <Grading onDone={() => setPhase('result')} />
        </motion.div>
      )}
      {phase === 'result' && (
        <motion.div key="r" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.24, ease }}>
          <Result />
        </motion.div>
      )}
      {phase === 'taking' && (
        <motion.div key="t" exit={{ opacity: 0 }} transition={{ duration: 0.15 }}>
          <section className="container-app max-w-3xl py-8 lg:py-12">
            <p className="text-muted">Final exam</p>
            <h1 className="mt-1 text-section text-ink">{course.title}</h1>
            <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-ink-2">
              <span className="inline-flex items-center gap-2"><Clock aria-hidden className="size-4 text-muted" />{exam.durationMinutes} minutes</span>
              <span className="inline-flex items-center gap-2"><Target aria-hidden className="size-4 text-muted" />Pass mark {exam.passMark}%</span>
              <span>{exam.mcq.length} multiple choice, 1 short answer, 1 coding task</span>
            </div>
            <Button variant="secondary" className="mt-6" onClick={fillDemo}>Fill in Rafi's answers (demo)</Button>

            <h2 className="mt-12 text-title text-ink">Part 1: Multiple choice</h2>
            <ol className="mt-5 grid grid-cols-[minmax(0,1fr)] gap-5">
              {exam.mcq.map((q, qi) => (
                <li key={q.id}>
                  <Card className="p-4 sm:p-6">
                    <fieldset className="min-w-0">
                      <legend className="text-ink">
                        <span className="mr-2 text-sm text-muted">{qi + 1}.</span>
                        <span className="font-semibold">{q.question}</span>
                      </legend>
                      {q.code && (
                        <pre className="mt-3 overflow-x-auto rounded-control border border-rule bg-paper-3 p-3 text-[0.875rem] leading-relaxed text-ink-2"><code>{q.code}</code></pre>
                      )}
                      <div className="mt-4 grid gap-2">
                        {q.options.map((o, i) => {
                          const checked = mcq[q.id] === i
                          return (
                            <label key={o} className={`press flex min-h-12 cursor-pointer items-center gap-3 rounded-control border px-4 py-2.5 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-accent ${checked ? 'border-accent bg-accent/10' : 'border-rule hover:border-ink-2 hover:bg-paper-3'}`}>
                              <input type="radio" name={q.id} checked={checked} onChange={() => setMcq((m) => ({ ...m, [q.id]: i }))} className="size-4 accent-accent" />
                              <span className={`text-ink ${/[;(<]/.test(o) ? 'font-mono text-[0.9375rem]' : ''}`}>{o}</span>
                            </label>
                          )
                        })}
                      </div>
                    </fieldset>
                  </Card>
                </li>
              ))}
            </ol>

            <h2 className="mt-12 text-title text-ink">Part 2: Short answer</h2>
            <label htmlFor="short" className="mt-3 block text-ink-2">{exam.shortAnswer.question}</label>
            <textarea id="short" rows={4} value={short} onChange={(e) => setShort(e.target.value)} className="mt-3 w-full rounded-control border border-muted bg-paper-2 p-3 text-ink placeholder:text-muted focus:border-ink-2 focus:outline-none focus-visible:outline-2 focus-visible:outline-accent" placeholder="Write 2 or 3 sentences" />

            <h2 className="mt-12 text-title text-ink">Part 3: Coding task</h2>
            <label htmlFor="code" className="mt-3 block text-ink-2">{exam.coding.question}</label>
            <textarea id="code" rows={9} spellCheck={false} value={code} onChange={(e) => setCode(e.target.value)} className="mt-3 w-full rounded-control border border-muted bg-paper-3 p-3 font-mono text-[0.875rem] leading-relaxed text-ink placeholder:text-muted focus:border-ink-2 focus:outline-none focus-visible:outline-2 focus-visible:outline-accent" placeholder="int sumArray(const int* arr, int n) {&#10;  // your code&#10;}" />

            <div className="sticky bottom-0 -mx-4 mt-10 border-t border-rule bg-paper/95 px-4 py-4 backdrop-blur-sm sm:mx-0 sm:rounded-panel sm:border sm:px-5">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-sm text-muted"><span className="num text-ink">{answered}</span> of {total} answered</p>
                <Button size="lg" onClick={submit} disabled={answered < total} className="w-full sm:w-auto">
                  Submit exam
                  <ArrowRight aria-hidden className="size-5" />
                </Button>
              </div>
            </div>
          </section>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
