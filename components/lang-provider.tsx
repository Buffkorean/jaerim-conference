'use client'

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { copy, type Copy, type Lang } from '@/lib/content'

type LangContextValue = {
  lang: Lang
  setLang: (lang: Lang) => void
  toggle: () => void
  t: Copy
  isKo: boolean
}

const LangContext = createContext<LangContextValue | null>(null)

export function LangProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>('en')

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem('jaerim-lang')
      if (stored === 'ko' || stored === 'en') setLangState(stored)
    } catch {
      /* ignore */
    }
  }, [])

  useEffect(() => {
    document.documentElement.lang = lang === 'ko' ? 'ko' : 'en'
    try {
      window.localStorage.setItem('jaerim-lang', lang)
    } catch {
      /* ignore */
    }
  }, [lang])

  const setLang = useCallback((next: Lang) => setLangState(next), [])
  const toggle = useCallback(() => setLangState((prev) => (prev === 'en' ? 'ko' : 'en')), [])

  const value = useMemo<LangContextValue>(
    () => ({ lang, setLang, toggle, t: copy[lang], isKo: lang === 'ko' }),
    [lang, setLang, toggle],
  )

  return <LangContext.Provider value={value}>{children}</LangContext.Provider>
}

export function useLang() {
  const ctx = useContext(LangContext)
  if (!ctx) throw new Error('useLang must be used inside LangProvider')
  return ctx
}
