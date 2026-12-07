'use client'

import { AnimatePresence, motion } from 'framer-motion'
import { useState } from 'react'
import { bank, wire } from '@/lib/data'
import { useLang } from './lang-provider'
import { cn, Reveal, silk, useReducedMotionSafe } from './ui'

export function Support() {
  const { t, lang } = useLang()
  const reduced = useReducedMotionSafe()
  const [amount, setAmount] = useState<number | null>(null)
  const [copied, setCopied] = useState(false)
  const [wireOpen, setWireOpen] = useState(false)

  const copy = async () => {
    const text = bank.account
    try {
      await navigator.clipboard.writeText(text)
    } catch {
      const area = document.createElement('textarea')
      area.value = text
      area.style.position = 'fixed'
      area.style.opacity = '0'
      document.body.appendChild(area)
      area.select()
      try {
        document.execCommand('copy')
      } catch {
        /* ignore */
      }
      document.body.removeChild(area)
    }
    setCopied(true)
    window.setTimeout(() => setCopied(false), 2400)
  }

  const formatAmount = (value: number) => value.toLocaleString(lang === 'ko' ? 'ko-KR' : 'en-US')

  return (
    <section id="support" className="relative overflow-hidden bg-ivory-warm py-20 md:py-28">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-0 h-px w-2/3 -translate-x-1/2 bg-gradient-to-r from-transparent via-gold/40 to-transparent" />
        <div className="absolute -left-32 bottom-0 h-[420px] w-[420px] rounded-full bg-gold/[0.08] blur-[110px]" />
      </div>

      <div className="relative mx-auto grid max-w-[1240px] gap-10 px-5 md:px-8 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:gap-16 [&>*]:min-w-0">
        <div>
          <Reveal>
            <p className="eyebrow mb-4 text-gold-dark/80">{t.support.eyebrow}</p>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="font-display display-lg font-light text-midnight">{t.support.title}</h2>
          </Reveal>
          <Reveal delay={0.12}>
            <div className="my-6 h-px w-16 bg-gold/60" />
          </Reveal>
          <Reveal delay={0.16}>
            <p className="max-w-md text-sm leading-relaxed text-ink/65 md:text-base">{t.support.desc}</p>
          </Reveal>

          <Reveal delay={0.22}>
            <p className="mt-9 text-[10px] uppercase tracking-[0.24em] text-midnight/40">{t.support.amountsLabel}</p>
          </Reveal>
          <div className="mt-4 flex flex-wrap gap-2">
            {t.support.amounts.map((value, index) => {
              const active = amount === value
              return (
                <motion.button
                  key={value}
                  type="button"
                  onClick={() => setAmount(active ? null : value)}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.12 }}
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.93 }}
                  transition={{ type: 'spring', stiffness: 380, damping: 22, delay: reduced ? 0 : index * 0.03 }}
                  aria-pressed={active}
                  className={cn(
                    'relative overflow-hidden rounded-full border px-4 py-2 text-sm transition-colors duration-300',
                    active
                      ? 'border-transparent text-ivory'
                      : 'border-midnight/15 text-midnight/70 hover:border-gold/50 hover:text-midnight',
                  )}
                >
                  {active ? (
                    <motion.span
                      layoutId="amount-pill"
                      className="absolute inset-0 bg-midnight shadow-[0_10px_26px_-12px_rgba(11,30,54,0.8)]"
                      transition={{ type: 'spring', stiffness: 380, damping: 28 }}
                    />
                  ) : null}
                  <span className="relative z-10 tabular-nums">
                    {formatAmount(value)}
                    <span className={cn('ml-1 text-[10px] uppercase tracking-[0.16em]', active ? 'text-ivory/60' : 'text-midnight/40')}>
                      {t.support.amtSuffix}
                    </span>
                  </span>
                </motion.button>
              )
            })}
            <span className="flex items-center px-2 text-xs text-ink/45">{t.support.anyAmount}</span>
          </div>
        </div>

        {/* account card with a rotating gold ring */}
        <Reveal delay={0.1} className="relative min-w-0">
          <div className="gold-ring rounded-sm p-[2px] shadow-[0_50px_100px_-50px_rgba(8,22,38,0.7)] ring-1 ring-gold/25">
            <div className="relative overflow-hidden rounded-[1px] bg-midnight p-7 text-ivory md:p-9">
              <div className="pointer-events-none absolute -right-16 -top-20 h-64 w-64 rounded-full bg-gold/15 blur-3xl" />
              <div className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-gold/50 to-transparent" />

              <div className="relative flex items-center justify-between">
                <p className="text-[10px] uppercase tracking-[0.28em] text-ivory/45">{t.support.accountLabel}</p>
                <span className="flex items-center gap-2 text-[10px] uppercase tracking-[0.2em] text-gold-pale/70">
                  <motion.span
                    className="h-1.5 w-1.5 rounded-full bg-gold-pale"
                    animate={{ opacity: [1, 0.3, 1], scale: [1, 1.4, 1] }}
                    transition={{ duration: 2.4, repeat: reduced ? 0 : Infinity, ease: 'easeInOut' }}
                  />
                  {lang === 'ko' ? '월 정기' : 'Monthly'}
                </span>
              </div>

              <dl className="relative mt-6 space-y-4">
                <div className="flex items-baseline justify-between gap-4 border-b border-white/10 pb-3">
                  <dt className="text-[10px] uppercase tracking-[0.2em] text-ivory/40">{t.support.bankLabel}</dt>
                  <dd className="font-display text-lg text-ivory/90">{bank.bank}</dd>
                </div>
                <div className="flex items-baseline justify-between gap-4 border-b border-white/10 pb-3">
                  <dt className="text-[10px] uppercase tracking-[0.2em] text-ivory/40">{t.support.holderLabel}</dt>
                  <dd className="font-display text-lg text-ivory/90">{bank.holder}</dd>
                </div>
              </dl>

              <div className="relative mt-6">
                <p className="text-[10px] uppercase tracking-[0.2em] text-ivory/40">{t.support.numberLabel}</p>
                <p className="mt-2 break-all font-body text-[1.35rem] font-light tracking-[0.06em] text-gold-pale tabular-nums sm:text-2xl md:text-[2rem]">
                  {bank.account.replace(/(\d{4})(?=\d)/g, '$1 ')}
                </p>
                <AnimatePresence>
                  {amount ? (
                    <motion.p
                      key={amount}
                      initial={{ opacity: 0, y: -6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      className="mt-2 text-xs text-ivory/50"
                    >
                      {formatAmount(amount)}
                      {t.support.amtSuffix} · {lang === 'ko' ? '매월' : 'per month'}
                    </motion.p>
                  ) : null}
                </AnimatePresence>
              </div>

              <div className="relative mt-6">
                <AnimatePresence>
                  {copied ? (
                    <motion.span
                      key="burst"
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 z-20"
                      initial={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                    >
                      {Array.from({ length: 18 }).map((_, i) => {
                        const angle = (i / 18) * Math.PI * 2
                        return (
                          <motion.span
                            key={i}
                            className={cn(
                              'absolute left-1/2 top-1/2 rounded-full',
                              i % 3 === 0 ? 'h-1.5 w-1.5 bg-gold' : 'h-2 w-2 bg-gold-pale',
                            )}
                            initial={{ x: -4, y: -4, opacity: 1, scale: 1 }}
                            animate={{
                              x: Math.cos(angle) * (74 + (i % 4) * 10),
                              y: Math.sin(angle) * 44 - 6,
                              opacity: 0,
                              scale: 0.2,
                            }}
                            transition={{ duration: 1, ease: 'easeOut', delay: i * 0.01 }}
                          />
                        )
                      })}
                      <motion.span
                        className="absolute left-1/2 top-1/2 h-12 w-12 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-gold-pale"
                        initial={{ scale: 0.3, opacity: 0.9 }}
                        animate={{ scale: 2.8, opacity: 0 }}
                        transition={{ duration: 0.85, ease: 'easeOut' }}
                      />
                    </motion.span>
                  ) : null}
                </AnimatePresence>
                <motion.button
                  type="button"
                  onClick={copy}
                  whileTap={{ scale: 0.97 }}
                  transition={{ type: 'spring', stiffness: 420, damping: 22 }}
                  className={cn(
                    'relative flex w-full items-center justify-center gap-2 overflow-hidden rounded-full px-5 py-3 text-[11px] uppercase tracking-[0.2em] transition-colors duration-300',
                    copied
                      ? 'bg-midnight text-gold-pale shadow-[0_14px_34px_-18px_rgba(11,30,54,0.8)]'
                      : 'sheen bg-gold-pale text-midnight hover:bg-ivory',
                  )}
                  aria-live="polite"
                >
                  <AnimatePresence mode="wait" initial={false}>
                    {copied ? (
                      <motion.span
                        key="done"
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        transition={{ duration: 0.3 }}
                        className="relative z-10 flex items-center gap-2"
                      >
                        <motion.svg
                          viewBox="0 0 24 24"
                          className="h-4 w-4"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          initial={{ scale: 0.4, rotate: -30 }}
                          animate={{ scale: 1, rotate: 0 }}
                          transition={{ type: 'spring', stiffness: 420, damping: 16 }}
                        >
                          <path d="M4 12.5l5 5L20 6.5" strokeLinecap="round" strokeLinejoin="round" />
                        </motion.svg>
                        {t.support.copied}
                      </motion.span>
                    ) : (
                      <motion.span
                        key="copy"
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        transition={{ duration: 0.3 }}
                        className="relative z-10 flex items-center gap-2"
                      >
                        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.6">
                          <rect x="9" y="9" width="11" height="11" rx="1.5" />
                          <path d="M5 15V5.5A1.5 1.5 0 016.5 4H15" strokeLinecap="round" />
                        </svg>
                        {t.support.copy}
                      </motion.span>
                    )}
                  </AnimatePresence>
                </motion.button>
              </div>

              <p className="relative mt-4 text-[11px] leading-relaxed text-ivory/40">{t.support.note}</p>

              <div className="relative mt-6 border-t border-white/10 pt-4">
                <button
                  type="button"
                  onClick={() => setWireOpen((prev) => !prev)}
                  aria-expanded={wireOpen}
                  className="flex w-full items-center justify-between text-left text-[10px] uppercase tracking-[0.2em] text-ivory/50 transition-colors hover:text-ivory"
                >
                  {wireOpen ? t.support.wireClose : t.support.wireOpen}
                  <motion.svg
                    viewBox="0 0 24 24"
                    className="h-3.5 w-3.5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    aria-hidden="true"
                    animate={{ rotate: wireOpen ? 180 : 0 }}
                    transition={{ duration: 0.45, ease: silk }}
                  >
                    <path d="M6 9l6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
                  </motion.svg>
                </button>
                <div
                  className="grid transition-[grid-template-rows] duration-500 ease-silk"
                  style={{ gridTemplateRows: wireOpen ? '1fr' : '0fr' }}
                >
                  <div className="overflow-hidden">
                    <motion.dl
                      className="mt-4 space-y-2 text-xs"
                      animate={wireOpen ? { opacity: 1 } : { opacity: 0 }}
                      transition={{ duration: 0.4 }}
                    >
                      {[
                        [t.support.wire.holder, wire.holder],
                        [t.support.wire.bank, wire.bank],
                        [t.support.wire.account, wire.account],
                        [t.support.wire.swift, wire.swift],
                        [t.support.wire.branch, wire.branchAddress],
                        [t.support.wire.city, wire.city],
                        [t.support.wire.email, wire.email],
                      ].map(([label, value]) => (
                        <div key={label} className="flex items-baseline justify-between gap-4 border-b border-white/[0.06] pb-1.5">
                          <dt className="text-ivory/35">{label}</dt>
                          <dd className="text-right text-ivory/75">{value}</dd>
                        </div>
                      ))}
                    </motion.dl>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
