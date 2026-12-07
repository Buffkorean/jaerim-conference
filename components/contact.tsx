'use client'

import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { useState } from 'react'
import { contactEmail } from '@/lib/data'
import { useLang } from './lang-provider'
import { cn, Reveal, silk } from './ui'

export function Contact() {
  const { t } = useLang()
  const reduced = useReducedMotion()
  const [sent, setSent] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', message: '' })

  const onSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const subject = encodeURIComponent(`JAERIM 2027 — ${form.name}`)
    const body = encodeURIComponent(`${form.message}\n\n— ${form.name}\n${form.email}`)
    window.location.href = `mailto:${contactEmail}?subject=${subject}&body=${body}`
    setSent(true)
  }

  const field =
    'w-full rounded-sm border border-midnight/15 bg-ivory-paper px-4 py-3 text-sm text-midnight outline-none transition-colors placeholder:text-midnight/30 focus:border-gold/70'

  return (
    <section id="contact" className="relative overflow-hidden bg-ivory py-24 md:py-32">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent" />
      <div className="pointer-events-none absolute -right-24 top-1/3 h-[380px] w-[380px] rounded-full bg-gold/[0.07] blur-[110px]" />

      <div className="relative mx-auto grid max-w-[1240px] gap-14 px-5 md:px-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-20">
        <div>
          <Reveal>
            <p className="eyebrow mb-4 text-gold-dark/80">{t.contact.eyebrow}</p>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="font-display display-lg font-light text-midnight">{t.contact.title}</h2>
          </Reveal>
          <Reveal delay={0.12}>
            <div className="my-6 h-px w-16 bg-gold/60" />
          </Reveal>
          <Reveal delay={0.16}>
            <p className="max-w-md text-sm leading-relaxed text-ink/60 md:text-base">{t.contact.desc}</p>
          </Reveal>

          <div className="mt-10 space-y-3">
            {[
              { label: t.contact.emailCard, value: contactEmail, href: `mailto:${contactEmail}` },
              { label: t.contact.dateCard, value: t.contact.dateCardValue },
              { label: t.contact.placeCard, value: t.contact.placeCardValue },
            ].map((item, index) => (
              <Reveal key={item.label} delay={0.2 + index * 0.06}>
                <div className="flex items-baseline justify-between gap-4 border-b border-midnight/10 pb-3">
                  <span className="text-[10px] uppercase tracking-[0.22em] text-midnight/35">{item.label}</span>
                  {item.href ? (
                    <a
                      href={item.href}
                      className="font-display text-lg text-midnight underline-offset-4 transition-colors hover:text-gold-dark hover:underline"
                    >
                      {item.value}
                    </a>
                  ) : (
                    <span className="font-display text-lg text-midnight">{item.value}</span>
                  )}
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        <Reveal delay={0.1}>
          <form onSubmit={onSubmit} className="relative rounded-sm border border-midnight/10 bg-ivory-paper/80 p-6 backdrop-blur-sm md:p-8">
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block">
                <span className="mb-1.5 block text-[10px] uppercase tracking-[0.2em] text-midnight/45">
                  {t.contact.nameLabel}
                </span>
                <input
                  required
                  value={form.name}
                  onChange={(event) => setForm((prev) => ({ ...prev, name: event.target.value }))}
                  placeholder={t.contact.namePlaceholder}
                  className={field}
                  autoComplete="name"
                />
              </label>
              <label className="block">
                <span className="mb-1.5 block text-[10px] uppercase tracking-[0.2em] text-midnight/45">
                  {t.contact.emailLabel}
                </span>
                <input
                  required
                  type="email"
                  value={form.email}
                  onChange={(event) => setForm((prev) => ({ ...prev, email: event.target.value }))}
                  placeholder={t.contact.emailPlaceholder}
                  className={field}
                  autoComplete="email"
                />
              </label>
            </div>
            <label className="mt-4 block">
              <span className="mb-1.5 block text-[10px] uppercase tracking-[0.2em] text-midnight/45">
                {t.contact.messageLabel}
              </span>
              <textarea
                required
                rows={5}
                value={form.message}
                onChange={(event) => setForm((prev) => ({ ...prev, message: event.target.value }))}
                placeholder={t.contact.messagePlaceholder}
                className={cn(field, 'resize-none')}
              />
            </label>

            <button
              type="submit"
              className="group mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-midnight px-6 py-3 text-[11px] uppercase tracking-[0.2em] text-ivory transition-colors hover:bg-midnight-soft"
            >
              {t.contact.send}
              <svg
                viewBox="0 0 24 24"
                className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                aria-hidden="true"
              >
                <path d="M5 12h14M13 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>

            <AnimatePresence>
              {sent ? (
                <motion.div
                  initial={reduced ? { opacity: 0 } : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.45, ease: silk }}
                  className="mt-4 flex items-start gap-3 rounded-sm border border-gold/30 bg-gold/[0.07] px-4 py-3"
                  role="status"
                >
                  <svg viewBox="0 0 24 24" className="mt-0.5 h-4 w-4 shrink-0 text-gold-dark" fill="none" stroke="currentColor" strokeWidth="1.8">
                    <path d="M4 12.5l5 5L20 6.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  <div>
                    <p className="text-sm font-medium text-midnight">{t.contact.sentTitle}</p>
                    <p className="mt-0.5 text-xs text-ink/55">{t.contact.sentDesc}</p>
                  </div>
                </motion.div>
              ) : null}
            </AnimatePresence>
          </form>
        </Reveal>
      </div>
    </section>
  )
}
