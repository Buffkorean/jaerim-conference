'use client'

import Link from 'next/link'
import { useLang, usePageCopy } from '@/components/lang-provider'
import { NotifyForm } from '@/components/notify-form'
import { PageContact } from '@/components/page-contact'
import { PageHero } from '@/components/page-hero'
import { SiteShell } from '@/components/site-shell'

function RegisterPageBody() {
  const { t } = useLang()
  const copy = usePageCopy().register

  return (
    <>
      <PageHero
        eyebrow={copy.eyebrow}
        title={copy.title}
        lede={copy.lede}
        note={`${copy.statusValue} · ${copy.statusNote}`}
        meta={copy.facts}
      />

      <section className="bg-paper text-ink">
        <div className="mx-auto grid max-w-[1440px] gap-14 px-6 py-20 md:px-12 md:py-28 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-24">
          <div>
            <h2 className="d-lg max-w-[12em] text-ink">
              {copy.expectTitle.split(' ').slice(0, -1).join(' ')}{' '}
              <span className="serif-italic text-amber-deep">{copy.expectTitle.split(' ').slice(-1)}</span>
            </h2>

            <ol className="mt-10 border-t border-ink/15">
              {copy.expect.map((line, index) => (
                <li key={line} className="flex items-baseline gap-5 border-b border-ink/15 py-5 md:gap-8">
                  <span className="label-sm tabular shrink-0 text-amber-deep/70">{String(index + 1).padStart(2, '0')}</span>
                  <span className="body-copy text-ink/75">{line}</span>
                </li>
              ))}
            </ol>

            <p className="body-copy mt-6 max-w-[28rem] text-[0.82rem] text-ink/40">{copy.expectNote}</p>

            <div className="mt-8">
              <Link href="/archives" className="bracket label-sm text-ink/60 transition-colors hover:text-amber-deep">
                {copy.archiveLink}
              </Link>
            </div>

          </div>

          <div className="lg:pt-2">
            <NotifyForm />
            <p className="body-copy mt-5 max-w-[28rem] text-[0.8rem] text-ink/40">{copy.privacyNote}</p>
          </div>
        </div>
      </section>

      <PageContact title={t.contact.title} body={t.contact.desc} />
    </>
  )
}

/** The page: shell (provider, header, footer, quick-jump) around the body. */
export function RegisterPage() {
  return (
    <SiteShell>
      <RegisterPageBody />
    </SiteShell>
  )
}
