'use client'

import { AnimatePresence, motion } from 'framer-motion'
import Link from 'next/link'
import { useEffect, useState } from 'react'
import { usePageCopy } from './lang-provider'
import { out5, useReducedMotionSafe } from './ui'

/**
 * The pill that follows a reader down `/`.
 *
 * It only exists while there is page to scroll: it arrives after the hero and
 * leaves before the footer, so it never covers the contact form or the closing
 * links. On a page shorter than that it never appears at all.
 */
export function FloatingPill() {
  const copy = usePageCopy().pill
  const reduced = useReducedMotionSafe()
  const [shown, setShown] = useState(false)

  useEffect(() => {
    let frame = 0
    const measure = () => {
      frame = 0
      const y = window.scrollY
      const height = window.innerHeight
      const bottom = document.documentElement.scrollHeight
      const pastHero = y > height * 1.05
      const beforeFooter = y + height < bottom - 720
      setShown(pastHero && beforeFooter)
    }
    const onScroll = () => {
      if (frame) return
      frame = window.requestAnimationFrame(measure)
    }
    measure()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (frame) window.cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <AnimatePresence>
      {shown ? (
        <motion.div
          initial={reduced ? { opacity: 1 } : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduced ? { opacity: 0 } : { opacity: 0, y: 16 }}
          transition={{ duration: 0.45, ease: out5 }}
          className="pointer-events-none fixed inset-x-0 bottom-4 z-[58] flex justify-center px-4 md:bottom-6"
        >
          <Link
            href="/register"
            className="group pointer-events-auto inline-flex items-center gap-3 rounded-full border border-paper/20 bg-ink/95 px-4 py-2.5 text-paper transition-colors duration-500 hover:border-amber hover:bg-amber hover:text-ink md:gap-4 md:px-5 md:py-3"
          >
            <span aria-hidden="true" className="block h-1.5 w-1.5 rounded-full bg-amber transition-colors group-hover:bg-ink" />
            <span className="label-sm text-[10px] text-paper/60 transition-colors group-hover:text-ink/70">{copy.label}</span>
            <span aria-hidden="true" className="h-3 w-px bg-paper/20 transition-colors group-hover:bg-ink/25" />
            <span className="text-[11px] font-medium uppercase tracking-[0.16em]">{copy.cta}</span>
            <svg
              viewBox="0 0 24 24"
              className="h-3 w-3 transition-transform duration-500 group-hover:translate-x-1"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              aria-hidden="true"
            >
              <path d="M4 12h15M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </Link>
        </motion.div>
      ) : null}
    </AnimatePresence>
  )
}
