'use client'

import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { useLang } from './lang-provider'
import { countdownTarget } from '@/lib/site-config'
import { cn, useReducedMotionSafe } from './ui'

const TARGET = countdownTarget

type Parts = { days: number; hours: number; minutes: number; seconds: number }

function diff(): Parts {
  const delta = TARGET - Date.now()
  if (delta <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0 }
  const seconds = Math.floor(delta / 1000)
  return {
    days: Math.floor(seconds / 86400),
    hours: Math.floor((seconds % 86400) / 3600),
    minutes: Math.floor((seconds % 3600) / 60),
    seconds: seconds % 60,
  }
}

function Digit({ value }: { value: string }) {
  return (
    <span className="relative inline-block h-[1em] w-[0.92em] overflow-hidden text-center align-top sm:w-[1.06em]">
      <AnimatePresence initial={false} mode="popLayout">
        <motion.span
          key={value}
          initial={{ y: '70%', opacity: 0, filter: 'blur(5px)' }}
          animate={{ y: '0%', opacity: 1, filter: 'blur(0px)' }}
          exit={{ y: '-70%', opacity: 0, filter: 'blur(5px)' }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-x-0 top-0 block tabular-nums"
        >
          {value}
        </motion.span>
      </AnimatePresence>
    </span>
  )
}

export function Countdown({ tone = 'dark', compact = false }: { tone?: 'dark' | 'light'; compact?: boolean }) {
  const { t } = useLang()
  const [parts, setParts] = useState<Parts | null>(null)
  const reduced = useReducedMotionSafe()

  useEffect(() => {
    setParts(diff())
    const id = window.setInterval(() => setParts(diff()), 1000)
    return () => window.clearInterval(id)
  }, [])

  const units: { key: keyof Parts; label: string; pad: number }[] = [
    { key: 'days', label: t.countdown.days, pad: 3 },
    { key: 'hours', label: t.countdown.hours, pad: 2 },
    { key: 'minutes', label: t.countdown.minutes, pad: 2 },
    { key: 'seconds', label: t.countdown.seconds, pad: 2 },
  ]

  const dark = tone === 'dark'
  const reached = parts !== null && parts.days === 0 && parts.hours === 0 && parts.minutes === 0 && parts.seconds === 0

  return (
    <div
      className={cn(
        'inline-flex max-w-full flex-nowrap items-stretch gap-0.5 whitespace-nowrap rounded-2xl p-1 sm:gap-1.5 sm:p-1.5',
        dark ? 'glass-dark' : 'glass',
        compact ? 'text-lg' : '',
      )}
      role="timer"
      aria-live="off"
      aria-label={reached ? t.countdown.reached : t.countdown.title}
    >
      {reached ? (
        <span className={cn('px-4 py-2 text-sm', dark ? 'text-gold-pale' : 'text-midnight')}>
          {t.countdown.reached}
        </span>
      ) : (
        units.map((unit, index) => (
          <div key={unit.key} className="flex items-center">
            {index > 0 ? (
              <span className={cn('px-0.5 pt-1 text-lg', dark ? 'text-gold/50' : 'text-midnight/25')} aria-hidden="true">
                :
              </span>
            ) : null}
            <div className="flex flex-col items-center px-1 py-1 sm:px-2">
              <span
                className={cn(
                  'font-display font-light leading-none',
                  compact ? 'text-xl sm:text-2xl' : 'text-2xl sm:text-3xl md:text-4xl',
                  dark ? 'text-ivory' : 'text-midnight',
                )}
              >
                {parts
                  ? String(unit.key === 'days' ? parts.days : parts[unit.key]).padStart(unit.pad, '0').split('').map((digit, i) => (
                      <Digit key={`${unit.key}-${i}`} value={digit} />
                    ))
                  : String(0).padStart(unit.pad, '0')}
              </span>
              <span
                className={cn(
                  'mt-1.5 text-[8px] font-medium uppercase tracking-[0.22em]',
                  dark ? 'text-ivory/45' : 'text-midnight/45',
                )}
              >
                {unit.label}
              </span>
            </div>
          </div>
        ))
      )}
    </div>
  )
}
