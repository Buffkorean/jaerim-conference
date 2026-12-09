'use client'

import Image from 'next/image'
import { motion, useInView, useReducedMotion, useScroll, useSpring, useTransform, type MotionValue } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'

export function cn(...values: (string | false | null | undefined)[]) {
  return values.filter(Boolean).join(' ')
}

export const silk = [0.22, 1, 0.36, 1] as const
export const out5 = [0.16, 1, 0.3, 1] as const
export const spring = { stiffness: 120, damping: 22, mass: 0.6 } as const

/** Reveals start before a block reaches the fold, so a fast flick never lands on opacity 0. */
export const IN_VIEW = { once: true, amount: 0.1, margin: '0px 0px 22% 0px' } as const

/**
 * Reduced-motion flag that is always `false` on the very first render (server
 * and hydration), then reflects the user's preference once mounted.
 */
export function useReducedMotionSafe() {
  const prefersReduced = useReducedMotion()
  const [mounted, setMounted] = useState(false)
  useEffect(() => setMounted(true), [])
  return mounted ? Boolean(prefersReduced) : false
}

/* -------------------------------------------------------------- scroll --- */

/**
 * Spring-smoothed progress for one element. `offset` is passed straight to
 * useScroll. Returns a MotionValue between 0 and 1.
 */
export function useScrub(
  ref: React.RefObject<HTMLElement | null>,
  offset: [string, string] = ['start end', 'end start'],
  stiffness = 120,
  damping = 24,
) {
  const { scrollYProgress } = useScroll({ target: ref, offset: offset as never })
  return useSpring(scrollYProgress, { stiffness, damping, mass: 0.35, restDelta: 0.0004 })
}

/** Progress of a full-viewport panel leaving the top of the screen (0 → 1). */
export function usePanelExit(ref: React.RefObject<HTMLElement | null>) {
  return useScrub(ref, ['start start', 'end start'], 110, 26)
}

/* --------------------------------------------------------------- type --- */

/** Single line that rises out of a mask once it scrolls into view. */
export function MaskLine({
  children,
  className,
  delay = 0,
  as = 'span',
}: {
  children: React.ReactNode
  className?: string
  delay?: number
  as?: 'span' | 'div'
}) {
  const reduced = useReducedMotionSafe()
  const Wrap = as === 'div' ? motion.div : motion.span
  return (
    <span className={cn('block overflow-hidden', className)}>
      <Wrap
        className="block"
        initial={reduced ? false : { y: '110%' }}
        whileInView={reduced ? undefined : { y: '0%' }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ type: 'spring', ...spring, delay: reduced ? 0 : delay }}
      >
        {children}
      </Wrap>
    </span>
  )
}

/**
 * Per-letter tracking reveal — the flashform trick. The line opens at wide
 * tracking and closes to its set value as it enters.
 */
export function TrackIn({
  text,
  className,
  to = '0.18em',
  delay = 0,
  amount = 0.4,
}: {
  text: string
  className?: string
  to?: string
  delay?: number
  amount?: number
}) {
  const reduced = useReducedMotionSafe()
  return (
    <motion.span
      className={cn('inline-block whitespace-nowrap', className)}
      initial={reduced ? false : { opacity: 0, letterSpacing: '0.44em' }}
      whileInView={reduced ? undefined : { opacity: 1, letterSpacing: to }}
      viewport={{ once: true, amount }}
      transition={{ duration: 1.15, ease: out5, delay }}
    >
      {text}
    </motion.span>
  )
}

/* ---------------------------------------------------------- word fill --- */

function Word({
  progress,
  word,
  start,
  end,
  className,
}: {
  progress: MotionValue<number>
  word: string
  start: number
  end: number
  className?: string
}) {
  const opacity = useTransform(progress, [start, end], [0.26, 1])
  return (
    <motion.span style={{ opacity }} className={cn('mr-[0.24em] inline-block last:mr-0', className)}>
      {word}
    </motion.span>
  )
}

/**
 * Scroll-driven word fill — words go from 20% to full opacity in sequence as
 * the section's progress advances (Hoy's most recognisable move).
 */
export function WordFill({
  text,
  progress,
  from = 0.12,
  to = 0.82,
  className,
}: {
  text: string
  progress: MotionValue<number>
  from?: number
  to?: number
  className?: string
}) {
  const reduced = useReducedMotionSafe()
  const words = text.split(' ')
  const span = (to - from) / Math.max(words.length, 1)
  if (reduced) return <span className={className}>{text}</span>
  return (
    <span className={className}>
      {words.map((word, index) => (
        <Word
          key={`${word}-${index}`}
          progress={progress}
          word={word}
          start={from + index * span}
          end={from + (index + 1) * span}
        />
      ))}
    </span>
  )
}

/**
 * Clip reveal. The observed element is an unclipped wrapper, so the
 * IntersectionObserver always sees it — a clipped element would never be
 * reported as intersecting and would stay hidden forever.
 */
export function ClipIn({
  children,
  className,
  innerClassName,
  delay = 0,
  amount = 0.15,
}: {
  children: React.ReactNode
  className?: string
  innerClassName?: string
  delay?: number
  amount?: number
}) {
  const ref = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotionSafe()
  const inView = useInView(ref, { once: true, amount, margin: '0px 0px 22% 0px' })
  const shown = reduced || inView
  return (
    <div ref={ref} className={className}>
      <motion.div
        className={innerClassName}
        initial={reduced ? false : { clipPath: 'inset(0 0 100% 0)' }}
        animate={shown ? { clipPath: 'inset(0 0 0 0)' } : undefined}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: reduced ? 0 : delay }}
      >
        {children}
      </motion.div>
    </div>
  )
}

/* -------------------------------------------------------------- space --- */

/** Section label: 01 — THE CALL, with a hairline that draws itself in. */
export function SectionMark({
  index,
  label,
  tone = 'dark',
  className,
}: {
  index: string
  label: string
  tone?: 'dark' | 'light'
  className?: string
}) {
  const reduced = useReducedMotionSafe()
  const dark = tone === 'dark'
  return (
    <div className={cn('flex items-center gap-4', className)}>
      <span className={cn('label tabular', dark ? 'text-amber' : 'text-amber-deep')}>{index}</span>
      <span className={cn('h-px flex-1 max-w-[80px]', dark ? 'bg-paper/25' : 'bg-ink/25')} aria-hidden="true" />
      <TrackIn
        text={label}
        to="0.2em"
        className={cn('label', dark ? 'text-paper/55' : 'text-ink/55')}
      />
      {reduced ? null : null}
    </div>
  )
}

/** A 1px amber rule that sweeps across the top edge of a chapter. */
export function ToneSeam({ tone = 'dark' }: { tone?: 'dark' | 'light' }) {
  const ref = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotionSafe()
  const [on, setOn] = useState(false)
  useEffect(() => {
    const node = ref.current
    if (!node || reduced) return
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setOn(true)
          io.disconnect()
        }
      },
      { threshold: 0.01 },
    )
    io.observe(node)
    return () => io.disconnect()
  }, [reduced])
  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={cn('pointer-events-none absolute inset-x-0 top-0 h-px', tone === 'dark' ? 'bg-paper/10' : 'bg-ink/10')}
    >
      <div data-on={on || reduced} className="seam-sweep h-px w-full bg-amber/70" />
    </div>
  )
}

/* ------------------------------------------------------------ buttons --- */

export function Pill({
  children,
  href,
  onClick,
  className,
  ariaLabel,
}: {
  children: React.ReactNode
  href?: string
  onClick?: () => void
  className?: string
  ariaLabel?: string
}) {
  const inner = (
    <>
      <span className="relative z-10">{children}</span>
      <svg
        viewBox="0 0 24 24"
        className="relative z-10 h-3 w-3 transition-transform duration-500 group-hover:translate-x-1"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        aria-hidden="true"
      >
        <path d="M4 12h15M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </>
  )
  const cls = cn(
    'group inline-flex items-center gap-3 rounded-full bg-amber px-6 py-3 text-[11px] font-medium uppercase tracking-[0.18em] text-ink transition-colors duration-500 hover:bg-paper',
    className,
  )
  if (href) {
    return (
      <a href={href} className={cls} aria-label={ariaLabel}>
        {inner}
      </a>
    )
  }
  return (
    <button type="button" onClick={onClick} className={cls} aria-label={ariaLabel}>
      {inner}
    </button>
  )
}

export function BracketLink({
  children,
  href,
  onClick,
  tone = 'dark',
  className,
  ariaLabel,
  expanded,
  controls,
}: {
  children: React.ReactNode
  href?: string
  onClick?: () => void
  tone?: 'dark' | 'light'
  className?: string
  ariaLabel?: string
  expanded?: boolean
  controls?: string
}) {
  const dark = tone === 'dark'
  const cls = cn(
    'bracket group inline-flex items-center text-[11px] uppercase tracking-[0.18em] transition-colors duration-300',
    dark ? 'text-paper/60 hover:text-paper' : 'text-ink/55 hover:text-ink',
    className,
  )
  if (href) {
    return (
      <a href={href} className={cls} aria-label={ariaLabel} target={href.startsWith('http') ? '_blank' : undefined} rel={href.startsWith('http') ? 'noreferrer' : undefined}>
        {children}
      </a>
    )
  }
  return (
    <button type="button" onClick={onClick} className={cls} aria-label={ariaLabel} aria-expanded={expanded} aria-controls={controls}>
      {children}
    </button>
  )
}

/* ------------------------------------------------------------- images --- */

/**
 * A photograph as a print: warm monochrome, hairline frame, optional caption.
 * `width`/`height` are the source dimensions so next/image can size the box.
 */
export function Print({
  src,
  alt,
  width,
  height,
  caption,
  meta,
  className,
  imgClassName,
  sizes = '(max-width: 768px) 92vw, 45vw',
  priority = false,
  zoom = true,
  position = '50% 50%',
}: {
  src: string
  alt: string
  width: number
  height: number
  caption?: string
  meta?: string
  className?: string
  imgClassName?: string
  sizes?: string
  priority?: boolean
  zoom?: boolean
  position?: string
}) {
  return (
    <figure className={cn('group relative', className)}>
      <div className={cn('print frame', zoom && 'print-lift')}>
        <Image
          src={src}
          alt={alt}
          width={width}
          height={height}
          sizes={sizes}
          priority={priority}
          className={cn('h-full w-full object-cover', imgClassName)}
          style={{ objectPosition: position }}
        />
      </div>
      {caption ? (
        <figcaption className="mt-3 flex items-start justify-between gap-4">
          <span className="label-sm text-paper/45">{caption}</span>
          {meta ? <span className="label-sm shrink-0 text-amber/70">{meta}</span> : null}
        </figcaption>
      ) : null}
    </figure>
  )
}
