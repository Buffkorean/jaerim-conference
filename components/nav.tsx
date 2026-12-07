'use client'

import { AnimatePresence, motion, useMotionValueEvent, useScroll, useSpring } from 'framer-motion'
import Image from 'next/image'
import { useCallback, useEffect, useState } from 'react'
import { archiveYears } from '@/lib/data'
import { useLang } from './lang-provider'
import { cn, silk } from './ui'

export function LangToggle({ tone = 'dark' }: { tone?: 'dark' | 'light' }) {
  const { lang, setLang, t } = useLang()
  const isDark = tone === 'dark'
  return (
    <div
      className={cn(
        'relative flex items-center rounded-full p-0.5 text-[11px] font-medium tracking-[0.14em] uppercase',
        isDark ? 'bg-white/10 ring-1 ring-white/15' : 'bg-midnight/5 ring-1 ring-midnight/10',
      )}
      role="group"
      aria-label="Language"
    >
      {(['en', 'ko'] as const).map((code) => {
        const active = lang === code
        return (
          <button
            key={code}
            type="button"
            onClick={() => setLang(code)}
            aria-pressed={active}
            className={cn(
              'relative z-10 whitespace-nowrap rounded-full px-2.5 py-1.5 transition-colors duration-300 sm:px-3',
              active
                ? isDark
                  ? 'text-midnight'
                  : 'text-ivory'
                : isDark
                  ? 'text-ivory/60 hover:text-ivory'
                  : 'text-midnight/55 hover:text-midnight',
            )}
          >
            {code === 'en' ? 'EN' : t.nav.langLabel === 'English' ? '한국어' : '한국어'}
          </button>
        )
      })}
      <motion.span
        layout
        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
        className={cn(
          'absolute inset-y-0.5 w-[calc(50%-2px)] rounded-full',
          lang === 'en' ? 'left-0.5' : 'left-1/2',
          isDark ? 'bg-gold-pale' : 'bg-midnight',
        )}
        aria-hidden="true"
      />
    </div>
  )
}

type NavProps = {
  onOpen2026: () => void
}

export function SiteNav({ onOpen2026 }: NavProps) {
  const { t, lang } = useLang()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [expanded, setExpanded] = useState<string | null>('2027')
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 26, restDelta: 0.001 })

  useMotionValueEvent(scrollYProgress, 'change', (value) => {
    setScrolled(value > 0.02)
  })

  useEffect(() => {
    if (!open) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    document.addEventListener('keydown', onKey, true)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey, true)
      document.body.style.overflow = ''
    }
  }, [open])

  const go = useCallback(
    (id: string) => {
      setOpen(false)
      const target = document.getElementById(id)
      if (target) {
        window.setTimeout(() => {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' })
        }, 220)
      }
    },
    [],
  )

  const goYear = useCallback((year: number) => {
    setOpen(false)
    window.dispatchEvent(new CustomEvent('jaerim:year', { detail: year }))
    window.setTimeout(() => {
      document.getElementById('archive')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }, 260)
  }, [])

  const groups = [
    {
      id: '2027',
      label: lang === 'ko' ? '성회 2027' : 'Conference 2027',
      items: [
        { label: t.nav.items[1].label, onClick: () => go('call') },
        { label: t.nav.items[2].label, onClick: () => go('discipleship') },
        { label: t.nav.items[3].label, onClick: () => go('leadership') },
        { label: t.hero.ctaPrimary, onClick: () => go('contact') },
      ],
    },
    {
      id: 'archive',
      label: lang === 'ko' ? '아카이브' : 'Archive',
      items: [
        { label: lang === 'ko' ? '연도별 성회 (2012–2026)' : 'Through the years (2012–2026)', onClick: () => go('archive') },
        ...archiveYears
          .slice(-4)
          .reverse()
          .map((entry) => ({ label: String(entry.year), onClick: () => goYear(entry.year) })),
        { label: t.archive.archive2026, onClick: () => { setOpen(false); onOpen2026() } },
      ],
    },
    {
      id: 'community',
      label: lang === 'ko' ? '함께하기' : 'Community',
      items: [
        { label: t.nav.items[4].label, onClick: () => go('discipleship') },
        { label: t.nav.items[5].label, onClick: () => go('press') },
        { label: t.nav.items[6].label, onClick: () => go('support') },
        { label: t.nav.items[7].label, onClick: () => go('connect') },
        { label: t.nav.items[8].label, onClick: () => go('contact') },
      ],
    },
  ]

  return (
    <>
      <motion.div
        className="fixed inset-x-0 top-0 z-[60] h-[2px] origin-left bg-gradient-to-r from-gold-dark via-gold-pale to-gold"
        style={{ scaleX: progress }}
        aria-hidden="true"
      />

      <header
        className={cn(
          'fixed inset-x-0 top-0 z-50 transition-all duration-500',
          scrolled ? 'px-3 pt-3 md:px-6 md:pt-4' : '',
        )}
      >
        <div
          className={cn(
            'mx-auto flex items-center justify-between gap-4 px-4 py-3 transition-all duration-500 md:px-8 md:py-5',
            scrolled
              ? 'max-w-[1340px] rounded-2xl border border-midnight/10 bg-ivory/85 px-3 py-2 shadow-[0_24px_60px_-38px_rgba(8,22,38,0.55)] backdrop-blur-xl md:px-4 md:py-2.5'
              : 'max-w-[1400px]',
          )}
        >
          <button
            type="button"
            onClick={() => go('hero')}
            className={cn(
              'group flex items-center gap-2.5 rounded-full px-2 py-1.5 transition-all duration-500',
              scrolled ? 'bg-transparent' : 'bg-white/5 ring-1 ring-white/10',
            )}
            aria-label="JAERIM — back to top"
          >
            <Image
              src="/images/jaerim-logo.png"
              alt=""
              width={64}
              height={42}
              className="h-7 w-auto md:h-8"
              priority
            />
            <span
              className={cn(
                'hidden text-[10px] font-medium uppercase tracking-[0.28em] transition-colors sm:inline',
                scrolled ? 'text-midnight/70' : 'text-ivory/80',
              )}
            >
              {t.nav.brand}
            </span>
          </button>

          <div className="flex items-center gap-2.5">
            <div>
              <LangToggle tone={scrolled ? 'light' : 'dark'} />
            </div>
            <button
              type="button"
              onClick={() => go('contact')}
              className={cn(
                'hidden rounded-full px-4 py-2 text-[11px] font-medium uppercase tracking-[0.18em] transition-all duration-300 md:inline-flex',
                scrolled
                  ? 'bg-midnight text-ivory hover:bg-midnight-soft'
                  : 'bg-gold-pale text-midnight hover:bg-ivory',
              )}
            >
              {t.nav.cta}
            </button>
            <button
              type="button"
              onClick={() => setOpen(true)}
              className={cn(
                'flex items-center gap-2.5 rounded-full px-3.5 py-2 transition-all duration-300',
                scrolled
                  ? 'bg-midnight/5 text-midnight ring-1 ring-midnight/10 hover:bg-midnight/10'
                  : 'bg-white/10 text-ivory ring-1 ring-white/15 hover:bg-white/20',
              )}
              aria-expanded={open}
              aria-controls="site-menu"
              aria-label={t.nav.menu}
            >
              <span className="hidden text-[10px] font-medium uppercase tracking-[0.2em] sm:inline">{t.nav.menu}</span>
              <span className="flex flex-col gap-[3px]" aria-hidden="true">
                <span className="block h-px w-4 bg-current" />
                <span className="block h-px w-4 bg-current" />
              </span>
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open ? (
          <>
            <motion.div
              className="fixed inset-0 z-[70] bg-midnight-deep/55 backdrop-blur-[3px]"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
              onClick={() => setOpen(false)}
            />
            <motion.aside
              id="site-menu"
              role="dialog"
              aria-modal="true"
              aria-label={t.nav.menu}
              initial={{ x: '100%', opacity: 0.6 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: '100%', opacity: 0.4 }}
              transition={{ type: 'spring', stiffness: 300, damping: 32, mass: 0.9 }}
              className="fixed right-0 top-0 z-[80] flex h-full w-full max-w-[420px] flex-col overflow-hidden border-l border-white/15 bg-midnight/70 text-ivory backdrop-blur-[34px]"
              style={{ boxShadow: 'inset 1px 0 1px rgb(255 255 255 / 18%), -40px 0 120px -40px rgba(0,0,0,0.8)' }}
            >
              <div className="pointer-events-none absolute inset-x-0 top-0 h-56 bg-[radial-gradient(120%_100%_at_80%_0%,rgba(232,193,112,0.22),transparent_65%)]" />
              <div className="relative flex items-center justify-between px-6 pt-6">
                <div className="flex items-center gap-2.5">
                  <Image src="/images/jaerim-logo.png" alt="" width={56} height={37} className="h-8 w-auto" />
                  <span className="text-[10px] uppercase tracking-[0.3em] text-ivory/70">{t.nav.brand}</span>
                </div>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 ring-1 ring-white/15 transition-colors hover:bg-white/20"
                  aria-label={t.nav.close}
                >
                  <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M5 5l14 14M19 5L5 19" strokeLinecap="round" />
                  </svg>
                </button>
              </div>

              <motion.nav
                className="relative mt-6 flex-1 overflow-y-auto px-4 pb-8 thin-scroll"
                initial="hidden"
                animate="show"
                variants={{ hidden: {}, show: { transition: { staggerChildren: 0.07, delayChildren: 0.12 } } }}
              >
                {groups.map((group) => {
                  const isOpen = expanded === group.id
                  return (
                    <motion.div
                      key={group.id}
                      variants={{
                        hidden: { opacity: 0, x: 26 },
                        show: { opacity: 1, x: 0, transition: { type: 'spring', stiffness: 240, damping: 26 } },
                      }}
                      className="border-b border-white/10"
                    >
                      <button
                        type="button"
                        onClick={() => setExpanded(isOpen ? null : group.id)}
                        aria-expanded={isOpen}
                        className="flex w-full items-center justify-between px-2 py-4 text-left"
                      >
                        <motion.span
                          className="font-display text-2xl font-light tracking-wide"
                          animate={{ color: isOpen ? 'rgba(250,247,240,1)' : 'rgba(250,247,240,0.78)' }}
                          transition={{ duration: 0.3 }}
                        >
                          {group.label}
                        </motion.span>
                        <svg
                          viewBox="0 0 24 24"
                          className={cn('h-4 w-4 text-gold-pale transition-transform duration-500', isOpen && 'rotate-180')}
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.4"
                          aria-hidden="true"
                        >
                          <path d="M6 9l6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </button>
                      <div
                        className="grid transition-[grid-template-rows] duration-500 ease-silk"
                        style={{ gridTemplateRows: isOpen ? '1fr' : '0fr' }}
                      >
                        <div className="overflow-hidden">
                          <motion.ul
                            className="space-y-1 pb-4 pl-2"
                            animate={isOpen ? { opacity: 1, y: 0 } : { opacity: 0, y: -6 }}
                            transition={{ duration: 0.35, ease: silk, delay: isOpen ? 0.06 : 0 }}
                          >
                            {group.items.map((item) => (
                              <li key={item.label}>
                                <button
                                  type="button"
                                  onClick={item.onClick}
                                  className="group flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm text-ivory/75 transition-all duration-300 hover:bg-white/5 hover:text-ivory"
                                >
                                  <span className="h-px w-3 bg-gold/50 transition-all duration-300 group-hover:w-5 group-hover:bg-gold-pale" />
                                  {item.label}
                                </button>
                              </li>
                            ))}
                          </motion.ul>
                        </div>
                      </div>
                    </motion.div>
                  )
                })}
              </motion.nav>

              <div className="relative border-t border-white/10 px-6 py-5">
                <div className="flex items-center justify-between">
                  <LangToggle tone="dark" />
                  <button
                    type="button"
                    onClick={() => go('contact')}
                    className="rounded-full bg-gold-pale px-4 py-2 text-[11px] font-medium uppercase tracking-[0.18em] text-midnight transition-colors hover:bg-ivory"
                  >
                    {t.nav.cta}
                  </button>
                </div>
                <p className="mt-4 text-[11px] uppercase tracking-[0.22em] text-ivory/40">
                  {t.hero.dates} · {t.hero.venue}
                </p>
              </div>
            </motion.aside>
          </>
        ) : null}
      </AnimatePresence>
    </>
  )
}
