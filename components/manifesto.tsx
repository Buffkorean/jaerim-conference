'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { usePageCopy } from './lang-provider'
import { IN_VIEW, cn, useReducedMotionSafe } from './ui'

/**
 * The 01–04 block: four lines the conference will not trade away.
 *
 * A plain numbered list is the whole design — a number in amber, a short title
 * in display type, one sentence of body — with hairlines doing the rhythm. On
 * `/about` it sits beside the vision; on `/` it is the first statement after
 * the story, before the programme sections begin.
 */
export function Manifesto({ tone = 'dark' }: { tone?: 'dark' | 'light' }) {
  const copy = usePageCopy().manifesto
  const reduced = useReducedMotionSafe()
  const dark = tone === 'dark'

  return (
    <div>
      <div className="flex items-center gap-4">
        <span aria-hidden="true" className={cn('block h-px w-10', dark ? 'bg-amber' : 'bg-amber-deep')} />
        <p className={cn('label', dark ? 'text-amber' : 'text-amber-deep')}>{copy.eyebrow}</p>
      </div>

      <h2 className={cn('d-xl mt-6 max-w-[13em]', dark ? 'text-paper' : 'text-ink')}>{copy.title}</h2>
      <p className={cn('lede mt-5 max-w-[30rem]', dark ? 'text-paper/55' : 'text-ink/55')}>{copy.lede}</p>

      <ol className={cn('mt-12 border-t md:mt-16', dark ? 'border-paper/15' : 'border-ink/15')}>
        {copy.items.map((item, index) => (
          <motion.li
            key={item.title}
            initial={reduced ? false : { opacity: 0, y: 20 }}
            whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
            viewport={IN_VIEW}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: (index % 4) * 0.06 }}
            className={cn(
              'group grid items-baseline gap-x-6 gap-y-3 border-b py-7 md:grid-cols-[4rem_minmax(0,0.8fr)_minmax(0,1.2fr)] md:gap-x-10 md:py-9',
              dark ? 'border-paper/15' : 'border-ink/15',
            )}
          >
            <span className={cn('label tabular', dark ? 'text-amber/80' : 'text-amber-deep/80')}>
              {String(index + 1).padStart(2, '0')}
            </span>
            <h3 className={cn('d-md transition-transform duration-500 ease-silk group-hover:translate-x-1', dark ? 'text-paper' : 'text-ink')}>
              {item.title}
            </h3>
            <p className={cn('body-copy max-w-[34rem]', dark ? 'text-paper/60' : 'text-ink/60')}>{item.body}</p>
          </motion.li>
        ))}
      </ol>
    </div>
  )
}

/**
 * Four cards that lead somewhere real: two sections of `/`, the archive, and
 * the notification list. Each is a whole-card link with the number, a title and
 * one line of copy; the ink inverts on hover so the card reads as pressable.
 */
export function Moments({ tone = 'dark' }: { tone?: 'dark' | 'light' }) {
  const copy = usePageCopy().moments
  const reduced = useReducedMotionSafe()
  const dark = tone === 'dark'

  return (
    <div>
      <div className="flex items-center gap-4">
        <span aria-hidden="true" className={cn('block h-px w-10', dark ? 'bg-amber' : 'bg-amber-deep')} />
        <p className={cn('label', dark ? 'text-amber' : 'text-amber-deep')}>{copy.eyebrow}</p>
      </div>
      <h2 className={cn('d-lg mt-5', dark ? 'text-paper' : 'text-ink')}>{copy.title}</h2>

      <ul className="mt-8 grid gap-px sm:grid-cols-2 xl:grid-cols-4">
        {copy.items.map((item, index) => {
          const inner = (
            <>
              <span className="flex items-baseline justify-between gap-3">
                <span className={cn('label tabular', dark ? 'text-amber/80 group-hover:text-amber-deep' : 'text-amber-deep/80 group-hover:text-amber')}>
                  {String(index + 1).padStart(2, '0')}
                </span>
                <svg
                  viewBox="0 0 24 24"
                  className="h-3 w-3 transition-transform duration-500 group-hover:translate-x-1"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  aria-hidden="true"
                >
                  <path d="M4 12h15M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
              <span className="d-md mt-6 block">{item.title}</span>
              <span className={cn('body-copy mt-3 block text-[0.85rem]', dark ? 'text-paper/50 group-hover:text-ink/55' : 'text-ink/50 group-hover:text-paper/60')}>{item.copy}</span>
            </>
          )

          const cls = cn(
            'group flex h-full flex-col border p-6 transition-colors duration-500',
            dark
              ? 'border-paper/15 bg-ink text-paper hover:border-amber hover:bg-paper hover:text-ink'
              : 'border-ink/15 bg-paper text-ink hover:border-amber-deep hover:bg-ink hover:text-paper',
          )

          return (
            <motion.li
              key={item.title}
              initial={reduced ? false : { opacity: 0, y: 16 }}
              whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
              viewport={IN_VIEW}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1], delay: (index % 4) * 0.05 }}
            >
              {item.href.startsWith('/') ? (
                <Link href={item.href} className={cls}>
                  {inner}
                </Link>
              ) : (
                <a href={item.href} className={cls}>
                  {inner}
                </a>
              )}
            </motion.li>
          )
        })}
      </ul>
    </div>
  )
}
