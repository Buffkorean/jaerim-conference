'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'
import { useLang, usePageCopy } from '@/components/lang-provider'
import { Lightbox } from '@/components/lightbox'
import { PageHero } from '@/components/page-hero'
import { SiteShell } from '@/components/site-shell'
import { archiveYears, pricing2026 } from '@/lib/data'

function ArchivesPageBody() {
  const { t, lang } = useLang()
  const copy = usePageCopy().archives
  const [gallery, setGallery] = useState<{ year: number; index: number } | null>(null)

  const open = gallery ? archiveYears.find((year) => year.year === gallery.year) ?? null : null
  const rates = pricing2026[lang === 'ko' ? 'ko' : 'en']

  return (
    <>
      <PageHero eyebrow={copy.eyebrow} title={copy.title} lede={copy.lede} />

      {/* ------------------------------------------------------------- 2026 */}
      <section className="bg-paper text-ink">
        <div className="mx-auto max-w-[1440px] px-6 py-20 md:px-12 md:py-28">
          <div className="flex items-center gap-4">
            <span aria-hidden="true" className="block h-px w-10 bg-amber-deep" />
            <p className="label text-amber-deep">{copy.featured}</p>
          </div>

          <div className="mt-8 grid gap-12 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:gap-20">
            <div>
              <div className="print frame relative block aspect-[4/3] w-full">
                <Image
                  src="/images/archive-2026-anchor-in-time.jpg"
                  alt={t.archive2026.title}
                  fill
                  sizes="(max-width: 1024px) 92vw, 45vw"
                  className="object-cover"
                  priority
                />
              </div>
              <p className="label-sm mt-3 text-ink/45">{copy.featuredBody}</p>

              <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
                <a
                  href="https://www.youtube.com/watch?v=d93nzLd1SPM"
                  target="_blank"
                  rel="noreferrer"
                  className="bracket label-sm text-ink/60 transition-colors hover:text-amber-deep"
                >
                  {copy.film}
                </a>
                <Link href="/faq" className="bracket label-sm text-ink/60 transition-colors hover:text-amber-deep">
                  {copy.faqLink}
                </Link>
              </div>
            </div>

            <div>
              <h2 className="d-xl max-w-[12em] text-ink">
                {t.archive2026.title.split(' ').slice(0, -1).join(' ')}{' '}
                <span className="serif-italic text-amber-deep">{t.archive2026.title.split(' ').slice(-1)}</span>
              </h2>
              <p className="lede mt-4 max-w-[30rem] text-ink/55">{copy.featuredBody}</p>

              <p className="body-copy mt-6 max-w-[38rem] text-ink/65">{t.archive2026.theme.p1}</p>
              <p className="body-copy mt-4 max-w-[38rem] text-ink/65">{t.archive2026.theme.p5}</p>

              <dl className="mt-8 border-t border-ink/15">
                <div className="flex items-baseline justify-between gap-6 border-b border-ink/15 py-3">
                  <dt className="label-sm text-ink/35">{copy.venueLabel}</dt>
                  <dd className="text-right text-[0.9rem] text-ink/75">
                    {t.archive2026.venue.name} · {t.archive2026.venue.dates}
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-6 border-b border-ink/15 py-3">
                  <dt className="label-sm text-ink/35">{t.archive2026.venue.subwayLabel}</dt>
                  <dd className="text-right text-[0.9rem] text-ink/75">{t.archive2026.venue.subway}</dd>
                </div>
                <div className="flex items-baseline justify-between gap-6 border-b border-ink/15 py-3">
                  <dt className="label-sm text-ink/35">{t.archive2026.venue.hallsLabel}</dt>
                  <dd className="text-right text-[0.9rem] text-ink/75">{t.archive2026.venue.halls}</dd>
                </div>
              </dl>

              <p className="label-sm mt-8 text-ink/35">{copy.pricingLabel}</p>
              <table className="mt-3 w-full border-t border-ink/15 text-left">
                <tbody>
                  {rates.map((row) => (
                    <tr key={row.period} className="border-b border-ink/15">
                      <th scope="row" className="py-2.5 pr-4 text-[0.88rem] font-normal text-ink/70">
                        {row.period}
                        {row.note ? <span className="ml-2 text-[0.72rem] uppercase tracking-[0.12em] text-amber-deep/80">{row.note}</span> : null}
                      </th>
                      <td className="py-2.5 text-right text-[0.88rem] tabular text-ink/80">₩{row.price}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <p className="body-copy mt-3 text-[0.78rem] text-ink/40">{copy.pricingNote}</p>
            </div>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------- years */}
      <section className="bg-ink text-paper">
        <div className="mx-auto max-w-[1440px] px-6 py-20 md:px-12 md:py-28">
          <div className="flex items-baseline justify-between gap-6">
            <p className="label text-amber">{copy.hint}</p>
            <p className="label-sm hidden text-paper/30 sm:block">{copy.scrollHint}</p>
          </div>

          <ul className="mt-8 border-t border-paper/15">
            {archiveYears.map((year) => (
              <li key={year.year} className="border-b border-paper/15 py-6 md:py-8">
                <div className="grid gap-4 md:grid-cols-[8rem_minmax(0,1fr)] md:items-baseline md:gap-10">
                  <div>
                    <p className="text-[1.35rem] font-medium tabular tracking-[-0.01em] text-paper md:text-[1.6rem]">{year.year}</p>
                    <p className="label-sm mt-2 text-paper/30">
                      {String(year.photos.length).padStart(2, '0')} {copy.photos}
                    </p>
                  </div>

                  <div className="min-w-0">
                    <p className="d-md text-paper/85">{year.theme}</p>
                    {year.verse ? <p className="serif-italic mt-2 text-[0.95rem] text-paper/45">{year.verse}</p> : null}

                    <div className="hide-scroll mt-4 flex gap-2 overflow-x-auto pb-1">
                      {year.photos.map((photo, index) => (
                        <button
                          key={photo.src}
                          type="button"
                          onClick={() => setGallery({ year: year.year, index })}
                          aria-label={`${year.year} — ${photo.caption}`}
                          className="print relative h-16 w-24 shrink-0 transition-opacity duration-300 hover:opacity-90 md:h-[74px] md:w-[112px]"
                        >
                          <Image src={photo.src} alt="" fill sizes="112px" loading="lazy" className="object-cover" />
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </li>
            ))}
          </ul>

          <div className="mt-10 flex flex-wrap items-center justify-between gap-6">
            <p className="label-sm max-w-[28rem] text-paper/30">{copy.scrollHint}</p>
            <Link href="/register" className="bracket label-sm text-amber transition-colors hover:text-paper">
              {copy.registerCta}
            </Link>
          </div>
        </div>
      </section>

      {open && gallery ? (
        <Lightbox
          images={open.photos}
          index={gallery.index}
          onIndexChange={(index) => setGallery({ year: open.year, index })}
          onClose={() => setGallery(null)}
        />
      ) : null}
    </>
  )
}

/** The page: shell (provider, header, footer, quick-jump) around the body. */
export function ArchivesPage() {
  return (
    <SiteShell>
      <ArchivesPageBody />
    </SiteShell>
  )
}
