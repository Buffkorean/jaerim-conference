'use client'

import { AnimatePresence, motion } from 'framer-motion'
import Link from 'next/link'
import { useState } from 'react'
import { useLang, usePageCopy } from './lang-provider'
import { cn, out5, useReducedMotionSafe } from './ui'

type Problem = 'email' | 'consent' | 'generic' | null

/**
 * "Notify me when registration opens."
 *
 * The consent line is not decoration: the button does nothing until it is
 * ticked, and the same rule is enforced again in `/api/notify`. On success the
 * form is replaced by a receipt — the address, the receipt number and the
 * single promise that was made — rather than a toast that disappears.
 */
export function NotifyForm() {
  const copy = usePageCopy().register
  const { t } = useLang()
  const reduced = useReducedMotionSafe()

  const [email, setEmail] = useState('')
  const [consent, setConsent] = useState(false)
  const [honeypot, setHoneypot] = useState('')
  const [problem, setProblem] = useState<Problem>(null)
  const [state, setState] = useState<'idle' | 'sending' | 'done'>('idle')
  const [receipt, setReceipt] = useState<string | null>(null)
  const [sentTo, setSentTo] = useState('')

  const submit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) {
      setProblem('email')
      return
    }
    if (!consent) {
      setProblem('consent')
      return
    }

    setProblem(null)
    setState('sending')
    try {
      const response = await fetch('/api/notify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email.trim(), consent, company: honeypot }),
      })
      const data = (await response.json().catch(() => ({}))) as { ok?: boolean; receipt?: string }
      if (!response.ok || !data.ok) {
        setProblem('generic')
        setState('idle')
        return
      }
      setReceipt(data.receipt ?? null)
      setSentTo(email.trim())
      setState('done')
    } catch {
      setProblem('generic')
      setState('idle')
    }
  }

  const reset = () => {
    setState('idle')
    setProblem(null)
    setReceipt(null)
    setConsent(false)
    setEmail('')
  }

  const message =
    problem === 'email' ? copy.errorEmail : problem === 'consent' ? copy.errorConsent : problem === 'generic' ? copy.errorGeneric : null

  return (
    <div className="relative border border-paper/15 bg-ink p-6 text-paper md:p-9">
      <p className="label text-amber">{t.nav.cta}</p>
      <h2 className="d-lg mt-4 max-w-[14em]">{copy.formTitle}</h2>
      <p className="body-copy mt-3 max-w-[26rem] text-paper/50">{copy.formBody}</p>

      <AnimatePresence mode="wait" initial={false}>
        {state === 'done' ? (
          <motion.div
            key="receipt"
            initial={reduced ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease: out5 }}
            role="status"
            aria-live="polite"
            className="mt-8 border-l border-amber/60 pl-5"
          >
            <p className="d-md text-paper">
              <span className="serif-italic text-amber">{copy.successTitle}</span>
            </p>
            <p className="body-copy mt-3 max-w-[26rem] text-paper/65">
              {copy.successBody.split('{email}').map((part, index, all) => (
                <span key={index}>
                  {part}
                  {index < all.length - 1 ? <strong className="font-medium text-paper">{sentTo}</strong> : null}
                </span>
              ))}
            </p>
            {receipt ? (
              <p className="label-sm mt-5 text-paper/35">
                {copy.receiptLabel} <span className="tabular text-amber">{receipt}</span>
              </p>
            ) : null}
            <p className="body-copy mt-2 max-w-[26rem] text-[0.8rem] text-paper/35">{copy.successNote}</p>
            <button type="button" onClick={reset} className="label-sm bracket mt-6 text-paper/55 transition-colors hover:text-paper">
              {copy.again}
            </button>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            noValidate
            onSubmit={submit}
            initial={false}
            exit={{ opacity: 0 }}
            className="mt-8"
          >
            <label className="block">
              <span className="label-sm block text-paper/40">{copy.emailLabel}</span>
              <input
                type="email"
                inputMode="email"
                autoComplete="email"
                value={email}
                onChange={(event) => {
                  setEmail(event.target.value)
                  if (problem === 'email') setProblem(null)
                }}
                placeholder={copy.emailPlaceholder}
                aria-invalid={problem === 'email' ? true : undefined}
                aria-describedby={problem ? 'notify-problem' : undefined}
                className="mt-2 w-full border-0 border-b border-paper/25 bg-transparent px-0 py-3 text-[1.05rem] text-paper outline-none transition-colors placeholder:text-paper/25 focus:border-amber"
              />
            </label>

            {/* bots fill this; people never see it */}
            <label className="sr-only" aria-hidden="true">
              Company
              <input type="text" tabIndex={-1} autoComplete="off" value={honeypot} onChange={(event) => setHoneypot(event.target.value)} />
            </label>

            <label className="mt-6 flex cursor-pointer items-start gap-3">
              <input
                type="checkbox"
                checked={consent}
                onChange={(event) => {
                  setConsent(event.target.checked)
                  if (problem === 'consent') setProblem(null)
                }}
                aria-invalid={problem === 'consent' ? true : undefined}
                aria-describedby={problem ? 'notify-problem' : undefined}
                className="mt-[3px] h-3.5 w-3.5 shrink-0 appearance-none border border-paper/40 bg-transparent transition-colors checked:border-amber checked:bg-amber focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-amber"
              />
              <span className="text-[0.82rem] leading-relaxed text-paper/55">
                {copy.consentPrefix}{' '}
                <Link href="/privacy" className="text-amber/90 underline decoration-amber/40 underline-offset-4 hover:text-amber">
                  {copy.consentLink}
                </Link>
                {copy.consentSuffix}
              </span>
            </label>

            <p className={cn('body-copy mt-4 text-[0.78rem] text-paper/30', message && 'hidden')}>{copy.privacyNote}</p>

            <div className="mt-6 flex flex-wrap items-center gap-4">
              <button
                type="submit"
                disabled={state === 'sending'}
                className="group inline-flex items-center gap-3 rounded-full bg-amber px-6 py-3 text-[11px] font-medium uppercase tracking-[0.18em] text-ink transition-colors duration-500 hover:bg-paper disabled:cursor-wait disabled:opacity-70"
              >
                {state === 'sending' ? copy.submitting : copy.submit}
                <svg
                  viewBox="0 0 24 24"
                  className={cn('h-3 w-3 transition-transform duration-500', state === 'sending' ? 'animate-pulse' : 'group-hover:translate-x-1')}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  aria-hidden="true"
                >
                  <path d="M4 12h15M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
            </div>

            <AnimatePresence>
              {message ? (
                <motion.p
                  id="notify-problem"
                  role="alert"
                  initial={reduced ? false : { opacity: 0, y: -4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="mt-4 text-[0.82rem] text-[#E7B37A]"
                >
                  {message}
                </motion.p>
              ) : null}
            </AnimatePresence>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  )
}
