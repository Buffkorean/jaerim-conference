'use client'

import { motion, useInView } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import { pressLinks } from '@/lib/data'
import { useLang } from './lang-provider'
import { cn, SectionHeading, silk, useSpotlight, useReducedMotionSafe } from './ui'

const spanFor = (index: number) => {
  if (index === 0) return 'lg:col-span-2 lg:row-span-1'
  if (index === 12) return 'lg:col-span-2'
  if (index === 7) return 'sm:col-span-2 lg:col-span-1'
  return ''
}

/** Kinetic roll-up number. */
function Counter({
  to,
  from = 0,
  suffix = '',
  duration = 1900,
  plain = false,
  className,
}: {
  to: number
  from?: number
  suffix?: string
  duration?: number
  plain?: boolean
  className?: string
}) {
  const reduced = useReducedMotionSafe()
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.12 })
  const [value, setValue] = useState(from)

  useEffect(() => {
    if (!inView) return
    if (reduced) {
      setValue(to)
      return
    }
    let raf = 0
    const start = performance.now()
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / duration)
      const eased = 1 - Math.pow(1 - p, 3)
      setValue(Math.round(from + (to - from) * eased))
      if (p < 1) raf = window.requestAnimationFrame(tick)
    }
    raf = window.requestAnimationFrame(tick)
    return () => window.cancelAnimationFrame(raf)
  }, [inView, reduced, to, from, duration])

  return (
    <span ref={ref} className={className}>
      {plain ? value : value.toLocaleString('en-US')}
      {suffix}
    </span>
  )
}

export function Press() {
  const { t, lang } = useLang()
  const reduced = useReducedMotionSafe()
  const onMouseMove = useSpotlight()
  const articleCount = pressLinks.length

  const stats = [
    {
      label: lang === 'ko' ? '첫 성회' : 'First conference',
      value: <Counter from={1998} to={2012} plain />,
      note: lang === 'ko' ? '서울' : 'Seoul',
    },
    {
      label: lang === 'ko' ? '지나온 세월' : 'Years of ministry',
      value: <Counter to={15} suffix="+" />,
      note: lang === 'ko' ? '년' : 'years',
    },
    {
      label: lang === 'ko' ? '기사 · 보도' : 'Articles & press',
      value: <Counter to={articleCount} />,
      note: lang === 'ko' ? '건' : 'total',
    },
    {
      label: lang === 'ko' ? '다음 성회' : 'Next conference',
      value: <Counter from={2012} to={2027} plain />,
      note: lang === 'ko' ? '10월 8–11일' : 'Oct 8–11',
    },
  ]

  return (
    <section id="press" className="relative overflow-hidden bg-ivory py-20 md:py-28">
      <div className="pointer-events-none absolute right-0 top-24 h-[380px] w-[380px] rounded-full bg-sky/[0.07] blur-[120px]" />
      <div className="relative mx-auto max-w-[1320px] px-5 md:px-10">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <SectionHeading
              eyebrow={t.press.eyebrow}
              title={t.press.title}
              subtitle={t.press.subtitle}
              align="left"
            />
          </div>
        </div>

        {/* kinetic stats */}
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.12 }}
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.1 } } }}
          className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-sm border border-midnight/10 bg-midnight/10 lg:grid-cols-4"
        >
          {stats.map((stat) => (
            <motion.div
              key={stat.label}
              variants={{
                hidden: { opacity: 0, y: 26 },
                show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: silk } },
              }}
              className="relative bg-ivory-paper px-5 py-6 md:px-7 md:py-7"
            >
              <p className="text-[9px] uppercase tracking-[0.26em] text-midnight/50">{stat.label}</p>
              <p className="mt-3 flex items-baseline gap-2 font-display text-4xl font-light leading-none text-gold-dark md:text-5xl">
                {stat.value}
                <span className="text-[10px] uppercase tracking-[0.2em] text-midnight/40">{stat.note}</span>
              </p>
              <span className="pointer-events-none absolute inset-x-6 bottom-0 h-px bg-gradient-to-r from-gold/50 via-gold/10 to-transparent" />
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.12 }}
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.045, delayChildren: 0.05 } } }}
        >
          {pressLinks.map((link, index) => {
            const isPdf = link.url.endsWith('.pdf')
            return (
              <motion.a
                key={link.url + index}
                href={isPdf ? '/assets/2016-jaerim-programme.pdf' : link.url}
                target="_blank"
                rel="noreferrer"
                onMouseMove={onMouseMove}
                variants={{
                  hidden: { opacity: 0, y: 26, scale: 0.98 },
                  show: {
                    opacity: 1,
                    y: 0,
                    scale: 1,
                    transition: { type: 'spring', stiffness: 200, damping: 22 },
                  },
                }}
                whileHover={{ y: -3 }}
                className={cn(
                  'spotlight-card gradient-edge group relative flex min-h-[142px] flex-col justify-between rounded-sm border border-midnight/10 bg-ivory-paper/70 p-5 shadow-[0_18px_40px_-38px_rgba(8,22,38,0.4)] transition-shadow duration-500 hover:shadow-[0_30px_60px_-40px_rgba(8,22,38,0.55)]',
                  spanFor(index),
                )}
              >
                <div className="relative z-10 flex items-start justify-between gap-3">
                  <span className="text-[9px] uppercase tracking-[0.24em] text-gold-dark/60">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span className="flex items-center gap-1.5 text-[9px] uppercase tracking-[0.18em] text-midnight/30">
                    {isPdf ? t.press.pdf : 'Link'}
                    <svg
                      viewBox="0 0 24 24"
                      className="h-3 w-3 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      aria-hidden="true"
                    >
                      <path d="M7 17L17 7M9 7h8v8" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                </div>
                <div className="relative z-10 mt-4">
                  <h3 className="font-display text-lg font-light leading-snug text-midnight">{link.title}</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-ink/50">{link.subtitle}</p>
                </div>
              </motion.a>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
