'use client'

import { motion, useReducedMotion } from 'framer-motion'
import { useLang } from './lang-provider'
import { cn, silk } from './ui'

const channels = [
  {
    key: 'instagram' as const,
    handle: '@jaerim_conference',
    url: 'https://www.instagram.com/jaerim_conference',
    gradient: 'from-[#833ab4] via-[#fd1d1d] to-[#fcb045]',
    icon: (
      <path
        d="M12 2.2c3.2 0 3.6 0 4.8.07 1.2.05 1.8.25 2.2.42.6.22 1 .48 1.4.9.4.4.7.8.9 1.4.2.4.4 1 .4 2.2.1 1.2.1 1.6.1 4.8s0 3.6-.1 4.8c0 1.2-.2 1.8-.4 2.2-.2.6-.5 1-.9 1.4-.4.4-.8.7-1.4.9-.4.2-1 .4-2.2.4-1.2.1-1.6.1-4.8.1s-3.6 0-4.8-.1c-1.2 0-1.8-.2-2.2-.4-.6-.2-1-.5-1.4-.9-.4-.4-.7-.8-.9-1.4-.2-.4-.4-1-.4-2.2C2.2 15.6 2.2 15.2 2.2 12s0-3.6.1-4.8c0-1.2.2-1.8.4-2.2.2-.6.5-1 .9-1.4.4-.4.8-.7 1.4-.9.4-.2 1-.4 2.2-.4C8.4 2.2 8.8 2.2 12 2.2zm0 3.2a6.6 6.6 0 100 13.2 6.6 6.6 0 000-13.2zm0 10.9a4.3 4.3 0 110-8.6 4.3 4.3 0 010 8.6zm6.9-11.2a1.55 1.55 0 11-3.1 0 1.55 1.55 0 013.1 0z"
        fill="currentColor"
      />
    ),
  },
  {
    key: 'facebook' as const,
    handle: '@GOJAERIM',
    url: 'https://www.facebook.com/GOJAERIM',
    gradient: 'from-[#1877F2] to-[#0A4FA0]',
    icon: (
      <path
        d="M13.5 21v-7.6h2.6l.4-3h-3V8.5c0-.9.25-1.5 1.5-1.5H16.6V4.3c-.3 0-1.2-.1-2.3-.1-2.3 0-3.9 1.4-3.9 4v2.2H7.7v3h2.7V21h3.1z"
        fill="currentColor"
      />
    ),
  },
  {
    key: 'youtube' as const,
    handle: '@jaerimconference',
    url: 'https://www.youtube.com/@jaerimconference',
    gradient: 'from-[#FF0000] to-[#8B0000]',
    icon: (
      <path
        d="M21.6 7.2a2.5 2.5 0 00-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4A2.5 2.5 0 002.4 7.2C2 8.8 2 12 2 12s0 3.2.4 4.8a2.5 2.5 0 001.8 1.8C5.8 19 12 19 12 19s6.2 0 7.8-.4a2.5 2.5 0 001.8-1.8C22 15.2 22 12 22 12s0-3.2-.4-4.8zM10 15.2V8.8L15.5 12 10 15.2z"
        fill="currentColor"
      />
    ),
  },
]

export function Social() {
  const { t } = useLang()
  const reduced = useReducedMotion()

  return (
    <section id="connect" className="relative overflow-hidden bg-midnight py-24 text-ivory md:py-28">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/25 to-transparent" />
        <div className="absolute left-1/2 top-1/2 h-[420px] w-[680px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold/[0.06] blur-[140px]" />
      </div>

      <div className="relative mx-auto max-w-[1240px] px-5 md:px-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <motion.p
              initial={reduced ? undefined : { opacity: 0, y: 12 }}
              whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: silk }}
              className="eyebrow mb-3 text-gold-pale/70"
            >
              {t.social.eyebrow}
            </motion.p>
            <motion.h2
              initial={reduced ? undefined : { opacity: 0, y: 22 }}
              whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, ease: silk, delay: 0.05 }}
              className="font-display text-4xl font-light text-ivory md:text-5xl"
            >
              {t.social.title}
            </motion.h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-ivory/50">{t.social.desc}</p>
        </div>

        <div className="mt-12 grid gap-3 md:grid-cols-3">
          {channels.map((channel, index) => (
            <motion.a
              key={channel.key}
              href={channel.url}
              target="_blank"
              rel="noreferrer"
              initial={reduced ? undefined : { opacity: 0, y: 26 }}
              whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.8, ease: silk, delay: index * 0.08 }}
              className="group relative overflow-hidden rounded-sm border border-white/10 bg-white/[0.03] p-6 transition-colors duration-500 hover:border-white/25"
            >
              <span
                className={cn(
                  'pointer-events-none absolute inset-0 bg-gradient-to-br opacity-0 transition-opacity duration-500 group-hover:opacity-[0.16]',
                  channel.gradient,
                )}
              />
              <div className="relative flex items-start justify-between">
                <span className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-ivory/80 transition-colors duration-500 group-hover:border-white/40 group-hover:text-ivory">
                  <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
                    {channel.icon}
                  </svg>
                </span>
                <svg
                  viewBox="0 0 24 24"
                  className="h-4 w-4 text-ivory/30 transition-all duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ivory"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  aria-hidden="true"
                >
                  <path d="M7 17L17 7M9 7h8v8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <p className="relative mt-8 font-display text-2xl font-light text-ivory">{t.social[channel.key]}</p>
              <p className="relative mt-1 text-xs uppercase tracking-[0.18em] text-ivory/40">{channel.handle}</p>
            </motion.a>
          ))}
        </div>

        <a
          href="https://www.youtube.com/watch?v=d93nzLd1SPM"
          target="_blank"
          rel="noreferrer"
          className="group mt-3 flex items-center justify-between gap-4 rounded-sm border border-white/10 bg-white/[0.03] px-6 py-4 transition-colors hover:border-gold/30"
        >
          <span className="flex items-center gap-4 text-sm text-ivory/70">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gold-pale text-midnight">
              <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="currentColor" aria-hidden="true">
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
    </section>
  )
}
