'use client'

import { MotionConfig } from 'framer-motion'
import { useCallback, useState } from 'react'
import { LangProvider } from '@/components/lang-provider'
import { SiteNav } from '@/components/nav'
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

export default function Page() {
  const [drawer, setDrawer] = useState<{ open: boolean; tab: Archive2026Tab }>({ open: false, tab: 'overview' })

  const open2026 = useCallback((tab: Archive2026Tab = 'overview') => {
    setDrawer({ open: true, tab })
  }, [])

  return (
    <MotionConfig reducedMotion="user">
      <LangProvider>
      <SiteNav onOpen2026={() => open2026('overview')} />
      <main>
        <Hero />
        <Story />
        <Discipleship />
        <Leadership onOpenCommittee={() => open2026('committee')} />
        <Archive onOpen2026={() => open2026('overview')} />
        <Press />
        <Support />
        <Social />
        <Contact />
      </main>
      <Footer onOpen2026={() => open2026('overview')} />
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
