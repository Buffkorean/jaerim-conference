'use client'

import { useLang } from './lang-provider'
import { IN_VIEW, SectionMark, TrackIn, cn, useReducedMotionSafe } from './ui'
import { motion } from 'framer-motion'

type Channel = {
  key: 'instagram' | 'facebook' | 'youtube'
  handle: string
  url: string
  /** brand disc background */
  disc: string
  icon: React.ReactNode
}

const CHANNELS: Channel[] = [
  {
    key: 'instagram',
    handle: '@jaerim_conference',
    url: 'https://www.instagram.com/jaerim_conference',
    disc: 'linear-gradient(45deg,#f9ce34 0%,#ee2a7b 48%,#6228d7 100%)',
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
        <rect x="3.2" y="3.2" width="17.6" height="17.6" rx="5" />
        <circle cx="12" cy="12" r="4.1" />
        <circle cx="17.2" cy="6.8" r="1.1" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    key: 'facebook',
    handle: '@GOJAERIM',
    url: 'https://www.facebook.com/GOJAERIM',
    disc: '#1877F2',
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true">
        <path d="M13.4 21v-7.4h2.5l.4-2.9h-2.9V8.9c0-.84.24-1.42 1.44-1.42h1.54V4.9c-.27-.04-1.2-.12-2.27-.12-2.25 0-3.79 1.37-3.79 3.89v2.04H7.8v2.9h2.47V21h3.13z" />
      </svg>
    ),
  },
  {
    key: 'youtube',
    handle: '@jaerimconference',
    url: 'https://www.youtube.com/@jaerimconference',
    disc: '#FF0000',
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true">
        <path d="M21.6 7.2a2.5 2.5 0 00-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4A2.5 2.5 0 002.4 7.2C2 8.8 2 12 2 12s0 3.2.4 4.8a2.5 2.5 0 001.8 1.8C5.8 19 12 19 12 19s6.2 0 7.8-.4a2.5 2.5 0 001.8-1.8C22 15.2 22 12 22 12s0-3.2-.4-4.8zM10 15.2V8.8L15.5 12 10 15.2z" />
      </svg>
    ),
  },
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
              viewport={IN_VIEW}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: index * 0.06 }}
              className="group flex items-baseline justify-between gap-6 border-b border-ink/15 py-6 md:py-8"
            >
              <span className="flex items-center gap-4 md:gap-6">
                <span
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-white shadow-[0_10px_24px_-16px_rgba(10,11,12,0.55)] transition-transform duration-500 ease-silk group-hover:scale-105"
                  style={{ background: channel.disc }}
                  aria-hidden="true"
                >
                  {channel.icon}
                </span>
                <span className="flex flex-wrap items-baseline gap-x-5 gap-y-1">
                  <span className="d-lg text-ink transition-transform duration-500 ease-silk group-hover:translate-x-1">
                    {t.social[channel.key]}
                  </span>
                  <span className="label-sm text-ink/40">{channel.handle}</span>
                </span>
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
