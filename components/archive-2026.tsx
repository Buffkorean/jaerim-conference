'use client'

import { AnimatePresence, motion } from 'framer-motion'
import Image from 'next/image'
import { useEffect, useRef, useState as useReactState } from 'react'
import { committee, faq2026, pricing2026, registerForm2026, schedule2026, speakers, translators, youtube2026 } from '@/lib/data'
import { useLang } from './lang-provider'
import { cn, silk } from './ui'

export type Archive2026Tab = 'overview' | 'schedule' | 'venue' | 'speakers' | 'committee' | 'pricing' | 'faq'
type Tab = Archive2026Tab

const ORDER: Tab[] = ['overview', 'schedule', 'venue', 'speakers', 'committee', 'pricing', 'faq']

export function Archive2026({
  open,
  tab,
  onTabChange,
  onClose,
}: {
  open: boolean
  tab: Tab
  onTabChange: (tab: Tab) => void
  onClose: () => void
}) {
  const { t, lang } = useLang()
  const [openDay, setOpenDay] = useReactState(0)
  const [openFaq, setOpenFaq] = useReactState<number | null>(0)

  const closeRef = useRef(onClose)
  closeRef.current = onClose

  useEffect(() => {
    if (!open) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.stopPropagation()
        closeRef.current()
      }
    }
    document.addEventListener('keydown', onKey, true)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey, true)
      document.body.style.overflow = ''
    }
  }, [open])

  const a = t.archive2026
  const days = schedule2026[lang]
  const faq = faq2026[lang]
  const pricing = pricing2026[lang]

  if (!open) return null

  return (
    <>
          <motion.div
            className="fixed inset-0 z-[85] bg-midnight-deep/80 backdrop-blur-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.35 }}
            onClick={onClose}
            aria-hidden="true"
          />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={a.title}
            initial={{ opacity: 0, y: 40, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.5, ease: silk }}
            className="fixed inset-x-0 bottom-0 top-6 z-[86] mx-auto flex w-[min(1120px,94vw)] flex-col overflow-hidden rounded-t-lg border border-white/15 bg-ivory text-ink shadow-[0_60px_140px_-40px_rgba(0,0,0,0.8)] md:top-10 md:bottom-10 md:rounded-sm"
          >
            {/* header */}
            <div className="relative shrink-0 overflow-hidden bg-midnight px-5 py-6 text-ivory md:px-9 md:py-7">
              <div className="pointer-events-none absolute -right-16 -top-24 h-64 w-64 rounded-full bg-gold/15 blur-3xl" />
              <div className="relative flex items-start justify-between gap-4">
                <div>
                  <p className="text-[9px] uppercase tracking-[0.3em] text-gold-pale/70">{a.eyebrow}</p>
                  <h2 className="mt-2 font-display text-3xl font-light md:text-4xl">{a.title}</h2>
                  <p className="mt-2 max-w-2xl text-xs leading-relaxed text-ivory/55">{a.subtitle}</p>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/10 ring-1 ring-white/20 transition-colors hover:bg-white/20"
                  aria-label={t.nav.close}
                >
                  <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.6">
                    <path d="M5 5l14 14M19 5L5 19" strokeLinecap="round" />
                  </svg>
                </button>
              </div>

              <div className="no-scrollbar relative mt-5 flex gap-1 overflow-x-auto">
                {ORDER.map((key) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => onTabChange(key)}
                    aria-pressed={tab === key}
                    className={cn(
                      'relative shrink-0 rounded-full px-3.5 py-1.5 text-[10px] uppercase tracking-[0.16em] transition-colors',
                      tab === key ? 'text-midnight' : 'text-ivory/55 hover:text-ivory',
                    )}
                  >
                    {tab === key ? (
                      <motion.span layoutId="archive-tab" className="absolute inset-0 rounded-full bg-gold-pale" transition={{ type: 'spring', stiffness: 320, damping: 30 }} />
                    ) : null}
                    <span className="relative z-10">{a.tabs[key]}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* body */}
            <div className="thin-scroll flex-1 overflow-y-auto px-5 py-7 md:px-9 md:py-9">
              <AnimatePresence mode="wait">
                <motion.div
                  key={tab}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.35 }}
                >
                  {tab === 'overview' ? (
                    <div className="grid gap-8 md:grid-cols-[minmax(0,1fr)_300px]">
                      <div className="space-y-4 text-sm leading-relaxed text-ink/70">
                        <p className="font-display text-2xl font-light text-midnight">“Anchor in Time”</p>
                        <p>{a.theme.p1}</p>
                        <p>{a.theme.p2}</p>
                        <p className="text-midnight">{a.theme.p3}</p>
                        <ul className="space-y-2 border-l border-gold/40 pl-4 text-sm text-ink/60">
                          {a.theme.bullets.map((item) => (
                            <li key={item}>{item}</li>
                          ))}
                        </ul>
                        <p className="text-midnight">{a.theme.p4}</p>
                        <p>{a.theme.p5}</p>
                      </div>
                      <div className="space-y-3">
                        <a
                          href={`https://www.youtube.com/watch?v=${youtube2026}`}
                          target="_blank"
                          rel="noreferrer"
                          className="group relative block overflow-hidden rounded-sm bg-midnight-deep"
                        >
                          <Image
                            src={`https://i.ytimg.com/vi/${youtube2026}/hqdefault.jpg`}
                            alt={a.video}
                            width={480}
                            height={360}
                            className="h-auto w-full opacity-85 transition-opacity duration-500 group-hover:opacity-100"
                            unoptimized
                          />
                          <span className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-gradient-to-t from-midnight/80 to-transparent">
                            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-ivory/90 text-midnight">
                              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor"><path d="M8 5v14l11-7z" /></svg>
                            </span>
                            <span className="px-3 text-center text-[10px] uppercase tracking-[0.18em] text-ivory/80">{a.video}</span>
                          </span>
                        </a>
                        <a
                          href={registerForm2026}
                          target="_blank"
                          rel="noreferrer"
                          className="flex items-center justify-between rounded-sm border border-midnight/10 px-4 py-3 text-[10px] uppercase tracking-[0.16em] text-midnight/50 transition-colors hover:border-gold/40 hover:text-midnight"
                        >
                          {a.registerFormLink}
                          <span className="text-[9px] text-midnight/30">{a.registrationClosed}</span>
                        </a>
                      </div>
                    </div>
                  ) : null}

                  {tab === 'schedule' ? (
                    <div>
                      <p className="mb-5 text-xs text-ink/50">{a.scheduleNote}</p>
                      <div className="divide-y divide-midnight/10 border-y border-midnight/10">
                        {days.map((day, index) => {
                          const isOpen = openDay === index
                          return (
                            <div key={day.date}>
                              <button
                                type="button"
                                onClick={() => setOpenDay(isOpen ? -1 : index)}
                                aria-expanded={isOpen}
                                className="flex w-full items-center justify-between py-4 text-left"
                              >
                                <span className="flex items-baseline gap-3">
                                  <span className="font-display text-2xl font-light text-midnight">{day.day}</span>
                                  <span className="text-[10px] uppercase tracking-[0.22em] text-gold-dark/70">{day.date}</span>
                                </span>
                                <span className={cn('text-[10px] uppercase tracking-[0.18em] text-midnight/35 transition-transform duration-500', isOpen && 'rotate-180')}>
                                  <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M6 9l6 6 6-6" strokeLinecap="round" strokeLinejoin="round" /></svg>
                                </span>
                              </button>
                              <div className="grid transition-[grid-template-rows] duration-500 ease-silk" style={{ gridTemplateRows: isOpen ? '1fr' : '0fr' }}>
                                <div className="overflow-hidden">
                                  <ul className="space-y-1 pb-5">
                                    {day.events.map((event) => (
                                      <li key={`${event.time}-${event.label}`} className="flex gap-4 border-l border-gold/25 py-1 pl-4 text-sm">
                                        <span className="w-20 shrink-0 tabular-nums text-[11px] uppercase tracking-[0.12em] text-gold-dark/80">{event.time}</span>
                                        <span className="text-ink/70">{event.label}</span>
                                      </li>
                                    ))}
                                  </ul>
                                </div>
                              </div>
                            </div>
                          )
                        })}
                      </div>
                    </div>
                  ) : null}

                  {tab === 'venue' ? (
                    <div className="grid gap-8 md:grid-cols-2">
                      <div className="space-y-5 text-sm text-ink/70">
                        <div>
                          <p className="font-display text-2xl font-light text-midnight">{a.venue.name}</p>
                          <p className="mt-1 text-xs text-ink/55">{a.venue.address}</p>
                        </div>
                        <dl className="space-y-2 text-xs">
                          {[
                            [a.venue.hallsLabel, a.venue.halls],
                            [a.venue.datesLabel, a.venue.dates],
                            [a.venue.subwayLabel, a.venue.subway],
                            [a.venue.outdoorLabel, a.venue.outdoor],
                          ].map(([label, value]) => (
                            <div key={label} className="flex justify-between gap-4 border-b border-midnight/10 pb-2">
                              <dt className="text-midnight/40">{label}</dt>
                              <dd className="text-right text-ink/70">{value}</dd>
                            </div>
                          ))}
                        </dl>
                        <div className="flex gap-2">
                          <a href="https://naver.me/xq3aw2n7" target="_blank" rel="noreferrer" className="rounded-full border border-midnight/15 px-4 py-2 text-[10px] uppercase tracking-[0.16em] text-midnight/60 transition-colors hover:border-gold/50 hover:text-midnight">
                            {a.venue.maps}
                          </a>
                          <a href="https://maps.google.com/?q=Sahmyook+University+Seoul" target="_blank" rel="noreferrer" className="rounded-full border border-midnight/15 px-4 py-2 text-[10px] uppercase tracking-[0.16em] text-midnight/60 transition-colors hover:border-gold/50 hover:text-midnight">
                            {a.venue.googleMaps}
                          </a>
                        </div>
                        <div className="rounded-sm bg-ivory-warm/70 p-4">
                          <p className="text-[10px] uppercase tracking-[0.2em] text-midnight/45">{a.venue.lodgingTitle}</p>
                          <p className="mt-2 text-xs leading-relaxed text-ink/60">{a.venue.lodgingBody}</p>
                          <ul className="mt-2 space-y-1 text-xs text-ink/55">
                            <li>{a.venue.hotel1}</li>
                            <li>{a.venue.hotel2}</li>
                          </ul>
                        </div>
                      </div>
                      <div className="space-y-5 text-sm text-ink/70">
                        <div>
                          <p className="text-[10px] uppercase tracking-[0.2em] text-midnight/45">{a.venue.diningTitle}</p>
                          <p className="mt-2 text-xs leading-relaxed text-ink/60">{a.venue.diningBody}</p>
                        </div>
                        <div>
                          <p className="text-[10px] uppercase tracking-[0.2em] text-midnight/45">{a.venue.includedTitle}</p>
                          <ul className="mt-2 space-y-1 text-xs text-ink/60">
                            {a.venue.included.map((item) => (
                              <li key={item} className="flex items-center gap-2">
                                <span className="h-1 w-1 rounded-full bg-gold" />
                                {item}
                              </li>
                            ))}
                          </ul>
                          <p className="mt-2 text-[11px] text-ink/45">{a.venue.includedNote}</p>
                        </div>
                        <div>
                          <p className="text-[10px] uppercase tracking-[0.2em] text-midnight/45">{a.venue.hoursTitle}</p>
                          <div className="mt-2 space-y-1 text-xs">
                            {a.venue.hours.map(([meal, time]) => (
                              <div key={meal} className="flex justify-between border-b border-midnight/10 pb-1">
                                <span className="text-ink/55">{meal}</span>
                                <span className="tabular-nums text-midnight/70">{time}</span>
                              </div>
                            ))}
                          </div>
                          <p className="mt-2 text-[11px] text-ink/45">{a.venue.hoursNote}</p>
                        </div>
                        <div className="flex gap-4 text-xs">
                          {a.venue.floors.map(([label, value]) => (
                            <div key={label} className="flex-1 rounded-sm border border-midnight/10 p-3">
                              <p className="text-[9px] uppercase tracking-[0.18em] text-midnight/40">{label}</p>
                              <p className="mt-1 text-ink/70">{value}</p>
                            </div>
                          ))}
                        </div>
                        <a href="https://www.syu.ac.kr/dorm/community/cafeteria/" target="_blank" rel="noreferrer" className="inline-block text-[10px] uppercase tracking-[0.16em] text-gold-dark underline-offset-4 hover:underline">
                          {a.venue.menu}
                        </a>
                      </div>
                    </div>
                  ) : null}

                  {tab === 'speakers' ? (
                    <div className="grid gap-4 sm:grid-cols-2">
                      {speakers.map((speaker) => (
                        <article key={speaker.name} className="rounded-sm border border-midnight/10 bg-ivory-paper/70 p-4">
                          <div className="flex items-center gap-3">
                            <div className="relative h-14 w-14 overflow-hidden rounded-full bg-midnight/10">
                              <Image src={speaker.photo} alt={speaker.name} fill sizes="56px" className="object-cover" style={{ objectPosition: '50% 22%' }} />
                            </div>
                            <div>
                              <p className="text-[9px] uppercase tracking-[0.2em] text-gold-dark/70">{speaker.origin}</p>
                              <h3 className="font-display text-xl font-light text-midnight">{speaker.name}</h3>
                              <p className="text-[11px] text-ink/50">{speaker.title}</p>
                            </div>
                          </div>
                          {speaker.topic ? (
                            <p className="mt-3 font-display text-sm italic text-midnight/80">“{speaker.topic}”</p>
                          ) : null}
                          <p className="mt-2 text-xs leading-relaxed text-ink/60">{speaker.bio}</p>
                          {speaker.sessions && speaker.sessions.length ? (
                            <ul className="mt-3 flex flex-wrap gap-1.5">
                              {speaker.sessions.map((session) => (
                                <li key={session} className="rounded-full border border-midnight/10 px-2 py-1 text-[9px] text-ink/50">
                                  {session}
                                </li>
                              ))}
                            </ul>
                          ) : null}
                        </article>
                      ))}
                    </div>
                  ) : null}

                  {tab === 'committee' ? (
                    <div className="space-y-8">
                      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                        {committee.map((person) => (
                          <article key={person.name} className="flex items-center gap-3 rounded-sm border border-midnight/10 p-3">
                            <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-full bg-midnight/10">
                              {person.photo ? (
                                <Image src={person.photo} alt={person.name} fill sizes="64px" className="object-cover" style={{ objectPosition: '50% 25%' }} />
                              ) : (
                                <span className="flex h-full w-full items-center justify-center font-display text-lg text-midnight/40">{person.initials}</span>
                              )}
                            </div>
                            <div>
                              <p className="text-[9px] uppercase tracking-[0.18em] text-gold-dark/70">{person.role}</p>
                              <p className="font-display text-lg text-midnight">{person.name}</p>
                              {person.affiliation ? <p className="text-[11px] text-ink/50">{person.affiliation}</p> : null}
                            </div>
                          </article>
                        ))}
                      </div>
                      <div>
                        <p className="eyebrow mb-3 text-gold-dark/70">{lang === 'ko' ? '통역' : 'Translators'}</p>
                        <div className="flex flex-wrap gap-2">
                          {translators.map((person) => (
                            <div key={person.name} className="flex items-center gap-2 rounded-full border border-midnight/10 py-1 pl-1 pr-3">
                              <div className="relative h-7 w-7 overflow-hidden rounded-full bg-midnight/10">
                                <Image src={person.photo} alt="" fill sizes="28px" className="object-cover" />
                              </div>
                              <span className="text-xs text-ink/70">{person.name}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  ) : null}

                  {tab === 'pricing' ? (
                    <div className="max-w-xl">
                      <p className="mb-5 text-xs leading-relaxed text-ink/55">{a.pricingNote}</p>
                      <div className="divide-y divide-midnight/10 border-y border-midnight/10">
                        <div className="flex justify-between py-2 text-[10px] uppercase tracking-[0.18em] text-midnight/40">
                          <span>{a.pricingHeader[0]}</span>
                          <span>{a.pricingHeader[1]}</span>
                        </div>
                        {pricing.map((tier) => (
                          <div key={tier.period} className="flex items-baseline justify-between py-3">
                            <span className="flex items-baseline gap-2">
                              <span className="text-sm text-ink/70">{tier.period}</span>
                              {tier.note ? <span className="rounded-full bg-gold/10 px-2 py-0.5 text-[9px] uppercase tracking-[0.14em] text-gold-dark/80">{tier.note}</span> : null}
                            </span>
                            <span className="font-display text-lg text-midnight tabular-nums">
                              {tier.price}
                              <span className="ml-1 text-[10px] uppercase tracking-[0.14em] text-midnight/40">won</span>
                            </span>
                          </div>
                        ))}
                      </div>
                      <div className="mt-5 rounded-sm bg-ivory-warm/70 p-4">
                        <p className="text-[10px] uppercase tracking-[0.18em] text-midnight/45">{a.postConference.title}</p>
                        <p className="mt-2 text-xs leading-relaxed text-ink/60">{a.postConference.body}</p>
                      </div>
                      <p className="mt-5 text-[11px] uppercase tracking-[0.18em] text-midnight/35">{a.registrationClosed}</p>
                    </div>
                  ) : null}

                  {tab === 'faq' ? (
                    <div className="max-w-2xl divide-y divide-midnight/10 border-y border-midnight/10">
                      {faq.map((item, index) => {
                        const isOpen = openFaq === index
                        return (
                          <div key={item.q}>
                            <button
                              type="button"
                              onClick={() => setOpenFaq(isOpen ? null : index)}
                              aria-expanded={isOpen}
                              className="flex w-full items-center justify-between gap-4 py-4 text-left"
                            >
                              <span className="text-sm text-midnight">{item.q}</span>
                              <span className={cn('shrink-0 text-midnight/35 transition-transform duration-500', isOpen && 'rotate-45')}>
                                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.5">
                                  <path d="M12 5v14M5 12h14" strokeLinecap="round" />
                                </svg>
                              </span>
                            </button>
                            <div className="grid transition-[grid-template-rows] duration-500 ease-silk" style={{ gridTemplateRows: isOpen ? '1fr' : '0fr' }}>
                              <div className="overflow-hidden">
                                <p className="pb-4 pr-8 text-sm leading-relaxed text-ink/60">{item.a}</p>
                              </div>
                            </div>
                          </div>
                        )
                      })}
                    </div>
                  ) : null}
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>
    </>
  )
}
