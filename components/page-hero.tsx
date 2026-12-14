'use client'

import { motion } from 'framer-motion'
import { useLang } from './lang-provider'
import { cn, out5, useReducedMotionSafe } from './ui'

type Meta = { label: string; value: string }

/**
 * The opening band of a standalone page: same ink ground as the hero, one
 * eyebrow, the page's own headline with its last word in the amber serif, a
 * lede, and a row of plain facts. No film, no photograph — a page, not a stage.
 */
export function PageHero({
  eyebrow,
  title,
  lede,
  meta,
  note,
  tone = 'dark',
}: {
  eyebrow: string
  title: string
  lede?: string
  meta?: Meta[]
  note?: string
  tone?: 'dark' | 'light'
}) {
  const reduced = useReducedMotionSafe()
  const { lang } = useLang()
  const dark = tone === 'dark'
  const words = title.split(' ')
  const last = words.length > 1 ? words[words.length - 1] : ''
  const head = words.length > 1 ? words.slice(0, -1).join(' ') : ''

  return (
    <header
      className={cn(
        'relative overflow-hidden pb-14 pt-[calc(env(safe-area-inset-top)+104px)] md:pb-20 md:pt-[150px]',
        dark ? 'bg-ink text-paper' : 'bg-paper text-ink',
      )}
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-12">
        <motion.div
          initial={reduced ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: out5 }}
          className="flex items-center gap-4"
        >
          <span aria-hidden="true" className={cn('block h-px w-10', dark ? 'bg-amber' : 'bg-amber-deep')} />
          <p className={cn('label', dark ? 'text-amber' : 'text-amber-deep')}>{eyebrow}</p>
        </motion.div>

        <div className="mt-7 grid gap-8 md:mt-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.75fr)] lg:items-end lg:gap-20">
          <h1 className={cn('d-xl max-w-[16em]', dark ? 'text-paper' : 'text-ink')}>
            {head ? `${head} ` : ''}
            {last ? (
              <span className={cn('serif-italic', dark ? 'text-amber' : 'text-amber-deep')}>{last}</span>
            ) : (
              title
            )}
          </h1>
          {lede ? (
            <p className={cn('lede max-w-[30rem]', dark ? 'text-paper/55' : 'text-ink/55')}>
              {lede}
              {note ? <span className={cn('mt-4 block text-[0.8rem]', dark ? 'text-paper/35' : 'text-ink/40')}>{note}</span> : null}
            </p>
          ) : null}
        </div>

        {meta?.length ? (
          <dl className="mt-12 grid grid-cols-2 gap-px border-t sm:grid-cols-4 md:mt-16">
            {meta.map((item) => (
              <div key={item.label} className={cn('py-4 pr-4 md:py-5', dark ? 'border-paper/12' : 'border-ink/12')}>
                <dt className={cn('label-sm', dark ? 'text-paper/30' : 'text-ink/35')}>{item.label}</dt>
                <dd className={cn('mt-2 text-[0.95rem]', dark ? 'text-paper/85' : 'text-ink/85', lang === 'ko' && 'tracking-[-0.01em]')}>
                  {item.value}
                </dd>
              </div>
            ))}
          </dl>
        ) : null}
      </div>
    </header>
  )
}
