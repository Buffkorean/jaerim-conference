'use client'

import { AnimatePresence, motion, useMotionValueEvent, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion'
import { useRef, useState } from 'react'
import { useLang } from './lang-provider'
import { cn, silk } from './ui'

export function Story() {
  const { t, lang } = useLang()
  const reduced = useReducedMotion()
  const trackRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: trackRef, offset: ['start start', 'end end'] })
  const progress = useSpring(scrollYProgress, { stiffness: 90, damping: 24, restDelta: 0.001 })
  const [index, setIndex] = useState(0)
  const [direction, setDirection] = useState(1)

  const chapters = t.call.chapters
  const count = chapters.length

  useMotionValueEvent(scrollYProgress, 'change', (value) => {
    const next = Math.max(0, Math.min(count - 1, Math.floor(value * count * 0.999)))
    if (next !== index) {
      setDirection(next > index ? 1 : -1)
      setIndex(next)
    }
  })

  const railScale = useTransform(progress, [0, 1], [0, 1])
  const arcDraw = useTransform(progress, [0, 1], [0.12, 1])

  const active = chapters[index]

  return (
    <section id="call" className="relative bg-midnight text-ivory">
      <div className="pointer-events-none absolute inset-0 overflow-hidden opacity-[0.5]">
        <div className="absolute -left-40 top-1/3 h-[520px] w-[520px] rounded-full bg-gold/10 blur-[140px]" />
        <div className="absolute -right-32 top-10 h-[420px] w-[420px] rounded-full bg-sky/20 blur-[120px]" />
      </div>

      <div className="relative mx-auto max-w-[1400px] px-5 pb-14 pt-24 md:px-10 md:pt-32">
        <div className="max-w-3xl">
          <motion.p
            initial={reduced ? undefined : { opacity: 0, y: 14 }}
            whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: silk }}
            className="eyebrow mb-5 text-gold-pale/80"
          >
            {t.call.eyebrow}
          </motion.p>
          <motion.h2
            initial={reduced ? undefined : { opacity: 0, y: 26 }}
            whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.1, ease: silk, delay: 0.08 }}
            className="font-display display-lg font-light text-ivory"
          >
            {t.call.title}
          </motion.h2>
          <motion.p
            initial={reduced ? undefined : { opacity: 0, y: 20 }}
            whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: silk, delay: 0.18 }}
            className="mt-7 max-w-2xl text-base leading-relaxed text-ivory/60 md:text-lg"
          >
            {t.call.subtitle}
          </motion.p>

          <motion.div
            initial={reduced ? undefined : { opacity: 0 }}
            whileInView={reduced ? undefined : { opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.1, ease: silk, delay: 0.3 }}
            className="mt-10 flex items-center gap-4"
          >
            <span className="h-px w-16 bg-gold/40" />
            <span className="text-[9px] uppercase tracking-[0.3em] text-ivory/30">
              {chapters.map((chapter) => chapter.kicker).join('  ·  ')}
            </span>
          </motion.div>
        </div>
      </div>

      <div className="pointer-events-none absolute right-6 top-24 hidden select-none md:block" aria-hidden="true">
        <span className="font-display text-[16rem] font-light leading-none text-ivory/[0.035]">7:5</span>
      </div>

      {/* pinned narrative */}
      <div ref={trackRef} className="relative" style={{ height: `${count * 92}vh` }}>
        <div className="sticky top-0 flex h-[100svh] items-center overflow-hidden">
          <div className="mx-auto grid w-full max-w-[1400px] grid-cols-1 gap-8 px-5 md:grid-cols-[92px_minmax(0,1fr)_minmax(0,0.85fr)] md:px-10">
            {/* rail */}
            <div className="hidden md:flex md:h-[52vh] md:flex-col md:items-center md:justify-between">
              <span className="text-[9px] uppercase tracking-[0.3em] text-ivory/30">7:5</span>
              <div className="relative my-4 w-px flex-1 bg-white/10">
                <motion.div
                  className="absolute inset-x-0 top-0 origin-top bg-gradient-to-b from-gold-pale to-gold"
                  style={{ height: '100%', scaleY: railScale }}
                />
              </div>
              <div className="flex flex-col items-center gap-3">
                {chapters.map((chapter, i) => (
                  <span
                    key={chapter.kicker}
                    className={cn(
                      'h-1.5 w-1.5 rounded-full transition-all duration-500',
                      i === index ? 'scale-150 bg-gold-pale' : 'bg-white/25',
                    )}
                  />
                ))}
              </div>
            </div>

            {/* chapter text */}
            <div className="relative min-h-[46vh] md:min-h-[52vh]">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={index}
                  initial={reduced ? { opacity: 0 } : { opacity: 0, y: direction * 34, filter: 'blur(8px)' }}
                  animate={reduced ? { opacity: 1 } : { opacity: 1, y: 0, filter: 'blur(0px)' }}
                  exit={reduced ? { opacity: 0 } : { opacity: 0, y: direction * -26, filter: 'blur(8px)' }}
                  transition={{ duration: 0.75, ease: silk }}
                  className="flex h-full flex-col justify-center"
                >
                  <div className="flex items-center gap-3">
                    <span className="font-display text-5xl font-light leading-none text-gold/35">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span className="eyebrow text-gold-pale/70">{active.kicker}</span>
                  </div>
                  <h3 className="mt-5 max-w-xl font-display text-3xl font-light leading-tight text-ivory md:text-[2.9rem]">
                    {active.title}
                  </h3>
                  <p className="mt-5 max-w-xl text-sm leading-relaxed text-ivory/60 md:text-base">{active.body}</p>
                  {active.verse ? (
                    <div className="mt-7 border-l border-gold/40 pl-4">
                      <p className="font-display text-base italic text-ivory/90 md:text-lg">{active.verse}</p>
                      <p className="mt-1 text-[10px] uppercase tracking-[0.26em] text-gold-pale/60">{active.ref}</p>
                    </div>
                  ) : null}
                </motion.div>
              </AnimatePresence>
            </div>

            {/* visual */}
            <div className="relative hidden h-[52vh] items-center justify-center md:flex">
              <svg viewBox="0 0 320 520" className="h-full w-full max-w-[320px]" aria-hidden="true" fill="none">
                <defs>
                  <linearGradient id="arc" x1="0" y1="0" x2="1" y2="1">
                    <stop stopColor="#E8C170" stopOpacity="1" />
                    <stop offset="0.6" stopColor="#C48F2D" stopOpacity="0.55" />
                    <stop offset="1" stopColor="#3E6E9E" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <motion.path
                  d="M160 26c-88 0-142 74-142 168 0 96 56 172 142 172"
                  stroke="url(#arc)"
                  strokeWidth="1.8"
                  style={{ pathLength: arcDraw as never }}
                />
                <motion.path
                  d="M160 26c88 0 142 74 142 168 0 96-56 172-142 172"
                  stroke="url(#arc)"
                  strokeWidth="1.8"
                  style={{ pathLength: arcDraw as never }}
                />
                {[0, 1, 2, 3, 4].map((i) => (
                  <circle
                    key={i}
                    cx={160 + Math.cos((i / 5) * Math.PI * 1.1 - Math.PI * 0.05) * 142}
                    cy={26 + (i / 5) * 300}
                    r="1.6"
                    fill="#E8C170"
                    opacity="0.5"
                  />
                ))}
              </svg>
              <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
                <p className="font-display text-[7rem] font-light leading-none text-ivory/[0.07]">7:5</p>
                <p className="mt-1 text-[9px] uppercase tracking-[0.4em] text-gold-pale/40">Genesis</p>
              </div>
            </div>
          </div>

          <div className="pointer-events-none absolute inset-x-0 bottom-6 hidden items-center justify-between px-10 md:flex">
            <span className="text-[10px] uppercase tracking-[0.3em] text-ivory/25">
              {String(index + 1).padStart(2, '0')}
              <span className="text-ivory/15"> / {String(count).padStart(2, '0')}</span>
            </span>
            <span className="text-[10px] uppercase tracking-[0.3em] text-ivory/20">{t.call.eyebrow}</span>
          </div>
        </div>
      </div>

      {/* closing */}
      <div className="relative mx-auto max-w-[1400px] px-5 pb-24 pt-6 md:px-10 md:pb-32">
        <div className="relative overflow-hidden rounded-sm border border-white/10 bg-white/[0.03] p-8 backdrop-blur md:p-14">
          <div className="pointer-events-none absolute -right-10 -top-16 h-64 w-64 rounded-full bg-gold/10 blur-3xl" />
          <div className="relative grid gap-8 md:grid-cols-[minmax(0,1fr)_auto] md:items-end">
            <div>
              <p className="eyebrow mb-4 text-gold-pale/70">{t.call.closing.eyebrow}</p>
              <h3 className="max-w-xl font-display text-3xl font-light text-ivory md:text-4xl">
                {t.call.closing.title}
              </h3>
              <p className="mt-5 max-w-2xl text-sm leading-relaxed text-ivory/60 md:text-base">
                {t.call.closing.body}
              </p>
            </div>
            <a
              href="#contact"
              className="group inline-flex shrink-0 items-center gap-3 rounded-full border border-gold/40 px-6 py-3 text-[11px] uppercase tracking-[0.2em] text-gold-pale transition-all duration-300 hover:border-gold hover:bg-gold/10"
            >
              {t.call.closing.cta}
              <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" strokeWidth="1.6">
                <path d="M5 12h14M13 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
          </div>
          <p className="relative mt-8 text-[10px] uppercase tracking-[0.26em] text-ivory/30">
            {lang === 'ko' ? '재림성회 · JAERIM' : 'JAERIM · 재림성회'}
          </p>
        </div>
      </div>
    </section>
  )
}
