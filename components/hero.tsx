'use client'

import {
  motion,
  useMotionValue,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from 'framer-motion'
import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'
import { useLang } from './lang-provider'
import { AnimalPair, ArkArt, Doves } from './hero-ark'
import { Countdown } from './countdown'
import { Lightbox } from './lightbox'
import { RegisterCta } from './register-cta'
import { BrushUnderline, cn, useReducedMotionSafe } from './ui'

const posterImages = [
  {
    src: '/images/jaerim-2027-poster.jpg',
    caption:
      'JAERIM Conference 2027 — “A call to build for eternity” · October 8–11, 2027 · Genesis 7:5',
    width: 536,
    height: 758,
  },
]

/** Seven bands of the covenant bow, outermost first. */
const BOW = ['#ff4d4d', '#ff9a3c', '#ffe14d', '#5ede7f', '#4bb8ff', '#5a6bff', '#b06bff']

/**
 * A three-act Noah's ark scroll story.
 *
 * The section is tall; a single sticky stage holds the whole scene, and one
 * scroll progress value drives every layer:
 *   0 – 35%   the pairs come aboard a warm evening shore
 *   35 – 70%  the sky closes in, the rain falls, the water lifts the ark
 *   70 – 100% the rain stops, light breaks through, the bow draws across the sky
 *
 * The scene is pure SVG + CSS gradients and transforms — no photographic hero,
 * no canvas loop, no blur filters — so the first screen paints immediately.
 */
export function Hero() {
  const { t, isKo } = useLang()
  const containerRef = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotionSafe()
  const [posterOpen, setPosterOpen] = useState(false)
  const [wide, setWide] = useState(false)
  const [act, setAct] = useState(0)

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 768px)')
    const sync = () => setWide(mq.matches)
    sync()
    mq.addEventListener('change', sync)
    return () => mq.removeEventListener('change', sync)
  }, [])

  const { scrollYProgress } = useScroll({ target: containerRef, offset: ['start start', 'end end'] })
  const p = useSpring(scrollYProgress, { stiffness: 70, damping: 24, mass: 0.4, restDelta: 0.0004 })
  const final = useMotionValue(1)
  const q: MotionValue<number> = reduced ? final : p

  useMotionValueEvent(q, 'change', (value) => {
    const next = value < 0.36 ? 0 : value < 0.7 ? 1 : 2
    setAct((prev) => (prev === next ? prev : next))
  })

  /* ---------------------------------------------------------------- sky --- */
  const warmOp = useTransform(q, [0, 0.3, 0.44], [1, 1, 0.1])
  const stormOp = useTransform(q, [0.24, 0.42, 0.68, 0.82], [0, 0.94, 1, 0.3])
  const dawnOp = useTransform(q, [0.68, 0.9], [0, 1])
  const sunOp = useTransform(q, [0, 0.34, 0.52, 0.78, 0.95], [0.7, 0.55, 0.08, 0.34, 1])
  const sunX = useTransform(q, [0, 0.5, 1], ['0vw', '2vw', '-3vw'])
  const sunY = useTransform(q, [0, 0.5, 1], ['0svh', '4svh', '-10svh'])
  const beamsOp = useTransform(q, [0.74, 0.9], [0, 0.85])
  const cloudWarm = useTransform(q, [0, 0.3], [1, 0])
  const cloudStorm = useTransform(q, [0.26, 0.44, 0.8, 0.95], [0, 1, 1, 0.25])

  /* ------------------------------------------------------- water & ark --- */
  // height of the water surface above the bottom of the stage, in svh
  const shore = wide ? 11 : 11
  const surfaceEnd = wide ? 30 : 22
  const surfaceEnd2 = surfaceEnd + (wide ? 0.8 : 0.5)
  const waterY = useTransform(
    q,
    [0.3, 0.36, 0.66, 0.94],
    [`${60 - 1}svh`, `${60 - 1}svh`, `${60 - surfaceEnd}svh`, `${60 - surfaceEnd2}svh`],
  )
  const arkY = useTransform(
    q,
    [0.3, 0.36, 0.66, 0.94],
    [`-${shore}svh`, `-${shore}svh`, `-${surfaceEnd + 1}svh`, `-${surfaceEnd2 + 1}svh`],
  )
  const rampOp = useTransform(q, [0.3, 0.4], [1, 0])
  const arkGlow = useTransform(q, [0.6, 0.92], [0.15, 0.75])

  /* ------------------------------------------------------------- extras --- */
  const rainOp = useTransform(q, [0.3, 0.42, 0.7, 0.84], [0, 0.85, 0.8, 0])
  const rainOp2 = useTransform(q, [0.32, 0.46, 0.68, 0.82], [0, 0.55, 0.5, 0])
  const bowDraw = useTransform(q, [0.68, 0.96], [0, 1])
  const bowOp = useTransform(q, [0.66, 0.76], [0, 1])
  const groundOp = useTransform(q, [0.36, 0.52], [1, 0.25])

  /* ------------------------------------------------------------ content --- */
  const contentY = useTransform(q, [0, 1], ['0svh', '-5svh'])
  const contentOp = useTransform(q, [0, 0.15, 1], [1, 1, 0.92])
  const cueOp = useTransform(q, [0.01, 0.05], [1, 0])
  const posterOp = useTransform(q, [0.03, 0.16], [1, 0])

  const lines = [t.hero.top, t.hero.mid, t.hero.bottom]

  // parade targets differ: the ark sits centred on phones, right of centre on desktop
  const parade: { id: string; kind: 'elephant' | 'giraffe' | 'lion' | 'deer'; start: number; span: number; bottom: string; to: [string, string] }[] = [
    { id: 'deer', kind: 'deer', start: 0.012, span: 0.19, bottom: `${shore - 0.1}svh`, to: wide ? ['39.8vw', '49.2vw'] : ['14.2vw', '30vw'] },
    { id: 'lions', kind: 'lion', start: 0.042, span: 0.19, bottom: `${shore - 0.2}svh`, to: wide ? ['39.7vw', '49.1vw'] : ['14vw', '29.8vw'] },
    { id: 'giraffes', kind: 'giraffe', start: 0.072, span: 0.19, bottom: `${shore - 0.1}svh`, to: wide ? ['39.4vw', '48.8vw'] : ['13.5vw', '29.4vw'] },
    { id: 'elephants', kind: 'elephant', start: 0.1, span: 0.19, bottom: `${shore - 0.2}svh`, to: wide ? ['39vw', '48.4vw'] : ['12.8vw', '28.4vw'] },
  ]

  return (
    <section
      ref={containerRef}
      id="hero"
      className={cn('relative isolate bg-midnight text-ivory', reduced ? 'h-[100svh]' : 'h-[320vh]')}
    >
      <div className="sticky top-0 h-[100svh] w-full overflow-hidden">
        {/* ------------------------------------------------------------ skies */}
        <motion.div style={{ opacity: warmOp }} className="sky-warm absolute inset-0" />
        <motion.div style={{ opacity: stormOp }} className="sky-storm absolute inset-0" />
        <motion.div style={{ opacity: dawnOp }} className="sky-dawn absolute inset-0" />

        {/* low sun, sitting on the horizon behind the ark */}
        <div className="pointer-events-none absolute bottom-[7svh] left-[34%] h-[62vmin] w-[62vmin] md:left-[39%] md:h-[78vmin] md:w-[78vmin]">
          <motion.div style={{ opacity: sunOp, x: sunX, y: sunY }} className="sun-glow h-full w-full" />
        </div>
        {/* light breaking through in act three */}
        <motion.div style={{ opacity: beamsOp }} className="pointer-events-none absolute inset-0">
          <div className="god-rays absolute -top-[30%] left-[10%] h-[150%] w-[70%] rotate-[14deg]" />
        </motion.div>

        {/* clouds */}
        <motion.div style={{ opacity: cloudWarm }} className="cloud-warm pointer-events-none absolute inset-x-0 top-0 h-[62%]" />
        <motion.div style={{ opacity: cloudStorm }} className="cloud-storm pointer-events-none absolute inset-x-0 top-0 h-[70%]" />

        {/* ---------------------------------------------------------- rainbow */}
        <motion.div
          style={{ opacity: bowOp }}
          className="bow-mask pointer-events-none absolute left-0 right-0 top-[26svh] h-[34svh] md:top-[5svh] md:h-[56svh]"
          aria-hidden="true"
        >
          <svg viewBox="0 0 1000 800" preserveAspectRatio="none" className="h-full w-full" fill="none">
            {/* dark backing so every band of the bow reads against a bright sky */}
            <motion.path
              d="M-20 800 Q 500 -518 1020 800"
              stroke="#05101d"
              strokeWidth="112"
              strokeLinecap="round"
              opacity="0.26"
              style={{ pathLength: bowDraw }}
            />
            {BOW.map((color, i) => (
              <motion.path
                key={color}
                d={`M-20 800 Q 500 ${-560 + i * 14} 1020 800`}
                stroke={color}
                strokeWidth="15"
                strokeLinecap="round"
                style={{ pathLength: bowDraw }}
              />
            ))}
          </svg>
        </motion.div>

        {/* haze above the shore so the silhouettes read against it */}
        <div className="shore-haze pointer-events-none absolute inset-x-0" style={{ bottom: `${shore}svh`, height: '16svh' }} />

        {/* ----------------------------------------------------------- shore */}
        <motion.div
          style={{ opacity: groundOp, height: `${shore}svh` }}
          className="shore-band pointer-events-none absolute inset-x-0 bottom-0"
        >
          <div className="shore-rim absolute inset-x-0 top-0 h-px" />
          <div className="shore-grain absolute inset-0" />
        </motion.div>

        {/* ------------------------------------------------------------- ark */}
        <motion.div
          style={{ y: arkY, x: '-50%' }}
          className="pointer-events-none absolute bottom-0 left-1/2 w-[46vw] max-w-[210px] will-change-transform md:left-[62%] md:w-[clamp(300px,27vw,420px)] md:max-w-none"
        >
          <motion.div style={{ opacity: arkGlow }} className="ark-glow absolute inset-x-[-30%] bottom-[-6%] top-[10%]" />
          <div className={cn('ark-rock relative', act === 0 && '[animation-play-state:paused]')}>
            <ArkArt rampOpacity={rampOp} />
          </div>
        </motion.div>

        {/* ------------------------------------------------------------ water */}
        <motion.div
          style={{ y: waterY }}
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[60svh] will-change-transform"
        >
          <div className="water-body absolute inset-0" />
          <div className="wave-crest absolute inset-x-0 -top-[10px] h-[22px]" />
        </motion.div>

        {/* ---------------------------------------------------------- animals */}
        {parade.map((animal) => (
          <AnimalPair
            key={animal.id}
            progress={q}
            kind={animal.kind}
            bottom={animal.bottom}
            start={animal.start}
            span={animal.span}
            from="-24vw"
            to={animal.to}
          />
        ))}
        <Doves progress={q} />

        {/* ------------------------------------------------------------- rain */}
        <motion.div style={{ opacity: rainOp }} className="rain-layer pointer-events-none absolute inset-x-0 -top-[10%] h-[130%]" />
        <motion.div style={{ opacity: rainOp2 }} className="rain-layer-fine pointer-events-none absolute inset-x-0 -top-[10%] h-[130%]" />

        {/* vignette + legibility scrims */}
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(125%_95%_at_58%_24%,transparent_44%,rgba(6,16,28,0.42)_100%)]" />
        <div className="pointer-events-none absolute inset-x-0 top-0 h-[42%] bg-gradient-to-b from-midnight/85 via-midnight/35 to-transparent" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[22%] bg-gradient-to-t from-midnight via-midnight/40 to-transparent" />

        {/* ----------------------------------------------------------- poster */}
        <motion.div
          style={{ opacity: posterOp }}
          className="absolute right-8 top-[13svh] hidden w-[clamp(148px,11vw,188px)] lg:block"
        >
          <button
            type="button"
            onClick={() => setPosterOpen(true)}
            className="group relative block w-full text-left"
            aria-label={t.hero.posterAlt}
          >
            <div className="relative overflow-hidden rounded-[2px] border border-gold/25 shadow-[0_40px_100px_-40px_rgba(0,0,0,0.9)] transition-shadow duration-700 group-hover:shadow-[0_50px_120px_-40px_rgba(232,193,112,0.45)]">
              <Image
                src="/images/jaerim-2027-poster.jpg"
                alt={t.hero.posterAlt}
                width={536}
                height={758}
                sizes="190px"
                className="h-auto w-full transition-transform duration-[1200ms] ease-silk group-hover:scale-[1.04]"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-midnight/40 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
            </div>
            <span className="mt-2.5 flex items-center justify-center gap-2 text-[9px] uppercase tracking-[0.24em] text-ivory/45">
              <span className="h-px w-6 bg-gold/40" />
              2027
              <span className="h-px w-6 bg-gold/40" />
            </span>
          </button>
        </motion.div>

        {/* ---------------------------------------------------------- content */}
        <motion.div
          style={{ y: contentY, opacity: contentOp }}
          className="relative z-20 mx-auto flex h-full w-full max-w-[1400px] flex-col justify-start px-5 pb-6 pt-[calc(env(safe-area-inset-top)+68px)] md:justify-center md:px-10 md:pb-40 md:pt-0"
        >
          <div className="max-w-[34rem] md:max-w-[38rem]">
            <div className="hero-rise mb-4 flex items-center gap-4 md:mb-6" style={{ animationDelay: '0.1s' }}>
              <span className="h-px w-10 bg-gold-pale/60" />
              <p className="eyebrow text-gold-pale/90">{t.hero.eyebrow}</p>
            </div>

            <h1 className={cn('font-display font-light text-ivory', isKo && 'ko-type')}>
              <span className="sr-only">
                {t.hero.eyebrow} — {t.hero.top} {t.hero.mid} {t.hero.bottom}
              </span>
              <span aria-hidden="true" className="block">
                {lines.map((line, index) => (
                  <span key={line} className="block overflow-hidden py-[0.02em]">
                    <span
                      className={cn(
                        'hero-line display-xl block',
                        index === 1 ? 'serif-italic pr-2 text-gold-sheen' : 'text-ivory-sheen',
                      )}
                      style={{ animationDelay: `${0.22 + index * 0.12}s` }}
                    >
                      {line}
                    </span>
                  </span>
                ))}
              </span>
            </h1>

            <div className="hero-rise mt-1 max-w-[400px]" style={{ animationDelay: '0.72s' }}>
              <BrushUnderline />
            </div>

            <div className="hero-rise mt-5 md:mt-6" style={{ animationDelay: '0.82s' }}>
              <p className="font-display text-lg font-light tracking-wide text-ivory md:text-2xl">{t.hero.dates}</p>
              <p className="mt-1 text-[10px] uppercase tracking-[0.28em] text-ivory/50 md:text-[11px]">{t.hero.venue}</p>
            </div>

            <blockquote
              className="hero-rise mt-4 max-w-[28rem] border-l border-gold/40 pl-4 md:mt-5"
              style={{ animationDelay: '0.94s' }}
            >
              <p className="font-display text-sm italic leading-snug text-ivory/80 md:text-base">{t.hero.scripture}</p>
              <cite className="mt-1 block text-[9px] not-italic uppercase tracking-[0.26em] text-gold-pale/70">
                {t.hero.ref}
              </cite>
            </blockquote>

            <div className="hero-rise mt-6 flex flex-wrap items-center gap-3 md:mt-7" style={{ animationDelay: '1.06s' }}>
              <RegisterCta />
              <a
                href="#archive"
                className="inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-3 text-[10px] font-medium uppercase tracking-[0.2em] text-ivory/80 transition-all duration-300 hover:border-gold/60 hover:text-ivory md:px-6 md:text-[11px]"
              >
                {t.hero.ctaSecondary}
              </a>
            </div>

            <div className="hero-rise mt-6 hidden md:mt-8 md:block" style={{ animationDelay: '1.18s' }}>
              <p className="mb-2 text-[9px] uppercase tracking-[0.32em] text-ivory/40">{t.countdown.eyebrow}</p>
              <Countdown />
            </div>
          </div>
        </motion.div>

        {/* countdown over the water on phones, clear of the parade */}
        <div className="absolute inset-x-0 bottom-4 z-20 px-5 md:hidden">
          <Countdown compact />
        </div>

        {/* act rail: vertical dots on phones, labelled pill from md up */}
        <div className="pointer-events-none absolute right-2.5 top-1/2 z-20 -translate-y-1/2 md:hidden">
          <div className="flex flex-col items-center gap-2 rounded-full border border-white/10 bg-midnight/40 px-1.5 py-2.5 backdrop-blur-sm">
            {t.hero.story.acts.map((entry, index) => (
              <span
                key={entry.label}
                aria-hidden="true"
                className={cn(
                  'block rounded-full transition-all duration-500',
                  act === index ? 'h-1.5 w-1.5 bg-gold-pale' : 'h-1 w-1 bg-ivory/30',
                )}
              />
            ))}
          </div>
        </div>

        <div className="pointer-events-none absolute inset-x-0 bottom-4 z-20 hidden justify-center md:bottom-6 md:flex">
          <motion.div
            style={{ opacity: cueOp }}
            className="absolute bottom-10 right-4 hidden items-center gap-1.5 md:bottom-12 md:right-10 md:flex"
          >
            <span className="text-[8.5px] uppercase tracking-[0.28em] text-ivory/45">{t.hero.scroll}</span>
            <span className="hero-cue block text-ivory/50">
              <svg viewBox="0 0 16 16" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="1.4">
                <path d="M8 3v9M4.5 8.5 8 12l3.5-3.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
          </motion.div>

          <div className="flex items-center gap-3 rounded-full border border-white/10 bg-midnight/40 px-3.5 py-1.5 backdrop-blur-sm">
            {t.hero.story.acts.map((entry, index) => (
              <div key={entry.label} className="flex items-center gap-2">
                {index > 0 ? <span className="h-px w-3 bg-white/15" /> : null}
                <span
                  className={cn(
                    'flex items-center gap-1.5 text-[8.5px] uppercase tracking-[0.22em] transition-colors duration-500',
                    act === index ? 'text-gold-pale' : 'text-ivory/40',
                  )}
                >
                  <span
                    className={cn(
                      'h-1 w-1 rounded-full transition-all duration-500',
                      act === index ? 'scale-125 bg-gold-pale' : 'bg-ivory/30',
                    )}
                  />
                  {entry.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-midnight to-transparent" />
      </div>

      {posterOpen ? (
        <Lightbox images={posterImages} index={0} onIndexChange={() => undefined} onClose={() => setPosterOpen(false)} />
      ) : null}
    </section>
  )
}
