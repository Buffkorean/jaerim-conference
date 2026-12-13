'use client'

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { copy, type Copy, type Lang } from '@/lib/content'
import { pageCopy, type PageCopyType } from '@/lib/page-copy'

type LangContextValue = {
  lang: Lang
  setLang: (lang: Lang) => void
  toggle: () => void
  t: Copy
  isKo: boolean
}

const LangContext = createContext<LangContextValue | null>(null)

const KOREAN_FONTS =
  'https://fonts.googleapis.com/css2?family=Noto+Sans+KR:wght@300;400;500&family=Noto+Serif+KR:wght@300;400;600&display=swap'

/**
 * Korean web fonts are only fetched once someone actually reads the Korean
 * site: the English page (the default) loads no Korean glyphs at all, which
 * keeps the first screen to instant paint + a small JS bundle.
 */
function loadKoreanFonts() {
  if (typeof document === 'undefined') return
  if (document.getElementById('jaerim-kr-fonts')) return
  const link = document.createElement('link')
  link.id = 'jaerim-kr-fonts'
  link.rel = 'stylesheet'
  link.href = KOREAN_FONTS
  document.head.appendChild(link)
}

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
    if (lang === 'ko') loadKoreanFonts()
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

/** Copy for the standalone pages and the editorial blocks that sit beside them. */
export function usePageCopy(): PageCopyType {
  const { lang } = useLang()
  return pageCopy[lang]
}
