import { motion, useReducedMotion } from 'framer-motion'
import { ArrowDown, ArrowRight, Building2, BriefcaseBusiness } from 'lucide-react'
import { useLang } from '../i18n'
import { ButtonLink, Button } from '../components/Button'
import { CutBar } from '../components/CutBar'
import { lessons, stats, sdg, course } from '../data/demo'

const ease = [0.16, 1, 0.3, 1] as const

function HeroCut() {
  const { t } = useLang()
  const reduce = useReducedMotion()
  const sample = [lessons[5], lessons[8], lessons[0], lessons[11]]
  const totalSeg = lessons.reduce((s, l) => s + l.segmentMinutes, 0)
  return (
    <figure className="rounded-panel border border-rule bg-paper-2 p-4 sm:p-6" aria-label={t.landing.heroDemoCaption}>
      <ul className="grid gap-4">
        {sample.map((l, i) => (
          <motion.li
            key={l.id}
            initial={reduce ? false : { opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.15 + i * 0.12, duration: 0.24, ease }}
          >
            <div className="mb-1.5 flex items-baseline justify-between gap-3 text-sm">
              <span className="truncate text-ink-2">{l.topic}</span>
              <span className="num shrink-0 text-muted">{l.segmentMinutes} of {l.fullVideoMinutes} min</span>
            </div>
            <CutBar start={l.start} end={l.end} fullMinutes={l.fullVideoMinutes} />
          </motion.li>
        ))}
      </ul>
      <div className="my-5 flex items-center gap-3 text-sm text-muted">
        <span className="h-px flex-1 bg-rule" />
        <ArrowDown aria-hidden className="size-4 text-accent-text" />
        <span className="h-px flex-1 bg-rule" />
      </div>
      <div className="flex items-baseline justify-between gap-3 text-sm">
        <span className="font-semibold text-ink">{course.title}</span>
        <span className="num text-muted">{totalSeg} min</span>
      </div>
      <div className="mt-2 flex h-6 gap-0.5" aria-hidden="true">
        {lessons.map((l, i) => (
          <motion.span
            key={l.id}
            className="h-full origin-left rounded-[3px] bg-accent"
            style={{ flexGrow: l.segmentMinutes, opacity: 0.55 + (i % 3) * 0.15 }}
            initial={reduce ? false : { scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 0.75 + i * 0.07, duration: 0.2, ease }}
          />
        ))}
      </div>
      <figcaption className="mt-3 text-sm text-muted">{t.landing.heroDemoCaption}</figcaption>
    </figure>
  )
}

export default function Landing() {
  const { t } = useLang()
  const L = t.landing
  const scrollToHow = () => document.getElementById('how')?.scrollIntoView({ behavior: 'smooth' })

  return (
    <>
      {/* Hero */}
      <section className="container-app grid items-center gap-10 pt-10 pb-16 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-14 lg:pt-16 lg:pb-24">
        <div>
          <h1 className="text-display text-ink">{L.heroTitle}</h1>
          <p className="mt-5 max-w-xl text-lead text-ink-2">{L.heroSub}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <ButtonLink to="/login" size="lg">
              {L.heroCta}
              <ArrowRight aria-hidden className="size-5" />
            </ButtonLink>
            <Button variant="ghost" size="lg" onClick={scrollToHow}>{L.heroSecondary}</Button>
          </div>
        </div>
        <HeroCut />
      </section>

      {/* Problem */}
      <section className="border-y border-rule/70 bg-paper-3/60">
        <div className="container-app py-16 lg:py-24">
          <div className="grid gap-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-14">
            <h2 className="text-section text-ink">{L.problemTitle}</h2>
            <p className="text-lead text-ink-2 lg:pt-2">{L.problemBody}</p>
          </div>
          <dl className="mt-12 grid gap-px overflow-hidden rounded-panel border border-rule bg-rule sm:grid-cols-3">
            {stats.map((s) => (
              <div key={s.label} className="bg-paper p-5 sm:p-6">
                <dt className="sr-only">{s.label}</dt>
                <dd className="num font-mono text-[clamp(1.25rem,1.5vw+0.75rem,1.625rem)] font-semibold break-all text-accent-text">{s.value}</dd>
                <dd className="mt-1 text-ink-2">{s.label}</dd>
                <dd className="mt-3 text-sm text-muted">{s.source}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-3 text-sm text-muted">{L.statsNote}</p>
        </div>
      </section>

      {/* How it works */}
      <section id="how" className="container-app py-16 lg:py-24">
        <h2 className="max-w-2xl text-section text-ink">{L.howTitle}</h2>
        <ol className="relative mt-12 grid gap-10 lg:grid-cols-4 lg:gap-8">
          <span aria-hidden="true" className="absolute top-0 bottom-0 left-[11px] w-px bg-rule lg:top-[11px] lg:right-0 lg:bottom-auto lg:left-0 lg:h-px lg:w-auto" />
          {L.steps.map((s, i) => (
            <li key={s.title} className="relative pl-10 lg:pl-0 lg:pt-10">
              <span
                aria-hidden="true"
                className={`absolute top-0 left-0 grid size-6 place-items-center rounded-full border text-[0.8125rem] font-semibold ${i === 1 ? 'border-accent bg-accent text-accent-ink' : 'border-rule bg-paper text-ink-2'}`}
              >
                {i + 1}
              </span>
              <h3 className="text-title text-ink">{s.title}</h3>
              <p className="mt-2 text-ink-2">{s.body}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* SDG 4.4 */}
      <section className="border-y border-rule/70 bg-paper-2">
        <div className="container-app grid gap-10 py-16 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-center lg:gap-14 lg:py-24">
          <div>
            <p className="num font-mono text-[clamp(4.5rem,12vw,9rem)] leading-none font-semibold tracking-[-0.04em] text-accent-text" aria-hidden="true">
              {sdg.target}
            </p>
            <p className="mt-3 text-sm text-muted">SDG target {sdg.target}, indicator {sdg.indicator}</p>
          </div>
          <div>
            <h2 className="text-section text-ink">{L.sdgTitle}</h2>
            <p className="mt-4 text-lead text-ink-2">{L.sdgBody}</p>
            <p className="mt-8 text-sm text-muted">{L.sdgMeasureNote}</p>
            <dl className="mt-3 divide-y divide-rule border-y border-rule">
              {sdg.measures.map((m) => (
                <div key={m.label} className="flex items-baseline justify-between gap-4 py-3">
                  <dt className="text-ink-2">{m.label}</dt>
                  <dd className="num font-mono text-ink">{m.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* Institutions */}
      <section className="container-app py-16 lg:py-24">
        <h2 className="max-w-2xl text-section text-ink">{L.orgTitle}</h2>
        <div className="mt-10 grid gap-8 md:grid-cols-2 md:gap-14">
          <div className="border-t border-rule pt-6">
            <Building2 aria-hidden className="size-6 text-accent-text" strokeWidth={1.75} />
            <h3 className="mt-4 text-title text-ink">{L.orgUni}</h3>
            <p className="mt-2 text-ink-2">{L.orgUniBody}</p>
          </div>
          <div className="border-t border-rule pt-6">
            <BriefcaseBusiness aria-hidden className="size-6 text-accent-text" strokeWidth={1.75} />
            <h3 className="mt-4 text-title text-ink">{L.orgEmp}</h3>
            <p className="mt-2 text-ink-2">{L.orgEmpBody}</p>
          </div>
        </div>
        <ButtonLink to="/business" variant="secondary" className="mt-10">
          {L.orgCta}
          <ArrowRight aria-hidden className="size-4" />
        </ButtonLink>
      </section>

      {/* Pricing teaser */}
      <section className="container-app pb-16 lg:pb-24">
        <div className="grid gap-6 rounded-panel border border-rule bg-paper-2 p-6 sm:p-10 md:grid-cols-[minmax(0,1fr)_auto] md:items-center">
          <div>
            <p className="num font-mono text-[2.5rem] leading-none font-semibold text-done">BDT 0</p>
            <h2 className="mt-4 text-section text-ink">{L.pricingTitle}</h2>
            <p className="mt-3 max-w-xl text-ink-2">{L.pricingBody}</p>
          </div>
          <ButtonLink to="/business" variant="secondary">{L.pricingCta}</ButtonLink>
        </div>
      </section>

      {/* Final CTA */}
      <section className="border-t border-rule/70">
        <div className="container-app flex flex-col items-start gap-6 py-16 md:flex-row md:items-end md:justify-between lg:py-20">
          <div>
            <h2 className="text-section text-ink">{L.finalTitle}</h2>
            <p className="mt-3 text-lead text-ink-2">{L.finalBody}</p>
          </div>
          <ButtonLink to="/login" size="lg">
            {L.heroCta}
            <ArrowRight aria-hidden className="size-5" />
          </ButtonLink>
        </div>
      </section>
    </>
  )
}
