'use client'

import { MotionConfig } from 'framer-motion'
import { Footer } from './footer'
import { LangProvider, useLang } from './lang-provider'
import { SiteNav } from './nav'
import { QuickJump } from './quick-jump'

function SkipLink() {
  const { lang } = useLang()
  return (
    <a
      href="#main"
      className="sr-only z-[100] focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:bg-amber focus:px-4 focus:py-2 focus:text-[11px] focus:uppercase focus:tracking-[0.18em] focus:text-ink"
    >
      {lang === 'ko' ? '본문으로 건너뛰기' : 'Skip to content'}
    </a>
  )
}

/**
 * Chrome for a standalone page: the same provider, header, footer and
 * quick-jump index as `/`, with the header in page mode (section names point
 * back at `/#id` instead of scrolling a page they are not on).
 */
export function SiteShell({ children, pageMode = true }: { children: React.ReactNode; pageMode?: boolean }) {
  return (
    <MotionConfig reducedMotion="user">
      <LangProvider>
        <SkipLink />
        <SiteNav pageMode={pageMode} />
        <main id="main" className="relative">
          {children}
        </main>
        <Footer pageMode={pageMode} />
        <QuickJump pageMode={pageMode} />
      </LangProvider>
    </MotionConfig>
  )
}
