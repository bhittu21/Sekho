import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, Send, Target, TriangleAlert, CalendarDays, Gauge } from 'lucide-react'
import { onboarding } from '../data/demo'
import { Button, ButtonLink } from '../components/Button'
import { Badge } from '../components/Badge'

type Msg = { id: string; from: 'bot' | 'user'; text: string }

const ease = [0.16, 1, 0.3, 1] as const

function Bubble({ m }: { m: Msg }) {
  const reduce = useReducedMotion()
  const user = m.from === 'user'
  return (
    <motion.li
      initial={reduce ? false : { opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2, ease }}
      className={`flex ${user ? 'justify-end' : 'justify-start'}`}
    >
      <p className={`max-w-[85%] rounded-panel px-4 py-2.5 ${user ? 'rounded-br-[4px] bg-brand text-accent-ink' : 'rounded-bl-[4px] border border-rule bg-paper-2 text-ink'}`}>
        {m.text}
      </p>
    </motion.li>
  )
}

function Typing() {
  return (
    <li className="flex" aria-label="Sekho is typing">
      <span className="flex gap-1 rounded-panel rounded-bl-[4px] border border-rule bg-paper-2 px-4 py-3.5">
        {[0, 1, 2].map((i) => (
          <motion.span
            key={i}
            className="size-1.5 rounded-full bg-muted"
            animate={{ opacity: [0.3, 1, 0.3] }}
            transition={{ duration: 1, repeat: Infinity, delay: i * 0.15 }}
          />
        ))}
      </span>
    </li>
  )
}

export default function Onboard() {
  const qs = onboarding.questions
  const [started, setStarted] = useState(false)
  const [msgs, setMsgs] = useState<Msg[]>([])
  const [step, setStep] = useState(-1) // index of question showing; qs.length = profile
  const [typing, setTyping] = useState(false)
  const endRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' })
  }, [msgs, step, typing])

  function botSays(text: string | null, next: number, delay = 700) {
    setTyping(true)
    window.setTimeout(() => {
      setTyping(false)
      if (text) setMsgs((m) => [...m, { id: `b${m.length}`, from: 'bot', text }])
      setStep(next)
    }, delay)
  }

  function start() {
    setStarted(true)
    setMsgs([{ id: 'u0', from: 'user', text: onboarding.userOpening }])
    botSays(onboarding.botIntro, 0, 900)
  }

  function answer(i: number) {
    const q = qs[step]
    setMsgs((m) => [...m, { id: `u${m.length}`, from: 'user', text: q.options[i] }])
    setStep(-1)
    const next = step + 1
    const reply = next === qs.length ? 'Thanks. Here is what I learned about you.' : q.kind === 'skill' ? 'Noted.' : 'Got it.'
    botSays(reply, next)
  }

  const q = step >= 0 && step < qs.length ? qs[step] : null
  const p = onboarding.profile

  return (
    <section className="container-app max-w-2xl py-8 sm:py-12">
      <h1 className="text-section text-ink">Tell Sekho what you want to learn</h1>
      <p className="mt-2 text-ink-2">Five quick questions, then your course is built around your answers.</p>

      <ol className="mt-8 grid gap-3" aria-live="polite">
        {msgs.map((m) => <Bubble key={m.id} m={m} />)}
        {typing && <Typing />}
      </ol>

      <AnimatePresence mode="wait">
        {q && (
          <motion.div
            key={q.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2, ease }}
            className="mt-4 rounded-panel border border-rule bg-paper-2 p-4 sm:p-6"
          >
            <div className="flex items-center justify-between gap-3 text-sm text-muted">
              <span>Question {step + 1} of {qs.length}</span>
              <Badge tone={q.kind === 'skill' ? 'accent' : 'neutral'}>{q.kind === 'skill' ? 'Skill check' : 'Your goal'}</Badge>
            </div>
            <div className="mt-2 flex gap-1" aria-hidden="true">
              {qs.map((_, i) => <span key={i} className={`h-1 flex-1 rounded-full ${i <= step ? 'bg-accent' : 'bg-paper-3'}`} />)}
            </div>
            <p className="mt-4 text-title font-semibold text-ink">{q.question}</p>
            {'code' in q && q.code && (
              <pre className="mt-3 overflow-x-auto rounded-control border border-rule bg-paper-3 p-3 text-[0.875rem] leading-relaxed text-ink-2"><code>{q.code}</code></pre>
            )}
            <div className="mt-4 grid gap-2 sm:grid-cols-2">
              {q.options.map((o, i) => (
                <button
                  key={o}
                  onClick={() => answer(i)}
                  className={`press min-h-12 rounded-control border px-4 py-2.5 text-left text-ink hover:border-ink-2 hover:bg-paper-3 border-rule`}
                >
                  {o}
                </button>
              ))}
            </div>
          </motion.div>
        )}

        {step === qs.length && (
          <motion.div
            key="profile"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.24, ease }}
            className="mt-4 rounded-panel border border-accent/50 bg-paper-2 p-5 sm:p-7"
          >
            <p className="text-sm text-muted">Your learning profile</p>
            <h2 className="mt-1 text-section text-ink">{p.level}</h2>
            <dl className="mt-5 grid gap-4 sm:grid-cols-2">
              <div className="flex gap-3">
                <Target aria-hidden className="mt-0.5 size-5 shrink-0 text-accent-text" />
                <div><dt className="text-sm text-muted">Goal</dt><dd className="text-ink">{p.goal}</dd></div>
              </div>
              <div className="flex gap-3">
                <CalendarDays aria-hidden className="mt-0.5 size-5 shrink-0 text-accent-text" />
                <div><dt className="text-sm text-muted">Plan</dt><dd className="text-ink">{p.plan}</dd></div>
              </div>
              <div className="flex gap-3">
                <TriangleAlert aria-hidden className="mt-0.5 size-5 shrink-0 text-accent-text" />
                <div><dt className="text-sm text-muted">Gaps to fill first</dt><dd className="text-ink">{p.gaps.join(', ')}</dd></div>
              </div>
              <div className="flex gap-3">
                <Gauge aria-hidden className="mt-0.5 size-5 shrink-0 text-done" />
                <div><dt className="text-sm text-muted">Already strong</dt><dd className="text-ink">{p.strengths.join(', ')}</dd></div>
              </div>
            </dl>
            <ButtonLink to="/building" size="lg" className="mt-7 w-full sm:w-auto">
              Build my course
              <ArrowRight aria-hidden className="size-5" />
            </ButtonLink>
          </motion.div>
        )}
      </AnimatePresence>

      {!started && (
        <div className="mt-6 flex items-center gap-2 rounded-panel border border-rule bg-paper-2 p-2">
          <label htmlFor="goal" className="sr-only">What do you want to learn?</label>
          <input id="goal" readOnly value={onboarding.userOpening} className="min-h-11 min-w-0 flex-1 rounded-control border border-muted bg-paper-3 px-3 text-ink focus-visible:outline-2 focus-visible:outline-ink" />
          <Button onClick={start} aria-label="Send">
            <Send aria-hidden className="size-4" />
            <span className="hidden sm:inline">Send</span>
          </Button>
        </div>
      )}
      <div ref={endRef} />
    </section>
  )
}
