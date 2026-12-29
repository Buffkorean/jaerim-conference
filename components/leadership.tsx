'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import { leaders2027 } from '@/lib/leadership'
import { useLang } from './lang-provider'
import { IN_VIEW, SectionMark, BracketLink, cn, useReducedMotionSafe } from './ui'

export function Leadership({ onOpenCommittee, contactHref = '#contact' }: { onOpenCommittee: () => void; contactHref?: string }) {
  const { t, lang } = useLang()
  const reduced = useReducedMotionSafe()

  return (
    <section id="leadership" className="relative overflow-hidden bg-paper text-ink">
      <div className="mx-auto max-w-[1440px] px-6 py-24 md:px-12 md:py-36">
        <div className="grid gap-14 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-16">
          <div>
            <SectionMark index="03" label={t.leadership.eyebrow} tone="light" />
            <h2 className="d-xl mt-10 max-w-[10em] text-ink">
              {t.leadership.title.split(' ').slice(0, -1).join(' ')}{' '}
              <span className="serif-italic text-amber-deep">{t.leadership.title.split(' ').slice(-1)}</span>
            </h2>
            <p className="body-copy mt-8 max-w-[28rem] text-ink/60">{t.leadership.body}</p>

            <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
              <a
                href={contactHref}
                className="group inline-flex items-center gap-3 rounded-full bg-ink px-6 py-3 text-[11px] font-medium uppercase tracking-[0.18em] text-paper transition-colors duration-500 hover:bg-amber hover:text-ink"
              >
                {t.leadership.cta}
                <svg viewBox="0 0 24 24" className="h-3 w-3 transition-transform duration-500 group-hover:translate-x-1" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
                  <path d="M4 12h15M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
              <BracketLink tone="light" onClick={onOpenCommittee}>
                {t.leadership.past}
              </BracketLink>
            </div>

            <p className="body-copy mt-10 max-w-[24rem] text-[0.8125rem] text-ink/40">{t.leadership.note}</p>
          </div>

          <ul>
            {leaders2027.map((leader, index) => {
              const role = leader.role[lang]
              const filled = Boolean(leader.name)
              const status = filled ? (lang === 'ko' ? '확정' : 'CONFIRMED') : t.leadership.placeholder
              return (
                <motion.li
                  key={role}
                  initial={reduced ? false : { opacity: 0, y: 24, rotateX: 18, scale: 0.94 }}
                  whileInView={reduced ? undefined : { opacity: 1, y: 0, rotateX: 0, scale: 1 }}
                  viewport={IN_VIEW}
                  style={{ transformPerspective: 900, transformOrigin: '50% 100%' }}
                  transition={{ type: 'spring', stiffness: 120, damping: 22, mass: 0.7, delay: (index % 5) * 0.06 }}
                  className="group relative flex items-start gap-4 py-5 md:gap-5 md:py-6"
                >
                  <span className="label-sm tabular w-6 shrink-0 pt-2 text-amber-deep/70 transition-colors duration-500 group-hover:text-amber-deep md:pt-2.5">
                    {String(index + 1).padStart(2, '0')}
                  </span>

                  {leader.photo ? (
                    <span className="print frame-light relative block aspect-square w-14 shrink-0 overflow-hidden sm:w-16 md:w-[4.5rem]">
                      <Image
                        src={leader.photo}
                        alt={leader.name ?? role}
                        fill
                        sizes="(max-width: 640px) 56px, (max-width: 768px) 64px, 72px"
                        className="object-cover transition-transform duration-700 ease-silk group-hover:scale-[1.05]"
                      />
                    </span>
                  ) : (
                    <span aria-hidden="true" className="frame-light relative block aspect-square w-14 shrink-0 bg-paper-deep/50 sm:w-16 md:w-[4.5rem]" />
                  )}

                  <div className="min-w-0 flex-1 md:flex md:items-start md:justify-between md:gap-4">
                    <div className="min-w-0">
                      <span className="d-md block text-ink transition-transform duration-500 ease-silk group-hover:translate-x-1.5">
                        {role}
                      </span>
                      {filled ? (
                        <span className="label-sm mt-2 flex flex-wrap items-center gap-x-3 gap-y-1.5">
                          <span className="text-ink/55">
                            {leader.name}
                            {leader.affiliation ? ` · ${leader.affiliation[lang]}` : ''}
                          </span>
                          <span className="text-amber-deep md:hidden">{status}</span>
                        </span>
                      ) : (
                        <span className="label-sm mt-2 block text-ink/30 md:hidden">{status}</span>
                      )}
                    </div>
                    <span
                      className={cn(
                        'label-sm hidden shrink-0 text-right md:block',
                        filled ? 'text-amber-deep' : 'text-ink/30 transition-colors duration-500 group-hover:text-ink/50',
                      )}
                    >
                      {status}
                    </span>
                  </div>
                </motion.li>
              )
            })}
          </ul>
        </div>
      </div>
    </section>
  )
}
