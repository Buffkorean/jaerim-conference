'use client'

import { AnimatePresence, motion } from 'framer-motion'
import { useState } from 'react'
import { contactEmail } from '@/lib/data'
import { contactChannels } from '@/lib/site-config'
import { useLang } from './lang-provider'
import { SectionMark, cn, useReducedMotionSafe } from './ui'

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
    'w-full border-0 border-b border-ink/25 bg-transparent px-0 py-3 text-[1rem] text-ink outline-none transition-colors placeholder:text-ink/25 focus:border-amber-deep'

  return (
    <section id="contact" className="relative overflow-hidden bg-paper text-ink">
      <div className="mx-auto max-w-[1440px] px-6 py-24 md:px-12 md:py-36">
        <SectionMark index="08" label={t.contact.eyebrow} tone="light" />

        <div className="mt-10 grid gap-14 md:mt-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-24">
          <div>
            <h2 className="d-xl max-w-[10em] text-ink">
              {t.contact.title.split(' ').slice(0, -1).join(' ')}{' '}
              <span className="serif-italic text-amber-deep">{t.contact.title.split(' ').slice(-1)}</span>
            </h2>
            <p className="lede mt-8 max-w-[26rem] text-ink/55">{t.contact.desc}</p>

            <div className="mt-10">
              <p className="label-sm text-ink/35">{t.contact.channelsLabel}</p>
              <div className="mt-4 flex flex-wrap items-center gap-3">
                <a
                  href={contactChannels.kakaoOpenChatUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="group inline-flex items-center gap-3 rounded-full bg-ink px-5 py-3 text-[11px] font-medium uppercase tracking-[0.16em] text-paper transition-colors duration-500 hover:bg-amber hover:text-ink"
                >
                  <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="currentColor" aria-hidden="true">
                    <path d="M12 3.2c-5 0-9 3.1-9 6.9 0 2.4 1.6 4.5 4.1 5.8l-.9 3.3c-.1.4.3.7.6.5l3.8-2.5c.5.1 1 .1 1.4.1 5 0 9-3.1 9-6.9s-4-7.2-9-7.2z" />
                  </svg>
                  {t.contact.kakaoOpen}
                  <svg viewBox="0 0 24 24" className="h-3 w-3 transition-transform duration-500 group-hover:translate-x-0.5" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
                    <path d="M7 17L17 7M9 7h8v8" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </a>

                {contactChannels.whatsappUrl ? (
                  <a
                    href={contactChannels.whatsappUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2.5 rounded-full border border-ink/25 px-5 py-3 text-[11px] font-medium uppercase tracking-[0.16em] text-ink/70 transition-colors hover:border-ink/60"
                  >
                    <WhatsAppGlyph className="h-3.5 w-3.5" />
                    {t.contact.whatsapp}
                  </a>
                ) : (
                  <span
                    aria-disabled="true"
                    title={t.contact.whatsappSoon}
                    className="inline-flex cursor-default items-center gap-2.5 rounded-full border border-dashed border-ink/20 px-5 py-3 text-[11px] font-medium uppercase tracking-[0.16em] text-ink/30"
                  >
                    <WhatsAppGlyph className="h-3.5 w-3.5 opacity-60" />
                    {t.contact.whatsappSoon}
                  </span>
                )}
              </div>
              <p className="body-copy mt-3 max-w-[24rem] text-[0.8rem] text-ink/40">{t.contact.channelsNote}</p>
            </div>

            <dl className="mt-12 border-t border-ink/15">
              {[
                { label: t.contact.emailCard, value: contactEmail, href: `mailto:${contactEmail}` },
                { label: t.contact.dateCard, value: t.contact.dateCardValue },
                { label: t.contact.placeCard, value: t.contact.placeCardValue },
              ].map((item) => (
                <div key={item.label} className="flex items-baseline justify-between gap-6 border-b border-ink/15 py-4">
                  <dt className="label-sm text-ink/35">{item.label}</dt>
                  {item.href ? (
                    <dd>
                      <a href={item.href} className="text-[0.95rem] text-ink underline-offset-4 transition-colors hover:text-amber-deep hover:underline">
                        {item.value}
                      </a>
                    </dd>
                  ) : (
                    <dd className="text-[0.95rem] text-ink/80">{item.value}</dd>
                  )}
                </div>
              ))}
            </dl>
          </div>

          <form onSubmit={onSubmit} className="relative">
            <div className="grid gap-8 sm:grid-cols-2">
              <label className="block">
                <span className="label-sm block text-ink/40">{t.contact.nameLabel}</span>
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
                <span className="label-sm block text-ink/40">{t.contact.emailLabel}</span>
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
            <label className="mt-8 block">
              <span className="label-sm block text-ink/40">{t.contact.messageLabel}</span>
              <textarea
                required
                rows={4}
                value={form.message}
                onChange={(event) => setForm((prev) => ({ ...prev, message: event.target.value }))}
                placeholder={t.contact.messagePlaceholder}
                className={cn(field, 'resize-none')}
              />
            </label>

            <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
              <button
                type="submit"
                className="group inline-flex items-center gap-3 rounded-full bg-amber px-6 py-3 text-[11px] font-medium uppercase tracking-[0.18em] text-ink transition-colors duration-500 hover:bg-ink hover:text-paper"
              >
                {t.contact.send}
                <svg viewBox="0 0 24 24" className="h-3 w-3 transition-transform duration-500 group-hover:translate-x-1" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
                  <path d="M4 12h15M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
            </div>

            <AnimatePresence>
              {sent ? (
                <motion.div
                  initial={reduced ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.5 }}
                  className="mt-6 border-l border-amber-deep/60 pl-4"
                  role="status"
                >
                  <p className="text-[0.95rem] font-medium text-ink">{t.contact.sentTitle}</p>
                  <p className="body-copy mt-1 text-[0.85rem] text-ink/50">{t.contact.sentDesc}</p>
                </motion.div>
              ) : null}
            </AnimatePresence>
          </form>
        </div>
      </div>
    </section>
  )
}
