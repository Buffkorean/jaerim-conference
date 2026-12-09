'use client'

import { motion, useScroll, useTransform } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import { cn, useReducedMotionSafe } from './ui'

/** Document offset of an element, unaffected by `position: sticky`. */
function docTop(el: HTMLElement) {
  let y = 0
  let node: HTMLElement | null = el
  while (node) {
    y += node.offsetTop
    node = node.offsetParent as HTMLElement | null
  }
  return y
}

const HOLD = '30svh'

/**
 * A stacked-curtain panel.
 *
 * Every panel is a full-bleed colour field in normal flow — never scaled, never
 * inset — so a panel can never shrink into a box or leave a gap under itself.
 * The panel pins bottom-first: a panel taller than the screen scrolls all of its
 * content past the reader before it holds, and only its last screenful is
 * pinned. Nothing is ever clipped.
 *
 * After it pins, the panel holds still for one beat (an inert `30svh` band of
 * its own colour after it), then the next panel rises over it like a curtain
 * while this one — colour field and all — stays put. Its content dims and
 * drifts a little as it goes under, so the sheet edge never cuts live type.
 *
 * `hold={false}` drops the beat (used for the very last panel, where the footer
 * follows immediately).
 */
export function Curtain({
  children,
  tone = 'ink',
  z,
  pin = true,
  hold = true,
  dim = true,
  edge = true,
  className,
  id,
}: {
  children: React.ReactNode
  tone?: 'ink' | 'paper'
  z?: number
  pin?: boolean
  hold?: boolean
  dim?: boolean
  edge?: boolean
  className?: string
  id?: string
}) {
  const ref = useRef<HTMLDivElement>(null)
  const bandRef = useRef<HTMLDivElement>(null)
  const metrics = useRef({ start: Number.POSITIVE_INFINITY, range: 1 })
  const [top, setTop] = useState(0)
  const [box, setBox] = useState({ h: 0, svh: 0 })
  const reduced = useReducedMotionSafe()
  const { scrollY } = useScroll()

  /** 0 → 1 while the next panel rises over this one. */
  const cover = useTransform(scrollY, (y) => {
    const { start, range } = metrics.current
    if (!Number.isFinite(start)) return 0
    return Math.min(1, Math.max(0, (y - start) / range))
  })
  const opacity = useTransform(cover, (p) => 1 - Math.min(1, Math.max(0, (p - 0.12) / 0.75)) * 0.72)
  const drift = useTransform(cover, (p) => `${-p * 7}%`)
  /** Soften the last 130px above the sheet edge, so the cover never slices live type.
   *  At rest the mask is `none`, so a pinned panel costs nothing extra. */
  const mask = useTransform(cover, (p) => {
    if (p <= 0.001 || p >= 0.999) return 'none'
    const edge = Math.round(box.h - p * box.svh + (1 - p) * 130)
    return `linear-gradient(to bottom, #000 ${edge - 130}px, rgba(0,0,0,0) ${edge}px)`
  })

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const measure = () => {
      const style = window.getComputedStyle(el)
      // the panel's own min-height is 100svh, so this reads the small-viewport
      // height in px — stable while the phone's browser chrome collapses.
      const svh = parseFloat(style.minHeight) || window.innerHeight || 1
      const h = el.offsetHeight
      const band = bandRef.current?.offsetHeight ?? 0
      setTop(h > svh + 1 ? -(h - svh) : 0)
      setBox({ h, svh })
      // The next panel's top edge reaches the bottom of the screen here; from
      // this scroll position on, this panel is being covered.
      metrics.current = { start: docTop(el) + h + band - svh, range: Math.max(1, svh) }
    }
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(el)
    if (bandRef.current) ro.observe(bandRef.current)
    window.addEventListener('resize', measure)
    return () => {
      ro.disconnect()
      window.removeEventListener('resize', measure)
    }
  }, [])

  const animated = pin && !reduced && dim

  return (
    <>
      <div
        ref={ref}
        id={id}
        className={cn(
          pin ? 'sticky' : 'relative',
          'w-full min-h-[100svh]',
          tone === 'ink' ? 'bg-ink' : 'bg-paper',
          edge && 'curtain-edge',
          className,
        )}
        style={{ top: pin && !reduced ? top : undefined, zIndex: z }}
      >
        <motion.div
          style={
            animated
              ? { opacity, y: drift, maskImage: mask, WebkitMaskImage: mask, maskSize: '100% 100%', WebkitMaskSize: '100% 100%' }
              : undefined
          }
        >
          {children}
        </motion.div>
      </div>
      {pin && hold ? (
        <div
          ref={bandRef}
          aria-hidden="true"
          className={cn('w-full shrink-0', tone === 'ink' ? 'bg-ink' : 'bg-paper')}
          style={{ height: HOLD }}
        />
      ) : null}
    </>
  )
}

/**
 * Arrival progress (0 → 1) for an element inside a panel, measured from its
 * flow position rather than its painted one — a pinned panel reports a static
 * rect, which would freeze a scroll-linked reveal half-way.
 */
export function useArrive(ref: React.RefObject<HTMLElement | null>, end = 0.2) {
  const { scrollY } = useScroll()
  const m = useRef({ top: 0, vh: 1 })

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const measure = () => {
      m.current = { top: docTop(el), vh: window.innerHeight || 1 }
    }
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(el)
    window.addEventListener('resize', measure)
    return () => {
      ro.disconnect()
      window.removeEventListener('resize', measure)
    }
  }, [ref])

  return useTransform(scrollY, (y) => {
    const { top, vh } = m.current
    if (!top) return 1
    const distance = top - y
    return Math.min(1, Math.max(0, (vh - distance) / (vh * (1 - end))))
  })
}
