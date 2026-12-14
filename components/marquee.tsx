'use client'

import { usePageCopy } from './lang-provider'

/**
 * The ticker under the hero.
 *
 * Two identical strips travel as one track, so the seam never shows: when the
 * track has moved half its width the second strip sits exactly where the first
 * began. It is decoration, so the duplicate is hidden from screen readers and
 * the whole band is inert text, not links.
 */
export function Marquee() {
  const { marquee } = usePageCopy()

  const strip = (duplicate: boolean) => (
    <div className="flex shrink-0 items-center" aria-hidden={duplicate ? 'true' : undefined}>
      {marquee.map((item) => (
        <span key={`${duplicate ? 'b-' : 'a-'}${item}`} className="flex items-center">
          <span className="label whitespace-nowrap text-paper/45">{item}</span>
          <span aria-hidden="true" className="mx-5 block h-1 w-1 rounded-full bg-amber/60 md:mx-7" />
        </span>
      ))}
    </div>
  )

  return (
    <div className="relative overflow-hidden border-y border-paper/10 bg-ink py-3.5 text-paper md:py-4">
      <div className="marquee-track flex w-max items-center">
        {strip(false)}
        {strip(true)}
      </div>
    </div>
  )
}
