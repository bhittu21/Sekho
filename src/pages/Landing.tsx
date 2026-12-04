import { useRef } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, ArrowUpRight, Building2, BriefcaseBusiness } from 'lucide-react'
import { useLang } from '../i18n'
import { ButtonLink, Button } from '../components/Button'
import { CutBar } from '../components/CutBar'
import { LogoMark } from '../components/Logo'
import { MeshGradient } from '../components/fx/MeshGradient'
import { Tilt } from '../components/fx/Tilt'
import { Reveal } from '../components/fx/Reveal'
import { lessons, stats, sdg, course } from '../data/demo'

const ease = [0.16, 1, 0.3, 1] as const

function HeroCut() {
  const { t } = useLang()
  const reduce = useReducedMotion()
  const sample = [lessons[5], lessons[8], lessons[0], lessons[11]]
  const totalSeg = lessons.reduce((s, l) => s + l.segmentMinutes, 0)
  return (
    <Tilt max={5}>
      <figure className="glass-dark on-brand rounded-[28px] p-5 text-on-brand sm:p-7" aria-label={t.landing.heroDemoCaption}>
        <ul className="grid grid-cols-[minmax(0,1fr)] gap-4">
          {sample.map((l, i) => (
            <motion.li
              key={l.id}
              className="min-w-0"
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
        <div className="glass-strong mt-6 rounded-[18px] p-4 text-ink">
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
    </Tilt>
  )
}

export default function Landing() {
  const { t } = useLang()
  const L = t.landing
  const hero = useRef<HTMLElement>(null)
  const scrollToHow = () => document.getElementById('how')?.scrollIntoView({ behavior: 'smooth' })

  return (
    <>
      {/* Hero: moving navy mesh, glass panel */}
      <section ref={hero} style={{ backgroundColor: 'var(--mesh-base)' }} className="relative -mt-20 overflow-hidden rounded-b-[36px] sm:-mt-24 sm:rounded-b-[56px]">
        <MeshGradient target={hero} />
        <div className="on-brand relative container-app grid items-center gap-10 pt-28 pb-16 sm:pt-36 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-14 lg:pt-40 lg:pb-28">
          <div>
            <h1 className="text-gradient text-display">{L.heroTitle}</h1>
            <p className="mt-5 max-w-xl text-lead text-on-brand-muted">{L.heroSub}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <ButtonLink to="/login" size="lg" variant="cream">
                {L.heroCta}
                <ArrowRight aria-hidden className="size-5" />
              </ButtonLink>
              <Button variant="glass-dark" size="lg" onClick={scrollToHow}>{L.heroSecondary}</Button>
            </div>
          </div>
          <HeroCut />
        </div>
      </section>

      {/* Problem */}
      <section className="container-app py-16 lg:py-24">
        <Reveal className="grid gap-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-14">
          <h2 className="text-section text-ink">{L.problemTitle}</h2>
          <p className="text-lead text-ink-2 lg:pt-2">{L.problemBody}</p>
        </Reveal>
        <dl className="mt-12 grid gap-4 sm:grid-cols-3">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.08}>
              <Tilt className="h-full">
                <div className="glass flex h-full flex-col rounded-panel p-5 sm:p-6">
                  <dt className="sr-only">{s.label}</dt>
                  <dd className="num font-display text-[clamp(2.5rem,4vw,3.25rem)] leading-none font-semibold text-accent-text">{s.value}</dd>
                  <dd className="mt-3 flex-1 text-ink">{s.label}</dd>
                  <dd className="mt-4 border-t border-ink/10 pt-3 text-sm">
                    <a href={s.url} target="_blank" rel="noreferrer" className="press inline-flex min-h-6 items-start gap-1 rounded-[4px] py-1 text-muted underline decoration-ink/20 underline-offset-4 hover:text-ink hover:decoration-ink-2">
                      {s.source}
                      <ArrowUpRight aria-hidden className="mt-0.5 size-3.5 shrink-0" />
                      <span className="sr-only">(opens in a new tab)</span>
                    </a>
                  </dd>
                </div>
              </Tilt>
            </Reveal>
          ))}
        </dl>
        <p className="mt-3 text-sm text-muted">{L.statsNote}</p>
      </section>

      {/* How it works */}
      <section id="how" className="container-app pb-16 lg:pb-24">
        <Reveal><h2 className="max-w-2xl text-section text-ink">{L.howTitle}</h2></Reveal>
        <ol className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {L.steps.map((s, i) => (
            <li key={s.title}>
              <Reveal delay={i * 0.08} className="h-full">
                <Tilt className="h-full">
                  <div className="glass h-full rounded-panel p-5 sm:p-6">
                    <span
                      aria-hidden="true"
                      className={`grid size-10 place-items-center rounded-full font-display text-lg font-semibold ${i === 1 ? 'bg-brand text-accent-ink shadow-soft' : 'bg-accent-soft text-accent-text'}`}
                    >
                      {i + 1}
                    </span>
                    <h3 className="mt-5 text-title text-ink">{s.title}</h3>
                    <p className="mt-2 text-ink-2">{s.body}</p>
                  </div>
                </Tilt>
              </Reveal>
            </li>
          ))}
        </ol>
      </section>

      {/* SDG 4.4 */}
      <section className="container-app pb-16 lg:pb-24">
        <Reveal>
          <div className="on-brand grid gap-10 overflow-hidden rounded-[28px] bg-brand p-6 text-on-brand shadow-lift sm:p-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-center lg:gap-14 lg:p-14">
            <div>
              <p className="num text-gradient font-display text-[clamp(5rem,13vw,9.5rem)] leading-none font-semibold tracking-[-0.03em]" aria-hidden="true">
                {sdg.target}
              </p>
              <p className="mt-3 text-sm text-on-brand-muted">UN SDG target {sdg.target}, indicator {sdg.indicator}</p>
            </div>
            <div>
              <h2 className="text-section">{L.sdgTitle}</h2>
              <p className="mt-4 text-lead text-on-brand-muted">{L.sdgBody}</p>
              <p className="mt-8 text-sm text-on-brand-muted">{L.sdgMeasureNote}</p>
              <dl className="mt-3 grid gap-2">
                {sdg.facts.map((m) => (
                  <div key={m.label} className="glass-dark flex items-baseline justify-between gap-4 rounded-[14px] px-4 py-2">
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
        </Reveal>
      </section>

      {/* Institutions */}
      <section className="container-app pb-16 lg:pb-24">
        <Reveal><h2 className="max-w-2xl text-section text-ink">{L.orgTitle}</h2></Reveal>
        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {[
            { Icon: Building2, title: L.orgUni, body: L.orgUniBody },
            { Icon: BriefcaseBusiness, title: L.orgEmp, body: L.orgEmpBody },
          ].map(({ Icon, title, body }, i) => (
            <Reveal key={title} delay={i * 0.08} className="h-full">
              <Tilt className="h-full">
                <div className="glass h-full rounded-panel p-6 sm:p-8">
                  <span className="grid size-12 place-items-center rounded-full bg-accent-soft"><Icon aria-hidden className="size-5 text-accent" strokeWidth={1.75} /></span>
                  <h3 className="mt-5 text-title text-ink">{title}</h3>
                  <p className="mt-2 text-ink-2">{body}</p>
                </div>
              </Tilt>
            </Reveal>
          ))}
        </div>
        <ButtonLink to="/business" variant="secondary" className="mt-8">
          {L.orgCta}
          <ArrowRight aria-hidden className="size-4" />
        </ButtonLink>
      </section>

      {/* Pricing teaser */}
      <section className="container-app pb-16 lg:pb-24">
        <Reveal>
          <div className="glass-strong grid gap-6 rounded-[28px] p-6 sm:p-10 md:grid-cols-[minmax(0,1fr)_auto] md:items-center">
            <div>
              <p className="num font-display text-[3rem] leading-none font-semibold text-done">BDT 0</p>
              <h2 className="mt-4 text-section text-ink">{L.pricingTitle}</h2>
              <p className="mt-3 max-w-xl text-ink-2">{L.pricingBody}</p>
            </div>
            <ButtonLink to="/business" variant="secondary">{L.pricingCta}</ButtonLink>
          </div>
        </Reveal>
      </section>

      {/* Final CTA */}
      <section className="container-app pb-16 lg:pb-24">
        <Reveal>
          <div className="on-brand flex flex-col items-start gap-6 overflow-hidden rounded-[28px] bg-brand p-6 text-on-brand shadow-lift sm:p-10 md:flex-row md:items-end md:justify-between lg:p-14">
            <div>
              <h2 className="text-section">{L.finalTitle}</h2>
              <p className="mt-3 text-lead text-on-brand-muted">{L.finalBody}</p>
            </div>
            <ButtonLink to="/login" size="lg" variant="cream">
              {L.heroCta}
              <ArrowRight aria-hidden className="size-5" />
            </ButtonLink>
          </div>
        </Reveal>
      </section>
    </>
  )
}
