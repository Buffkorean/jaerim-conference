'use client'

import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { useLang } from './lang-provider'
import { countdownTarget } from '@/lib/site-config'
import { cn, out5, useReducedMotionSafe } from './ui'

const TARGET = countdownTarget

type Parts = { days: number; hours: number; minutes: number; seconds: number }

function diff(): Parts {
  if (TARGET === null) return { days: 0, hours: 0, minutes: 0, seconds: 0 }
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

function Digit({ value, reduced }: { value: string; reduced: boolean }) {
  return (
    <span className="relative inline-block h-[1em] w-[0.62em] overflow-hidden text-center align-top">
      {reduced ? (
        <span className="absolute inset-x-0 top-0 block tabular">{value}</span>
      ) : (
        <motion.span
          key={value}
          initial={{ y: '45%', opacity: 0 }}
          animate={{ y: '0%', opacity: 1 }}
          transition={{ duration: 0.45, ease: out5 }}
          className="absolute inset-x-0 top-0 block tabular"
        >
          {value}
        </motion.span>
      )}
    </span>
  )
}

export function Countdown({ tone = 'dark', compact = false }: { tone?: 'dark' | 'light'; compact?: boolean }) {
  const { t } = useLang()
  const [parts, setParts] = useState<Parts | null>(null)
  const reduced = useReducedMotionSafe()
  const dark = tone === 'dark'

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

  const reached = parts !== null && parts.days === 0 && parts.hours === 0 && parts.minutes === 0 && parts.seconds === 0

  // No fixed date yet: say so, instead of counting down to a day that may move.
  if (TARGET === null) {
    return (
      <div className="inline-block">
        <p className={cn('label-sm mb-2', dark ? 'text-paper/35' : 'text-ink/35')}>{t.countdown.eyebrow}</p>
        <p className={cn('label text-amber', compact ? 'text-[11px]' : 'text-[12px]')}>{t.countdown.tba}</p>
      </div>
    )
  }

  return (
    <div className="inline-block">
      <p className={cn('label-sm mb-2', dark ? 'text-paper/35' : 'text-ink/35')}>{t.countdown.eyebrow}</p>
      <div
        role="timer"
        aria-live="off"
        aria-label={reached ? t.countdown.reached : t.countdown.title}
        className={cn('flex items-start', dark ? 'text-paper' : 'text-ink')}
      >
        {reached ? (
          <span className="label-sm py-2 text-amber">{t.countdown.reached}</span>
        ) : (
          units.map((unit, index) => (
            <div
              key={unit.key}
              className={cn(
                'flex flex-col px-3 first:pl-0 sm:px-4',
                index > 0 && (dark ? 'border-l border-paper/12' : 'border-l border-ink/12'),
              )}
            >
              <span
                className={cn(
                  'tabular font-medium leading-none',
                  compact ? 'text-[1.35rem]' : 'text-[1.6rem] sm:text-[2.1rem]',
                )}
                style={{ letterSpacing: '0.01em' }}
              >
                {parts
                  ? String(unit.key === 'days' ? parts.days : parts[unit.key])
                      .padStart(unit.pad, '0')
                      .split('')
                      .map((digit, i) => <Digit key={`${unit.key}-${i}`} value={digit} reduced={reduced} />)
                  : String(0).padStart(unit.pad, '0')}
              </span>
              <span className={cn('label-sm mt-1.5', dark ? 'text-paper/35' : 'text-ink/35')}>{unit.label}</span>
            </div>
          ))
        )}
      </div>
    </div>
  )
}
