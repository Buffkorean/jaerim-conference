import { leaders2027 } from '@/lib/leadership'
import { useLang } from './lang-provider'
import { cn, Reveal, silk, useReducedMotionSafe, DepthLayer } from './ui'
import { motion } from 'framer-motion'

export function Leadership({ onOpenCommittee }: { onOpenCommittee: () => void }) {
  const { t, lang } = useLang()
  const reduced = useReducedMotionSafe()

  return (
    <section id="leadership" className="relative overflow-hidden bg-ivory-warm py-12 md:py-16">
      <div className="pointer-events-none absolute inset-0 opacity-60">
        <div className="absolute right-0 top-0 h-full w-1/2 bg-[radial-gradient(80%_60%_at_100%_0%,rgba(196,143,45,0.12),transparent_70%)]" />
      </div>
      <DepthLayer className="relative">
      <div className="relative mx-auto grid max-w-[1240px] gap-10 px-5 md:px-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-14">
        <div>
          <Reveal>
            <p className="eyebrow mb-4 text-gold-dark/80">{t.leadership.eyebrow}</p>
          </Reveal>
          <Reveal delay={0.06}>
            <h2 className="font-display display-lg font-light text-midnight">{t.leadership.title}</h2>
          </Reveal>
          <Reveal delay={0.12}>
            <div className="my-6 h-px w-16 bg-gold/60" />
          </Reveal>
          <Reveal delay={0.16}>
            <p className="max-w-md text-sm leading-relaxed text-ink/65 md:text-base">{t.leadership.body}</p>
          </Reveal>
          <Reveal delay={0.24}>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#contact"
                className="group inline-flex items-center gap-2 rounded-full bg-midnight px-5 py-2.5 text-[11px] uppercase tracking-[0.18em] text-ivory transition-colors hover:bg-midnight-soft"
              >
                {t.leadership.cta}
                <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" strokeWidth="1.6">
                  <path d="M5 12h14M13 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
              <button
                type="button"
                onClick={onOpenCommittee}
                className="group inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.18em] text-midnight/60 transition-colors hover:text-midnight"
              >
                {t.leadership.past}
                <span className="h-px w-6 bg-gold/60 transition-all group-hover:w-9" />
              </button>
            </div>
          </Reveal>
          <Reveal delay={0.3}>
            <p className="mt-8 max-w-sm text-xs leading-relaxed text-ink/45">{t.leadership.note}</p>
          </Reveal>
        </div>

        <ul className="divide-y divide-midnight/10 border-y border-midnight/10">
          {leaders2027.map((leader, index) => {
            const role = leader.role[lang]
            const filled = Boolean(leader.name)
            return (
              <motion.li
                key={role}
                initial={reduced ? false : { opacity: 0, x: 30 }}
                whileInView={reduced ? undefined : { opacity: 1, x: 0 }}
                whileHover={reduced ? undefined : { x: 8 }}
                whileTap={reduced ? undefined : { scale: 0.99 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ type: 'spring', stiffness: 190, damping: 20, mass: 0.5, delay: index * 0.05 }}
                className="group relative flex items-center justify-between gap-4 py-4"
              >
                <span className="pointer-events-none absolute inset-y-0 left-0 w-0 bg-gold/[0.06] transition-all duration-500 group-hover:w-full" />
                <span className="relative flex items-center gap-4">
                  <span className="font-display text-xs text-gold-dark/50">{String(index + 1).padStart(2, '0')}</span>
                  <span>
                    <span className="block font-display text-lg font-light text-midnight md:text-xl">{role}</span>
                    {filled ? (
                      <span className="mt-0.5 block text-xs text-ink/50">
                        {leader.name}
                        {leader.affiliation ? ` · ${leader.affiliation[lang]}` : ''}
                      </span>
                    ) : null}
                  </span>
                </span>
                <span
                  className={cn(
                    'relative shrink-0 rounded-full border px-3 py-1 text-[9px] uppercase tracking-[0.2em] transition-colors duration-500',
                    filled
                      ? 'border-gold/40 bg-gold/10 text-gold-dark'
                      : 'border-dashed border-midnight/20 text-midnight/35 group-hover:border-gold/40 group-hover:text-gold-dark/70',
                  )}
                >
                  {filled ? (lang === 'ko' ? '확정' : 'Confirmed') : t.leadership.placeholder}
                </span>
              </motion.li>
            )
          })}
        </ul>
      </div>
      </DepthLayer>
    </section>
  )
}
