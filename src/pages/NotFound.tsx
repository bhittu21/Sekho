import { ButtonLink } from '../components/Button'
import { CutBar } from '../components/CutBar'

export default function NotFound() {
  return (
    <section className="container-app max-w-xl py-20">
      <CutBar start={0} end={0} fullMinutes={10} dim className="mb-8 max-w-xs" />
      <h1 className="text-section text-ink">This page was cut</h1>
      <p className="mt-3 text-ink-2">The link may be old or mistyped. Start from the home page.</p>
      <ButtonLink to="/" className="mt-8">Go to Sekho</ButtonLink>
    </section>
  )
}
