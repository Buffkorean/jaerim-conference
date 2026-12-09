'use client'

import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import { bank, wire } from '@/lib/data'
import { donationLinks } from '@/lib/site-config'
import { useLang } from './lang-provider'
import { SectionMark, ToneSeam, cn, useReducedMotionSafe } from './ui'

/** KakaoBank prints its 13-digit account as 4-2-7. */
function formatAccount(value: string) {
  const digits = value.replace(/\D/g, '')
  if (digits.length === 13) return `${digits.slice(0, 4)}-${digits.slice(4, 6)}-${digits.slice(6)}`
  return digits.replace(/(\d{4})(?=\d)/g, '$1 ')
}

export function Support() {
  const { t, lang } = useLang()
  const reduced = useReducedMotionSafe()
  const [amount, setAmount] = useState<number | null>(null)
  const [copied, setCopied] = useState(false)
  const [wireOpen, setWireOpen] = useState(false)
  const [guideOpen, setGuideOpen] = useState(false)
  const [payNotice, setPayNotice] = useState<string | null>(null)
  const accountRef = useRef<HTMLSpanElement>(null)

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

  /** KakaoPay / Toss: open the link when configured, otherwise copy + highlight. */
  const pay = (url: string, label: string) => {
    if (url) {
      window.open(url, '_blank', 'noopener,noreferrer')
      return
    }
    void copy()
    accountRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' })
    setPayNotice(`${label} — ${t.support.paySoon}`)
    window.setTimeout(() => setPayNotice(null), 3600)
  }

  const formatAmount = (value: number) => value.toLocaleString(lang === 'ko' ? 'ko-KR' : 'en-US')

  // a notice written in one language should not survive a switch
  useEffect(() => {
    setPayNotice(null)
    setCopied(false)
  }, [lang])
  const highlight = copied || Boolean(payNotice)

  return (
    <section id="support" className="relative overflow-hidden bg-ink text-paper">
      <ToneSeam />
      <div className="mx-auto max-w-[1440px] px-6 py-24 md:px-12 md:py-36">
        <SectionMark index="06" label={t.support.eyebrow} />

        <div className="mt-10 grid gap-14 md:mt-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.92fr)] lg:gap-24">
          <div>
            <h2 className="d-xl max-w-[11em] text-paper">
              {t.support.title.split(' ').slice(0, -1).join(' ')}{' '}
              <span className="serif-italic text-amber">{t.support.title.split(' ').slice(-1)}</span>
            </h2>
            <p className="lede mt-8 max-w-[30rem] text-paper/55">{t.support.desc}</p>

            <p className="label-sm mt-12 text-paper/35">{t.support.amountsLabel}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {t.support.amounts.map((value) => {
                const active = amount === value
                return (
                  <button
                    key={value}
                    type="button"
                    onClick={() => setAmount(active ? null : value)}
                    aria-pressed={active}
                    className={cn(
                      'border px-4 py-2.5 text-[0.9rem] tabular transition-colors duration-300',
                      active
                        ? 'border-amber bg-amber text-ink'
                        : 'border-paper/20 text-paper/65 hover:border-paper/50 hover:text-paper',
                    )}
                  >
                    {formatAmount(value)}
                    <span className={cn('ml-1.5 text-[9px] uppercase tracking-[0.14em]', active ? 'text-ink/50' : 'text-paper/30')}>
                      {t.support.amtSuffix}
                    </span>
                  </button>
                )
              })}
              <span className="flex items-center px-1 text-[0.85rem] text-paper/35">{t.support.anyAmount}</span>
            </div>

            {/* auto-transfer guide */}
            <div className="mt-10 border-t border-paper/15">
              <button
                type="button"
                onClick={() => setGuideOpen((prev) => !prev)}
                aria-expanded={guideOpen}
                aria-controls="auto-transfer-guide"
                className="flex w-full items-center justify-between gap-4 py-4 text-left"
              >
                <span className="label text-paper/60 transition-colors hover:text-paper">
                  {guideOpen ? t.support.autoGuideClose : t.support.autoGuideOpen}
                </span>
                <span className={cn('text-amber transition-transform duration-500', guideOpen && 'rotate-45')} aria-hidden="true">
                  <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.3">
                    <path d="M12 5v14M5 12h14" strokeLinecap="round" />
                  </svg>
                </span>
              </button>
              <div
                id="auto-transfer-guide"
                className={cn('grid transition-[grid-template-rows] duration-700 ease-silk', guideOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]')}
              >
                <div className={cn('overflow-hidden', !guideOpen && 'invisible')} aria-hidden={!guideOpen}>
                  <ol className="grid gap-6 pb-6 pt-2 sm:grid-cols-3">
                    {t.support.autoSteps.map((step, index) => (
                      <li key={step.title}>
                        <span className="label-sm tabular block text-amber/70">{String(index + 1).padStart(2, '0')}</span>
                        <span className="mt-3 block text-[0.95rem] font-medium text-paper">{step.title}</span>
                        <span className="body-copy mt-1.5 block text-[0.85rem] text-paper/45">{step.body}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              </div>
            </div>
          </div>

          {/* ---------------------------------------------------- account */}
          <div className="relative border border-paper/15 p-6 md:p-10">
            <div className="flex items-baseline justify-between gap-4">
              <p className="label-sm text-paper/40">{t.support.accountLabel}</p>
              <span className="label-sm flex items-center gap-2 text-amber/80">
                <span className="block h-1 w-1 rounded-full bg-amber" aria-hidden="true" />
                {lang === 'ko' ? '월 정기' : 'MONTHLY'}
              </span>
            </div>

            <dl className="mt-6">
              <div className="flex items-baseline justify-between gap-4 border-b border-paper/12 pb-2.5">
                <dt className="label-sm text-paper/35">{t.support.bankLabel}</dt>
                <dd className="text-[0.95rem] text-paper/85">{bank.bank}</dd>
              </div>
              <div className="mt-2.5 flex items-baseline justify-between gap-4 border-b border-paper/12 pb-2.5">
                <dt className="label-sm text-paper/35">{t.support.holderLabel}</dt>
                <dd className="text-[0.95rem] text-paper/85">{bank.holder}</dd>
              </div>
            </dl>

            <p className="label-sm mt-7 text-paper/35">{t.support.numberLabel}</p>
            <motion.div
              animate={reduced ? undefined : highlight ? { opacity: [1, 0.55, 1] } : { opacity: 1 }}
              transition={{ duration: 0.7 }}
              className={cn('mt-2 transition-colors duration-500', highlight && 'text-amber')}
            >
              <span ref={accountRef} className="block break-all text-[1.45rem] font-medium tabular leading-none tracking-[0.02em] sm:text-[1.85rem] md:text-[2.1rem]">
                {formatAccount(bank.account)}
              </span>
            </motion.div>

            <AnimatePresence>
              {amount ? (
                <motion.p
                  key={amount}
                  initial={{ opacity: 0, y: -4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="label-sm mt-3 text-paper/45"
                >
                  {formatAmount(amount)}
                  {t.support.amtSuffix} · {lang === 'ko' ? '매월' : 'PER MONTH'}
                </motion.p>
              ) : null}
            </AnimatePresence>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={copy}
                aria-live="polite"
                className="inline-flex items-center gap-2.5 rounded-full bg-amber px-6 py-3 text-[11px] font-medium uppercase tracking-[0.18em] text-ink transition-colors duration-500 hover:bg-paper"
              >
                {copied ? (
                  <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                    <path d="M4 12.5l5 5L20 6.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                ) : (
                  <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
                    <rect x="9" y="9" width="11" height="11" rx="1" />
                    <path d="M5 15V5.5A1.5 1.5 0 016.5 4H15" strokeLinecap="round" />
                  </svg>
                )}
                {copied ? t.support.copied : t.support.copy}
              </button>
            </div>

            <div className="mt-6 flex flex-wrap gap-2">
              {[
                { key: 'kakao', label: t.support.payKakao, url: donationLinks.kakaoPayUrl, dot: '#FEE500' },
                { key: 'toss', label: t.support.payToss, url: donationLinks.tossPayUrl, dot: '#0064FF' },
              ].map((channel) =>
                channel.url ? (
                  <a
                    key={channel.key}
                    href={channel.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2.5 border border-paper/20 px-4 py-2.5 text-[11px] uppercase tracking-[0.16em] text-paper/70 transition-colors hover:border-paper/50 hover:text-paper"
                  >
                    <span className="block h-1.5 w-1.5 rounded-full" style={{ background: channel.dot }} aria-hidden="true" />
                    {channel.label}
                  </a>
                ) : (
                  <button
                    key={channel.key}
                    type="button"
                    onClick={() => pay('', channel.label)}
                    aria-label={`${channel.label} — ${t.support.paySoon}`}
                    className="inline-flex items-center gap-2.5 border border-paper/20 px-4 py-2.5 text-[11px] uppercase tracking-[0.16em] text-paper/70 transition-colors hover:border-paper/50 hover:text-paper"
                  >
                    <span className="block h-1.5 w-1.5 rounded-full" style={{ background: channel.dot }} aria-hidden="true" />
                    {channel.label}
                  </button>
                ),
              )}
            </div>

            <AnimatePresence>
              {payNotice ? (
                <motion.p
                  initial={{ opacity: 0, y: -4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  role="status"
                  className="label-sm mt-3 text-amber/90"
                >
                  {payNotice}
                </motion.p>
              ) : (
                <p className="body-copy mt-3 text-[0.8rem] leading-relaxed text-paper/35">{t.support.payHint}</p>
              )}
            </AnimatePresence>

            <p className="body-copy mt-6 border-t border-paper/12 pt-4 text-[0.8rem] text-paper/35">{t.support.note}</p>

            <div className="mt-4">
              <button
                type="button"
                onClick={() => setWireOpen((prev) => !prev)}
                aria-expanded={wireOpen}
                className="flex w-full items-center justify-between gap-4 text-left"
              >
                <span className="label-sm text-paper/40 transition-colors hover:text-paper/70">
                  {wireOpen ? t.support.wireClose : t.support.wireOpen}
                </span>
                <span className={cn('text-paper/40 transition-transform duration-500', wireOpen && 'rotate-180')} aria-hidden="true">
                  <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="1.3">
                    <path d="M6 9l6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
              </button>
              <div
                className={cn('grid transition-[grid-template-rows] duration-700 ease-silk', wireOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]')}
              >
                <div className="overflow-hidden">
                  <dl className="mt-4 space-y-2">
                    {[
                      [t.support.wire.holder, wire.holder],
                      [t.support.wire.bank, wire.bank],
                      [t.support.wire.account, wire.account],
                      [t.support.wire.swift, wire.swift],
                      [t.support.wire.branch, wire.branchAddress],
                      [t.support.wire.city, wire.city],
                      [t.support.wire.email, wire.email],
                    ].map(([label, value]) => (
                      <div key={label} className="flex items-baseline justify-between gap-4 border-b border-paper/10 pb-1.5">
                        <dt className="label-sm text-paper/30">{label}</dt>
                        <dd className="text-right text-[0.8rem] text-paper/65">{value}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
