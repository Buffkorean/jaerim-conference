'use client'

import { AnimatePresence, motion, useMotionValueEvent, useScroll, useSpring } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useCallback, useEffect, useState } from 'react'
import { useLang, usePageCopy } from './lang-provider'
import { cn, out5, useReducedMotionSafe } from './ui'

/** EN / 한국어 — plain type, amber rule under the active one. */
export function LangToggle({ tone = 'dark', className }: { tone?: 'dark' | 'light'; className?: string }) {
  const { lang, setLang } = useLang()
  const dark = tone === 'dark'
  return (
    <div className={cn('flex items-center gap-3', className)} role="group" aria-label="Language">
      {(['en', 'ko'] as const).map((code) => {
        const active = lang === code
        return (
          <button
            key={code}
            type="button"
            onClick={() => setLang(code)}
            aria-pressed={active}
            className={cn(
              'label-sm relative py-1 transition-colors duration-300',
              active ? (dark ? 'text-paper' : 'text-ink') : dark ? 'text-paper/40 hover:text-paper/80' : 'text-ink/40 hover:text-ink/80',
            )}
          >
            {code === 'en' ? 'EN' : '한국어'}
            <span
              aria-hidden="true"
              className={cn(
                'absolute inset-x-0 -bottom-0.5 h-px origin-left bg-amber transition-transform duration-500',
                active ? 'scale-x-100' : 'scale-x-0',
              )}
            />
          </button>
        )
      })}
    </div>
  )
}

type SectionItem = { id: string; label: string }

/**
 * The site header.
 *
 * On `/` the section names scroll the page. On every other page the same names
 * keep their meaning by pointing back at `/#id`, so a reader who arrives on
 * `/give` from a shared link can still reach the rest of the site. The drawer
 * carries the standalone pages as well.
 */
export function SiteNav({ onOpen2026, pageMode = false }: { onOpen2026?: () => void; pageMode?: boolean }) {
  const { t, lang } = useLang()
  const pages = usePageCopy().pages
  const pathname = usePathname()
  const reduced = useReducedMotionSafe()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { scrollY, scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30, restDelta: 0.001 })

  /* The bar turns solid as soon as the page moves at all — over a photograph a
   * transparent header is unreadable, and `scrollYProgress` alone can miss a
   * jump (anchor, restored scroll position). */
  useMotionValueEvent(scrollY, 'change', (value) => setScrolled(value > 8))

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

  const go = useCallback((id: string) => {
    setOpen(false)
    window.setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }, 260)
  }, [])

  const items: SectionItem[] = [
    { id: 'call', label: t.nav.items[1].label },
    { id: 'discipleship', label: t.nav.items[2].label },
    { id: 'leadership', label: t.nav.items[3].label },
    { id: 'archive', label: t.nav.items[4].label },
    { id: 'press', label: t.nav.items[5].label },
    { id: 'support', label: t.nav.items[6].label },
    { id: 'connect', label: t.nav.items[7].label },
    { id: 'contact', label: t.nav.items[8].label },
  ]

  const pageLinks = [
    { href: '/register', label: pages.register },
    { href: '/give', label: pages.give },
    { href: '/about', label: pages.about },
    { href: '/archives', label: pages.archives },
    { href: '/faq', label: pages.faq },
    { href: '/privacy', label: pages.privacy },
  ]

  const close = () => setOpen(false)

  return (
    <>
      <motion.div
        className="fixed inset-x-0 top-0 z-[70] h-px origin-left bg-amber"
        style={{ scaleX: progress }}
        aria-hidden="true"
      />

      <header
        className={cn(
          'fixed inset-x-0 top-0 z-[60] transition-colors duration-500',
          scrolled || pageMode ? 'bg-ink/95' : '',
        )}
      >
        <div className="flex items-center justify-between gap-4 px-6 py-4 md:px-12 md:py-5">
          <Link
            href="/"
            onClick={pageMode ? undefined : (event) => {
              event.preventDefault()
              go('hero')
            }}
            className="group flex items-center gap-3"
            aria-label="JAERIM — back to top"
          >
            <Image
              src="/images/jaerim-logo-ink.png"
              alt=""
              width={600}
              height={394}
              priority
              className="h-[26px] w-auto md:h-[28px]"
            />
            <span className="label-sm text-amber">2027</span>
          </Link>

          <nav className="hidden items-center gap-7 lg:flex" aria-label={t.nav.menu}>
            {pageMode
              ? [
                  { href: '/about', label: pages.about, id: 'about' },
                  { href: '/archives', label: pages.archives, id: 'archives' },
                  { href: '/faq', label: pages.faq, id: 'faq' },
                ].map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={pathname === item.href ? 'page' : undefined}
                    className={cn(
                      'label-sm transition-colors duration-300 hover:text-paper',
                      pathname === item.href ? 'text-amber' : 'text-paper/50',
                    )}
                  >
                    {item.label}
                  </Link>
                ))
              : items.slice(0, 5).map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => go(item.id)}
                    className="label-sm text-paper/50 transition-colors duration-300 hover:text-paper"
                  >
                    {item.label}
                  </button>
                ))}
          </nav>

          <div className="flex items-center gap-5 md:gap-7">
            <LangToggle />
            <button
              type="button"
              onClick={() => setOpen(true)}
              className="group flex items-center gap-2.5"
              aria-expanded={open}
              aria-controls="site-menu"
              aria-label={t.nav.menu}
            >
              <span className="label-sm hidden text-paper/70 transition-colors group-hover:text-paper sm:inline">{t.nav.menu}</span>
              <span className="flex flex-col gap-[5px]" aria-hidden="true">
                <span className="block h-px w-5 bg-paper transition-transform duration-500 group-hover:translate-x-1" />
                <span className="block h-px w-5 bg-paper/70 transition-transform duration-500 group-hover:-translate-x-1" />
              </span>
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open ? (
          <>
            <motion.div
              className="fixed inset-0 z-[80] bg-ink-deep/70"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35 }}
              onClick={close}
              aria-hidden="true"
            />
            <motion.aside
              id="site-menu"
              role="dialog"
              aria-modal="true"
              aria-label={t.nav.menu}
              initial={{ x: reduced ? 0 : '100%' }}
              animate={{ x: 0 }}
              exit={{ x: reduced ? 0 : '100%' }}
              transition={{ duration: 0.6, ease: out5 }}
              className="fixed inset-y-0 right-0 z-[85] flex w-full flex-col border-l border-paper/10 bg-ink md:w-[520px]"
            >
              <div className="flex items-center justify-between px-6 py-5 md:px-10">
                <span className="text-[13px] font-medium uppercase tracking-[0.32em] text-paper/70">JAERIM 2027</span>
                <button
                  type="button"
                  onClick={close}
                  aria-label={t.nav.close}
                  className="label-sm flex items-center gap-2 text-paper/60 transition-colors hover:text-paper"
                >
                  {t.nav.close}
                  <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
                    <path d="M5 5l14 14M19 5L5 19" strokeLinecap="round" />
                  </svg>
                </button>
              </div>

              <nav className="flex-1 overflow-y-auto px-6 pb-8 thin-scroll md:px-10" aria-label={t.nav.menu}>
                <ul className="border-t border-paper/10">
                  {items.map((item, index) => (
                    <motion.li
                      key={item.id}
                      initial={reduced ? false : { opacity: 0, y: 18 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, ease: out5, delay: 0.12 + index * 0.04 }}
                      className="border-b border-paper/10"
                    >
                      {pageMode ? (
                        <Link
                          href={`/#${item.id}`}
                          onClick={close}
                          className="group flex w-full items-baseline justify-between gap-4 py-4 text-left"
                        >
                          <span className="d-md text-paper/85 transition-colors duration-300 group-hover:text-amber">{item.label}</span>
                          <span className="label-sm tabular text-paper/30 transition-colors group-hover:text-amber">
                            {String(index + 1).padStart(2, '0')}
                          </span>
                        </Link>
                      ) : (
                        <button
                          type="button"
                          onClick={() => go(item.id)}
                          className="group flex w-full items-baseline justify-between gap-4 py-4 text-left"
                        >
                          <span className="d-md text-paper/85 transition-colors duration-300 group-hover:text-amber">{item.label}</span>
                          <span className="label-sm tabular text-paper/30 transition-colors group-hover:text-amber">
                            {String(index + 1).padStart(2, '0')}
                          </span>
                        </button>
                      )}
                    </motion.li>
                  ))}
                  <li className="border-b border-paper/10">
                    {pageMode || !onOpen2026 ? (
                      <Link href="/archives" onClick={close} className="group flex w-full items-baseline justify-between gap-4 py-4 text-left">
                        <span className="d-md text-paper/85 transition-colors duration-300 group-hover:text-amber">{t.archive.archive2026}</span>
                        <span className="label-sm text-amber/70">{lang === 'ko' ? '보관' : 'ARCHIVE'}</span>
                      </Link>
                    ) : (
                      <button
                        type="button"
                        onClick={() => {
                          close()
                          onOpen2026()
                        }}
                        className="group flex w-full items-baseline justify-between gap-4 py-4 text-left"
                      >
                        <span className="d-md text-paper/85 transition-colors duration-300 group-hover:text-amber">{t.archive.archive2026}</span>
                        <span className="label-sm text-amber/70">{lang === 'ko' ? '보관' : 'ARCHIVE'}</span>
                      </button>
                    )}
                  </li>
                </ul>

                <p className="label-sm mt-10 text-paper/30">{lang === 'ko' ? '페이지' : 'PAGES'}</p>
                <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-3">
                  {pageLinks.map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        onClick={close}
                        aria-current={pathname === item.href ? 'page' : undefined}
                        className={cn(
                          'label-sm bracket transition-colors',
                          pathname === item.href ? 'text-amber' : 'text-paper/60 hover:text-paper',
                        )}
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>

              <div className="border-t border-paper/10 px-6 py-6 md:px-10">
                <LangToggle tone="dark" />
                <p className="label-sm mt-4 text-paper/30">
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
