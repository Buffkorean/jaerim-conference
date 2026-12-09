'use client'

import Image from 'next/image'
import { motion, useMotionValueEvent, useTransform, type MotionValue } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import { useLang } from './lang-provider'
import { SectionMark, cn, useReducedMotionSafe, useScrub } from './ui'

/**
 * Page 3 — the pendulum stage.
 *
 * The cord hangs from a pivot set well above the sticky viewport: it cuts
 * through the hook question's band on its way down, and the JAERIM weight on
 * its end rides clearly below the copy, never over it. Scrolling the stage
 * swings the weight: one full traverse per chapter, and the cord is the wiper —
 * the question is painted into the paper ahead of it, ghosted behind it, so it
 * is the passing cord that writes each question in. The fourth swing dies at
 * the centre and the stage lands on one line.
 *
 * Because the pivot is above the frame, the cord is a long arm: at the height
 * of the copy it sweeps the full width of the text, and its line is the seam
 * (see `HookBeat`), so the reveal edge and the cord are the same line. The arm
 * is measured in stage heights — desktop, the pivot 105svh up with the weight's
 * top at 51svh; mobile, 44svh up with the weight's top at 44svh — and each
 * breakpoint gets the angle that makes that sweep match the copy's width.
 *
 * The stage is a track (much taller than the screen) with a sticky 100svh
 * stage inside it, so Chapter One rises over it exactly the way one chapter
 * covers the last (see components/curtain.tsx).
 */

const BEATS = 4

/** Where the four swings sit in the track's 0 → 1. */
const RELEASE = 0.07
const SWING_END = 0.85

/** Maximum swing, in degrees — the long desktop arm can afford the wider arc. */
const AMPLITUDE = { desktop: 21, mobile: 15 }

/**
 * Scroll progress (0 → 1 over the pinned track) → half swings h.
 *
 * h = 0 is the weight at rest at the centre, 0.5 the left extreme, 1.5 the
 * right, 2.5 left … and 5 back at rest, so `sin(πh)` is a pendulum that starts
 * falling from the middle, reverses at every whole half-swing and settles.
 */
function halfSwings(p: number) {
  const v = Math.min(1, Math.max(0, p))
  if (v <= RELEASE) return (v / RELEASE) * 0.5
  if (v <= SWING_END) return 0.5 + ((v - RELEASE) / (SWING_END - RELEASE)) * BEATS
  return BEATS + 0.5 + ((v - SWING_END) / (1 - SWING_END)) * 0.5
}

/** h → the beat (1-based) whose question is on the stage. */
function beatAt(h: number) {
  return Math.min(BEATS, Math.max(1, Math.floor(h - 0.5) + 1))
}

/** The measured geometry the wiper needs: the copy's box, and where the cord hangs. */
type StageGeom = {
  /** The pivot's x, in the copy's own coordinates. */
  pivotX: number
  /** The copy's top, measured from the top of the sticky stage. */
  top: number
  /** The copy's height. */
  height: number
  /** How far the pivot sits above the top of the stage. */
  pivot: number
}

export function PendulumStage() {
  const { t, lang } = useLang()
  const reduced = useReducedMotionSafe()
  const wide = useIsWide()
  const trackRef = useRef<HTMLDivElement>(null)
  const stageRef = useRef<HTMLDivElement>(null)
  const lineRef = useRef<HTMLParagraphElement>(null)
  const pivotRef = useRef<HTMLDivElement>(null)

  const [geom, setGeom] = useState<StageGeom | null>(null)

  const progress = useScrub(trackRef, ['start start', 'end end'], 90, 28)
  const h = useTransform(progress, halfSwings)
  /** Release, then beat 1 runs left → right, beat 2 right → left, and so on. */
  const swing = useTransform(h, (v) => Math.sin(Math.PI * v))
  const angle = useTransform(swing, (v) => v * (wide ? AMPLITUDE.desktop : AMPLITUDE.mobile))

  const railOpacity = useTransform(h, [4.32, 4.62], [1, 0])
  const landingOpacity = useTransform(h, [4.55, 4.88], [0, 1])
  const landingRise = useTransform(h, [4.55, 4.95], [16, 0])

  /** The weight falls in the moment the stage fills the screen. */
  const [dropped, setDropped] = useState(false)
  const [beat, setBeat] = useState(1)
  useMotionValueEvent(progress, 'change', (v) => {
    if (!dropped && v > 0.0015) setDropped(true)
    const next = beatAt(halfSwings(v))
    setBeat((prev) => (prev === next ? prev : next))
  })

  /**
   * Measure the copy and the pivot after layout, on resize, once the font is in,
   * and whenever the language or the breakpoint re-lays the copy out (the beats
   * are keyed by their text, so a language switch mounts new nodes).
   */
  useEffect(() => {
    const measure = () => {
      const stage = stageRef.current
      const line = lineRef.current
      const pivot = pivotRef.current
      if (!stage || !line || !pivot) return
      const stageBox = stage.getBoundingClientRect()
      const lineBox = line.getBoundingClientRect()
      setGeom({
        pivotX: window.innerWidth / 2 - lineBox.left,
        top: lineBox.top - stageBox.top,
        height: lineBox.height,
        // offsetTop ignores transforms, so this is the pivot's resting place
        pivot: -pivot.offsetTop,
      })
    }
    measure()
    const observer = new ResizeObserver(measure)
    for (const el of [stageRef.current, lineRef.current, pivotRef.current]) if (el) observer.observe(el)
    window.addEventListener('resize', measure)
    document.fonts?.ready.then(measure).catch(() => {})
    return () => {
      observer.disconnect()
      window.removeEventListener('resize', measure)
    }
  }, [lang, wide])

  const { hooks, landing } = t.call.pendulum
  const chapters = t.call.chapters

  if (reduced) {
    return (
      <section
        id="questions"
        aria-label={t.call.pendulum.eyebrow}
        className="relative bg-paper-deep text-ink curtain-edge"
      >
        <div className="mx-auto w-full max-w-[1440px] px-6 py-24 md:px-12 md:py-28">
          {/* the still mark is written plainly: with motion off there is nothing to reveal */}
          <div className="flex items-center gap-4">
            <span className="label tabular text-amber-deep">02</span>
            <span className="h-px max-w-[80px] flex-1 bg-ink/25" aria-hidden="true" />
            <span className="label text-ink/55">{t.call.pendulum.eyebrow}</span>
          </div>
          <div className="mt-16 flex justify-center md:mt-20">
            <div className="flex flex-col items-center">
              <div className="h-24 w-px bg-ink/30 md:h-32" aria-hidden="true" />
              <Weight />
            </div>
          </div>
          <ul className="mx-auto mt-14 w-full max-w-[52rem] border-t border-ink/10">
            {hooks.map((hook, index) => (
              <li key={hook} className="border-b border-ink/10 py-6 md:py-8">
                {chapters[index] ? <p className="label text-amber-deep">{chapters[index].kicker}</p> : null}
                <p className="d-md mt-3 max-w-[26em] text-ink">{hook}</p>
              </li>
            ))}
          </ul>
          <p className="d-lg mt-14 text-center text-ink">
            <AccentLine text={landing} />
          </p>
        </div>
      </section>
    )
  }

  return (
    <section
      id="questions"
      aria-label={t.call.pendulum.eyebrow}
      className="relative bg-paper-deep text-ink curtain-edge"
    >
      <div ref={trackRef} className="relative h-[380svh] md:h-[520svh]">
        <div ref={stageRef} className="sticky top-0 h-[100svh] overflow-hidden">
          {/* ---------------------------------------------------- stage mark */}
          <div className="absolute inset-x-0 top-[10svh] z-20 px-6 md:px-12 lg:top-[13svh]">
            <div className="mx-auto flex w-full max-w-[1440px] items-center justify-between gap-6">
              <SectionMark index="02" label={t.call.pendulum.eyebrow} tone="light" />
              <span className="label-sm tabular shrink-0 text-ink/30" aria-hidden="true">
                {String(beat).padStart(2, '0')} / {String(BEATS).padStart(2, '0')}
              </span>
            </div>
          </div>

          {/* ------------------------------------------------------- hooks */}
          <div className="absolute inset-x-0 top-[26svh] z-10 px-6 md:top-[21svh] md:px-12">
            <div className="relative mx-auto h-[26svh] w-full max-w-[1440px] md:h-[30svh]">
              {hooks.map((hook, index) => (
                <HookBeat
                  key={hook}
                  h={h}
                  angle={angle}
                  geom={geom}
                  index={index}
                  hook={hook}
                  lineRef={index === 0 ? lineRef : undefined}
                />
              ))}
            </div>
          </div>

          {/* ----------------------------------------------------- landing */}
          <motion.div
            style={{ opacity: landingOpacity, y: landingRise }}
            className="absolute inset-x-0 top-[60svh] z-10 px-6 md:top-[69svh] md:px-12"
            aria-hidden="true"
          >
            <div className="mx-auto w-full max-w-[1440px] text-center">
              <p className="d-xl mx-auto max-w-[14em] text-ink">
                <AccentLine text={landing} />
              </p>
              <div className="mt-8 flex flex-wrap items-center justify-center gap-x-5 gap-y-3 md:mt-10">
                {chapters.map((chapter, index) => (
                  <span key={chapter.kicker} className="flex items-center gap-5">
                    {index > 0 ? <span className="hidden h-px w-5 bg-ink/20 md:block md:w-8" aria-hidden="true" /> : null}
                    <span className="label-sm text-ink/40">{chapter.kicker}</span>
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* -------------------------------------------------- stage rail */}
          <motion.div
            style={{ opacity: railOpacity }}
            className="absolute inset-x-0 bottom-[7svh] z-10 px-6 md:px-12"
            aria-hidden="true"
          >
            <div className="mx-auto flex w-full max-w-[1440px] items-center justify-between gap-6">
              <span className="label-sm text-amber-deep">{chapters[beat - 1]?.kicker ?? ''}</span>
              <div className="flex items-center gap-2" aria-hidden="true">
                {hooks.map((hook, index) => (
                  <span
                    key={hook}
                    className={cn('h-px w-7 transition-colors duration-700 md:w-12', index < beat ? 'bg-ink/45' : 'bg-ink/12')}
                  />
                ))}
              </div>
            </div>
          </motion.div>

          {/* ---------------------------------------------------- pendulum */}
          {/* behind the copy: the cord is the seam, so the letters always read over it */}
          <div className="pointer-events-none absolute inset-x-0 top-0 z-0" aria-hidden="true">
            {/* the pivot sits above the frame; the cord crosses the copy and the weight hangs below it */}
            <div
              ref={pivotRef}
              className="absolute left-1/2 top-[-44svh] w-[110px] -translate-x-1/2 md:top-[-105svh] md:w-[160px]"
            >
              <motion.div
                initial={false}
                animate={{ y: dropped ? 0 : '-100%' }}
                transition={{ type: 'spring', stiffness: 70, damping: 12.5, mass: 1 }}
              >
                <motion.div className="flex origin-top flex-col items-center" style={{ rotate: angle }}>
                  <div className="h-[88svh] w-px bg-ink/30 md:h-[156svh]" />
                  <Weight />
                </motion.div>
              </motion.div>
            </div>
          </div>

          {/* ------------------------------------------------ spoken copy */}
          <ul className="sr-only">
            {hooks.map((hook, index) => (
              <li key={hook}>
                {chapters[index] ? `${chapters[index].kicker}. ` : ''}
                {hook}
              </li>
            ))}
            <li>{landing}</li>
          </ul>
        </div>
      </div>
    </section>
  )
}

/** The hanging weight: ink tile, light mark, soft shadow. */
function Weight() {
  return (
    <div className="relative">
      <span
        className="absolute -top-[5px] left-1/2 h-[10px] w-[10px] -translate-x-1/2 rounded-full border border-ink/40 bg-paper-deep"
        aria-hidden="true"
      />
      <div className="relative flex h-[96px] w-[96px] items-center justify-center rounded-[26px] bg-ink shadow-[0_30px_60px_-24px_rgba(10,11,12,0.6)] ring-1 ring-inset ring-white/[0.07] md:h-[124px] md:w-[124px] md:rounded-[34px]">
        <Image
          src="/images/jaerim-logo-light.png"
          alt=""
          width={600}
          height={394}
          sizes="124px"
          className="w-[64%] opacity-95"
        />
      </div>
    </div>
  )
}

/**
 * One hook. The ghost shows the whole question in paper-grey; the ink copy is
 * clipped to what the cord has already swept past, so each swing writes its
 * question across the stage.
 *
 * The seam is the cord's own line: the cord is a straight arm from the pivot,
 * and a positive rotate swings it left, so its x at any depth is
 * `pivotX − depth · tan θ`; the clip edge is that same line across the copy —
 * the text ends exactly where the cord is, at every row, not at the weight's x.
 */
function HookBeat({
  h,
  angle,
  geom,
  index,
  hook,
  lineRef,
}: {
  h: MotionValue<number>
  angle: MotionValue<number>
  geom: StageGeom | null
  index: number
  hook: string
  lineRef?: React.RefObject<HTMLParagraphElement | null>
}) {
  const start = 0.5 + index
  const end = start + 1
  /** Beat 1 swings left → right, so its ink is written in from the left; beat 2 from the right. */
  const fromLeft = index % 2 === 0

  const opacity = useTransform(
    h,
    index === 0 ? [-0.3, 0.02, end - 0.02, end + 0.03] : [start - 0.03, start + 0.02, end - 0.02, end + 0.03],
    [0, 1, 1, 0],
  )

  const clipPath = useTransform<number, string>([angle, h], ([deg, beatH]) => {
    // before the copy is measured the question is simply readable
    if (!geom) return 'none'
    // the first question waits, whole and ghosted, for the weight's release
    if (index === 0 && beatH < start) return 'inset(0 0 100% 0)'
    const slope = Math.tan((deg * Math.PI) / 180)
    // the cord's x, in the copy's own coordinates, at local depth y
    const seam = (y: number) => geom.pivotX - (geom.top + y + geom.pivot) * slope
    const height = geom.height + 160
    const head = seam(0)
    const foot = seam(height)
    return fromLeft
      ? `polygon(${head}px 0px, -3000px 0px, -3000px ${height}px, ${foot}px ${height}px)`
      : `polygon(${head}px 0px, 3000px 0px, 3000px ${height}px, ${foot}px ${height}px)`
  })

  return (
    <motion.div style={{ opacity }} className="absolute inset-0" aria-hidden="true">
      <p ref={lineRef} className="d-hook mx-auto max-w-[13em] text-center text-ink/15">
        {hook}
      </p>
      <motion.p
        style={{ clipPath }}
        className="d-hook absolute inset-x-0 top-0 mx-auto max-w-[13em] text-center text-ink"
      >
        {hook}
      </motion.p>
    </motion.div>
  )
}

/** A closing line with its last word set in the serif accent. */
function AccentLine({ text }: { text: string }) {
  const words = text.split(' ')
  const last = words[words.length - 1]
  const head = words.slice(0, -1).join(' ')

  if (!head) return <span className="serif-italic text-amber-deep">{last}</span>

  return (
    <>
      {head}{' '}
      <span className="serif-italic text-amber-deep">{last}</span>
    </>
  )
}

/** True from the `md` breakpoint up, following the tailwind breakpoint the stage is drawn against. */
function useIsWide() {
  const [wide, setWide] = useState(true)
  useEffect(() => {
    const query = window.matchMedia('(min-width: 768px)')
    const sync = () => setWide(query.matches)
    sync()
    query.addEventListener('change', sync)
    return () => query.removeEventListener('change', sync)
  }, [])
  return wide
}
