import { useEffect, useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { Languages } from 'lucide-react'
import { useLang } from '../i18n'
import { Wordmark } from './Wordmark'
import { ButtonLink } from './Button'

const linkClass = ({ isActive }: { isActive: boolean }) =>
  `press rounded-full px-3.5 py-2 text-[0.9375rem] ${isActive ? 'bg-paper-2/80 text-ink shadow-soft' : 'text-ink-2 hover:bg-paper-2/60 hover:text-ink'}`

/** A floating liquid-glass pill that firms up once the page scrolls. */
export function Navbar() {
  const { t, toggle } = useLang()
  const { pathname } = useLocation()
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 12)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  const inApp = ['/course', '/dashboard', '/exam', '/certificate'].some((p) => pathname.startsWith(p))
  return (
    <header className="no-print fixed inset-x-0 top-3 z-40 px-3 sm:top-4 sm:px-6">
      <nav
        aria-label="Main"
        className={`mx-auto flex h-14 max-w-[1104px] items-center justify-between gap-2 rounded-full pr-1.5 pl-4 transition-[box-shadow,background-color] duration-200 sm:h-16 sm:pr-2 sm:pl-5 ${scrolled ? 'glass-strong' : 'glass'}`}
      >
        <Wordmark />
        <div className="flex items-center gap-1 sm:gap-1.5">
          <div className="hidden items-center gap-1 md:flex">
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
            className="press inline-flex min-h-11 items-center gap-1.5 rounded-full px-3 text-[0.9375rem] text-ink-2 hover:bg-paper-2/70 hover:text-ink"
          >
            <Languages aria-hidden className="size-4" />
            <span className={t.nav.langSwitch === 'বাংলা' ? 'font-bn' : ''}>{t.nav.langSwitch}</span>
          </button>
          {inApp ? (
            <NavLink to="/dashboard" className={({ isActive }) => `${linkClass({ isActive })} md:hidden`}>{t.nav.dashboard}</NavLink>
          ) : (
            <ButtonLink to="/login" className="px-4 sm:px-5">{t.nav.start}</ButtonLink>
          )}
        </div>
      </nav>
    </header>
  )
}
