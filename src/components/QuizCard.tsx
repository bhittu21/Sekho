import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Check, X } from 'lucide-react'
import type { MCQ } from '../data/demo'

type Props = { q: MCQ; index?: number; total?: number; onAnswered?: (correct: boolean, choice: number) => void; locked?: boolean }

export function QuizCard({ q, index, total, onAnswered, locked = false }: Props) {
  const [choice, setChoice] = useState<number | null>(null)
  const answered = choice !== null
  const correct = choice === q.answer
  function pick(i: number) {
    if (answered || locked) return
    setChoice(i)
    onAnswered?.(i === q.answer, i)
  }
  return (
    <fieldset className="min-w-0">
      {index !== undefined && total !== undefined && (
        <p className="mb-2 text-sm text-muted">Question {index + 1} of {total}</p>
      )}
      <legend className="sr-only">{q.question}</legend>
      <p className="text-title font-semibold text-ink">{q.question}</p>
      {q.code && (
        <pre className="mt-3 overflow-x-auto rounded-control border border-rule bg-paper-3 p-3 text-[0.875rem] leading-relaxed text-ink-2"><code>{q.code}</code></pre>
      )}
      <div className="mt-4 grid gap-2">
        {q.options.map((opt, i) => {
          const isChoice = choice === i
          const isAnswer = i === q.answer
          let state = 'border-paper-2 bg-paper-2/60 hover:-translate-y-0.5 hover:border-accent/50 hover:bg-paper-2 hover:shadow-soft'
          if (answered && isAnswer) state = 'border-done bg-done/10'
          else if (answered && isChoice) state = 'border-error bg-error/10'
          else if (answered) state = 'border-rule opacity-60'
          return (
            <button
              key={i}
              onClick={() => pick(i)}
              disabled={answered && !isChoice && !isAnswer}
              aria-pressed={isChoice}
              className={`press flex min-h-12 w-full items-center justify-between gap-3 rounded-control border px-4 py-2.5 text-left text-ink disabled:cursor-default disabled:opacity-60 ${state}`}
            >
              <span className={/[;<{(]/.test(opt) ? 'font-mono text-[0.9375rem]' : ''}>{opt}</span>
              {answered && isAnswer && <Check aria-label="Correct answer" className="size-5 shrink-0 text-done" />}
              {answered && isChoice && !isAnswer && <X aria-label="Your answer" className="size-5 shrink-0 text-error" />}
            </button>
          )
        })}
      </div>
      <AnimatePresence>
        {answered && (
          <motion.p
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2 }}
            className={`mt-3 text-[0.9375rem] ${correct ? 'text-done' : 'text-error'}`}
            role="status"
          >
            {correct ? 'Correct. ' : 'Not quite. '}
            <span className="text-ink-2">{q.explain}</span>
          </motion.p>
        )}
      </AnimatePresence>
    </fieldset>
  )
}
