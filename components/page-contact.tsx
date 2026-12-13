'use client'

import Link from 'next/link'
import { contactEmail } from '@/lib/data'
import { contactChannels } from '@/lib/site-config'
import { useLang } from './lang-provider'

/** The closing band of a standalone page: where to write, in plain links. */
export function PageContact({ title, body }: { title: string; body: string }) {
  const { t, lang } = useLang()

  return (
    <section className="bg-ink text-paper">
      <div className="mx-auto max-w-[1440px] px-6 py-20 md:px-12 md:py-28">
        <div className="grid gap-10 md:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)] md:items-end md:gap-20">
          <div>
            <div className="flex items-center gap-4">
              <span aria-hidden="true" className="block h-px w-10 bg-amber" />
              <p className="label text-amber">{t.contact.eyebrow}</p>
            </div>
            <h2 className="d-lg mt-6 max-w-[16em] text-paper">
              {title.split(' ').slice(0, -1).join(' ')}{' '}
              <span className="serif-italic text-amber">{title.split(' ').slice(-1)}</span>
            </h2>
            <p className="body-copy mt-5 max-w-[30rem] text-paper/55">{body}</p>
          </div>

          <ul className="border-t border-paper/15">
            <li className="border-b border-paper/15">
              <a href={`mailto:${contactEmail}`} className="flex items-baseline justify-between gap-6 py-4 transition-colors hover:text-amber">
                <span className="label-sm text-paper/40">{t.contact.emailCard}</span>
                <span className="break-all text-[0.95rem] text-paper/85">{contactEmail}</span>
              </a>
            </li>
            <li className="border-b border-paper/15">
              <a
                href={contactChannels.kakaoOpenChatUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-baseline justify-between gap-6 py-4 transition-colors hover:text-amber"
              >
                <span className="label-sm text-paper/40">{lang === 'ko' ? '카카오톡' : 'KAKAO'}</span>
                <span className="text-[0.95rem] text-paper/85">{t.contact.kakaoOpen}</span>
              </a>
            </li>
            <li>
              <Link href="/#contact" className="flex items-baseline justify-between gap-6 py-4 transition-colors hover:text-amber">
                <span className="label-sm text-paper/40">{t.nav.items[8].label}</span>
                <span className="text-[0.95rem] text-paper/85">{lang === 'ko' ? '문의 섹션으로' : 'Contact section'}</span>
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </section>
  )
}
