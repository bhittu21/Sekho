import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { demoCompletedIds, demoCurrentId, lessons, remedialAfterLessonId, remedialLesson, type Lesson } from '../data/demo'

// Demo-only learner state, kept in localStorage so the course and dashboard agree.
type State = { completed: string[]; currentId: string; remedialAdded: boolean }
type Ctx = State & {
  plan: Lesson[]
  current: Lesson
  setCurrent: (id: string) => void
  completeCurrent: () => void
  addRemedial: () => void
  reset: () => void
}

const KEY = 'sekho-progress-v1'
const initial: State = { completed: demoCompletedIds, currentId: demoCurrentId, remedialAdded: false }

function load(): State {
  try {
    const raw = localStorage.getItem(KEY)
    return raw ? { ...initial, ...JSON.parse(raw) } : initial
  } catch {
    return initial
  }
}

export function buildPlan(remedialAdded: boolean): Lesson[] {
  if (!remedialAdded) return lessons
  const i = lessons.findIndex((l) => l.id === remedialAfterLessonId)
  return [...lessons.slice(0, i + 1), remedialLesson, ...lessons.slice(i + 1)]
}

const ProgressContext = createContext<Ctx | null>(null)

export function ProgressProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<State>(load)
  useEffect(() => localStorage.setItem(KEY, JSON.stringify(state)), [state])

  const plan = useMemo(() => buildPlan(state.remedialAdded), [state.remedialAdded])

  const current = plan.find((l) => l.id === state.currentId) ?? plan[0]

  const value: Ctx = {
    ...state,
    plan,
    current,
    setCurrent: (id) => setState((s) => ({ ...s, currentId: id })),
    completeCurrent: () =>
      setState((s) => {
        const completed = s.completed.includes(s.currentId) ? s.completed : [...s.completed, s.currentId]
        const next = buildPlan(s.remedialAdded).find((l) => !completed.includes(l.id))
        return { ...s, completed, currentId: next?.id ?? s.currentId }
      }),
    addRemedial: () => setState((s) => ({ ...s, remedialAdded: true })),
    reset: () => setState(initial),
  }
  return <ProgressContext.Provider value={value}>{children}</ProgressContext.Provider>
}

export function useProgress() {
  const ctx = useContext(ProgressContext)
  if (!ctx) throw new Error('useProgress must be used inside ProgressProvider')
  return ctx
}
