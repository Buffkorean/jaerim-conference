'use client'

import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { useLang } from './lang-provider'
import { cn, SectionHeading, silk, useSpotlight } from './ui'

export function Discipleship() {
  const { t } = useLang()
  const reduced = useReducedMotion()
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 80%', 'end 60%'] })
  const draw = useTransform(scrollYProgress, [0, 1], [0, 1])
  const onMouseMove = useSpotlight()

  return (
    <section id="discipleship" className="relative overflow-hidden bg-ivory py-24 md:py-32">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-midnight/[0.06] to-transparent" />
      <div className="pointer-events-none absolute -left-24 top-1/2 h-[420px] w-[420px] rounded-full bg-gold/[0.07] blur-[120px]" />

      <div className="relative mx-auto max-w-[1240px] px-5 md:px-8">
        <SectionHeading
          eyebrow={t.discipleship.eyebrow}
          title={t.discipleship.title}
          subtitle={t.discipleship.subtitle}
        />

        <div ref={ref} className="relative mt-16 md:mt-20">
          {/* connector */}
          <svg
            className="pointer-events-none absolute inset-x-0 top-[54px] hidden h-24 w-full lg:block"
            viewBox="0 0 1200 96"
            fill="none"
            aria-hidden="true"
            preserveAspectRatio="none"
          >
            <motion.path
              d="M10 48C160 6 250 90 400 48s240 42 390 0 240 40 400-2"
              stroke="url(#flow)"
              strokeWidth="1.2"
              strokeDasharray="3 6"
              style={{ pathLength: (reduced ? 1 : draw) as never }}
            />
            <defs>
              <linearGradient id="flow" x1="0" y1="0" x2="1200" y2="0" gradientUnits="userSpaceOnUse">
                <stop stopColor="#C48F2D" stopOpacity="0.15" />
                <stop offset="0.45" stopColor="#C48F2D" stopOpacity="0.75" />
                <stop offset="1" stopColor="#3E6E9E" stopOpacity="0.25" />
              </linearGradient>
            </defs>
          </svg>

          <ol className="relative grid gap-4 md:gap-5 lg:grid-cols-4">
            {t.discipleship.steps.map((step, index) => (
              <motion.li
                key={step.title}
                initial={reduced ? undefined : { opacity: 0, y: 36 }}
                whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.85, ease: silk, delay: index * 0.1 }}
                className="group relative"
              >
                <div
                  onMouseMove={onMouseMove}
                  className={cn(
                    'spotlight-card relative flex h-full flex-col rounded-sm border border-midnight/10 bg-ivory-paper/80 p-6 backdrop-blur-sm transition-all duration-500',
                    'hover:-translate-y-1 hover:border-gold/40 hover:shadow-[0_30px_60px_-40px_rgba(8,22,38,0.45)]',
                  )}
                >
                  <span className="relative z-10 flex h-12 w-12 items-center justify-center rounded-full border border-gold/30 bg-gradient-to-br from-ivory to-ivory-warm text-gold-dark transition-colors duration-500 group-hover:border-gold group-hover:text-midnight">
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
                  <p className="relative z-10 mt-5 font-display text-4xl font-light leading-none text-gold/25">
                    0{index + 1}
                  </p>
                  <h3 className="relative z-10 mt-2 font-display text-xl font-light text-midnight">{step.title}</h3>
                  <p className="relative z-10 mt-2.5 text-sm leading-relaxed text-ink/60">{step.desc}</p>
                </div>
              </motion.li>
            ))}
          </ol>
        </div>

        <motion.div
          initial={reduced ? undefined : { opacity: 0 }}
          whileInView={reduced ? undefined : { opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: silk, delay: 0.2 }}
          className="mt-14 flex flex-col items-center gap-4 text-center"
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
    </section>
  )
}
