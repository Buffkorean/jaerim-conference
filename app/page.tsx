'use client'

import { MotionConfig } from 'framer-motion'
import { useCallback, useState } from 'react'
import { Curtain } from '@/components/curtain'
import { FloatingPill } from '@/components/floating-pill'
import { LangProvider, useLang } from '@/components/lang-provider'
import { Manifesto, Moments } from '@/components/manifesto'
import { SiteNav } from '@/components/nav'
import { QuickJump } from '@/components/quick-jump'
import { Hero } from '@/components/hero'
import { Story } from '@/components/story'
import { Discipleship } from '@/components/discipleship'
import { Leadership } from '@/components/leadership'
import { Archive } from '@/components/archive'
import { Press } from '@/components/press'
import { Support } from '@/components/support'
import { Social } from '@/components/social'
import { Contact } from '@/components/contact'
import { Footer } from '@/components/footer'
import { Archive2026, type Archive2026Tab } from '@/components/archive-2026'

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

export default function Page() {
  const [drawer, setDrawer] = useState<{ open: boolean; tab: Archive2026Tab }>({ open: false, tab: 'overview' })

  const open2026 = useCallback((tab: Archive2026Tab = 'overview') => {
    setDrawer({ open: true, tab })
  }, [])

  return (
    <MotionConfig reducedMotion="user">
      <LangProvider>
        <SkipLink />
        <SiteNav onOpen2026={() => open2026('overview')} />
        <QuickJump />
        <main id="main">
          <Curtain tone="ink" z={5} dim={false}>
            <Hero />
          </Curtain>
          <Story />
          {/* the manifesto and the four ways in, on their own sheet between
              the story and the programme */}
          <Curtain tone="ink" z={13}>
            <section id="manifesto" className="relative bg-ink text-paper">
              <div className="mx-auto max-w-[1440px] px-6 py-24 md:px-12 md:py-32">
                <Manifesto />
                <div className="mt-20 border-t border-paper/15 pt-14 md:mt-28 md:pt-16">
                  <Moments />
                </div>
              </div>
            </section>
          </Curtain>
          <Curtain tone="ink" z={15}>
            <Discipleship />
          </Curtain>
          <Curtain tone="paper" z={20}>
            <Leadership onOpenCommittee={() => open2026('committee')} />
          </Curtain>
          <Curtain tone="ink" z={25}>
            <Archive onOpen2026={() => open2026('overview')} />
          </Curtain>
          <Curtain tone="paper" z={30}>
            <Press />
          </Curtain>
          <Curtain tone="ink" z={35}>
            <Support />
          </Curtain>
          <Curtain tone="paper" z={40}>
            <Social />
          </Curtain>
          <Curtain tone="paper" z={45} hold={false}>
            <Contact />
          </Curtain>
        </main>
        <Footer onOpen2026={() => open2026('overview')} />
        <FloatingPill />
        <Archive2026
          open={drawer.open}
          tab={drawer.tab}
          onTabChange={(tab) => setDrawer((prev) => ({ ...prev, tab }))}
          onClose={() => setDrawer((prev) => ({ ...prev, open: false }))}
        />
      </LangProvider>
    </MotionConfig>
  )
}
