import { Link } from 'react-router-dom'
import { Download, ShieldCheck } from 'lucide-react'
import { certificate, course, exam, persona } from '../data/demo'
import { Button } from '../components/Button'
import { QrCode } from '../components/QrCode'
import { LogoMark } from '../components/Logo'

export default function Certificate() {
  const verifyPath = `/verify/${certificate.id}`
  const verifyUrl = `${window.location.origin}${window.location.pathname}#${verifyPath}`
  return (
    <section className="container-app py-8 lg:py-12">
      <div className="no-print flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-section text-ink">Your certificate</h1>
          <p className="mt-2 text-ink-2">Download it, or share the verification link with employers.</p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row">
          <Link to={verifyPath} className="press inline-flex min-h-11 items-center justify-center gap-2 rounded-control px-4 whitespace-nowrap text-ink-2 rounded-full hover:bg-paper-2/70 hover:text-ink">
            <ShieldCheck aria-hidden className="size-4" />
            Public verification page
          </Link>
          <Button size="lg" onClick={() => window.print()}>
            <Download aria-hidden className="size-5" />
            Download PDF
          </Button>
        </div>
      </div>

      <article
        className="print-sheet mt-8 overflow-hidden rounded-panel bg-sheet text-sheet-ink shadow-lift"
        aria-label="Certificate of completion"
      >
        <div className="flex h-2" aria-hidden="true">
          <span className="flex-1 bg-brand" />
        </div>
        <div className="p-6 sm:p-10 lg:p-14">
          <div className="flex items-start justify-between gap-4">
            <p className="flex items-center gap-2 font-display text-[1.375rem] font-semibold"><LogoMark className="size-7" />Sekho <span className="font-bn-display text-base text-sheet-muted">শেখো</span></p>
            <p className="text-right font-mono text-sm text-sheet-muted">{certificate.id}</p>
          </div>

          <p className="mt-10 font-display text-[1.375rem] text-sheet-muted sm:mt-14">Certificate of Completion</p>
          <p className="mt-6 text-sheet-muted">This certifies that</p>
          <p className="mt-1 font-display text-[clamp(2.25rem,6vw,4rem)] leading-tight font-semibold tracking-[-0.015em]">{persona.fullName}</p>
          <p className="mt-3 max-w-2xl text-lg">
            has completed <strong className="font-semibold">{course.title}</strong>, a {certificate.hours}-hour personalised course, and passed the final exam with {exam.score}%.
          </p>

          <div className="mt-10 grid gap-8 border-t border-sheet-ink/15 pt-8 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-end">
            <div>
              <p className="text-sm text-sheet-muted">Skills covered</p>
              <ul className="mt-2 flex flex-wrap gap-2">
                {certificate.skills.map((s) => (
                  <li key={s} className="rounded-full border border-sheet-ink/20 px-3 py-1 text-sm">{s}</li>
                ))}
              </ul>
              <dl className="mt-6 grid grid-cols-2 gap-4 text-sm sm:max-w-md">
                <div><dt className="text-sheet-muted">Issued</dt><dd className="font-semibold">{certificate.issued}</dd></div>
                <div><dt className="text-sheet-muted">Verify at</dt><dd className="font-mono break-all">#{verifyPath}</dd></div>
              </dl>
            </div>
            <figure className="flex flex-col items-start gap-1 sm:items-end">
              <QrCode value={verifyUrl} label={`QR code linking to the verification page for ${certificate.id}`} className="w-28 text-sheet-ink sm:w-32" />
              <figcaption className="text-xs text-sheet-muted">Scan to verify</figcaption>
            </figure>
          </div>
          <p className="mt-8 text-sm text-sheet-muted">{certificate.note}</p>
        </div>
      </article>
    </section>
  )
}
