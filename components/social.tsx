'use client'

import { motion } from 'framer-motion'
import { useLang } from './lang-provider'
import { IN_VIEW, SectionMark, cn, useReducedMotionSafe } from './ui'

type Channel = {
  key: 'instagram' | 'facebook' | 'youtube'
  handle: string
  url: string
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
      <svg viewBox="0 0 24 24" className="h-[22px] w-[22px]" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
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
      <svg viewBox="0 0 24 24" className="h-[22px] w-[22px]" fill="currentColor" aria-hidden="true">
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
      <svg viewBox="0 0 24 24" className="h-[22px] w-[22px]" fill="currentColor" aria-hidden="true">
        <path d="M21.6 7.2a2.5 2.5 0 00-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4A2.5 2.5 0 002.4 7.2C2 8.8 2 12 2 12s0 3.2.4 4.8a2.5 2.5 0 001.8 1.8C5.8 19 12 19 12 19s6.2 0 7.8-.4a2.5 2.5 0 001.8-1.8C22 15.2 22 12 22 12s0-3.2-.4-4.8zM10 15.2V8.8L15.5 12 10 15.2z" />
      </svg>
    ),
  },
]

export function Social() {
  const { t } = useLang()
  const reduced = useReducedMotionSafe()

  return (
    <section id="connect" className="relative overflow-hidden bg-paper text-ink">
      <div className="mx-auto max-w-[1440px] px-6 pb-20 pt-24 md:px-12 md:pb-24 md:pt-32">
        <SectionMark index="07" label={t.social.eyebrow} tone="light" />

        <div className="mt-10 grid gap-8 md:mt-14 md:grid-cols-[minmax(0,1fr)_minmax(0,0.62fr)] md:items-end md:gap-16">
          <h2 className="d-xl max-w-[10em] text-ink">
            {t.social.title.split(' ').slice(0, -1).join(' ')}{' '}
            <span className="serif-italic text-amber-deep">{t.social.title.split(' ').slice(-1)}</span>
          </h2>
          <p className="lede max-w-[24rem] text-ink/55 md:pb-2">{t.social.desc}</p>
        </div>

        {/* one horizontal row, icons only */}
        <div className="mt-12 flex items-center gap-5 md:mt-16 md:gap-6">
          {CHANNELS.map((channel, index) => (
            <motion.a
              key={channel.key}
              href={channel.url}
              target="_blank"
              rel="noreferrer"
              aria-label={`${t.social[channel.key]} — ${channel.handle}`}
              initial={reduced ? false : { opacity: 0, y: 14 }}
              whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
              viewport={IN_VIEW}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: index * 0.06 }}
              whileHover={reduced ? undefined : { y: -3 }}
              whileTap={reduced ? undefined : { scale: 0.96 }}
              className={cn(
                'flex h-11 w-11 items-center justify-center rounded-full text-white',
                'outline-offset-4 transition-shadow duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-ink',
                'shadow-[0_10px_24px_-16px_rgba(10,11,12,0.55)]',
              )}
              style={{ background: channel.disc }}
            >
              {channel.icon}
            </motion.a>
          ))}
        </div>

        <a
          href="https://www.youtube.com/watch?v=d93nzLd1SPM"
          target="_blank"
          rel="noreferrer"
          className="group mt-10 inline-flex items-center gap-3 text-[0.95rem] text-ink/60 transition-colors duration-300 hover:text-ink"
        >
          <span className="border-b border-ink/0 pb-0.5 transition-colors duration-300 group-hover:border-ink/40">
            {t.social.film}
          </span>
          <span className="label-sm text-ink/30 transition-colors group-hover:text-amber-deep">2026</span>
        </a>
      </div>
    </section>
  )
}
