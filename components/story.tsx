'use client'

import { motion, useTransform } from 'framer-motion'
import Image from 'next/image'
import { useRef, useState } from 'react'
import { Curtain, useArrive } from './curtain'
import { useLang } from './lang-provider'
import { Lightbox } from './lightbox'
import { PendulumStage } from './pendulum-stage'
import { IN_VIEW, SectionMark, TrackIn, WordFill, cn, useScrub, useReducedMotionSafe } from './ui'

const POSTER = {
  src: '/images/jaerim-2027-poster.jpg',
  caption: 'JAERIM Conference 2027 — “A call to build for eternity” · Fall 2027 · Genesis 7:5',
  width: 896,
  height: 1200,
}

/**
 * The Call.
 *
 * 1. A sticky word-fill stage: the theme line fills word by word as the reader
 *    scrolls it into being (the Hoy move).
 * 2. Four chapter panels, alternating ink / paper. Each one is a full-bleed
 *    curtain panel: it arrives, holds while the reader finishes it, then pins
 *    and is covered by the next chapter rising over it. The background never
 *    scales — a chapter is always edge to edge.
 * 3. A closing panel carrying the 2027 poster as a print, pinned in the same
 *    deck so Discipleship slides up over it.
 */
export function Story() {
  const { t, lang } = useLang()
  const reduced = useReducedMotionSafe()
  const introRef = useRef<HTMLDivElement>(null)
  const [posterOpen, setPosterOpen] = useState(false)

  const intro = useScrub(introRef, ['start start', 'end end'], 110, 28)

  return (
    <>
      <Curtain tone="ink" z={10} pin={false} dim={false}>
        <section id="call" className="relative bg-ink text-paper">
          {/* ------------------------------------------------ word-fill stage */}
          <div ref={introRef} className={cn('relative', reduced ? '' : 'h-[155vh]')}>
            <div className={cn('relative flex flex-col justify-center px-6 md:px-12', reduced ? 'py-24' : 'sticky top-0 h-[100svh]')}>
              <div className="absolute inset-x-6 top-[15vh] md:inset-x-12">
                <SectionMark index="01" label={t.call.eyebrow} />
              </div>
              <div className="mx-auto w-full max-w-[1440px] pt-[4vh]">
                <h2 className="d-xl max-w-[15em] text-paper">
                  <WordFill text={t.call.title} progress={intro} from={0.02} to={0.55} />
                </h2>
                <motion.p
                  initial={reduced ? false : { opacity: 0, y: 24 }}
                  whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
                  viewport={IN_VIEW}
                  transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
                  className="lede mt-8 max-w-[34rem] text-paper/70 md:mt-10"
                >
                  {t.call.subtitle}
                </motion.p>

                <div className="mt-10 flex flex-wrap items-center gap-x-5 gap-y-3 md:mt-14">
                  <span className="label-sm text-amber">{t.hero.ref}</span>
                  <span className="h-px w-10 bg-paper/25" aria-hidden="true" />
                  <span className="label-sm text-paper/45">
                    {lang === 'ko' ? `${t.call.chapters.length}장` : `${t.call.chapters.length} CHAPTERS`}
                  </span>
                  <span className="h-px w-10 bg-paper/25" aria-hidden="true" />
                  <span className="label-sm text-paper/45">{t.hero.scroll} ↓</span>
                </div>
              </div>
            </div>
          </div>

          {/* -------------------------------------------- the pendulum stage */}
          <PendulumStage />

          {/* ------------------------------------------------------- chapters */}
          {t.call.chapters.map((chapter, index) => (
            <ChapterPanel
              key={chapter.kicker}
              chapter={chapter}
              index={index}
              total={t.call.chapters.length}
              tone={index % 2 === 0 ? 'light' : 'dark'}
            />
          ))}
        </section>
      </Curtain>

      {/* --------------------------------------------------------- closing */}
      <Curtain tone="paper" z={12}>
        <ClosingPanel onOpenPoster={() => setPosterOpen(true)} />
      </Curtain>

      {posterOpen ? (
        <Lightbox images={[POSTER]} index={0} onIndexChange={() => undefined} onClose={() => setPosterOpen(false)} />
      ) : null}
    </>
  )
}

function ChapterPanel({
  chapter,
  index,
  total,
  tone,
}: {
  chapter: { kicker: string; title: string; body: string; verse?: string; ref?: string }
  index: number
  total: number
  tone: 'dark' | 'light'
}) {
  const bodyRef = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotionSafe()
  const arrive = useArrive(bodyRef)
  const wipe = useTransform(arrive, [0, 1], [1, 0])
  const clip = useTransform(wipe, (v) => `inset(${v * 100}% 0 0 0)`)

  const dark = tone === 'dark'
  const words = chapter.title.split(' ')
  const last = words[words.length - 1]
  const head = words.slice(0, -1).join(' ')

  return (
    <Curtain id={`chapter-${index}`} tone={dark ? 'ink' : 'paper'}>
      <section
        className={cn(
          'relative flex min-h-[100svh] w-full flex-col justify-center px-6 py-24 md:px-12 md:py-28',
          dark ? 'bg-ink text-paper' : 'bg-paper text-ink',
        )}
      >
        <div ref={bodyRef} className="mx-auto w-full max-w-[1440px]">
          <div className="flex items-baseline justify-between gap-6">
            <div className="flex items-baseline gap-4">
              <span className={cn('label tabular', dark ? 'text-amber' : 'text-amber-deep')}>
                {String(index + 1).padStart(2, '0')}
              </span>
              <TrackIn text={chapter.kicker} to="0.2em" className={cn('label', dark ? 'text-paper/50' : 'text-ink/50')} />
            </div>
            <span className={cn('label-sm tabular hidden sm:block', dark ? 'text-paper/25' : 'text-ink/25')}>
              {String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
            </span>
          </div>

          <motion.div style={reduced ? undefined : { clipPath: clip }} className="mt-10 md:mt-14">
            <h3 className={cn('d-xl max-w-[14em]', dark ? 'text-paper' : 'text-ink')}>
              {head ? (
                <>
                  <WordFill text={head} progress={arrive} from={0.04} to={0.62} />{' '}
                </>
              ) : null}
              <span className="serif-italic text-amber">{last}</span>
            </h3>

            <div className="mt-10 grid gap-10 md:mt-14 md:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] md:gap-16">
              <p className={cn('body-copy max-w-[34rem]', dark ? 'text-paper/65' : 'text-ink/65')}>{chapter.body}</p>

              {chapter.verse ? (
                <blockquote className={cn('self-start border-l pl-5 md:pl-8', dark ? 'border-amber/40' : 'border-amber-deep/40')}>
                  <p className={cn('serif-italic text-[1.15rem] leading-snug md:text-[1.45rem]', dark ? 'text-paper/85' : 'text-ink/85')}>
                    {chapter.verse}
                  </p>
                  <cite className={cn('label-sm mt-3 block not-italic', dark ? 'text-amber/80' : 'text-amber-deep')}>
                    {chapter.ref}
                  </cite>
                </blockquote>
              ) : null}
            </div>
          </motion.div>
        </div>
      </section>
    </Curtain>
  )
}

function ClosingPanel({ onOpenPoster }: { onOpenPoster: () => void }) {
  const { t, lang } = useLang()
  const reduced = useReducedMotionSafe()
  const ref = useRef<HTMLDivElement>(null)
  const progress = useArrive(ref, 0.3)

  return (
    <section ref={ref} className="relative flex min-h-[100svh] flex-col justify-center bg-paper px-6 py-24 text-ink md:px-12">
      <div className="mx-auto grid w-full max-w-[1440px] gap-12 md:grid-cols-[minmax(0,1fr)_minmax(0,0.42fr)] md:items-end md:gap-20">
        <div>
          <p className="label text-amber-deep">{t.call.closing.eyebrow}</p>
          <h3 className="d-xl mt-4 max-w-[12em] text-ink">
            <WordFill text={t.call.closing.title} progress={progress} from={0.2} to={0.85} />
          </h3>
          <p className="body-copy mt-8 max-w-[36rem] text-ink/65">{t.call.closing.body}</p>
          <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
            <a
              href="/register"
              className="group inline-flex items-center gap-3 rounded-full bg-ink px-6 py-3 text-[11px] font-medium uppercase tracking-[0.18em] text-paper transition-colors duration-500 hover:bg-amber hover:text-ink"
            >
              {t.call.closing.cta}
              <svg viewBox="0 0 24 24" className="h-3 w-3 transition-transform duration-500 group-hover:translate-x-1" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
                <path d="M4 12h15M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
            <span className="label-sm text-ink/40">
              {lang === 'ko' ? '재림성회 · JAERIM' : 'JAERIM · 재림성회'}
            </span>
          </div>
        </div>

        <button type="button" onClick={onOpenPoster} className="group block w-full max-w-[300px] text-left" aria-label={t.hero.posterAlt}>
          <span className="print block">
            <Image
              src={POSTER.src}
              alt={t.hero.posterAlt}
              width={POSTER.width}
              height={POSTER.height}
              sizes="(max-width: 768px) 82vw, 300px"
              loading="lazy"
              className="h-auto w-full"
            />
          </span>
          <span className="mt-3 flex items-center justify-between gap-3">
            <span className="label-sm text-ink/45">2027</span>
            <span className="label-sm text-amber-deep">{t.hero.dates}</span>
          </span>
        </button>
      </div>
    </section>
  )
}
