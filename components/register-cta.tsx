'use client'

import { motion } from 'framer-motion'
import { conference } from '@/lib/site-config'
import { useLang } from './lang-provider'
import { cn, useReducedMotionSafe } from './ui'

/**
 * The one filled button on the page.
 *
 * Until `conference.registrationUrl` is filled in it is honestly labelled
 * "coming soon" and sends people to the contact form. Set the URL and the same
 * button becomes a live registration link.
 */
export function RegisterCta({ className, size = 'md' }: { className?: string; size?: 'md' | 'lg' }) {
  const { t } = useLang()
  const reduced = useReducedMotionSafe()
  const open = Boolean(conference.registrationUrl)

  const cls = cn(
    'group inline-flex items-center gap-3 rounded-full bg-amber text-ink transition-colors duration-500 hover:bg-paper',
    size === 'lg' ? 'px-7 py-3.5' : 'px-6 py-3',
    className,
  )

  const body = (
    <>
      <span className="text-[11px] font-medium uppercase tracking-[0.18em]">{open ? t.register.open : t.register.label}</span>
      {open ? null : (
        <span className="text-[10px] uppercase tracking-[0.14em] text-ink/55">{t.register.comingSoon}</span>
      )}
      <svg
        viewBox="0 0 24 24"
        className="h-3 w-3 transition-transform duration-500 group-hover:translate-x-1"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        aria-hidden="true"
      >
        <path d="M4 12h15M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </>
  )

  return (
    <motion.a
      href={open ? conference.registrationUrl : '#contact'}
      {...(open ? { target: '_blank', rel: 'noreferrer' } : {})}
      whileHover={reduced ? undefined : { y: -2 }}
      whileTap={reduced ? undefined : { scale: 0.985 }}
      transition={{ type: 'spring', stiffness: 320, damping: 24 }}
      className={cls}
      aria-label={open ? t.register.ariaOpen : t.register.ariaSoon}
    >
      {body}
    </motion.a>
  )
}
