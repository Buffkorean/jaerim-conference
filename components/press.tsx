'use client'

import { motion, useReducedMotion } from 'framer-motion'
import { pressLinks } from '@/lib/data'
import { useLang } from './lang-provider'
import { cn, SectionHeading, silk, useSpotlight } from './ui'

const spanFor = (index: number) => {
  if (index === 0) return 'lg:col-span-2 lg:row-span-1'
  if (index === 12) return 'lg:col-span-2'
  if (index === 7) return 'sm:col-span-2 lg:col-span-1'
  return ''
}

export function Press() {
  const { t, lang } = useLang()
  const reduced = useReducedMotion()
  const onMouseMove = useSpotlight()

  return (
    <section id="press" className="relative overflow-hidden bg-ivory py-24 md:py-32">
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
          <div className="flex items-baseline gap-3 self-start md:self-end">
            <span className="font-display text-6xl font-light leading-none text-gold/45">{pressLinks.length}</span>
            <span className="text-[10px] uppercase tracking-[0.24em] text-midnight/40">
              {lang === 'ko' ? '링크' : 'links'}
            </span>
          </div>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {pressLinks.map((link, index) => {
            const isPdf = link.url.endsWith('.pdf')
            return (
              <motion.a
                key={link.url + index}
                href={isPdf ? '/assets/2016-jaerim-programme.pdf' : link.url}
                target="_blank"
                rel="noreferrer"
                onMouseMove={onMouseMove}
                initial={reduced ? undefined : { opacity: 0, y: 22 }}
                whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.7, ease: silk, delay: Math.min(index * 0.035, 0.4) }}
                className={cn(
                  'spotlight-card group relative flex min-h-[142px] flex-col justify-between rounded-sm border border-midnight/10 bg-ivory-paper/70 p-5 transition-all duration-500',
                  'hover:-translate-y-0.5 hover:border-gold/40 hover:shadow-[0_24px_50px_-38px_rgba(8,22,38,0.5)]',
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
                  <h3 className="font-display text-lg font-light leading-snug text-midnight transition-colors group-hover:text-midnight">
                    {link.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-ink/50">{link.subtitle}</p>
                </div>
              </motion.a>
            )
          })}
        </div>
      </div>
    </section>
  )
}
