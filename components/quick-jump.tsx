'use client'

import { AnimatePresence, motion } from 'framer-motion'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useMemo, useState } from 'react'
import { useLang, usePageCopy } from './lang-provider'
import { cn, out5 } from './ui'

/**
 * Quick-jump rail.
 *
 * Desktop: a slim vertical index pinned to the right edge — one tick per
 * section of `/`, then the standalone pages. It sits on its own ink chip so it
 * stays legible over both the paper and ink panels it floats across.
 *
 * Mobile: the same index as a tab at the right edge that opens a sheet, because
 * a eight-item rail does not fit a phone without stealing the page.
 */
export function QuickJump({ pageMode = false }: { pageMode?: boolean }) {
  const { t, lang } = useLang()
  const copy = usePageCopy()
  const pathname = usePathname()
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('')

  const sections = useMemo(
    () => t.nav.items.slice(1).map((item) => ({ id: item.id, label: item.label })),
    [t.nav.items],
  )

  const pageLinks = useMemo(
    () => [
      { href: '/register', label: copy.pages.register },
      { href: '/give', label: copy.pages.give },
      { href: '/about', label: copy.pages.about },
      { href: '/archives', label: copy.pages.archives },
      { href: '/faq', label: copy.pages.faq },
      { href: '/privacy', label: copy.pages.privacy },
    ],
    [copy.pages],
  )

  /* Which section is being read — measured in the middle band of the screen. */
  useEffect(() => {
    if (pageMode) return
    const nodes = sections.map((section) => document.getElementById(section.id)).filter((node): node is HTMLElement => Boolean(node))
    if (!nodes.length) return
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting)
        if (!visible.length) return
        visible.sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
        setActive(visible[0].target.id)
      },
      { rootMargin: '-42% 0px -46% 0px', threshold: 0 },
    )
    nodes.forEach((node) => io.observe(node))
    return () => io.disconnect()
  }, [pageMode, sections])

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

  const sectionHref = (id: string) => (pageMode ? `/#${id}` : `#${id}`)

  return (
    <>
      {/* ------------------------------------------------------ desktop rail */}
      <nav
        aria-label={copy.jump.open}
        className="fixed right-3 top-1/2 z-[56] hidden -translate-y-1/2 flex-col items-end gap-1.5 lg:flex xl:right-5"
      >
        <span className="label-sm mb-1 pr-1 text-[8px] text-paper/25" aria-hidden="true">
          {copy.jump.label}
        </span>
        {sections.map((section) => {
          const current = !pageMode && active === section.id
          return (
            <a
              key={section.id}
              href={sectionHref(section.id)}
              aria-current={current ? 'true' : undefined}
              className="group relative flex h-4 w-9 items-center justify-end"
            >
              <span className="pointer-events-none absolute right-full mr-3 whitespace-nowrap rounded-full border border-paper/15 bg-ink/95 px-2.5 py-1.5 text-[9px] uppercase tracking-[0.18em] text-paper/70 opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100">
                {section.label}
              </span>
              <span
                aria-hidden="true"
                className={cn(
                  'block h-px transition-all duration-300',
                  current ? 'w-6 bg-amber' : 'w-3.5 bg-paper/30 group-hover:w-5 group-hover:bg-paper/80',
                )}
              />
            </a>
          )
        })}

        <span aria-hidden="true" className="my-1 block h-px w-5 bg-paper/15" />

        {pageLinks.map((page) => {
          const current = pathname === page.href
          return (
            <Link
              key={page.href}
              href={page.href}
              aria-current={current ? 'page' : undefined}
              className="group relative flex h-4 w-9 items-center justify-end"
            >
              <span className="pointer-events-none absolute right-full mr-3 whitespace-nowrap rounded-full border border-paper/15 bg-ink/95 px-2.5 py-1.5 text-[9px] uppercase tracking-[0.18em] text-paper/70 opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100">
                {page.label}
              </span>
              <span
                aria-hidden="true"
                className={cn(
                  'block transition-all duration-300',
                  current ? 'h-1.5 w-1.5 rounded-full bg-amber' : 'h-1 w-1 rounded-full bg-paper/30 group-hover:bg-paper/80',
                )}
              />
            </Link>
          )
        })}
      </nav>

      {/* ------------------------------------------------------- mobile tab */}
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-expanded={open}
        aria-controls="quick-jump-sheet"
        aria-label={copy.jump.open}
        className="fixed bottom-16 left-4 z-[57] flex h-10 w-10 items-center justify-center rounded-full border border-paper/20 bg-ink/95 text-paper/65 lg:hidden"
      >
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
          <path d="M4 7h16M4 12h10M4 17h13" strokeLinecap="round" />
        </svg>
      </button>

      {/* ------------------------------------------------------ mobile sheet */}
      <AnimatePresence>
        {open ? (
          <>
            <motion.div
              className="fixed inset-0 z-[86] bg-ink-deep/70"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              onClick={() => setOpen(false)}
              aria-hidden="true"
            />
            <motion.div
              id="quick-jump-sheet"
              role="dialog"
              aria-modal="true"
              aria-label={copy.jump.open}
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ duration: 0.5, ease: out5 }}
              className="fixed inset-x-0 bottom-0 z-[87] max-h-[82svh] overflow-y-auto rounded-t-[20px] border-t border-paper/15 bg-ink px-6 pb-8 pt-5 text-paper thin-scroll"
            >
              <div className="flex items-baseline justify-between gap-4">
                <span className="label text-amber">{copy.jump.open}</span>
                <button type="button" onClick={() => setOpen(false)} className="label-sm flex items-center gap-2 text-paper/50">
                  {copy.jump.close}
                  <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
                    <path d="M5 5l14 14M19 5L5 19" strokeLinecap="round" />
                  </svg>
                </button>
              </div>

              <p className="label-sm mt-6 text-paper/30">{copy.jump.sections}</p>
              <ul className="mt-3 grid grid-cols-2 gap-x-6">
                {sections.map((section, index) => (
                  <li key={section.id} className="border-b border-paper/10">
                    <a
                      href={sectionHref(section.id)}
                      onClick={() => setOpen(false)}
                      className="flex items-baseline justify-between gap-3 py-3"
                    >
                      <span className="text-[0.95rem] text-paper/85">{section.label}</span>
                      <span className="label-sm tabular text-paper/25">{String(index + 1).padStart(2, '0')}</span>
                    </a>
                  </li>
                ))}
              </ul>

              <p className="label-sm mt-7 text-paper/30">{lang === 'ko' ? '페이지' : 'PAGES'}</p>
              <ul className="mt-3 grid grid-cols-2 gap-x-6">
                {pageLinks.map((page) => (
                  <li key={page.href} className="border-b border-paper/10">
                    <Link href={page.href} onClick={() => setOpen(false)} className="flex items-baseline justify-between gap-3 py-3">
                      <span className="text-[0.95rem] text-paper/85">{page.label}</span>
                      <svg viewBox="0 0 24 24" className="h-3 w-3 text-amber/70" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                        <path d="M4 12h15M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </Link>
                  </li>
                ))}
              </ul>
            </motion.div>
          </>
        ) : null}
      </AnimatePresence>
    </>
  )
}
