'use client'

import { motion, useInView } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import { pressLinks } from '@/lib/data'
import { useLang } from './lang-provider'
import { cn, SectionHeading, silk, useReducedMotionSafe, DepthLayer } from './ui'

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

const PREVIEW_COUNT = 6

export function Press() {
  const { t, lang } = useLang()
  const reduced = useReducedMotionSafe()
  const [open, setOpen] = useState(false)
  const articleCount = pressLinks.length
  const preview = pressLinks.slice(0, PREVIEW_COUNT)
  const rest = pressLinks.slice(PREVIEW_COUNT)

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

  const renderRow = (link: (typeof pressLinks)[number], index: number) => {
    const isPdf = link.url.endsWith('.pdf')
    return (
      <motion.a
        key={link.url + index}
        href={isPdf ? '/assets/2016-jaerim-programme.pdf' : link.url}
        target="_blank"
        rel="noreferrer"
        initial={reduced ? false : { opacity: 0, y: 14 }}
        whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
        whileHover={reduced ? undefined : { y: -2, x: 3 }}
        whileTap={reduced ? undefined : { scale: 0.985 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ type: 'spring', stiffness: 240, damping: 22, mass: 0.5, delay: Math.min(index, 6) * 0.025 }}
        className="group flex items-center gap-3 rounded-sm border border-midnight/10 bg-ivory-paper/70 px-4 py-3 transition-colors duration-300 hover:border-gold/50 hover:bg-ivory-paper focus-visible:border-gold/60"
      >
        <span className="w-6 shrink-0 text-[9px] tabular-nums tracking-[0.12em] text-gold-dark/60">
          {String(index + 1).padStart(2, '0')}
        </span>
        <span className="min-w-0 flex-1">
          <span className="block truncate font-display text-[15px] font-light text-midnight md:text-base">
            {link.title}
          </span>
          <span className="mt-0.5 flex items-center gap-1.5 text-[10.5px] text-ink/45">
            <span className="truncate">{link.subtitle}</span>
            {isPdf ? <span className="shrink-0 text-[8px] uppercase tracking-[0.16em] text-gold-dark/60">PDF</span> : null}
          </span>
        </span>
        <svg
          viewBox="0 0 24 24"
          className="h-3.5 w-3.5 shrink-0 text-midnight/25 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-gold-dark"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          aria-hidden="true"
        >
          <path d="M7 17L17 7M9 7h8v8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </motion.a>
    )
  }

  return (
    <section id="press" className="seam-top seam-dark relative overflow-hidden bg-ivory py-12 md:py-16">
      <div className="glow-sky pointer-events-none absolute right-0 top-24 h-[380px] w-[380px]" />
      <DepthLayer className="relative">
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
          className="mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-sm border border-midnight/10 bg-midnight/10 lg:grid-cols-4"
        >
          {stats.map((stat) => (
            <motion.div
              key={stat.label}
              variants={{
                hidden: { opacity: 0, y: 26 },
                show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: silk } },
              }}
              className="relative bg-ivory-paper px-5 py-5 md:px-7 md:py-6"
            >
              <p className="text-[9px] uppercase tracking-[0.26em] text-midnight/50">{stat.label}</p>
              <p className="mt-2.5 flex items-baseline gap-2 font-display text-4xl font-light leading-none text-gold-dark md:text-5xl">
                {stat.value}
                <span className="text-[10px] uppercase tracking-[0.2em] text-midnight/40">{stat.note}</span>
              </p>
              <span className="pointer-events-none absolute inset-x-6 bottom-0 h-px bg-gradient-to-r from-gold/50 via-gold/10 to-transparent" />
            </motion.div>
          ))}
        </motion.div>

        {/* compact link list — six visible, the rest behind one animated toggle */}
        <div className="mt-8 grid gap-2 sm:grid-cols-2">
          {preview.map((link, index) => renderRow(link, index))}
        </div>

        <div
          id="press-all-links"
          className={cn(
            'grid transition-[grid-template-rows] duration-500 ease-silk',
            open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]',
          )}
        >
          <div className={cn('overflow-hidden', !open && 'invisible')} aria-hidden={!open}>
            <div className="grid gap-2 pt-2 sm:grid-cols-2">
              {rest.map((link, index) => renderRow(link, index + PREVIEW_COUNT))}
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-expanded={open}
          aria-controls="press-all-links"
          className="group mt-4 flex w-full items-center justify-center gap-3 rounded-sm border border-dashed border-midnight/20 px-5 py-3 text-[11px] uppercase tracking-[0.2em] text-midnight/60 transition-colors duration-300 hover:border-gold/60 hover:text-midnight"
        >
          <span>{open ? t.press.showFewer : `${t.press.viewAll} (${articleCount})`}</span>
          <motion.svg
            viewBox="0 0 24 24"
            className="h-3.5 w-3.5 text-gold-dark/70"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            aria-hidden="true"
            animate={{ rotate: open ? 180 : 0 }}
            transition={{ duration: 0.45, ease: silk }}
          >
            <path d="M6 9l6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
          </motion.svg>
        </button>
      </div>
      </DepthLayer>
    </section>
  )
}
