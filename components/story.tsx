'use client'

import { motion, useMotionValueEvent, useScroll, useSpring, useTransform } from 'framer-motion'
import { useCallback, useRef, useState } from 'react'
import { useLang } from './lang-provider'
import { cn, silk, useSpotlight, useReducedMotionSafe } from './ui'
import { DepthLayer } from './ui'

/**
 * The Call — a continuous Story Deck.
 *
 * No sticky pinning and no tall empty scroll spacers: all four chapters are laid
 * out in one compact column, always on screen (this is what used to leave a blank
 * navy screen between chapters on iOS). Scroll only drives emphasis — the active
 * chapter illuminates, the golden arc and rail fill, the counter advances.
 */
export function Story() {
  const { t, lang } = useLang()
  const reduced = useReducedMotionSafe()
  const deckRef = useRef<HTMLDivElement>(null)
  const onSpotlight = useSpotlight()
  const [active, setActive] = useState(0)

  const chapters = t.call.chapters
  const count = chapters.length

  const { scrollYProgress } = useScroll({ target: deckRef, offset: ['start 82%', 'end 60%'] })
  const progress = useSpring(scrollYProgress, { stiffness: 90, damping: 26, restDelta: 0.001 })

  useMotionValueEvent(progress, 'change', (value) => {
    const next = Math.max(0, Math.min(count - 1, Math.floor(value * count * 0.999)))
    setActive((prev) => (prev === next ? prev : next))
  })

  const railTop = useTransform(progress, [0, 1], ['0%', '100%'])
  const arcLength = useTransform(progress, [0, 1], [0.06, 1])
  const counter = String(active + 1).padStart(2, '0')

  const jumpTo = useCallback((index: number) => {
    setActive(index)
    document.getElementById(`chapter-${index}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' })
  }, [])

  return (
    <section id="call" className="relative overflow-hidden bg-midnight text-ivory">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-40 top-1/4 h-[520px] w-[520px] rounded-full bg-gold/[0.09] blur-[140px]" />
        <div className="absolute -right-32 top-10 h-[420px] w-[420px] rounded-full bg-sky/20 blur-[120px]" />
        <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-gold/25 to-transparent" />
      </div>

      <DepthLayer className="relative">
        <div className="relative mx-auto max-w-[1200px] px-5 pb-10 pt-12 md:px-10 md:pb-14 md:pt-16">
        {/* header */}
        <div className="max-w-3xl">
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.9, ease: silk }}
            className="eyebrow mb-5 text-gold-pale/80"
          >
            {t.call.eyebrow}
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 1.1, ease: silk, delay: 0.06 }}
            className="font-display display-lg font-light text-ivory"
          >
            {t.call.title}
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 1, ease: silk, delay: 0.14 }}
            className="mt-6 max-w-2xl text-[15px] leading-relaxed text-ivory/60 md:text-lg"
          >
            {t.call.subtitle}
          </motion.p>
        </div>

        {/* chapter jump chips + live counter */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{ duration: 0.9, ease: silk, delay: 0.2 }}
          className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3"
        >
          <div className="flex items-center gap-2">
            {chapters.map((chapter, i) => {
              const on = i === active
              return (
                <button
                  key={chapter.kicker}
                  type="button"
                  onClick={() => jumpTo(i)}
                  aria-pressed={on}
                  aria-label={chapter.title}
                  className={cn(
                    'relative rounded-full border px-3 py-1.5 text-[10px] uppercase tracking-[0.2em] transition-all duration-500',
                    on
                      ? 'border-gold/60 bg-gold/15 text-gold-pale'
                      : 'border-white/15 text-ivory/45 hover:border-white/30 hover:text-ivory/75',
                  )}
                >
                  {String(i + 1).padStart(2, '0')}
                </button>
              )
            })}
          </div>
          <span className="font-display text-lg text-ivory/35">
            <span className="text-gold-pale">{counter}</span>
            <span className="mx-1 text-ivory/20">/</span>
            {String(count).padStart(2, '0')}
          </span>
          <span className="hidden text-[9px] uppercase tracking-[0.3em] text-ivory/30 md:inline">
            {chapters.map((chapter) => chapter.kicker).join('  ·  ')}
          </span>
        </motion.div>

        {/* deck */}
        <div ref={deckRef} className="relative mt-9 md:mt-12 lg:pl-14">
          {/* desktop rail */}
          <div className="pointer-events-none absolute left-4 top-1 hidden h-[calc(100%-8px)] w-px bg-white/10 lg:block">
            <motion.div
              className="absolute inset-x-0 top-0 origin-top bg-gradient-to-b from-gold-pale via-gold to-gold/0"
              style={{ height: railTop }}
            />
            <motion.span
              className="absolute left-1/2 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold-pale shadow-[0_0_20px_5px_rgba(232,193,112,0.35)]"
              style={{ top: railTop }}
            />
          </div>

          {/* desktop golden arc */}
          <svg
            viewBox="0 0 200 900"
            aria-hidden="true"
            fill="none"
            className="pointer-events-none absolute -right-10 top-0 -z-10 hidden h-full w-[190px] opacity-45 lg:block"
            preserveAspectRatio="none"
          >
            <defs>
              <linearGradient id="story-arc" x1="0" y1="0" x2="0" y2="1">
                <stop stopColor="#E8C170" />
                <stop offset="0.55" stopColor="#C48F2D" stopOpacity="0.7" />
                <stop offset="1" stopColor="#3E6E9E" stopOpacity="0.2" />
              </linearGradient>
            </defs>
            <path d="M150 4C60 180 196 380 96 560 26 686 108 812 60 896" stroke="rgba(255,255,255,0.07)" strokeWidth="1.2" />
            <motion.path
              d="M150 4C60 180 196 380 96 560 26 686 108 812 60 896"
              stroke="url(#story-arc)"
              strokeWidth="2"
              strokeLinecap="round"
              style={{ pathLength: (reduced ? 1 : arcLength) as never }}
            />
          </svg>

          {/* mobile progress */}
          <div className="mb-5 lg:hidden">
            <div className="relative h-[3px] w-full overflow-hidden rounded-full bg-white/10">
              <motion.div
                className="absolute inset-y-0 left-0 origin-left rounded-full bg-gradient-to-r from-gold-pale to-gold"
                style={{ width: railTop }}
              />
            </div>
          </div>

          <ol className="relative z-10 space-y-3.5">
            {chapters.map((chapter, i) => {
              const on = i === active
              return (
                <motion.li
                  key={chapter.kicker}
                  id={`chapter-${i}`}
                  initial={false}
                  animate={
                    reduced
                      ? undefined
                      : {
                          opacity: on ? 1 : 0.74,
                          scale: on ? 1 : 0.994,
                          filter: on ? 'blur(0px)' : 'blur(0.3px)',
                        }
                  }
                  transition={{ duration: 0.65, ease: silk }}
                  onMouseMove={onSpotlight}
                  className={cn(
                    'spotlight-card group relative overflow-hidden rounded-sm border p-5 backdrop-blur-sm transition-colors duration-700 md:p-7',
                    on
                      ? 'border-gold/40 bg-white/[0.055] shadow-[0_36px_90px_-56px_rgba(232,193,112,0.55)]'
                      : 'border-white/10 bg-white/[0.02]',
                  )}
                >
                  <motion.span
                    aria-hidden="true"
                    className="pointer-events-none absolute left-0 top-0 w-[2px] bg-gradient-to-b from-gold-pale via-gold to-gold/0"
                    animate={{ height: on ? '100%' : '18%' }}
                    transition={{ duration: 0.7, ease: silk }}
                  />
                  <div className="pointer-events-none absolute -left-16 -top-20 h-52 w-52 rounded-full bg-gold/10 blur-3xl opacity-0 transition-opacity duration-700 group-hover:opacity-100" />

                  <div className="relative z-10 grid gap-4 md:grid-cols-[116px_minmax(0,1fr)] md:gap-8">
                    <div className="flex items-baseline gap-3 md:block">
                      <span
                        className={cn(
                          'font-display text-4xl font-light leading-none transition-colors duration-700 md:text-5xl',
                          on ? 'text-gold-pale' : 'text-gold/40',
                        )}
                      >
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      <span
                        className={cn(
                          'whitespace-nowrap text-[9px] uppercase tracking-[0.2em] transition-colors duration-700 md:mt-3 md:block',
                          on ? 'text-gold-pale/80' : 'text-ivory/35',
                        )}
                      >
                        {chapter.kicker}
                      </span>
                    </div>

                    <div>
                      <h3
                        className={cn(
                          'font-display text-2xl font-light leading-tight transition-colors duration-700 md:text-[2rem]',
                          on ? 'text-ivory' : 'text-ivory/80',
                        )}
                      >
                        {chapter.title}
                      </h3>
                      <p className="mt-2.5 max-w-2xl text-[13.5px] leading-relaxed text-ivory/60 md:text-[15px]">
                        {chapter.body}
                      </p>
                      {chapter.verse ? (
                        <div className="mt-4 flex flex-col gap-1 border-l border-gold/40 pl-4 md:flex-row md:items-baseline md:gap-3">
                          <p className="font-display text-[15px] italic leading-snug text-ivory/90 md:text-base">
                            {chapter.verse}
                          </p>
                          <p className="shrink-0 text-[9px] uppercase tracking-[0.26em] text-gold-pale/60">
                            {chapter.ref}
                          </p>
                        </div>
                      ) : null}
                    </div>
                  </div>
                </motion.li>
              )
            })}
          </ol>
        </div>

        {/* closing */}
        <div className="relative mt-12 overflow-hidden rounded-sm border border-white/10 bg-white/[0.03] p-6 backdrop-blur md:mt-16 md:p-12">
          <div className="pointer-events-none absolute -right-10 -top-16 h-64 w-64 rounded-full bg-gold/10 blur-3xl" />
          <div className="relative grid gap-7 md:grid-cols-[minmax(0,1fr)_auto] md:items-end">
            <div>
              <p className="eyebrow mb-3 text-gold-pale/70">{t.call.closing.eyebrow}</p>
              <h3 className="max-w-xl font-display text-2xl font-light text-ivory md:text-4xl">
                {t.call.closing.title}
              </h3>
              <p className="mt-4 max-w-2xl text-[13.5px] leading-relaxed text-ivory/60 md:text-base">
                {t.call.closing.body}
              </p>
            </div>
            <a
              href="#contact"
              className="group inline-flex w-fit shrink-0 items-center gap-3 rounded-full border border-gold/40 px-6 py-3 text-[11px] uppercase tracking-[0.2em] text-gold-pale transition-all duration-300 hover:border-gold hover:bg-gold/10"
            >
              {t.call.closing.cta}
              <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" strokeWidth="1.6">
                <path d="M5 12h14M13 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
          </div>
          <p className="relative mt-7 text-[10px] uppercase tracking-[0.26em] text-ivory/30">
            {lang === 'ko' ? '재림성회 · JAERIM' : 'JAERIM · 재림성회'}
          </p>
        </div>
      </div>
      </DepthLayer>
    </section>
  )
}
