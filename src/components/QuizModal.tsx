import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, X } from 'lucide-react'
import type { Lesson } from '../data/demo'
import { QuizCard } from './QuizCard'
import { Button } from './Button'

type Props = { lesson: Lesson | null; onClose: () => void; onFinish: (wrongCount: number) => void }

export function QuizModal({ lesson, onClose, onFinish }: Props) {
  const [i, setI] = useState(0)
  const [answered, setAnswered] = useState(false)
  const [wrong, setWrong] = useState(0)
  const dialogRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!lesson) return
    setI(0); setAnswered(false); setWrong(0)
    const prev = document.activeElement as HTMLElement | null
    const t = window.setTimeout(() => dialogRef.current?.querySelector<HTMLElement>('button')?.focus(), 50)
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'Tab' && dialogRef.current) {
        const f = dialogRef.current.querySelectorAll<HTMLElement>('button:not(:disabled)')
        if (!f.length) return
        const first = f[0], last = f[f.length - 1]
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus() }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus() }
      }
    }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.clearTimeout(t)
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
      prev?.focus()
    }
  }, [lesson, onClose])

  const q = lesson?.quiz[i]
  const last = lesson ? i === lesson.quiz.length - 1 : false

  function next() {
    if (!lesson) return
    if (last) onFinish(wrong)
    else { setI(i + 1); setAnswered(false) }
  }

  return (
    <AnimatePresence>
      {lesson && q && (
        <motion.div
          className="fixed inset-0 z-50 flex items-end justify-center bg-ink/40 p-0 backdrop-blur-[2px] sm:items-center sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onMouseDown={(e) => e.target === e.currentTarget && onClose()}
        >
          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="quiz-title"
            className="max-h-[92dvh] w-full max-w-lg overflow-y-auto rounded-t-panel border border-rule bg-paper-2 p-5 shadow-lift sm:rounded-panel sm:p-7"
            initial={{ y: 24, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 16, opacity: 0 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="mb-5 flex items-start justify-between gap-4">
              <div>
                <p className="text-sm text-muted">Quick check, question {i + 1} of {lesson.quiz.length}</p>
                <h2 id="quiz-title" className="mt-0.5 text-title text-ink">{lesson.topic}</h2>
              </div>
              <button onClick={onClose} aria-label="Close quiz" className="press -mt-1 -mr-2 grid size-11 place-items-center rounded-control text-muted hover:bg-paper-3 hover:text-ink">
                <X aria-hidden className="size-5" />
              </button>
            </div>
            <QuizCard
              key={q.id}
              q={q}
              onAnswered={(correct) => { setAnswered(true); if (!correct) setWrong((w) => w + 1) }}
            />
            <Button size="lg" className="mt-6 w-full" onClick={next} disabled={!answered}>
              {last ? 'Finish & continue' : 'Next question'}
              <ArrowRight aria-hidden className="size-5" />
            </Button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
