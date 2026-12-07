'use client'

import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import Image from 'next/image'
import { useRef, useState } from 'react'
import { useLang } from './lang-provider'
import { BeamCanvas } from './beam-canvas'
import { Countdown } from './countdown'
import { Lightbox } from './lightbox'
import { BrushUnderline, Ornament, silk } from './ui'

const posterImages = [
  {
    src: '/images/jaerim-2027-poster.jpg',
    caption:
      'JAERIM Conference 2027 — “A call to build for eternity” · October 8–11, 2027 · Genesis 7:5',
    width: 536,
    height: 758,
  },
]

export function Hero() {
  const { t, isKo } = useLang()
  const ref = useRef<HTMLElement>(null)
  const reduced = useReducedMotion()
  const [posterOpen, setPosterOpen] = useState(false)

  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', reduced ? '0%' : '14%'])
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.04, reduced ? 1.04 : 1.14])
  const contentY = useTransform(scrollYProgress, [0, 1], [0, reduced ? 0 : -90])
  const contentOpacity = useTransform(scrollYProgress, [0, 0.75], [1, reduced ? 1 : 0])
  const posterRotate = useTransform(scrollYProgress, [0, 1], [0, reduced ? 0 : -7])
  const posterY = useTransform(scrollYProgress, [0, 1], [0, reduced ? 0 : -120])

  const lines = [t.hero.top, t.hero.mid, t.hero.bottom]

  return (
    <section
      ref={ref}
      id="hero"
      className="relative isolate flex min-h-[100svh] flex-col justify-end overflow-hidden bg-midnight pb-10 pt-28 md:pb-14"
    >
      <motion.div className="absolute inset-0 -z-20" style={{ y: bgY, scale: bgScale }}>
        <Image
          src="/images/hero-2027.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-[58%_38%] md:object-center"
        />
      </motion.div>
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(120%_90%_at_78%_6%,rgba(11,30,54,0.05),rgba(11,30,54,0.55)_58%,rgba(8,22,38,0.94)_100%)]" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-midnight/80 via-midnight/10 to-midnight" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-midnight/70 via-transparent to-midnight/40" />
      <BeamCanvas className="absolute inset-0 -z-10 h-full w-full" />

      <div className="relative mx-auto w-full max-w-[1400px] px-5 md:px-10">
        <motion.div
          style={{ y: contentY, opacity: contentOpacity }}
          className="grid items-end gap-10 lg:grid-cols-[minmax(0,1fr)_260px]"
        >
          <div>
            <motion.div
              initial={reduced ? undefined : { opacity: 0, y: 18 }}
              animate={reduced ? undefined : { opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: silk, delay: 0.15 }}
              className="mb-6 flex items-center gap-4"
            >
              <span className="h-px w-10 bg-gold-pale/60" />
              <p className="eyebrow text-gold-pale/90">{t.hero.eyebrow}</p>
            </motion.div>

            <h1 className={isKo ? 'ko-type font-display font-light text-ivory' : 'font-display font-light text-ivory'}>
              <span className="sr-only">
                {t.hero.eyebrow} — {t.hero.top} {t.hero.mid} {t.hero.bottom}
              </span>
              <span aria-hidden="true" className="block">
                {lines.map((line, index) => (
                  <span key={line} className="block overflow-hidden">
                    <motion.span
                      className={
                        index === 1
                          ? 'display-xl block text-gold-sheen serif-italic pr-2'
                          : 'display-xl block text-ivory-sheen'
                      }
                      initial={reduced ? undefined : { y: '112%', opacity: 0 }}
                      animate={reduced ? undefined : { y: '0%', opacity: 1 }}
                      transition={{ duration: 1.25, ease: silk, delay: 0.25 + index * 0.14 }}
                    >
                      {line}
                    </motion.span>
                  </span>
                ))}
              </span>
            </h1>

            <motion.div
              initial={reduced ? undefined : { scaleX: 0, opacity: 0 }}
              animate={reduced ? undefined : { scaleX: 1, opacity: 1 }}
              transition={{ duration: 1.4, ease: silk, delay: 0.95 }}
              style={{ transformOrigin: 'left' }}
              className="mt-2 max-w-[430px] md:mt-3"
            >
              <BrushUnderline />
            </motion.div>

            <motion.div
              initial={reduced ? undefined : { opacity: 0, y: 20 }}
              animate={reduced ? undefined : { opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: silk, delay: 1.05 }}
              className="mt-7 max-w-xl"
            >
              <p className="font-display text-xl font-light tracking-wide text-ivory md:text-2xl">
                {t.hero.dates}
              </p>
              <p className="mt-1.5 text-[11px] uppercase tracking-[0.28em] text-ivory/50">{t.hero.venue}</p>
            </motion.div>

            <motion.blockquote
              initial={reduced ? undefined : { opacity: 0, y: 20 }}
              animate={reduced ? undefined : { opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: silk, delay: 1.2 }}
              className="mt-6 max-w-[30rem] border-l border-gold/40 pl-4"
            >
              <p className="font-display text-base italic leading-snug text-ivory/80 md:text-lg">
                {t.hero.scripture}
              </p>
              <cite className="mt-1.5 block text-[10px] not-italic uppercase tracking-[0.26em] text-gold-pale/70">
                {t.hero.ref}
              </cite>
            </motion.blockquote>

            <motion.div
              initial={reduced ? undefined : { opacity: 0, y: 22 }}
              animate={reduced ? undefined : { opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: silk, delay: 1.35 }}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <a
                href="#contact"
                className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-gold-pale px-6 py-3 text-[11px] font-medium uppercase tracking-[0.2em] text-midnight transition-all duration-300 hover:bg-ivory"
              >
                <span className="relative z-10">{t.hero.ctaPrimary}</span>
                <svg
                  viewBox="0 0 24 24"
                  className="relative z-10 h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  aria-hidden="true"
                >
                  <path d="M5 12h14M13 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
              <a
                href="#archive"
                className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3 text-[11px] font-medium uppercase tracking-[0.2em] text-ivory/80 backdrop-blur transition-all duration-300 hover:border-gold/60 hover:text-ivory"
              >
                {t.hero.ctaSecondary}
              </a>
            </motion.div>

            <motion.div
              initial={reduced ? undefined : { opacity: 0, y: 18 }}
              animate={reduced ? undefined : { opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: silk, delay: 1.5 }}
              className="mt-9"
            >
              <p className="mb-3 text-[9px] uppercase tracking-[0.32em] text-ivory/40">{t.countdown.eyebrow}</p>
              <Countdown />
            </motion.div>
          </div>

          <motion.button
            type="button"
            onClick={() => setPosterOpen(true)}
            style={{ rotate: posterRotate, y: posterY }}
            initial={reduced ? undefined : { opacity: 0, y: 40, rotate: 4 }}
            animate={reduced ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 1.3, ease: silk, delay: 1.1 }}
            className="group relative hidden w-[240px] justify-self-end lg:block xl:w-[272px]"
            aria-label={t.hero.posterAlt}
          >
            <div className="relative overflow-hidden rounded-[2px] border border-gold/25 shadow-[0_50px_120px_-40px_rgba(0,0,0,0.85)]">
              <Image
                src="/images/jaerim-2027-poster.jpg"
                alt={t.hero.posterAlt}
                width={536}
                height={758}
                className="h-auto w-full transition-transform duration-[1200ms] ease-silk group-hover:scale-[1.04]"
                sizes="272px"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-midnight/40 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
            </div>
            <span className="pointer-events-none absolute -inset-3 -z-10 rounded-sm bg-gold/10 blur-2xl" />
            <span className="mt-3 flex items-center justify-center gap-2 text-[9px] uppercase tracking-[0.24em] text-ivory/45">
              <span className="h-px w-6 bg-gold/40" />
              2027
              <span className="h-px w-6 bg-gold/40" />
            </span>
          </motion.button>
        </motion.div>

        <div className="mt-10 flex items-center justify-between md:mt-14">
          <div className="hidden md:block">
            <Ornament className="!justify-start opacity-50" />
          </div>
          <a
            href="#call"
            className="group flex items-center gap-3 text-[9px] uppercase tracking-[0.3em] text-ivory/40 transition-colors hover:text-gold-pale"
          >
            {t.hero.scroll}
            <span className="relative block h-8 w-px bg-white/20">
              <motion.span
                className="absolute inset-x-0 top-0 block h-3 bg-gold-pale"
                animate={reduced ? undefined : { y: [0, 20, 0] }}
                transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
              />
            </span>
          </a>
        </div>
      </div>

      {posterOpen ? (
        <Lightbox images={posterImages} index={0} onIndexChange={() => undefined} onClose={() => setPosterOpen(false)} />
      ) : null}
    </section>
  )
}
