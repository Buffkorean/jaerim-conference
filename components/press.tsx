'use client'

import { motion, useInView } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import { pressLinks } from '@/lib/data'
import { useLang } from './lang-provider'
import { IN_VIEW, SectionMark, ToneSeam, TrackIn, cn, useReducedMotionSafe } from './ui'

/**
 * A number that rolls up once, without blur or scale.
 *
 * The markup always carries the real value (server render, no-JS and reduced
 * motion all show it); the count-up is an enhancement that starts only as the
 * figure comes into view, measured 240px early so the first frame is off screen.
 */
function Counter({ to, suffix = '' }: { to: number; suffix?: string }) {
  const reduced = useReducedMotionSafe()
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, amount: 0, margin: '0px 0px 240px 0px' })
  const [value, setValue] = useState(to)

  useEffect(() => {
    if (!inView) return
    if (reduced) {
      setValue(to)
      return
    }
    let raf = 0
    const start = performance.now()
    setValue(0)
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / 1600)
      const eased = 1 - Math.pow(1 - p, 4)
      setValue(Math.round(to * eased))
      if (p < 1) raf = window.requestAnimationFrame(tick)
    }
    raf = window.requestAnimationFrame(tick)
    return () => window.cancelAnimationFrame(raf)
  }, [inView, reduced, to])

  return (
    <span ref={ref} className="tabular">
      {value.toLocaleString('en-US')}
      {suffix}
    </span>
  )
}

const PREVIEW_COUNT = 6

export function Press() {
  const { t, lang } = useLang()
  const reduced = useReducedMotionSafe()
  const [open, setOpen] = useState(false)
  const total = pressLinks.length
  const preview = pressLinks.slice(0, PREVIEW_COUNT)
  const rest = pressLinks.slice(PREVIEW_COUNT)

  const stats = [
    { label: lang === 'ko' ? '첫 성회' : 'First conference', value: 2012, note: lang === 'ko' ? '서울' : 'SEOUL' },
    { label: lang === 'ko' ? '지나온 세월' : 'Years of ministry', value: <Counter to={15} suffix="+" />, note: lang === 'ko' ? '년' : 'YEARS' },
    { label: lang === 'ko' ? '기사 · 보도' : 'Articles & press', value: <Counter to={total} />, note: lang === 'ko' ? '건' : 'TOTAL' },
    { label: lang === 'ko' ? '다음 성회' : 'Next conference', value: 2027, note: lang === 'ko' ? '10월 8–11일' : 'OCT 8–11' },
  ]

  const row = (link: (typeof pressLinks)[number], index: number) => {
    const isPdf = link.url.endsWith('.pdf')
    return (
      <motion.a
        key={link.url + index}
        href={isPdf ? '/assets/2016-jaerim-programme.pdf' : link.url}
        target="_blank"
        rel="noreferrer"
        initial={reduced ? false : { opacity: 0, y: 12 }}
        whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
        viewport={IN_VIEW}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1], delay: Math.min(index, 6) * 0.035 }}
        className="group relative flex items-baseline justify-between gap-6 border-b border-ink/12 py-5 md:py-6"
      >
        <span className="flex items-baseline gap-4 md:gap-8">
          <span className="label-sm tabular w-6 shrink-0 text-amber-deep/60 transition-colors duration-300 group-hover:text-amber-deep">
            {String(index + 1).padStart(2, '0')}
          </span>
          <span className="min-w-0">
            <span className="block text-[1.02rem] font-medium leading-snug tracking-[-0.015em] text-ink transition-transform duration-500 ease-silk group-hover:translate-x-1.5 md:text-[1.15rem]">
              {link.title}
            </span>
            <span className="label-sm mt-2 flex items-center gap-2 text-ink/40">
              <span className="truncate">{link.subtitle}</span>
              {isPdf ? <span className="shrink-0 text-amber-deep">PDF</span> : null}
            </span>
          </span>
        </span>
        <svg
          viewBox="0 0 24 24"
          className="h-3.5 w-3.5 shrink-0 self-center text-ink/25 transition-all duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-amber-deep"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          aria-hidden="true"
        >
          <path d="M7 17L17 7M9 7h8v8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </motion.a>
    )
  }

  return (
    <section id="press" className="relative overflow-hidden bg-paper text-ink">
      <ToneSeam tone="light" />
      <div className="mx-auto max-w-[1440px] px-6 py-24 md:px-12 md:py-36">
        <SectionMark index="05" label={t.press.eyebrow} tone="light" />

        <div className="mt-10 grid gap-8 md:mt-16 md:grid-cols-[minmax(0,1fr)_minmax(0,0.62fr)] md:items-end md:gap-16">
          <h2 className="d-xl max-w-[12em] text-ink">
            {t.press.title.split(' ').slice(0, -1).join(' ')}{' '}
            <span className="serif-italic text-amber-deep">{t.press.title.split(' ').slice(-1)}</span>
          </h2>
          <p className="lede max-w-[24rem] text-ink/55 md:pb-2">{t.press.subtitle}</p>
        </div>

        {/* numerals */}
        <div className="mt-14 grid grid-cols-2 border-t border-ink/15 md:mt-20 md:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className="border-b border-ink/15 px-1 py-7 md:border-b-0 md:border-l md:px-6 md:first:border-l-0 md:first:pl-0">
              <p className="label-sm text-ink/40">{stat.label}</p>
              <p className="mt-3 text-[2.2rem] font-medium leading-none tracking-[-0.04em] text-ink md:text-[3rem]">{stat.value}</p>
              <p className="label-sm mt-2 text-amber-deep/70">{stat.note}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 md:mt-16">
          {preview.map((link, index) => row(link, index))}
        </div>

        <div
          id="press-all-links"
          className={cn('grid transition-[grid-template-rows] duration-700 ease-silk', open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]')}
        >
          <div className={cn('overflow-hidden', !open && 'invisible')} aria-hidden={!open}>
            {rest.map((link, index) => row(link, index + PREVIEW_COUNT))}
          </div>
        </div>

        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-expanded={open}
          aria-controls="press-all-links"
          className="bracket label mt-8 text-ink/55 transition-colors duration-300 hover:text-ink"
        >
          {open ? t.press.showFewer : `${t.press.viewAll} (${total})`}
        </button>

        <div className="mt-16 flex items-center justify-between gap-6">
          <TrackIn text={t.press.eyebrow} className="label text-ink/20" to="0.24em" />
          <span className="label-sm text-ink/30">{lang === 'ko' ? '한국 · 영어' : 'KR · EN'}</span>
        </div>
      </div>
    </section>
  )
}
