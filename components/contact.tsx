'use client'

import { AnimatePresence, motion } from 'framer-motion'
import { useState } from 'react'
import { contactEmail } from '@/lib/data'
import { contactChannels } from '@/lib/site-config'
import { useLang } from './lang-provider'
import { cn, Reveal, silk, useReducedMotionSafe, DepthLayer } from './ui'

function WhatsAppGlyph({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M12.04 2C6.6 2 2.2 6.4 2.2 11.84c0 1.74.46 3.44 1.32 4.94L2 22l5.34-1.4a9.8 9.8 0 004.7 1.2h.01c5.43 0 9.84-4.4 9.84-9.84C21.89 6.4 17.48 2 12.04 2zm5.7 14.06c-.24.68-1.4 1.3-1.94 1.35-.5.05-.98.23-3.3-.7-2.78-1.1-4.54-3.96-4.68-4.15-.14-.19-1.12-1.5-1.12-2.86 0-1.36.71-2.03.96-2.31.25-.28.55-.35.74-.35h.53c.17 0 .4-.06.62.48.23.55.78 1.9.85 2.04.07.14.11.3.02.49-.09.19-.14.3-.28.46-.14.16-.29.36-.42.48-.14.14-.28.29-.12.57.16.28.7 1.16 1.51 1.88 1.04.93 1.9 1.22 2.18 1.36.28.14.44.12.6-.07.16-.19.7-.81.88-1.09.19-.28.37-.23.62-.14.25.09 1.6.75 1.87.89.28.14.46.21.53.33.07.12.07.68-.17 1.36z" />
    </svg>
  )
}

export function Contact() {
  const { t } = useLang()
  const reduced = useReducedMotionSafe()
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
    <section id="contact" className="relative overflow-hidden bg-ivory py-14 md:py-20">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent" />
      <div className="pointer-events-none absolute -right-24 top-1/3 h-[380px] w-[380px] rounded-full bg-gold/[0.07] blur-[110px]" />

      <DepthLayer className="relative">
      <div className="relative mx-auto grid max-w-[1240px] gap-10 px-5 md:px-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-14">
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

          {/* direct channels — KakaoTalk open chat live now, WhatsApp ready for later */}
          <Reveal delay={0.2}>
            <div className="mt-6">
              <p className="text-[10px] uppercase tracking-[0.24em] text-midnight/40">{t.contact.channelsLabel}</p>
              <div className="mt-3 flex flex-wrap items-stretch gap-2.5">
                <motion.a
                  href={contactChannels.kakaoOpenChatUrl}
                  target="_blank"
                  rel="noreferrer"
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  transition={{ type: 'spring', stiffness: 380, damping: 22 }}
                  className="group inline-flex items-center gap-2.5 rounded-full bg-[#FEE500] px-5 py-2.5 text-[12px] font-semibold text-[#191919] shadow-[0_14px_30px_-20px_rgba(0,0,0,0.55)] transition-all duration-300 hover:brightness-[1.03]"
                >
                  <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
                    <path d="M12 3.2c-5 0-9 3.1-9 6.9 0 2.4 1.6 4.5 4.1 5.8l-.9 3.3c-.1.4.3.7.6.5l3.8-2.5c.5.1 1 .1 1.4.1 5 0 9-3.1 9-6.9s-4-7.2-9-7.2z" />
                  </svg>
                  {t.contact.kakaoOpen}
                  <svg
                    viewBox="0 0 24 24"
                    className="h-3 w-3 transition-transform duration-300 group-hover:translate-x-0.5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    aria-hidden="true"
                  >
                    <path d="M7 17L17 7M9 7h8v8" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </motion.a>

                {contactChannels.whatsappUrl ? (
                  <motion.a
                    href={contactChannels.whatsappUrl}
                    target="_blank"
                    rel="noreferrer"
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.97 }}
                    transition={{ type: 'spring', stiffness: 380, damping: 22 }}
                    className="group inline-flex items-center gap-2.5 rounded-full bg-[#25D366] px-5 py-2.5 text-[12px] font-semibold text-[#06341c] shadow-[0_14px_30px_-20px_rgba(0,0,0,0.55)] transition-all duration-300 hover:brightness-[1.03]"
                  >
                    <WhatsAppGlyph className="h-4 w-4" />
                    {t.contact.whatsapp}
                  </motion.a>
                ) : (
                  <span
                    aria-disabled="true"
                    title={t.contact.whatsappSoon}
                    className="inline-flex cursor-default items-center gap-2.5 rounded-full border border-midnight/15 bg-midnight/[0.03] px-5 py-2.5 text-[12px] font-medium text-midnight/40"
                  >
                    <WhatsAppGlyph className="h-4 w-4 opacity-60" />
                    {t.contact.whatsappSoon}
                  </span>
                )}
              </div>
              <p className="mt-2 text-[11px] leading-relaxed text-ink/45">{t.contact.channelsNote}</p>
            </div>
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
                  initial={{ opacity: 0, y: 10 }}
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
      </DepthLayer>
    </section>
  )
}
