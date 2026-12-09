'use client'

import { useLang } from './lang-provider'
import { SectionMark, TrackIn, cn, useReducedMotionSafe } from './ui'
import { motion } from 'framer-motion'

type Channel = { key: 'instagram' | 'facebook' | 'youtube'; handle: string; url: string }

const CHANNELS: Channel[] = [
  { key: 'instagram', handle: '@jaerim_conference', url: 'https://www.instagram.com/jaerim_conference' },
  { key: 'facebook', handle: '@GOJAERIM', url: 'https://www.facebook.com/GOJAERIM' },
  { key: 'youtube', handle: '@jaerimconference', url: 'https://www.youtube.com/@jaerimconference' },
]

export function Social() {
  const { t, lang } = useLang()
  const reduced = useReducedMotionSafe()

  return (
    <section id="connect" className="relative overflow-hidden bg-paper text-ink">
      <div className="mx-auto max-w-[1440px] px-6 pt-24 md:px-12 md:pt-36">
        <SectionMark index="07" label={t.social.eyebrow} tone="light" />

        <div className="mt-10 grid gap-8 md:mt-14 md:grid-cols-[minmax(0,1fr)_minmax(0,0.62fr)] md:items-end md:gap-16">
          <h2 className="d-xl max-w-[10em] text-ink">
            {t.social.title.split(' ').slice(0, -1).join(' ')}{' '}
            <span className="serif-italic text-amber-deep">{t.social.title.split(' ').slice(-1)}</span>
          </h2>
          <p className="lede max-w-[24rem] text-ink/55 md:pb-2">{t.social.desc}</p>
        </div>

        <div className="mt-12 border-t border-ink/15">
          {CHANNELS.map((channel, index) => (
            <motion.a
              key={channel.key}
              href={channel.url}
              target="_blank"
              rel="noreferrer"
              aria-label={`${t.social[channel.key]} — ${channel.handle}`}
              initial={reduced ? false : { opacity: 0, y: 18 }}
              whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: index * 0.06 }}
              className="group flex items-baseline justify-between gap-6 border-b border-ink/15 py-6 md:py-8"
            >
              <span className="flex flex-wrap items-baseline gap-x-6 gap-y-1">
                <span className="d-lg text-ink transition-transform duration-500 ease-silk group-hover:translate-x-2">
                  {t.social[channel.key]}
                </span>
                <span className="label-sm text-ink/40">{channel.handle}</span>
              </span>
              <svg
                viewBox="0 0 24 24"
                className="h-4 w-4 shrink-0 self-center text-ink/25 transition-all duration-500 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-amber-deep"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.4"
                aria-hidden="true"
              >
                <path d="M7 17L17 7M9 7h8v8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </motion.a>
          ))}
        </div>

        <a
          href="https://www.youtube.com/watch?v=d93nzLd1SPM"
          target="_blank"
          rel="noreferrer"
          className="group mt-8 flex flex-col gap-3 border border-ink/15 px-5 py-5 transition-colors duration-500 hover:border-ink/40 sm:flex-row sm:items-center sm:justify-between md:px-8"
        >
          <span className="flex items-center gap-4">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-ink/25 text-ink transition-colors duration-500 group-hover:border-amber-deep group-hover:text-amber-deep">
              <svg viewBox="0 0 24 24" className="h-2.5 w-2.5" fill="currentColor" aria-hidden="true">
                <path d="M8 5v14l11-7z" />
              </svg>
            </span>
            <span className="text-[0.95rem] font-medium tracking-[-0.01em] text-ink/80">{t.social.film}</span>
          </span>
          <span className="label-sm text-ink/35 transition-colors group-hover:text-amber-deep">2026</span>
        </a>

        <div className="mt-10 flex items-center justify-between gap-6">
          <TrackIn text={t.social.eyebrow} className="label text-ink/20" to="0.24em" />
          <span className={cn('label-sm text-ink/30')}>{lang === 'ko' ? '인스타그램 · 페이스북 · 유튜브' : 'INSTAGRAM · FACEBOOK · YOUTUBE'}</span>
        </div>
      </div>
    </section>
  )
}
