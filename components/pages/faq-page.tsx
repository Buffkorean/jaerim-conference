'use client'

import { AnimatePresence, motion } from 'framer-motion'
import { useState } from 'react'
import { useLang, usePageCopy } from '@/components/lang-provider'
import { PageContact } from '@/components/page-contact'
import { PageHero } from '@/components/page-hero'
import { SiteShell } from '@/components/site-shell'
import { contactChannels } from '@/lib/site-config'
import { contactEmail } from '@/lib/data'
import { cn } from '@/components/ui'

function FaqPageBody() {
  const { t } = useLang()
  const copy = usePageCopy().faq
  const [open, setOpen] = useState<string | null>(copy.groups[0]?.items[0]?.q ?? null)

  return (
    <>
      <PageHero eyebrow={copy.eyebrow} title={copy.title} lede={copy.lede} />

      <section className="bg-paper text-ink">
        <div className="mx-auto max-w-[1440px] px-6 py-20 md:px-12 md:py-28">
          <div className="grid gap-14 lg:grid-cols-[minmax(0,0.62fr)_minmax(0,1.38fr)] lg:gap-24">
            <div className="lg:sticky lg:top-28 lg:self-start">
              <p className="label text-amber-deep">{t.archive2026.tabs.faq}</p>
              <ul className="mt-6 space-y-3">
                {copy.groups.map((group, index) => (
                  <li key={group.title}>
                    <a href={`#faq-${index + 1}`} className="flex items-baseline gap-3 transition-colors hover:text-ink">
                      <span className="label-sm tabular text-amber-deep/60">{String(index + 1).padStart(2, '0')}</span>
                      <span className="text-[0.95rem] text-ink/60">{group.title}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              {copy.groups.map((group, index) => (
                <div key={group.title} id={`faq-${index + 1}`} className="mb-12 scroll-mt-28 last:mb-0">
                  <h2 className="d-lg text-ink">{group.title}</h2>
                  <ul className="mt-5 border-t border-ink/15">
                    {group.items.map((item) => {
                      const isOpen = open === item.q
                      return (
                        <li key={item.q} className="border-b border-ink/15">
                          <button
                            type="button"
                            onClick={() => setOpen(isOpen ? null : item.q)}
                            aria-expanded={isOpen}
                            className="flex w-full items-start justify-between gap-6 py-5 text-left"
                          >
                            <span className={cn('body-copy text-[1rem] transition-colors', isOpen ? 'text-ink' : 'text-ink/75')}>{item.q}</span>
                            <span
                              aria-hidden="true"
                              className={cn('mt-1 shrink-0 text-amber-deep transition-transform duration-500', isOpen && 'rotate-45')}
                            >
                              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.3">
                                <path d="M12 5v14M5 12h14" strokeLinecap="round" />
                              </svg>
                            </span>
                          </button>
                          <AnimatePresence initial={false}>
                            {isOpen ? (
                              <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: 'auto', opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                                className="overflow-hidden"
                              >
                                <p className="body-copy max-w-[42rem] pb-6 pr-8 text-ink/60">{item.a}</p>
                              </motion.div>
                            ) : null}
                          </AnimatePresence>
                        </li>
                      )
                    })}
                  </ul>
                </div>
              ))}

              <div className="mt-12 border-t border-ink/15 pt-8">
                <p className="d-md text-ink">{copy.contactTitle}</p>
                <p className="body-copy mt-2 max-w-[30rem] text-ink/55">{copy.contactBody}</p>
                <div className="mt-6 flex flex-wrap items-center gap-x-8 gap-y-3">
                  <a
                    href={`mailto:${contactEmail}`}
                    className="group inline-flex items-center gap-3 rounded-full bg-ink px-6 py-3 text-[11px] font-medium uppercase tracking-[0.18em] text-paper transition-colors duration-500 hover:bg-amber hover:text-ink"
                  >
                    {copy.contactCta}
                    <svg viewBox="0 0 24 24" className="h-3 w-3 transition-transform duration-500 group-hover:translate-x-1" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
                      <path d="M4 12h15M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </a>
                  <a
                    href={contactChannels.kakaoOpenChatUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="bracket label-sm text-ink/55 transition-colors hover:text-amber-deep"
                  >
                    {copy.kakaoCta}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <PageContact title={t.contact.title} body={copy.contactBody} />
    </>
  )
}

/** The page: shell (provider, header, footer, quick-jump) around the body. */
export function FaqPage() {
  return (
    <SiteShell>
      <FaqPageBody />
    </SiteShell>
  )
}
