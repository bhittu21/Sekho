import { useState } from 'react'
import { ArrowRight, Check, Info } from 'lucide-react'
import { certificate, contactUrl, pricing } from '../data/demo'
import { Button, ButtonLink } from '../components/Button'
import { Badge } from '../components/Badge'
import { Tilt } from '../components/fx/Tilt'

export default function Business() {
  const [showContact, setShowContact] = useState(false)
  function talk() {
    setShowContact(true)
    window.setTimeout(() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth', block: 'center' }), 50)
  }
  return (
    <section className="container-app py-10 lg:py-16">
      <div className="max-w-2xl">
        <h1 className="text-section text-ink">Free for learners. Paid by the people who need skilled graduates.</h1>
        <p className="mt-4 text-lead text-ink-2">Every learner gets the full course, quizzes, exam and certificate at no cost. Pro, campus and employer plans fund it.</p>
      </div>

      <ul className="mt-12 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {pricing.map((p) => {
          const free = p.id === 'free'
          return (
            <li key={p.id}>
              <Tilt className="h-full" max={4}>
              <div className={`glass flex h-full flex-col rounded-panel p-5 sm:p-6 ${free ? 'border-accent/60 ring-1 ring-accent/30' : ''}`}>
              <div className="flex items-center justify-between gap-3">
                <h2 className="text-title text-ink">{p.name}</h2>
                {free && <Badge tone="accent">For learners</Badge>}
                {p.id === 'pro' && <Badge>Coming soon</Badge>}
              </div>
              <p className="mt-1 text-sm text-muted">{p.who}</p>
              <p className="mt-6">
                <span className="num block font-display text-[1.875rem] leading-tight font-semibold break-words text-ink">{p.price}</span>
                <span className="mt-1 block text-sm text-muted">{p.per}</span>
              </p>
              <ul className="mt-6 grid flex-1 content-start gap-2.5">
                {p.features.map((f) => (
                  <li key={f} className="flex gap-2.5 text-ink-2">
                    <Check aria-hidden className="mt-0.5 size-4 shrink-0 text-done" />
                    {f}
                  </li>
                ))}
              </ul>
              <div className="mt-6">
                {free ? (
                  <ButtonLink to="/login" className="w-full">
                    {p.cta}
                    <ArrowRight aria-hidden className="size-4" />
                  </ButtonLink>
                ) : p.id === 'pro' ? (
                  <Button variant="secondary" className="w-full" disabled>{p.cta}</Button>
                ) : (
                  <Button variant="secondary" className="w-full" onClick={talk}>{p.cta}</Button>
                )}
              </div>
              </div>
              </Tilt>
            </li>
          )
        })}
      </ul>

      <div className="mt-8 glass flex gap-3 rounded-panel p-4 sm:p-5">
        <Info aria-hidden className="mt-0.5 size-5 shrink-0 text-accent-text" />
        <p className="text-ink-2">
          <strong className="font-semibold text-ink">About certificates.</strong> {certificate.note} They show that a learner finished a course and passed its exam, with the full breakdown public on the verification page.
        </p>
      </div>

      <div className="mt-16 grid gap-8 border-t border-rule pt-10 md:grid-cols-2 md:gap-14">
        <div>
          <h2 className="text-title text-ink">Hiring? Check a certificate now</h2>
          <p className="mt-2 text-ink-2">Every Sekho certificate has a public page with the exam breakdown and skills covered.</p>
          <ButtonLink to={`/verify/${certificate.id}`} variant="secondary" className="mt-5">Verify {certificate.id}</ButtonLink>
        </div>
        <div id="contact" className={`rounded-control transition-[background-color] duration-200 ${showContact ? 'glass p-5' : ''}`}>
          <h2 className="text-title text-ink">Talk to us</h2>
          <p className="mt-2 text-ink-2">For campus licences and employer plans, reach the team through the project page.</p>
          <a href={contactUrl} target="_blank" rel="noreferrer" className="press mt-2 inline-flex min-h-11 items-center gap-1.5 rounded-[4px] text-accent-text underline underline-offset-4 hover:text-ink">
            github.com/bhittu21/Sekho<span className="sr-only"> (opens in a new tab)</span>
          </a>
        </div>
      </div>
    </section>
  )
}
