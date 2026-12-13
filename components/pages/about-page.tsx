'use client'

import Image from 'next/image'
import { useLang, usePageCopy } from '@/components/lang-provider'
import { Leadership } from '@/components/leadership'
import { Manifesto } from '@/components/manifesto'
import { PageContact } from '@/components/page-contact'
import { PageHero } from '@/components/page-hero'
import { SiteShell } from '@/components/site-shell'
import { committee } from '@/lib/data'

const rolesKo: Record<string, string> = {
  President: '회장',
  'General Vice President': '부회장',
  'VP of Programming': '프로그램 담당',
  'VP of Evangelism': '전도 담당',
  'Treasurer / VP of Logistics': '재무 · 총무',
  'VP of Marketing': '마케팅 담당',
}

function AboutPageBody() {
  const { t, lang } = useLang()
  const copy = usePageCopy().about

  const toCommittee = () => {
    document.getElementById('committee')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <>
      <PageHero eyebrow={copy.eyebrow} title={copy.title} lede={copy.lede} />

      {/* ------------------------------------------------------------- vision */}
      <section className="bg-paper text-ink">
        <div className="mx-auto grid max-w-[1440px] gap-12 px-6 py-20 md:px-12 md:py-28 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.5fr)] lg:gap-24">
          <div>
            <div className="flex items-center gap-4">
              <span aria-hidden="true" className="block h-px w-10 bg-amber-deep" />
              <p className="label text-amber-deep">{copy.visionEyebrow}</p>
            </div>
            <h2 className="d-xl mt-6 max-w-[13em] text-ink">
              {copy.visionTitle.split(' ').slice(0, -1).join(' ')}{' '}
              <span className="serif-italic text-amber-deep">{copy.visionTitle.split(' ').slice(-1)}</span>
            </h2>
            {copy.vision.map((paragraph) => (
              <p key={paragraph.slice(0, 24)} className="body-copy mt-6 max-w-[38rem] text-ink/65">
                {paragraph}
              </p>
            ))}

            <blockquote className="mt-10 max-w-[32rem] border-l border-amber-deep/50 pl-5">
              <p className="serif-italic text-[1.2rem] leading-snug text-ink/85 md:text-[1.45rem]">{t.hero.scripture}</p>
              <cite className="label-sm mt-3 block not-italic text-amber-deep">{t.hero.ref}</cite>
            </blockquote>
          </div>

          <figure className="relative">
            <div className="print frame relative block aspect-[3/4] w-full max-w-[320px]">
              <Image
                src="/images/jaerim-2027-poster.jpg"
                alt={t.hero.posterAlt}
                fill
                sizes="(max-width: 1024px) 60vw, 320px"
                className="object-cover"
              />
            </div>
            <figcaption className="label-sm mt-3 flex items-center justify-between gap-4 text-ink/45">
              <span>2027</span>
              <span className="text-amber-deep">{t.hero.dates}</span>
            </figcaption>
          </figure>
        </div>
      </section>

      {/* ---------------------------------------------------------- manifesto */}
      <section className="bg-ink text-paper">
        <div className="mx-auto max-w-[1440px] px-6 py-20 md:px-12 md:py-28">
          <Manifesto />
        </div>
      </section>

      {/* --------------------------------------------------------- leadership */}
      <Leadership onOpenCommittee={toCommittee} />

      {/* ---------------------------------------------------------- committee */}
      <section id="committee" className="bg-ink text-paper">
        <div className="mx-auto max-w-[1440px] px-6 py-20 md:px-12 md:py-28">
          <div className="flex items-center gap-4">
            <span aria-hidden="true" className="block h-px w-10 bg-amber" />
            <p className="label text-amber">{copy.committeeTitle}</p>
          </div>
          <p className="lede mt-5 max-w-[30rem] text-paper/55">{copy.committeeBody}</p>

          <ul className="mt-12 grid gap-px border-t border-paper/15 sm:grid-cols-2 lg:grid-cols-3">
            {committee.map((person) => {
              const role = lang === 'ko' ? rolesKo[person.role] ?? person.role : person.role
              return (
                <li key={person.name} className="group border-b border-paper/15 py-7 pr-4 md:py-9 md:pr-8">
                  <div className="flex items-center gap-4">
                    <span className="print frame relative block h-14 w-14 shrink-0 overflow-hidden">
                      {person.photo ? (
                        <Image src={person.photo} alt={person.name} fill sizes="56px" className="object-cover" />
                      ) : (
                        <span className="flex h-full w-full items-center justify-center bg-ink-soft text-[13px] tracking-[0.1em] text-paper/60">
                          {person.initials}
                        </span>
                      )}
                    </span>
                    <div>
                      <p className="d-md text-paper transition-transform duration-500 ease-silk group-hover:translate-x-1">{person.name}</p>
                      <p className="label-sm mt-2 text-amber/80">{role}</p>
                    </div>
                  </div>
                  {person.affiliation ? <p className="body-copy mt-4 text-[0.82rem] text-paper/50">{person.affiliation}</p> : null}
                  {lang === 'en' && person.bio ? (
                    <p className="body-copy mt-2 text-[0.8rem] text-paper/35">{person.bio}</p>
                  ) : null}
                </li>
              )
            })}
          </ul>

          <div className="mt-10">
            <button
              type="button"
              onClick={() => document.getElementById('leadership')?.scrollIntoView({ behavior: 'smooth', block: 'start' })}
              className="bracket label-sm text-paper/50 transition-colors hover:text-paper"
            >
              {copy.committeeCta}
            </button>
          </div>
        </div>
      </section>

      <PageContact title={t.contact.title} body={t.leadership.note} />
    </>
  )
}

/** The page: shell (provider, header, footer, quick-jump) around the body. */
export function AboutPage() {
  return (
    <SiteShell>
      <AboutPageBody />
    </SiteShell>
  )
}
