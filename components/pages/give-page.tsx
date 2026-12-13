'use client'

import Link from 'next/link'
import { useLang, usePageCopy } from '@/components/lang-provider'
import { PageContact } from '@/components/page-contact'
import { PageHero } from '@/components/page-hero'
import { SiteShell } from '@/components/site-shell'
import { Support } from '@/components/support'
import { contactEmail } from '@/lib/data'

function GivePageBody() {
  const { t } = useLang()
  const copy = usePageCopy().give

  return (
    <>
      <PageHero eyebrow={copy.eyebrow} title={copy.title} lede={copy.lede} />

      <Support />

      <section className="bg-paper text-ink">
        <div className="mx-auto max-w-[1440px] px-6 py-20 md:px-12 md:py-28">
          <div className="flex items-center gap-4">
            <span aria-hidden="true" className="block h-px w-10 bg-amber-deep" />
            <p className="label text-amber-deep">{copy.accountabilityEyebrow}</p>
          </div>

          <div className="mt-7 grid gap-8 md:grid-cols-[minmax(0,1fr)_minmax(0,0.8fr)] md:items-end md:gap-20">
            <h2 className="d-xl max-w-[13em] text-ink">
              {copy.accountabilityTitle.split(' ').slice(0, -1).join(' ')}{' '}
              <span className="serif-italic text-amber-deep">{copy.accountabilityTitle.split(' ').slice(-1)}</span>
            </h2>
            <p className="body-copy max-w-[26rem] text-ink/55 md:pb-2">{copy.accountabilityBody}</p>
          </div>

          <dl className="mt-12 grid gap-px border-t border-ink/15 sm:grid-cols-2 md:mt-16">
            {copy.blocks.map((block, index) => (
              <div key={block.title} className="border-b border-ink/15 py-7 pr-6 md:py-9 md:pr-10">
                <dt className="flex items-baseline gap-4">
                  <span className="label-sm tabular text-amber-deep/70">{String(index + 1).padStart(2, '0')}</span>
                  <span className="d-md text-ink">{block.title}</span>
                </dt>
                <dd className="body-copy mt-3 max-w-[32rem] text-ink/60">{block.body}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-12 flex flex-wrap items-end justify-between gap-8 border-t border-ink/15 pt-8 md:mt-16">
            <div>
              <p className="d-md text-ink">{copy.treasurerTitle}</p>
              <p className="body-copy mt-2 max-w-[28rem] text-ink/55">{copy.treasurerBody}</p>
            </div>
            <div className="flex flex-wrap items-center gap-x-8 gap-y-3">
              <a
                href={`mailto:${contactEmail}`}
                className="group inline-flex items-center gap-3 rounded-full bg-ink px-6 py-3 text-[11px] font-medium uppercase tracking-[0.18em] text-paper transition-colors duration-500 hover:bg-amber hover:text-ink"
              >
                {copy.treasurerCta}
                <svg viewBox="0 0 24 24" className="h-3 w-3 transition-transform duration-500 group-hover:translate-x-1" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
                  <path d="M4 12h15M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
              <Link href="/register" className="bracket label-sm text-ink/55 transition-colors hover:text-amber-deep">
                {copy.registerCta}
              </Link>
            </div>
          </div>
        </div>
      </section>

      <PageContact title={t.contact.title} body={copy.contactBody} />
    </>
  )
}

/** The page: shell (provider, header, footer, quick-jump) around the body. */
export function GivePage() {
  return (
    <SiteShell>
      <GivePageBody />
    </SiteShell>
  )
}
