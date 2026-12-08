'use client'

import { motion } from 'framer-motion'
import { conference } from '@/lib/site-config'
import { useLang } from './lang-provider'
import { cn, useReducedMotionSafe } from './ui'

/**
 * The one registration button on the page.
 *
 * Until `conference.registrationUrl` is filled in, it is honestly labelled as
 * opening soon and sends people to the contact form (where the office can take
 * their details). Set the URL and the same button becomes a live link.
 */
export function RegisterCta({
  className,
  size = 'md',
}: {
  className?: string
  size?: 'md' | 'lg'
}) {
  const { t } = useLang()
  const reduced = useReducedMotionSafe()
  const open = Boolean(conference.registrationUrl)

  const shell = cn(
    'sheen group relative inline-flex items-center gap-2.5 overflow-hidden rounded-full font-medium uppercase tracking-[0.18em] transition-colors duration-300',
    size === 'lg' ? 'px-7 py-3.5 text-[12px]' : 'px-6 py-3 text-[11px]',
    open
      ? 'bg-gold-pale text-midnight shadow-[0_18px_40px_-22px_rgba(232,193,112,0.9)] hover:bg-ivory'
      : 'bg-gold-pale text-midnight shadow-[0_18px_40px_-22px_rgba(232,193,112,0.9)] hover:bg-ivory',
    className,
  )

  const arrow = (
    <svg
      viewBox="0 0 24 24"
      className="relative z-10 h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      aria-hidden="true"
    >
      <path d="M5 12h14M13 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )

  if (open) {
    return (
      <motion.a
        href={conference.registrationUrl}
        target="_blank"
        rel="noreferrer"
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.96 }}
        transition={{ type: 'spring', stiffness: 340, damping: 20 }}
        className={shell}
        aria-label={t.register.ariaOpen}
      >
        <span className="relative z-10">{t.register.open}</span>
        {arrow}
      </motion.a>
    )
  }

  return (
    <motion.a
      href="#contact"
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.96 }}
      transition={{ type: 'spring', stiffness: 340, damping: 20 }}
      className={shell}
      aria-label={t.register.ariaSoon}
    >
      <motion.span
        aria-hidden="true"
        className="relative z-10 h-1.5 w-1.5 shrink-0 rounded-full bg-midnight"
        animate={reduced ? undefined : { opacity: [1, 0.25, 1], scale: [1, 1.4, 1] }}
        transition={{ duration: 2.1, repeat: Infinity, ease: 'easeInOut' }}
      />
      <span className="relative z-10">{t.register.label}</span>
      <span className="relative z-10 rounded-full bg-midnight/15 px-2 py-0.5 text-[9px] normal-case tracking-[0.14em] text-midnight/65">
        {t.register.comingSoon}
      </span>
      {arrow}
    </motion.a>
  )
}
