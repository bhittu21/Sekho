import { motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, ArrowUpRight, Building2, BriefcaseBusiness } from 'lucide-react'
import { useLang } from '../i18n'
import { ButtonLink, Button } from '../components/Button'
import { CutBar } from '../components/CutBar'
import { LogoMark } from '../components/Logo'
import { lessons, stats, sdg, course } from '../data/demo'

const ease = [0.16, 1, 0.3, 1] as const

function HeroCut() {
  const { t } = useLang()
  const reduce = useReducedMotion()
  const sample = [lessons[5], lessons[8], lessons[0], lessons[11]]
  const totalSeg = lessons.reduce((s, l) => s + l.segmentMinutes, 0)
  return (
    <figure className="on-brand relative overflow-hidden rounded-panel bg-brand p-5 text-on-brand shadow-lift sm:p-7" aria-label={t.landing.heroDemoCaption}>
      <ul className="grid grid-cols-[minmax(0,1fr)] gap-4">
        {sample.map((l, i) => (
          <motion.li
            key={l.id}
            initial={reduce ? false : { opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.15 + i * 0.12, duration: 0.24, ease }}
          >
            <div className="mb-1.5 flex items-baseline justify-between gap-3 text-sm">
              <span className="min-w-0 truncate text-on-brand">{l.topic} <span className="text-on-brand-muted">, {l.channel}</span></span>
              <span className="num shrink-0 text-on-brand-muted">{l.segmentMinutes} of {l.fullVideoMinutes} min</span>
            </div>
            <CutBar start={l.start} end={l.end} fullMinutes={l.fullVideoMinutes} onDark />
          </motion.li>
        ))}
      </ul>
      <div className="mt-6 rounded-control bg-paper-2 p-4 text-ink">
        <div className="flex items-center justify-between gap-3">
          <span className="flex items-center gap-2 font-display text-[1.125rem] font-semibold">
            <LogoMark className="size-5" />
            {course.title}
          </span>
          <span className="num text-sm text-muted">{lessons.length} clips, {totalSeg} min</span>
        </div>
        <div className="mt-3 flex h-3 gap-0.5" aria-hidden="true">
          {lessons.map((l, i) => (
            <motion.span
              key={l.id}
              className="h-full origin-left rounded-[3px] bg-brand"
              style={{ flexGrow: l.segmentMinutes }}
              initial={reduce ? false : { scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ delay: 0.75 + i * 0.07, duration: 0.2, ease }}
            />
          ))}
        </div>
      </div>
      <figcaption className="mt-3 text-sm text-on-brand-muted">{t.landing.heroDemoCaption}</figcaption>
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
      <section className="bg-wash">
        <div className="container-app grid items-center gap-10 pt-10 pb-16 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-14 lg:pt-16 lg:pb-24">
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
        </div>
      </section>

      {/* Problem */}
      <section className="container-app py-16 lg:py-24">
        <div className="grid gap-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-14">
          <h2 className="text-section text-ink">{L.problemTitle}</h2>
          <p className="text-lead text-ink-2 lg:pt-2">{L.problemBody}</p>
        </div>
        <dl className="mt-12 grid gap-4 sm:grid-cols-3">
          {stats.map((s) => (
            <div key={s.label} className="flex flex-col rounded-panel border border-rule bg-paper-2 p-5 shadow-soft sm:p-6">
              <dt className="sr-only">{s.label}</dt>
              <dd className="num font-display text-[clamp(2.5rem,4vw,3.25rem)] leading-none font-semibold text-accent-text">{s.value}</dd>
              <dd className="mt-3 flex-1 text-ink">{s.label}</dd>
              <dd className="mt-4 border-t border-rule pt-3 text-sm">
                <a href={s.url} target="_blank" rel="noreferrer" className="press inline-flex min-h-6 items-start gap-1 rounded-[4px] py-1 text-muted underline decoration-rule underline-offset-4 hover:text-ink hover:decoration-ink-2">
                  {s.source}
                  <ArrowUpRight aria-hidden className="mt-0.5 size-3.5 shrink-0" />
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              </dd>
            </div>
          ))}
        </dl>
        <p className="mt-3 text-sm text-muted">{L.statsNote}</p>
      </section>

      {/* How it works */}
      <section id="how" className="bg-wash">
        <div className="container-app py-16 lg:py-24">
          <h2 className="max-w-2xl text-section text-ink">{L.howTitle}</h2>
          <ol className="relative mt-12 grid gap-10 lg:grid-cols-4 lg:gap-8">
            <span aria-hidden="true" className="absolute top-0 bottom-0 left-[15px] w-px bg-rule lg:top-[15px] lg:right-0 lg:bottom-auto lg:left-0 lg:h-px lg:w-auto" />
            {L.steps.map((s, i) => (
              <li key={s.title} className="relative pl-12 lg:pl-0 lg:pt-12">
                <span
                  aria-hidden="true"
                  className={`absolute top-0 left-0 grid size-8 place-items-center rounded-full font-display text-base font-semibold ${i === 1 ? 'bg-brand text-accent-ink shadow-soft' : 'border border-rule bg-paper-2 text-ink'}`}
                >
                  {i + 1}
                </span>
                <h3 className="text-title text-ink">{s.title}</h3>
                <p className="mt-2 text-ink-2">{s.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* SDG 4.4 */}
      <section className="container-app py-16 lg:py-24">
        <div className="on-brand grid gap-10 rounded-panel bg-brand p-6 text-on-brand shadow-lift sm:p-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-center lg:gap-14 lg:p-14">
          <div>
            <p className="num font-display text-[clamp(5rem,13vw,9.5rem)] leading-none font-semibold tracking-[-0.03em]" aria-hidden="true">
              {sdg.target}
            </p>
            <p className="mt-3 text-sm text-on-brand-muted">UN SDG target {sdg.target}, indicator {sdg.indicator}</p>
          </div>
          <div>
            <h2 className="text-section">{L.sdgTitle}</h2>
            <p className="mt-4 text-lead text-on-brand-muted">{L.sdgBody}</p>
            <p className="mt-8 text-sm text-on-brand-muted">{L.sdgMeasureNote}</p>
            <dl className="mt-3 divide-y divide-brand-track border-y border-brand-track">
              {sdg.facts.map((m) => (
                <div key={m.label} className="flex items-baseline justify-between gap-4 py-3">
                  <dt>
                    <a href={m.url} target="_blank" rel="noreferrer" className="press inline-block rounded-[4px] py-1.5 text-on-brand-muted underline decoration-brand-track underline-offset-4 hover:text-on-brand">
                      {m.label}<span className="sr-only"> (source, opens in a new tab)</span>
                    </a>
                  </dt>
                  <dd className="num shrink-0 font-display text-[1.375rem] font-semibold">{m.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* Institutions */}
      <section className="container-app pb-16 lg:pb-24">
        <h2 className="max-w-2xl text-section text-ink">{L.orgTitle}</h2>
        <div className="mt-10 grid gap-8 md:grid-cols-2 md:gap-14">
          <div className="border-t border-rule pt-6">
            <span className="grid size-11 place-items-center rounded-control bg-accent-soft"><Building2 aria-hidden className="size-5 text-accent" strokeWidth={1.75} /></span>
            <h3 className="mt-4 text-title text-ink">{L.orgUni}</h3>
            <p className="mt-2 text-ink-2">{L.orgUniBody}</p>
          </div>
          <div className="border-t border-rule pt-6">
            <span className="grid size-11 place-items-center rounded-control bg-accent-soft"><BriefcaseBusiness aria-hidden className="size-5 text-accent" strokeWidth={1.75} /></span>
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
        <div className="grid gap-6 rounded-panel border border-rule bg-paper-2 p-6 shadow-soft sm:p-10 md:grid-cols-[minmax(0,1fr)_auto] md:items-center">
          <div>
            <p className="num font-display text-[3rem] leading-none font-semibold text-done">BDT 0</p>
            <h2 className="mt-4 text-section text-ink">{L.pricingTitle}</h2>
            <p className="mt-3 max-w-xl text-ink-2">{L.pricingBody}</p>
          </div>
          <ButtonLink to="/business" variant="secondary">{L.pricingCta}</ButtonLink>
        </div>
      </section>

      {/* Final CTA */}
      <section className="bg-wash border-t border-rule">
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
