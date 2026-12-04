import { NavLink, useLocation } from 'react-router-dom'
import { Languages } from 'lucide-react'
import { useLang } from '../i18n'
import { Wordmark } from './Wordmark'
import { ButtonLink } from './Button'

const linkClass = ({ isActive }: { isActive: boolean }) =>
  `press rounded-control px-3 py-2 text-[0.9375rem] ${isActive ? 'text-ink' : 'text-muted hover:text-ink'}`

export function Navbar() {
  const { t, toggle } = useLang()
  const { pathname } = useLocation()
  const inApp = ['/course', '/dashboard', '/exam', '/certificate'].some((p) => pathname.startsWith(p))
  return (
    <header className="no-print sticky top-0 z-40 border-b border-rule/70 bg-paper/95 backdrop-blur-sm">
      <nav className="container-app flex h-16 items-center justify-between gap-3" aria-label="Main">
        <Wordmark />
        <div className="flex items-center gap-1 sm:gap-2">
          <div className="hidden items-center md:flex">
            {inApp ? (
              <>
                <NavLink to="/course" className={linkClass}>{t.nav.course}</NavLink>
                <NavLink to="/dashboard" className={linkClass}>{t.nav.dashboard}</NavLink>
              </>
            ) : (
              <NavLink to="/business" className={linkClass}>{t.nav.business}</NavLink>
            )}
          </div>
          <button
            onClick={toggle}
            aria-label={t.nav.langLabel}
            className="press inline-flex min-h-11 items-center gap-1.5 rounded-control px-2.5 text-[0.9375rem] text-ink-2 hover:bg-paper-2 hover:text-ink"
          >
            <Languages aria-hidden className="size-4" />
            <span className={t.nav.langSwitch === 'বাংলা' ? 'font-bn' : ''}>{t.nav.langSwitch}</span>
          </button>
          {inApp ? (
            <NavLink to="/dashboard" className={({ isActive }) => `${linkClass({ isActive })} md:hidden`}>{t.nav.dashboard}</NavLink>
          ) : (
            <ButtonLink to="/login" className="px-3 sm:px-4">{t.nav.start}</ButtonLink>
          )}
        </div>
      </nav>
    </header>
  )
}
