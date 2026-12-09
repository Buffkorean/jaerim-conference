'use client'

import Image from 'next/image'
import { motion, useMotionValueEvent, useTransform, type MotionValue } from 'framer-motion'
import { useRef, useState } from 'react'
import { useLang } from './lang-provider'
import { SectionMark, cn, useReducedMotionSafe, useScrub } from './ui'

/**
 * Page 3 — the pendulum stage.
 *
 * A cord hangs from the top of the sticky viewport, holding the JAERIM weight
 * in ink. Scrolling the stage swings it: one full traverse per chapter, and the
 * cord is the wiper — the hook question is painted into the paper ahead of it,
 * ghosted behind it, so it is the passing cord that writes each question in.
 * The fourth swing dies at the centre and the stage lands on one line.
 *
 * The stage is a track (much taller than the screen) with a sticky 100svh
 * stage inside it, so Chapter One rises over it exactly the way one chapter
 * covers the last (see components/curtain.tsx).
 */

const BEATS = 4

/** Where the four swings sit in the track's 0 → 1. */
const RELEASE = 0.07
const SWING_END = 0.85

/** Maximum swing, in degrees. */
const AMPLITUDE = 21

/**
 * Scroll progress (0 → 1 over the pinned track) → half swings h.
 *
 * h = 0 is the weight at rest at the centre, 0.5 the right extreme, 1.5 the
 * left, 2.5 right … and 5 back at rest, so `sin(πh)` is a pendulum that starts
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

export function PendulumStage() {
  const { t } = useLang()
  const reduced = useReducedMotionSafe()
  const trackRef = useRef<HTMLDivElement>(null)

  const progress = useScrub(trackRef, ['start start', 'end end'], 90, 28)
  const h = useTransform(progress, halfSwings)
  const swing = useTransform(h, (v) => Math.sin(Math.PI * v))
  const angle = useTransform(swing, (v) => v * AMPLITUDE)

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
        <div className="sticky top-0 h-[100svh] overflow-hidden">
          {/* ---------------------------------------------------- stage mark */}
          <div className="absolute inset-x-0 top-[10svh] px-6 md:px-12 lg:top-[13svh]">
            <div className="mx-auto flex w-full max-w-[1440px] items-center justify-between gap-6">
              <SectionMark index="02" label={t.call.pendulum.eyebrow} tone="light" />
              <span className="label-sm tabular shrink-0 text-ink/30" aria-hidden="true">
                {String(beat).padStart(2, '0')} / {String(BEATS).padStart(2, '0')}
              </span>
            </div>
          </div>

          {/* ------------------------------------------------------- hooks */}
          <div className="absolute inset-x-0 top-[44svh] px-6 md:top-[23svh] md:px-12">
            <div className="relative mx-auto h-[34svh] w-full max-w-[1440px] md:h-[26svh]">
              {hooks.map((hook, index) => (
                <HookBeat key={hook} h={h} index={index} hook={hook} />
              ))}
            </div>
          </div>

          {/* ----------------------------------------------------- landing */}
          <motion.div
            style={{ opacity: landingOpacity, y: landingRise }}
            className="absolute inset-x-0 top-[46svh] px-6 md:top-[61svh] md:px-12"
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
            className="absolute inset-x-0 bottom-[7svh] px-6 md:px-12"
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
          <div className="pointer-events-none absolute inset-x-0 top-0" aria-hidden="true">
            <div className="absolute left-1/2 top-0 w-[110px] -translate-x-1/2 md:w-[160px]">
              <motion.div
                className="origin-top"
                initial={false}
                animate={{ y: dropped ? '0%' : '-118%' }}
                transition={{ type: 'spring', stiffness: 70, damping: 12.5, mass: 1 }}
              >
                <motion.div className="flex flex-col items-center" style={{ rotate: angle }}>
                  <div className="h-[26svh] w-px bg-ink/30 md:h-[44svh]" />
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
 */
function HookBeat({ h, index, hook }: { h: MotionValue<number>; index: number; hook: string }) {
  const start = 0.5 + index
  const end = start + 1
  const forward = index % 2 === 0

  const opacity = useTransform(
    h,
    index === 0 ? [-0.3, 0.02, end - 0.02, end + 0.03] : [start - 0.03, start + 0.02, end - 0.02, end + 0.03],
    [0, 1, 1, 0],
  )
  const reveal = useTransform(h, (v) => {
    // the first question waits, whole and ghosted, for the weight's first swing
    if (index === 0 && v < start) return 0
    const s = Math.sin(Math.PI * v)
    const swept = forward ? (1 - s) / 2 : (1 + s) / 2
    return Math.pow(Math.min(1, Math.max(0, swept)), 0.82)
  })
  const clipPath = useTransform(reveal, (r) =>
    forward ? `inset(0 0 0 ${(1 - r) * 100}%)` : `inset(0 ${(1 - r) * 100}% 0 0)`,
  )

  return (
    <motion.div style={{ opacity }} className="absolute inset-0" aria-hidden="true">
      <p className="d-hook max-w-[13em] text-ink/15">{hook}</p>
      <motion.p style={{ clipPath }} className="d-hook absolute inset-x-0 top-0 max-w-[13em] text-ink">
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
