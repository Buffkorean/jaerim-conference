'use client'

import { motion } from 'framer-motion'
import { leaders2027 } from '@/lib/leadership'
import { useLang } from './lang-provider'
import { SectionMark, ToneSeam, BracketLink, cn, useReducedMotionSafe } from './ui'

export function Leadership({ onOpenCommittee }: { onOpenCommittee: () => void }) {
  const { t, lang } = useLang()
  const reduced = useReducedMotionSafe()

  return (
    <section id="leadership" className="relative overflow-hidden bg-paper text-ink">
      <ToneSeam tone="light" />
      <div className="mx-auto max-w-[1440px] px-6 py-24 md:px-12 md:py-36">
        <div className="grid gap-14 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-24">
          <div>
            <SectionMark index="03" label={t.leadership.eyebrow} tone="light" />
            <h2 className="d-xl mt-10 max-w-[10em] text-ink">
              {t.leadership.title.split(' ').slice(0, -1).join(' ')}{' '}
              <span className="serif-italic text-amber-deep">{t.leadership.title.split(' ').slice(-1)}</span>
            </h2>
            <p className="body-copy mt-8 max-w-[28rem] text-ink/60">{t.leadership.body}</p>

            <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
              <a
                href="#contact"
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

          <motion.ul
            className="border-t border-ink/15"
            initial={reduced ? false : 'hidden'}
            whileInView={reduced ? undefined : 'show'}
            viewport={{ once: true, amount: 0.1 }}
            variants={{ hidden: {}, show: { transition: { staggerChildren: 0.055, delayChildren: 0.06 } } }}
          >
            {leaders2027.map((leader, index) => {
              const role = leader.role[lang]
              const filled = Boolean(leader.name)
              return (
                <motion.li
                  key={role}
                  variants={{
                    hidden: { opacity: 0, x: reduced ? 0 : 26 },
                    show: { opacity: 1, x: 0, transition: { type: 'spring', stiffness: 120, damping: 22, mass: 0.6 } },
                  }}
                  className="group relative flex items-baseline justify-between gap-6 border-b border-ink/15 py-5 md:py-6"
                >
                  <span className="flex items-baseline gap-4 md:gap-8">
                    <span className="label-sm tabular w-6 shrink-0 text-amber-deep/70 transition-colors duration-500 group-hover:text-amber-deep">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span>
                      <span className="d-md block text-ink transition-transform duration-500 ease-silk group-hover:translate-x-1.5">
                        {role}
                      </span>
                      {filled ? (
                        <span className="label-sm mt-1.5 block text-ink/50">
                          {leader.name}
                          {leader.affiliation ? ` · ${leader.affiliation[lang]}` : ''}
                        </span>
                      ) : null}
                    </span>
                  </span>
                  <span
                    className={cn(
                      'label-sm shrink-0 text-right',
                      filled ? 'text-amber-deep' : 'text-ink/30 transition-colors duration-500 group-hover:text-ink/50',
                    )}
                  >
                    {filled ? (lang === 'ko' ? '확정' : 'CONFIRMED') : t.leadership.placeholder}
                  </span>
                </motion.li>
              )
            })}
          </motion.ul>
        </div>
      </div>
    </section>
  )
}
