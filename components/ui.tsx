'use client'

import { motion, useReducedMotion, useScroll, useSpring, useTransform, type Variants } from 'framer-motion'
import { useCallback, useEffect, useRef, useState } from 'react'

export function cn(...values: (string | false | null | undefined)[]) {
  return values.filter(Boolean).join(' ')
}

export const silk = [0.22, 1, 0.36, 1] as const

/**
 * Reduced-motion flag that is always `false` on the very first render (server
 * and hydration), then reflects the user's preference once mounted. Reading
 * the media query during the first render makes the client markup differ from
 * the server-rendered HTML and breaks hydration.
 */
export function useReducedMotionSafe() {
  const prefersReduced = useReducedMotion()
  const [mounted, setMounted] = useState(false)
  useEffect(() => setMounted(true), [])
  return mounted ? Boolean(prefersReduced) : false
}

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 34 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.9, ease: silk },
  },
}

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 1, ease: silk } },
}

export const stagger: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.05 } },
}

/** Scroll-into-view reveal wrapper. */
export function Reveal({
  children,
  className,
  delay = 0,
  y = 34,
  once = true,
  amount = 0.12,
}: {
  children: React.ReactNode
  className?: string
  delay?: number
  y?: number
  once?: boolean
  amount?: number
}) {
  const reduced = useReducedMotionSafe()
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: reduced ? 0 : y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, amount }}
      transition={{ duration: 0.9, delay, ease: silk }}
    >
      {children}
    </motion.div>
  )
}

/**
 * Dimensional section transition: as a section's content enters the viewport it
 * swings up out of depth and settles flat in the middle of the screen, so the
 * 3D move actually happens where you can see it (it used to finish off-screen).
 * The transform lives on the content only, so full-bleed section backgrounds
 * never show an edge and sticky/scroll behaviour elsewhere is untouched.
 */
export function DepthLayer({
  children,
  className,
  tilt = 16,
}: {
  children: React.ReactNode
  className?: string
  tilt?: number
}) {
  const ref = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotionSafe()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 98%', 'start 38%'] })
  // spring-smoothed so the swing glides with the scroll instead of stepping with it
  const eased = useSpring(scrollYProgress, { stiffness: 120, damping: 26, mass: 0.35, restDelta: 0.0005 })
  const rotateX = useTransform(eased, [0, 1], [reduced ? 0 : tilt, 0])
  const scale = useTransform(eased, [0, 1], [reduced ? 1 : 0.9, 1])
  const y = useTransform(eased, [0, 1], [reduced ? 0 : 56, 0])
  const opacity = useTransform(eased, [0, 0.55, 1], [reduced ? 1 : 0.22, 0.96, 1])

  return (
    <div ref={ref} className={className} style={{ perspective: '880px' }}>
      <motion.div
        style={{
          rotateX,
          scale,
          y,
          opacity,
          transformOrigin: '50% 100%',
          transformStyle: 'preserve-3d',
        }}
      >
        {children}
      </motion.div>
    </div>
  )
}

/** Section heading with eyebrow, hairline and subtitle. */
export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'center',
  tone = 'light',
  children,
}: {
  eyebrow: string
  title: React.ReactNode
  subtitle?: React.ReactNode
  align?: 'center' | 'left'
  tone?: 'light' | 'dark'
  children?: React.ReactNode
}) {
  const dark = tone === 'dark'
  return (
    <div className={cn('relative', align === 'center' ? 'text-center mx-auto max-w-3xl' : 'max-w-2xl')}>
      <Reveal>
        <p className={cn('eyebrow mb-4', dark ? 'text-gold-pale/80' : 'text-gold-dark/80')}>{eyebrow}</p>
      </Reveal>
      <Reveal delay={0.06}>
        <h2
          className={cn(
            'font-display display-lg font-light',
            dark ? 'text-ivory' : 'text-midnight',
            align === 'center' ? '' : 'max-w-xl',
          )}
        >
          {title}
        </h2>
      </Reveal>
      <Reveal delay={0.12}>
        <div className={cn('my-6 h-px w-16 bg-gold/60', align === 'center' && 'mx-auto')} />
      </Reveal>
      {subtitle ? (
        <Reveal delay={0.16}>
          <p
            className={cn(
              'text-base leading-relaxed md:text-lg',
              dark ? 'text-ivory/65' : 'text-ink/65',
              align === 'center' ? 'mx-auto max-w-2xl' : '',
            )}
          >
            {subtitle}
          </p>
        </Reveal>
      ) : null}
      {children}
    </div>
  )
}

/** Pointer-following spotlight for cards. Attach to an element with .spotlight-card */
export function useSpotlight() {
  const onMouseMove = useCallback((event: React.MouseEvent<HTMLElement>) => {
    const target = event.currentTarget
    const rect = target.getBoundingClientRect()
    target.style.setProperty('--mx', `${event.clientX - rect.left}px`)
    target.style.setProperty('--my', `${event.clientY - rect.top}px`)
  }, [])
  return onMouseMove
}

/** Hand-drawn gold underline that draws itself into view. */
export function BrushUnderline({ className }: { className?: string }) {
  const reduced = useReducedMotionSafe()
  return (
    <svg
      viewBox="0 0 420 22"
      fill="none"
      className={cn('w-full', className)}
      aria-hidden="true"
      preserveAspectRatio="none"
    >
      <motion.path
        d="M6 14.5C86 7.5 158 4.5 236 6.5c56 1.4 108 4.6 172 9.5-58-1.2-140 0.4-206 2.6C140 20 84 19 34 17.6"
        stroke="url(#brush)"
        strokeWidth="3.2"
        strokeLinecap="round"
        initial={{ pathLength: 0 } as never}
        whileInView={{ pathLength: 1 } as never}
        viewport={{ once: true, amount: 0.12 }}
        transition={{ duration: 1.35, ease: silk, delay: 0.15 }}
      />
      <defs>
        <linearGradient id="brush" x1="0" y1="0" x2="420" y2="0" gradientUnits="userSpaceOnUse">
          <stop stopColor="#9C6F1F" />
          <stop offset="0.4" stopColor="#D4A148" />
          <stop offset="0.72" stopColor="#E8C170" />
          <stop offset="1" stopColor="#C48F2D" />
        </linearGradient>
      </defs>
    </svg>
  )
}

/** Tiny gold diamond used as a divider ornament. */
export function Ornament({ className }: { className?: string }) {
  return (
    <div className={cn('flex items-center justify-center gap-3', className)} aria-hidden="true">
      <span className="h-px w-10 bg-gold/40" />
      <span className="h-1.5 w-1.5 rotate-45 bg-gold/70" />
      <span className="h-px w-10 bg-gold/40" />
    </div>
  )
}
