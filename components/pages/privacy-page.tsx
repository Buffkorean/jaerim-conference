'use client'

import { useLang, usePageCopy } from '@/components/lang-provider'
import { PageContact } from '@/components/page-contact'
import { PageHero } from '@/components/page-hero'
import { SiteShell } from '@/components/site-shell'

function PrivacyPageBody() {
  const { t } = useLang()
  const copy = usePageCopy().privacy

  return (
    <>
      <PageHero eyebrow={copy.eyebrow} title={copy.title} lede={copy.lede} note={copy.updated} />

      <section className="bg-paper text-ink">
        <div className="mx-auto max-w-[1440px] px-6 py-20 md:px-12 md:py-28">
          <ol className="grid gap-10 border-t border-ink/15 md:gap-14">
            {copy.sections.map((section, index) => (
              <li key={section.title} className="grid gap-4 border-b border-ink/15 pb-10 md:grid-cols-[4rem_minmax(0,0.55fr)_minmax(0,1fr)] md:gap-10 md:pb-14">
                <span className="label tabular text-amber-deep/70">{String(index + 1).padStart(2, '0')}</span>
                <h2 className="d-md text-ink">{section.title}</h2>
                <div>
                  {section.body.map((paragraph) => (
                    <p key={paragraph.slice(0, 24)} className="body-copy mb-4 max-w-[40rem] text-ink/65 last:mb-0">
                      {paragraph}
                    </p>
                  ))}
                  {section.list?.length ? (
                    <ul className="mt-1 space-y-3">
                      {section.list.map((item) => (
                        <li key={item.slice(0, 24)} className="body-copy flex max-w-[40rem] gap-3 text-ink/65">
                          <span aria-hidden="true" className="mt-[0.62em] block h-px w-4 shrink-0 bg-amber-deep/60" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <PageContact title={copy.contactTitle} body={copy.contactBody} />
    </>
  )
}

/** The page: shell (provider, header, footer, quick-jump) around the body. */
export function PrivacyPage() {
  return (
    <SiteShell>
      <PrivacyPageBody />
    </SiteShell>
  )
}
