'use client'

import Image from 'next/image'
import { contactEmail } from '@/lib/data'
import { useLang } from './lang-provider'
import { LangToggle } from './nav'

export function Footer({ onOpen2026 }: { onOpen2026: () => void }) {
  const { t } = useLang()

  const scrollTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })

  return (
    <footer className="relative overflow-hidden bg-midnight-deep pt-16 pb-10 text-ivory">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/25 to-transparent" />
      <div className="pointer-events-none absolute left-1/2 top-0 h-64 w-[700px] -translate-x-1/2 rounded-full bg-gold/[0.05] blur-[120px]" />

      <div className="relative mx-auto max-w-[1240px] px-5 md:px-8">
        <div className="grid gap-10 md:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)_minmax(0,0.8fr)]">
          <div>
            <Image src="/images/jaerim-logo.png" alt="JAERIM" width={120} height={79} className="h-14 w-auto" />
            <p className="mt-4 max-w-xs font-display text-lg font-light leading-snug text-ivory/70">
              {t.footer.tagline}
            </p>
            <p className="mt-4 text-[11px] leading-relaxed text-ivory/35">{t.footer.note}</p>
          </div>

          <div className="text-sm">
            <p className="mb-3 text-[9px] uppercase tracking-[0.28em] text-gold-pale/60">2027</p>
            <ul className="space-y-2 text-ivory/60">
              {[t.nav.items[1], t.nav.items[2], t.nav.items[3]].map((item) => (
                <li key={item.id}>
                  <a href={`#${item.id}`} className="transition-colors hover:text-ivory">
                    {item.label}
                  </a>
                </li>
              ))}
              <li>
                <a href="#support" className="transition-colors hover:text-ivory">
                  {t.nav.items[6].label}
                </a>
              </li>
            </ul>
          </div>

          <div className="text-sm">
            <p className="mb-3 text-[9px] uppercase tracking-[0.28em] text-gold-pale/60">
              {t.archive.archive2026}
            </p>
            <ul className="space-y-2 text-ivory/60">
              <li>
                <button type="button" onClick={onOpen2026} className="transition-colors hover:text-ivory">
                  {t.archive.open2026}
                </button>
              </li>
              <li>
                <a href="#archive" className="transition-colors hover:text-ivory">
                  {t.archive.title}
                </a>
              </li>
              <li>
                <a href="#press" className="transition-colors hover:text-ivory">
                  {t.nav.items[5].label}
                </a>
              </li>
              <li>
                <a href={`mailto:${contactEmail}`} className="transition-colors hover:text-ivory">
                  {contactEmail}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-5 border-t border-white/10 pt-6 md:flex-row md:items-center">
          <div className="flex items-center gap-4">
            <LangToggle tone="dark" />
            <span className="text-[10px] uppercase tracking-[0.2em] text-ivory/30">
              © {new Date().getFullYear()} {t.footer.copyright}
            </span>
          </div>
          <button
            type="button"
            onClick={scrollTop}
            className="group flex items-center gap-2 text-[10px] uppercase tracking-[0.22em] text-ivory/40 transition-colors hover:text-gold-pale"
          >
            {t.footer.top}
            <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5" fill="none" stroke="currentColor" strokeWidth="1.6">
              <path d="M12 19V5M5 12l7-7 7 7" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>
      </div>
    </footer>
  )
}
