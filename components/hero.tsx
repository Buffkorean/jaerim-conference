'use client'

import { motion, useMotionValue, useScroll, useSpring, useTransform } from 'framer-motion'
import Image from 'next/image'
import { useCallback, useRef, useState } from 'react'
import { useLang } from './lang-provider'
import { BeamCanvas } from './beam-canvas'
import { Countdown } from './countdown'
import { Lightbox } from './lightbox'
import { BrushUnderline, Ornament, silk, useReducedMotionSafe } from './ui'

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
  const reduced = useReducedMotionSafe()
  const [posterOpen, setPosterOpen] = useState(false)

  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', reduced ? '0%' : '14%'])
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.04, reduced ? 1.04 : 1.14])
  const contentY = useTransform(scrollYProgress, [0, 1], [0, reduced ? 0 : -90])
  const contentOpacity = useTransform(scrollYProgress, [0, 0.75], [1, reduced ? 1 : 0])
  const posterRotate = useTransform(scrollYProgress, [0, 1], [0, reduced ? 0 : -6])
  const posterY = useTransform(scrollYProgress, [0, 1], [0, reduced ? 0 : -110])
  const posterScale = useTransform(scrollYProgress, [0, 1], [1, reduced ? 1 : 0.96])

  // pointer-driven 3D tilt for the poster card
  const tiltX = useSpring(useMotionValue(0), { stiffness: 140, damping: 18 })
  const tiltY = useSpring(useMotionValue(0), { stiffness: 140, damping: 18 })
  const posterTiltX = useTransform(tiltX, (v) => `${v}deg`)
  const posterTiltY = useTransform(tiltY, (v) => `${v}deg`)

  const onPosterMove = useCallback(
    (event: React.MouseEvent<HTMLButtonElement>) => {
      if (reduced) return
      const rect = event.currentTarget.getBoundingClientRect()
      const px = (event.clientX - rect.left) / rect.width - 0.5
      const py = (event.clientY - rect.top) / rect.height - 0.5
      tiltY.set(px * 16)
      tiltX.set(-py * 12)
    },
    [reduced, tiltX, tiltY],
  )

  const resetPoster = useCallback(() => {
    tiltX.set(0)
    tiltY.set(0)
  }, [tiltX, tiltY])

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

      {/* volumetric sun sweep + slow light rotation (pure CSS/motion, no canvas cost) */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <motion.div
          className="absolute -left-[10%] -top-[30%] h-[120%] w-[46%] rounded-full bg-[radial-gradient(closest-side,rgba(255,240,205,0.32),rgba(240,199,118,0.12)_55%,transparent_76%)] blur-[30px] mix-blend-screen"
          animate={{ rotate: [0, 14, 0], scale: [1, 1.08, 1] }}
          transition={{ duration: 18, repeat: reduced ? 0 : Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="absolute -left-[26%] top-[-52%] h-[210%] w-[48%] rotate-[16deg] bg-[linear-gradient(90deg,transparent_0%,rgba(255,242,214,0.22)_38%,rgba(232,193,112,0.10)_56%,transparent_100%)] blur-[10px] mix-blend-screen"
          animate={{ x: ['-14%', '62%', '-14%'], opacity: [0.35, 0.85, 0.35] }}
          transition={{ duration: 15, repeat: reduced ? 0 : Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="absolute left-[6%] top-[4%] h-[320px] w-[320px] rounded-full bg-[conic-gradient(from_0deg,rgba(255,244,214,0.36),rgba(232,193,112,0.05)_40%,rgba(255,244,214,0.28)_70%,rgba(255,244,214,0.36))] opacity-60 blur-[40px] mix-blend-screen"
          animate={{ rotate: 360 }}
          transition={{ duration: 70, repeat: reduced ? 0 : Infinity, ease: 'linear' }}
        />
      </div>

      <div className="relative mx-auto w-full max-w-[1400px] px-5 md:px-10">
        <motion.div
          style={{ y: contentY, opacity: contentOpacity }}
          className="grid items-end gap-10 lg:grid-cols-[minmax(0,1fr)_260px]"
        >
          <div>
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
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
                      initial={{ y: '112%', opacity: 0 }}
                      animate={{ y: '0%', opacity: 1 }}
                      transition={{ duration: 1.25, ease: silk, delay: 0.25 + index * 0.14 }}
                    >
                      {line}
                    </motion.span>
                  </span>
                ))}
              </span>
            </h1>

            <motion.div
              initial={{ scaleX: 0, opacity: 0 }}
              animate={{ scaleX: 1, opacity: 1 }}
              transition={{ duration: 1.4, ease: silk, delay: 0.95 }}
              style={{ transformOrigin: 'left' }}
              className="mt-2 max-w-[430px] md:mt-3"
            >
              <BrushUnderline />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: silk, delay: 1.05 }}
              className="mt-7 max-w-xl"
            >
              <p className="font-display text-xl font-light tracking-wide text-ivory md:text-2xl">
                {t.hero.dates}
              </p>
              <p className="mt-1.5 text-[11px] uppercase tracking-[0.28em] text-ivory/50">{t.hero.venue}</p>
            </motion.div>

            <motion.blockquote
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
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
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: silk, delay: 1.35 }}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <motion.a
                href="#contact"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                transition={{ type: 'spring', stiffness: 320, damping: 22 }}
                className="sheen group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-gold-pale px-6 py-3 text-[11px] font-medium uppercase tracking-[0.2em] text-midnight shadow-[0_18px_40px_-22px_rgba(232,193,112,0.9)] transition-colors duration-300 hover:bg-ivory"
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
              </motion.a>
              <a
                href="#archive"
                className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3 text-[11px] font-medium uppercase tracking-[0.2em] text-ivory/80 backdrop-blur transition-all duration-300 hover:border-gold/60 hover:text-ivory"
              >
                {t.hero.ctaSecondary}
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: silk, delay: 1.5 }}
              className="mt-9"
            >
              <p className="mb-3 text-[9px] uppercase tracking-[0.32em] text-ivory/40">{t.countdown.eyebrow}</p>
              <Countdown />
            </motion.div>
          </div>

          <motion.div
            style={{ rotate: posterRotate, y: posterY, scale: posterScale }}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.3, ease: silk, delay: 1.1 }}
            className="hidden w-[240px] justify-self-end lg:block xl:w-[272px]"
          >
            <motion.button
              type="button"
              onClick={() => setPosterOpen(true)}
              onMouseMove={onPosterMove}
              onMouseLeave={resetPoster}
              animate={{ y: [0, -11, 0], rotateZ: [0, -1.1, 0] }}
              transition={{ duration: 9, repeat: reduced ? 0 : Infinity, ease: 'easeInOut' }}
              className="group relative block w-full text-left"
              aria-label={t.hero.posterAlt}
            >
              <motion.div
                style={{ rotateX: posterTiltX, rotateY: posterTiltY, transformPerspective: 1100 }}
                className="relative"
              >
                <div className="relative overflow-hidden rounded-[2px] border border-gold/25 shadow-[0_50px_120px_-40px_rgba(0,0,0,0.9)] transition-shadow duration-700 group-hover:shadow-[0_60px_140px_-40px_rgba(232,193,112,0.45)]">
                  <Image
                    src="/images/jaerim-2027-poster.jpg"
                    alt={t.hero.posterAlt}
                    width={536}
                    height={758}
                    className="h-auto w-full transition-transform duration-[1200ms] ease-silk group-hover:scale-[1.05]"
                    sizes="272px"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-midnight/40 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                  {/* light sweep across the poster */}
                  <motion.span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-0 -left-1/3 w-1/3 bg-[linear-gradient(100deg,transparent,rgba(255,247,224,0.45),transparent)] mix-blend-screen"
                    animate={{ x: ['0%', '420%'] }}
                    transition={{ duration: 4.5, repeat: reduced ? 0 : Infinity, repeatDelay: 2.5, ease: 'easeInOut' }}
                  />
                </div>
                <motion.span
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-3 -z-10 rounded-sm bg-gold/10 blur-2xl"
                  animate={{ opacity: [0.45, 0.95, 0.45] }}
                  transition={{ duration: 5.5, repeat: reduced ? 0 : Infinity, ease: 'easeInOut' }}
                />
              </motion.div>
              <span className="mt-3 flex items-center justify-center gap-2 text-[9px] uppercase tracking-[0.24em] text-ivory/45">
                <span className="h-px w-6 bg-gold/40" />
                2027
                <span className="h-px w-6 bg-gold/40" />
              </span>
            </motion.button>
          </motion.div>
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
                animate={{ y: [0, 20, 0] }}
                transition={{ duration: 2.4, repeat: reduced ? 0 : Infinity, ease: 'easeInOut' }}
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
