import { useParams } from 'react-router-dom'
import { BadgeCheck, SearchX } from 'lucide-react'
import { certificate, course, exam, persona } from '../data/demo'
import { Card } from '../components/Card'
import { ButtonLink } from '../components/Button'

export default function Verify() {
  const { id = '' } = useParams()
  const valid = id.toUpperCase() === certificate.id

  if (!valid) {
    return (
      <section className="container-app max-w-xl py-16">
        <SearchX aria-hidden className="size-10 text-error" />
        <h1 className="mt-4 text-section text-ink">No certificate found</h1>
        <p className="mt-2 text-ink-2">We could not find a Sekho certificate with the ID <span className="font-mono text-ink">{id || '(none)'}</span>. Check the ID and try again.</p>
        <ButtonLink to="/" variant="secondary" className="mt-8">Go to Sekho</ButtonLink>
      </section>
    )
  }

  return (
    <section className="container-app max-w-2xl py-10 lg:py-16">
      <p className="text-muted">Certificate verification</p>
      <div className="mt-3 flex items-center gap-3">
        <BadgeCheck aria-hidden className="size-9 shrink-0 text-done" />
        <h1 className="text-section text-ink">Valid certificate</h1>
      </div>
      <p className="mt-3 text-ink-2">This certificate was issued by Sekho and has not been changed.</p>

      <Card className="mt-8 p-5 sm:p-7">
        <dl className="grid gap-5 sm:grid-cols-2">
          <div><dt className="text-sm text-muted">Learner</dt><dd className="text-title font-semibold text-ink">{persona.fullName}</dd></div>
          <div><dt className="text-sm text-muted">Certificate ID</dt><dd className="font-mono text-ink">{certificate.id}</dd></div>
          <div><dt className="text-sm text-muted">Course</dt><dd className="text-ink">{course.title}</dd></div>
          <div><dt className="text-sm text-muted">Issued</dt><dd className="text-ink">{certificate.issued}</dd></div>
          <div><dt className="text-sm text-muted">Final exam</dt><dd className="text-ink">{exam.score}% (pass mark {exam.passMark}%)</dd></div>
          <div><dt className="text-sm text-muted">Study time</dt><dd className="text-ink">{certificate.hours} hours</dd></div>
        </dl>
        <div className="mt-6 border-t border-rule pt-5">
          <p className="text-sm text-muted">Skills covered</p>
          <ul className="mt-3 flex flex-wrap gap-2">
            {certificate.skills.map((s) => (
              <li key={s} className="rounded-full border border-done/50 px-3 py-1 text-sm text-ink">{s}</li>
            ))}
          </ul>
        </div>
        <div className="mt-6 border-t border-rule pt-5">
          <p className="text-sm text-muted">Exam breakdown</p>
          <ul className="mt-2 grid gap-1.5">
            {exam.sections.map((s) => (
              <li key={s.name} className="flex justify-between gap-4 text-ink-2"><span>{s.name}</span><span className="num">{s.score} / {s.max}</span></li>
            ))}
          </ul>
        </div>
      </Card>
      <p className="mt-4 text-sm text-muted">{certificate.note}</p>
    </section>
  )
}
