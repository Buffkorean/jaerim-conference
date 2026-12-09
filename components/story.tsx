'use client'

import { motion, useTransform } from 'framer-motion'
import Image from 'next/image'
import { useRef, useState } from 'react'
import { useLang } from './lang-provider'
import { Lightbox } from './lightbox'
import { ClipIn, SectionMark, ToneSeam, TrackIn, WordFill, cn, usePanelExit, useScrub, useReducedMotionSafe } from './ui'

const POSTER = {
  src: '/images/jaerim-2027-poster.jpg',
  caption: 'JAERIM Conference 2027 — “A call to build for eternity” · October 8–11, 2027 · Genesis 7:5',
  width: 536,
  height: 758,
}

/**
 * The Call.
 *
 * 1. A sticky word-fill stage: the theme line fills word by word as the reader
 *    scrolls it into being (the Hoy move).
 * 2. Four full-viewport chapter panels, alternating ink / paper. Each one
 *    arrives on its own hard top edge with an amber seam, holds, then shrinks
 *    to 0.94 and dims as the next covers it.
 * 3. A closing panel carrying the 2027 poster as a print.
 */
export function Story() {
  const { t, lang } = useLang()
  const reduced = useReducedMotionSafe()
  const introRef = useRef<HTMLDivElement>(null)
  const [posterOpen, setPosterOpen] = useState(false)

  const intro = useScrub(introRef, ['start start', 'end end'], 110, 28)

  return (
    <section id="call" className="relative bg-ink text-paper">
      {/* ------------------------------------------------ word-fill stage */}
      <div ref={introRef} className={cn('relative', reduced ? '' : 'h-[190vh]')}>
        <div className={cn('relative flex flex-col justify-center px-6 md:px-12', reduced ? 'py-24' : 'sticky top-0 h-[100svh]')}>
          <ToneSeam />
          <SectionMark index="01" label={t.call.eyebrow} className="mb-10 md:mb-14" />
          <h2 className="d-xl max-w-[15em] text-paper">
            <WordFill text={t.call.title} progress={intro} from={0.02} to={0.55} />
          </h2>
          <motion.p
            initial={reduced ? false : { opacity: 0, y: 24 }}
            whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
            className="lede mt-8 max-w-[34rem] text-paper/55 md:mt-12"
          >
            {t.call.subtitle}
          </motion.p>

          <div className="absolute inset-x-6 bottom-8 hidden items-end justify-between md:inset-x-12 md:flex">
            <div className="flex items-center gap-3">
              <span className="label-sm text-amber">{t.hero.ref}</span>
              <span className="h-px w-10 bg-paper/20" aria-hidden="true" />
              <span className="label-sm text-paper/35">
                {lang === 'ko' ? `${t.call.chapters.length}장` : `${t.call.chapters.length} CHAPTERS`}
              </span>
            </div>
            <span className="label-sm text-paper/30">{t.hero.scroll} ↓</span>
          </div>
        </div>
      </div>

      {/* ------------------------------------------------------- chapters */}
      <div className="relative">
        {t.call.chapters.map((chapter, index) => (
          <ChapterPanel
            key={chapter.kicker}
            chapter={chapter}
            index={index}
            total={t.call.chapters.length}
            tone={index % 2 === 0 ? 'light' : 'dark'}
          />
        ))}
      </div>

      {/* --------------------------------------------------------- closing */}
      <ClosingPanel onOpenPoster={() => setPosterOpen(true)} />

      {posterOpen ? (
        <Lightbox images={[POSTER]} index={0} onIndexChange={() => undefined} onClose={() => setPosterOpen(false)} />
      ) : null}
    </section>
  )
}

/** One archival print per chapter — the room the chapter happened in. */
const CHAPTER_PRINTS = [
  {
    src: '/images/archive/2016/04-de73c4859-kakaotalk-20260308-235311178-07.jpg',
    width: 960,
    height: 720,
    caption: '2016 JAERIM Conference small group study',
    meta: '2016',
  },
  {
    src: '/images/archive/2012/05-5403b8fd7.jpg',
    width: 960,
    height: 717,
    caption: 'JAERIM 2012 Outreach with Weimar Academy students and teachers',
    meta: '2012',
  },
  {
    src: '/images/archive/2016/02-44a327c9a.jpg',
    width: 1024,
    height: 768,
    caption: '2016 JAERIM Conference Organizing Committee',
    meta: '2016',
  },
  {
    src: '/images/archive/2014/01-4fa89a2ee.jpg',
    width: 960,
    height: 576,
    caption: '2014 JAERIM Seminar',
    meta: '2014',
  },
]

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
  const ref = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotionSafe()
  const exit = usePanelExit(ref)
  const scale = useTransform(exit, [0, 1], [1, 0.94])
  const opacity = useTransform(exit, [0, 0.85], [1, 0.35])

  const enter = useScrub(ref, ['start end', 'start 20%'], 110, 28)
  const wipe = useTransform(enter, [0, 1], [1, 0])
  const clip = useTransform(wipe, (v) => `inset(${v * 100}% 0 0 0)`)

  const dark = tone === 'dark'
  const words = chapter.title.split(' ')
  const last = words[words.length - 1]
  const head = words.slice(0, -1).join(' ')
  const print = CHAPTER_PRINTS[index % CHAPTER_PRINTS.length]

  return (
    <div ref={ref} id={`chapter-${index}`} className="relative">
      <motion.div
        style={reduced ? undefined : { scale, opacity }}
        className={cn(
          'relative flex min-h-[100svh] flex-col justify-center overflow-hidden px-6 py-24 md:px-12 md:py-28',
          dark ? 'bg-ink text-paper' : 'bg-paper text-ink',
        )}
      >
        <ToneSeam tone={tone} />

        <div className="mx-auto grid w-full max-w-[1440px] gap-10 md:grid-cols-[minmax(0,1fr)_minmax(0,0.54fr)] md:items-center md:gap-16 lg:gap-24">
          <div>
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

            <motion.div style={reduced ? undefined : { clipPath: clip }} className="mt-9 md:mt-12">
              <h3 className={cn('d-lg max-w-[16em]', dark ? 'text-paper' : 'text-ink')}>
                {head ? (
                  <>
                    <WordFill text={head} progress={enter} from={0.04} to={0.62} />{' '}
                  </>
                ) : null}
                <span className="serif-italic text-amber">{last}</span>
              </h3>

              <p className={cn('body-copy mt-8 max-w-[34rem] md:mt-10', dark ? 'text-paper/60' : 'text-ink/65')}>{chapter.body}</p>

              {chapter.verse ? (
                <blockquote className={cn('mt-9 max-w-[30rem] border-l pl-5 md:mt-12', dark ? 'border-amber/40' : 'border-amber-deep/40')}>
                  <p className={cn('serif-italic text-[1.1rem] leading-snug md:text-[1.35rem]', dark ? 'text-paper/85' : 'text-ink/85')}>
                    {chapter.verse}
                  </p>
                  <cite className={cn('label-sm mt-3 block not-italic', dark ? 'text-amber/80' : 'text-amber-deep')}>
                    {chapter.ref}
                  </cite>
                </blockquote>
              ) : null}
            </motion.div>
          </div>

          <ClipIn className="group" delay={0.15} amount={0.2}>
            <span className={cn('print print-lift block aspect-[4/5] w-full', dark ? 'frame' : 'frame-light')}>
              <Image
                src={print.src}
                alt={print.caption}
                width={print.width}
                height={print.height}
                sizes="(max-width: 768px) 92vw, 32vw"
                loading="lazy"
                className="h-full w-full object-cover"
                style={{ objectPosition: '50% 45%' }}
              />
            </span>
            <figcaption className={cn('label-sm mt-3 flex items-start justify-between gap-4', dark ? 'text-paper/40' : 'text-ink/40')}>
              <span className="max-w-[26ch]">{print.caption}</span>
              <span className={cn('shrink-0', dark ? 'text-amber/70' : 'text-amber-deep/80')}>{print.meta}</span>
            </figcaption>
          </ClipIn>
        </div>
      </motion.div>
    </div>
  )
}

function ClosingPanel({ onOpenPoster }: { onOpenPoster: () => void }) {
  const { t, lang } = useLang()
  const reduced = useReducedMotionSafe()
  const ref = useRef<HTMLDivElement>(null)
  const progress = useScrub(ref, ['start end', 'start 30%'], 110, 28)

  return (
    <div ref={ref} className="relative bg-paper text-ink">
      <div className="relative flex min-h-[100svh] flex-col justify-center px-6 py-24 md:px-12">
        <ToneSeam tone="light" />
        <div className="mx-auto grid w-full max-w-[1440px] gap-12 md:grid-cols-[minmax(0,1fr)_minmax(0,0.42fr)] md:items-end md:gap-20">
          <div>
            <p className="label text-amber-deep">{t.call.closing.eyebrow}</p>
            <h3 className="d-xl mt-4 max-w-[12em] text-ink">
              <WordFill text={t.call.closing.title} progress={progress} from={0.2} to={0.85} />
            </h3>
            <p className="body-copy mt-8 max-w-[36rem] text-ink/65">{t.call.closing.body}</p>
            <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
              <a
                href="#contact"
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
            <span className="print frame-light block">
              <Image
                src={POSTER.src}
                alt={t.hero.posterAlt}
                width={POSTER.width}
                height={POSTER.height}
                sizes="300px"
                loading="lazy"
                className="h-auto w-full"
              />
            </span>
            <span className="mt-3 flex items-center justify-between gap-3">
              <span className="label-sm text-ink/45">2027</span>
              <span className="label-sm text-amber-deep">{t.hero.eyebrow}</span>
            </span>
          </button>
        </div>
      </div>
    </div>
  )
}
