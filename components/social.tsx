'use client'

import { motion } from 'framer-motion'
import { useLang } from './lang-provider'
import { silk, DepthLayer } from './ui'

type Channel = {
  key: 'instagram' | 'facebook' | 'youtube'
  handle: string
  url: string
  labelClass: string
  /** Brand background for the icon disc. */
  disc: string
  glow: string
  icon: React.ReactNode
}

const CHANNELS: Channel[] = [
  {
    key: 'instagram',
    handle: '@jaerim_conference',
    url: 'https://www.instagram.com/jaerim_conference',
    labelClass: 'group-hover:text-[#ff8ac4]',
    disc: 'linear-gradient(45deg,#f9ce34 0%,#ee2a7b 48%,#6228d7 100%)',
    glow: 'rgba(238,42,123,0.45)',
    icon: (
      <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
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
    labelClass: 'group-hover:text-[#7fb2ff]',
    disc: '#1877F2',
    glow: 'rgba(24,119,242,0.5)',
    icon: (
      <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" fill="currentColor" aria-hidden="true">
        <path d="M13.4 21v-7.4h2.5l.4-2.9h-2.9V8.9c0-.84.24-1.42 1.44-1.42h1.54V4.9c-.27-.04-1.2-.12-2.27-.12-2.25 0-3.79 1.37-3.79 3.89v2.04H7.8v2.9h2.47V21h3.13z" />
      </svg>
    ),
  },
  {
    key: 'youtube',
    handle: '@jaerimconference',
    url: 'https://www.youtube.com/@jaerimconference',
    labelClass: 'group-hover:text-[#ff8a80]',
    disc: '#FF0000',
    glow: 'rgba(255,0,0,0.45)',
    icon: (
      <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" fill="currentColor" aria-hidden="true">
        <path d="M21.6 7.2a2.5 2.5 0 00-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4A2.5 2.5 0 002.4 7.2C2 8.8 2 12 2 12s0 3.2.4 4.8a2.5 2.5 0 001.8 1.8C5.8 19 12 19 12 19s6.2 0 7.8-.4a2.5 2.5 0 001.8-1.8C22 15.2 22 12 22 12s0-3.2-.4-4.8zM10 15.2V8.8L15.5 12 10 15.2z" />
      </svg>
    ),
  },
]

export function Social() {
  const { t } = useLang()

  return (
    <section id="connect" className="relative overflow-hidden bg-midnight py-12 text-ivory md:py-16">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/25 to-transparent" />
        <div className="absolute left-1/2 top-1/2 h-[420px] w-[680px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold/[0.06] blur-[140px]" />
      </div>

      <DepthLayer className="relative">
      <div className="relative mx-auto max-w-[1240px] px-5 md:px-8">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: silk }}
              className="eyebrow mb-3 text-gold-pale/70"
            >
              {t.social.eyebrow}
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, ease: silk, delay: 0.05 }}
              className="font-display text-4xl font-light text-ivory md:text-5xl"
            >
              {t.social.title}
            </motion.h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-ivory/50">{t.social.desc}</p>
        </div>

        {/* brand icons — one clean link each */}
        <div className="mt-8 flex flex-wrap items-center gap-2.5">
          {CHANNELS.map((channel, index) => (
            <motion.a
              key={channel.key}
              href={channel.url}
              target="_blank"
              rel="noreferrer"
              aria-label={`${t.social[channel.key]} — ${channel.handle}`}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.7, ease: silk, delay: index * 0.07 }}
              whileHover={{ y: -3 }}
              whileTap={{ scale: 0.96 }}
              className="group inline-flex items-center gap-3 rounded-full border border-white/15 bg-white/[0.03] py-1.5 pl-1.5 pr-4 transition-colors duration-300 hover:border-white/25 hover:bg-white/[0.06]"
            >
              <span
                className="flex h-9 w-9 items-center justify-center rounded-full text-white transition-transform duration-300 group-hover:scale-105"
                style={{ background: channel.disc, boxShadow: `0 10px 24px -14px ${channel.glow}` }}
              >
                {channel.icon}
              </span>
              <span className="flex flex-col leading-tight">
                <span className={`text-[13px] font-medium text-ivory/85 transition-colors duration-300 ${channel.labelClass}`}>
                  {t.social[channel.key]}
                </span>
                <span className="text-[9.5px] uppercase tracking-[0.16em] text-ivory/35">{channel.handle}</span>
              </span>
              <svg
                viewBox="0 0 24 24"
                className="h-3 w-3 text-ivory/25 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ivory/70"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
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
          className="group mt-2.5 flex items-center justify-between gap-4 rounded-sm border border-white/10 bg-white/[0.03] px-5 py-3 transition-colors hover:border-gold/30"
        >
          <span className="flex items-center gap-3.5 text-[13px] text-ivory/70">
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-gold-pale text-midnight">
              <svg viewBox="0 0 24 24" className="h-3 w-3" fill="currentColor" aria-hidden="true">
                <path d="M8 5v14l11-7z" />
              </svg>
            </span>
            {t.social.film}
          </span>
          <span className="text-[10px] uppercase tracking-[0.2em] text-ivory/35 transition-colors group-hover:text-gold-pale">
            2026
          </span>
        </a>
      </div>
      </DepthLayer>
    </section>
  )
}
