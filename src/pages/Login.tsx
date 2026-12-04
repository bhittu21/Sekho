import { useNavigate } from 'react-router-dom'
import { LogIn, ShieldCheck } from 'lucide-react'
import { Button } from '../components/Button'
import { CutBar } from '../components/CutBar'
import { lessons, persona } from '../data/demo'

export default function Login() {
  const navigate = useNavigate()
  const l = lessons[5]
  return (
    <section className="container-app grid min-h-[calc(100dvh-8rem)] place-items-center py-12">
      <div className="glass-strong w-full max-w-md rounded-[28px] p-6 sm:p-10">
        <CutBar start={l.start} end={l.end} fullMinutes={l.fullVideoMinutes} className="mb-8" />
        <h1 className="text-section text-ink">Start your free course</h1>
        <p className="mt-3 text-ink-2">Sign in to save your plan, quizzes and certificate.</p>
        <Button size="lg" className="mt-8 w-full" onClick={() => navigate('/onboard')}>
          <LogIn aria-hidden className="size-5" />
          Continue with Google
        </Button>
        <p className="mt-4 flex items-start gap-2 text-sm text-muted">
          <ShieldCheck aria-hidden className="mt-0.5 size-4 shrink-0" />
          Prototype: no real sign-in happens. You will continue as {persona.name}, our demo learner.
        </p>
      </div>
    </section>
  )
}
