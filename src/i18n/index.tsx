import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import { en, type Dict } from './en'
import { bn } from './bn'

export type Lang = 'en' | 'bn'
type Ctx = { lang: Lang; t: Dict; toggle: () => void }

const LangContext = createContext<Ctx>({ lang: 'en', t: en, toggle: () => {} })

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>(() => (localStorage.getItem('sekho-lang') === 'bn' ? 'bn' : 'en'))
  useEffect(() => {
    document.documentElement.lang = lang
    localStorage.setItem('sekho-lang', lang)
  }, [lang])
  const value: Ctx = { lang, t: lang === 'bn' ? bn : en, toggle: () => setLang((l) => (l === 'en' ? 'bn' : 'en')) }
  return <LangContext.Provider value={value}>{children}</LangContext.Provider>
}

export const useLang = () => useContext(LangContext)
