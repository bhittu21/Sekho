import { useCallback, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowRight, Lightbulb, MonitorPlay } from 'lucide-react'
import { course, remedialAfterLessonId, remedialMessage } from '../data/demo'
import { useProgress } from '../lib/progress'
import { Sidebar } from '../components/Sidebar'
import { VideoPlayer } from '../components/VideoPlayer'
import { Button } from '../components/Button'
import { Badge } from '../components/Badge'
import { formatTime } from '../lib/time'
import { QuizModal } from '../components/QuizModal'
import { Toast } from '../components/Toast'

export default function Course() {
  const navigate = useNavigate()
  const { plan, completed, current, currentId, setCurrent, completeCurrent, addRemedial, remedialAdded } = useProgress()
  const [quizOpen, setQuizOpen] = useState(false)
  const [toast, setToast] = useState<string | null>(null)
  const closeQuiz = useCallback(() => setQuizOpen(false), [])
  const index = plan.findIndex((l) => l.id === current.id)
  const allDone = plan.every((l) => completed.includes(l.id))
  const isDone = completed.includes(current.id)

  function onContinue() {
    if (allDone) return navigate('/exam')
    if (!isDone && current.quiz.length > 0) return setQuizOpen(true)
    completeCurrent()
  }

  function onQuizFinish(wrong: number) {
    setQuizOpen(false)
    if (wrong > 0 && current.id === remedialAfterLessonId && !remedialAdded) {
      addRemedial()
      setToast(remedialMessage)
      window.setTimeout(() => setToast(null), 6000)
    }
    completeCurrent()
  }

  return (
    <div className="container-app py-6 lg:py-10">
      <div className="grid gap-6 lg:grid-cols-[340px_minmax(0,1fr)] lg:gap-10">
        <div className="order-2 lg:order-1 lg:sticky lg:top-24 lg:max-h-[calc(100dvh-7rem)] lg:self-start lg:overflow-y-auto lg:rounded-panel">
          <Sidebar title={course.title} plan={plan} completed={completed} currentId={currentId} onSelect={setCurrent} />
        </div>

        <article className="order-1 min-w-0 lg:order-2">
          <VideoPlayer lesson={current} />
          <div className="mt-5 flex flex-wrap items-center gap-2 text-sm text-muted">
            <span>Week {current.week}, lesson {index + 1} of {plan.length}</span>
            {current.remedial && <Badge tone="accent">Catch-up added for you</Badge>}
            {isDone && <Badge tone="done">Completed</Badge>}
          </div>
          <h1 className="mt-2 text-section text-ink">{current.topic}</h1>
          <p className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-ink-2">
            <span className="inline-flex items-center gap-1.5"><MonitorPlay aria-hidden className="size-4 text-muted" />{current.channel}</span>
            <span className="text-muted">
              <span className="font-mono text-[0.9375rem]">{formatTime(current.start)}–{formatTime(current.end)}</span>, {current.segmentMinutes} of {current.fullVideoMinutes} min
            </span>
          </p>

          <aside className="mt-6 flex gap-3 rounded-panel border border-rule bg-paper-2 p-4 sm:p-5" aria-label="Why this video">
            <Lightbulb aria-hidden className="mt-0.5 size-5 shrink-0 text-accent-text" />
            <div>
              <h2 className="text-base font-semibold tracking-normal text-ink">Why this video</h2>
              <p className="mt-1 text-ink-2">{current.whyThisVideo}</p>
            </div>
          </aside>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Button size="lg" onClick={onContinue} className="w-full sm:w-auto">
              {allDone ? 'Take the final exam' : isDone ? 'Continue to next lesson' : 'Mark complete & continue'}
              <ArrowRight aria-hidden className="size-5" />
            </Button>
            {!allDone && current.quiz.length > 0 && !isDone && (
              <p className="text-sm text-muted">A {current.quiz.length === 1 ? 'one-question' : `${current.quiz.length}-question`} quiz comes next.</p>
            )}
          </div>
        </article>
      </div>
      <QuizModal lesson={quizOpen ? current : null} onClose={closeQuiz} onFinish={onQuizFinish} />
      <Toast message={toast} onClose={() => setToast(null)} />
    </div>
  )
}
