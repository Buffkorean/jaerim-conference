'use client'

import Image from 'next/image'
import Link from 'next/link'
import { contactEmail } from '@/lib/data'
import { useLang, usePageCopy } from './lang-provider'
import { LangToggle } from './nav'
import { cn } from './ui'

export function Footer({ onOpen2026, pageMode = false }: { onOpen2026?: () => void; pageMode?: boolean }) {
  const { t, lang } = useLang()
  const pages = usePageCopy().pages
  const scrollTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })

  const sectionHref = (id: string) => (pageMode ? `/#${id}` : `#${id}`)

  const pageLinks = [
    { href: '/register', label: pages.register },
    { href: '/give', label: pages.give },
    { href: '/about', label: pages.about },
    { href: '/archives', label: pages.archives },
    { href: '/faq', label: pages.faq },
    { href: '/privacy', label: pages.privacy },
  ]

  return (
    <footer className="relative z-[50] overflow-hidden bg-ink text-paper">
      <div className="mx-auto max-w-[1440px] px-6 pb-10 pt-20 md:px-12 md:pt-28">
        <div className="grid gap-12 md:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] md:gap-20">
          <div>
            <div className="flex items-center gap-4">
              <Image
                src="/images/jaerim-logo-ink.png"
                alt="JAERIM"
                width={600}
                height={394}
                className="h-12 w-auto"
              />
              <span className="label-sm text-paper/35">JAERIM · 재림성회</span>
            </div>
            <p className="d-lg mt-8 max-w-[16em] text-paper">
              {t.footer.tagline.split(' ').slice(0, -1).join(' ')}{' '}
              <span className="serif-italic text-amber">{t.footer.tagline.split(' ').slice(-1)}</span>
            </p>
            <p className="body-copy mt-6 max-w-[26rem] text-[0.8125rem] text-paper/35">{t.footer.note}</p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
            <div>
              <p className="label-sm text-amber/70">2027</p>
              <ul className="mt-5 space-y-3">
                {[t.nav.items[1], t.nav.items[2], t.nav.items[3]].map((item) => (
                  <li key={item.id}>
                    <Link href={sectionHref(item.id)} className="text-[0.9rem] text-paper/55 transition-colors hover:text-paper">
                      {item.label}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link href={sectionHref('support')} className="text-[0.9rem] text-paper/55 transition-colors hover:text-paper">
                    {t.nav.items[6].label}
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <p className="label-sm text-amber/70">{t.archive.archive2026}</p>
              <ul className="mt-5 space-y-3">
                <li>
                  {pageMode || !onOpen2026 ? (
                    <Link href="/archives" className="text-left text-[0.9rem] text-paper/55 transition-colors hover:text-paper">
                      {t.archive.open2026}
                    </Link>
                  ) : (
                    <button type="button" onClick={onOpen2026} className="text-left text-[0.9rem] text-paper/55 transition-colors hover:text-paper">
                      {t.archive.open2026}
                    </button>
                  )}
                </li>
                <li>
                  <Link href="/archives" className="text-[0.9rem] text-paper/55 transition-colors hover:text-paper">
                    {lang === 'ko' ? '연도별 아카이브' : 'Archive by year'}
                  </Link>
                </li>
                <li>
                  <Link href={sectionHref('press')} className="text-[0.9rem] text-paper/55 transition-colors hover:text-paper">
                    {t.nav.items[5].label}
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <p className="label-sm text-amber/70">{lang === 'ko' ? '페이지' : 'PAGES'}</p>
              <ul className="mt-5 space-y-3">
                {pageLinks.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className="text-[0.9rem] text-paper/55 transition-colors hover:text-paper">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="label-sm text-amber/70">{lang === 'ko' ? '연락' : 'CONTACT'}</p>
              <ul className="mt-5 space-y-3">
                <li>
                  <a href={`mailto:${contactEmail}`} className="break-all text-[0.9rem] text-paper/55 transition-colors hover:text-paper">
                    {contactEmail}
                  </a>
                </li>
                <li>
                  <a
                    href="https://invite.kakao.com/tc/76Tv5B7FKX"
                    target="_blank"
                    rel="noreferrer"
                    className="text-[0.9rem] text-paper/55 transition-colors hover:text-paper"
                  >
                    {t.contact.kakaoOpen}
                  </a>
                </li>
                <li>
                  <Link href={sectionHref('contact')} className="text-[0.9rem] text-paper/55 transition-colors hover:text-paper">
                    {t.nav.items[8].label}
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <p className="d-hero mt-16 select-none text-paper/[0.06] md:mt-24" aria-hidden="true">
          JAERIM
        </p>

        <div className="mt-8 flex flex-col gap-5 pt-2 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-6">
            <LangToggle tone="dark" />
            <span className="label-sm text-paper/25">
              © {new Date().getFullYear()} {t.footer.copyright}
            </span>
          </div>
          <button
            type="button"
            onClick={scrollTop}
            className={cn('group flex items-center gap-2.5 self-start text-paper/40 transition-colors hover:text-amber')}
          >
            <span className="label-sm">{t.footer.top}</span>
            <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 transition-transform duration-500 group-hover:-translate-y-1" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
              <path d="M12 19V5M5 12l7-7 7 7" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>
      </div>
    </footer>
  )
}
