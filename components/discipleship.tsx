'use client'

import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { useLang } from './lang-provider'
import { cn, SectionHeading, silk, useSpotlight, useReducedMotionSafe } from './ui'
import { DepthLayer } from './ui'

export function Discipleship() {
  const { t } = useLang()
  const reduced = useReducedMotionSafe()
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 88%', 'end 55%'] })
  const draw = useTransform(scrollYProgress, [0, 1], [0, 1])
  const onMouseMove = useSpotlight()

  return (
    <section id="discipleship" className="relative overflow-hidden bg-ivory py-12 md:py-16">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-midnight/[0.06] to-transparent" />
      <div className="pointer-events-none absolute -left-24 top-1/2 h-[420px] w-[420px] rounded-full bg-gold/[0.08] blur-[120px]" />

      <DepthLayer className="relative">
      <div className="relative mx-auto max-w-[1240px] px-5 md:px-8">
        <SectionHeading
          eyebrow={t.discipleship.eyebrow}
          title={t.discipleship.title}
          subtitle={t.discipleship.subtitle}
        />

        <div ref={ref} className="relative mt-8 md:mt-10">
          {/* timeline above the cards: continuous gold flow with a travelling pulse */}
          <div className="pointer-events-none relative mb-6 hidden h-12 lg:block" aria-hidden="true">
            <svg viewBox="0 0 1200 48" className="absolute inset-0 h-full w-full" fill="none" preserveAspectRatio="none">
              <defs>
                <linearGradient id="flow" x1="0" y1="0" x2="1200" y2="0" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#C48F2D" stopOpacity="0.35" />
                  <stop offset="0.45" stopColor="#C48F2D" stopOpacity="1" />
                  <stop offset="1" stopColor="#3E6E9E" stopOpacity="0.45" />
                </linearGradient>
                <filter id="flow-glow" x="-50%" y="-300%" width="200%" height="700%">
                  <feGaussianBlur stdDeviation="3.2" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>
              <motion.path
                d="M150 24C360 10 520 34 700 24S980 12 1050 24"
                stroke="url(#flow)"
                strokeWidth="1.6"
                strokeDasharray="4 7"
                style={{ pathLength: (reduced ? 1 : draw) as never }}
              />
              <motion.path
                d="M150 24C360 10 520 34 700 24S980 12 1050 24"
                stroke="#F6E0B0"
                strokeWidth="4"
                strokeLinecap="round"
                strokeDasharray="20 900"
                filter="url(#flow-glow)"
                animate={{ strokeDashoffset: [920, 0] }}
                transition={{ duration: 5.2, repeat: reduced ? 0 : Infinity, ease: 'linear' }}
              />
            </svg>
            <div className="absolute inset-0 grid grid-cols-4 gap-3.5 md:gap-4">
              {t.discipleship.steps.map((step, index) => (
                <div key={step.title} className="flex items-center justify-center">
                  <motion.span
                    className="relative flex h-3 w-3 items-center justify-center rounded-full bg-gold/20 ring-1 ring-gold/70 shadow-[0_0_14px_2px_rgba(232,193,112,0.35)]"
                    animate={reduced ? undefined : { scale: [1, 1.3, 1], opacity: [0.75, 1, 0.75] }}
                    transition={{ duration: 2.6, repeat: reduced ? 0 : Infinity, ease: 'easeInOut', delay: index * 0.55 }}
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-gold-dark" />
                  </motion.span>
                </div>
              ))}
            </div>
          </div>

          <motion.ol
            className="relative grid gap-3.5 md:gap-4 lg:grid-cols-4"
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.12 }}
            variants={{ hidden: {}, show: { transition: { staggerChildren: 0.12, delayChildren: 0.05 } } }}
          >
            {t.discipleship.steps.map((step, index) => (
              <motion.li
                key={step.title}
                variants={{
                  hidden: { opacity: 0, y: 42, scale: 0.96 },
                  show: {
                    opacity: 1,
                    y: 0,
                    scale: 1,
                    transition: { type: 'spring', stiffness: 180, damping: 20, mass: 0.9 },
                  },
                }}
                className="group relative"
              >
                <motion.div
                  onMouseMove={onMouseMove}
                  whileHover={{ y: -6 }}
                  whileTap={{ scale: 0.985 }}
                  transition={{ type: 'spring', stiffness: 260, damping: 22 }}
                  className="spotlight-card gradient-edge relative flex h-full flex-col rounded-sm border border-midnight/10 bg-ivory-paper/80 p-6 backdrop-blur-sm transition-shadow duration-500 hover:shadow-[0_36px_70px_-44px_rgba(8,22,38,0.5)]"
                >
                  <div className="relative z-10 flex items-start justify-between">
                    <span className="relative flex h-12 w-12 items-center justify-center rounded-full border border-gold/30 bg-gradient-to-br from-ivory to-ivory-warm text-gold-dark transition-colors duration-500 group-hover:border-gold group-hover:text-midnight">
                      <motion.span
                        aria-hidden="true"
                        className="absolute inset-0 rounded-full border border-gold/40"
                        animate={{ scale: [1, 1.45], opacity: [0.5, 0] }}
                        transition={{ duration: 2.6, repeat: reduced ? 0 : Infinity, ease: 'easeOut', delay: index * 0.45 }}
                      />
                      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.3" aria-hidden="true">
                        {index === 0 ? (
                          <path d="M8 11a3.5 3.5 0 100-7 3.5 3.5 0 000 7zm8 0a3 3 0 100-6 3 3 0 000 6zM2.5 20c0-3.2 2.5-5.5 5.5-5.5s5.5 2.3 5.5 5.5M15 14.8c3 .2 5.5 2.4 5.5 5.2" strokeLinecap="round" />
                        ) : index === 1 ? (
                          <path d="M12 3.5c1.8 2.4 2.6 5 2.6 7.9 0 3.4-1.1 6.4-2.6 9.1-1.5-2.7-2.6-5.7-2.6-9.1 0-2.9.8-5.5 2.6-7.9zM12 12v9" strokeLinecap="round" />
                        ) : index === 2 ? (
                          <path d="M4 6.5h16v11H4zM8 17.5v2.8M16 17.5v2.8M9 11h6" strokeLinecap="round" strokeLinejoin="round" />
                        ) : (
                          <path d="M4 5.5h11.5L20 9v9.5H4zM4 9h8.5M7 13h7M7 16h5" strokeLinecap="round" strokeLinejoin="round" />
                        )}
                      </svg>
                    </span>
                    <span className="font-display text-[10px] uppercase tracking-[0.24em] text-gold-dark/45">
                      {String(index + 1).padStart(2, '0')} / 04
                    </span>
                  </div>
                  <p className="relative z-10 mt-5 font-display text-4xl font-light leading-none text-gold/25 transition-colors duration-500 group-hover:text-gold/45">
                    0{index + 1}
                  </p>
                  <h3 className="relative z-10 mt-2 font-display text-xl font-light text-midnight">{step.title}</h3>
                  <p className="relative z-10 mt-2.5 text-sm leading-relaxed text-ink/60">{step.desc}</p>
                  <span className="relative z-10 mt-5 block h-px w-10 bg-gold/50 transition-all duration-500 group-hover:w-20" />
                </motion.div>
              </motion.li>
            ))}
          </motion.ol>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{ duration: 1, ease: silk, delay: 0.2 }}
          className="mt-10 flex flex-col items-center gap-4 text-center"
        >
          <a
            href="#contact"
            className="group inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.24em] text-gold-dark transition-colors hover:text-midnight"
          >
            {t.hero.ctaPrimary}
            <span className="h-px w-8 bg-gold/60 transition-all duration-300 group-hover:w-12" />
          </a>
        </motion.div>
      </div>
      </DepthLayer>
    </section>
  )
}
