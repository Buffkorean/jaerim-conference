'use client'

import { AnimatePresence, motion, useInView } from 'framer-motion'
import Image from 'next/image'
import { useCallback, useMemo, useRef, useState } from 'react'
import { archiveYears } from '@/lib/data'
import { useLang } from './lang-provider'
import { ArchiveRow } from './archive-wall'
import { Lightbox } from './lightbox'
import { BracketLink, SectionMark, cn, useReducedMotionSafe } from './ui'

export function Archive({ onOpen2026 }: { onOpen2026: () => void }) {
  const { t, lang } = useLang()
  const reduced = useReducedMotionSafe()
  const sectionRef = useRef<HTMLDivElement>(null)
  const wallRef = useRef<HTMLDivElement>(null)

  const [activeYear, setActiveYear] = useState(2026)
  const [photoIndex, setPhotoIndex] = useState(0)
  const [lightbox, setLightbox] = useState<number | null>(null)
  const [momentLightbox, setMomentLightbox] = useState<number | null>(null)

  const entry = useMemo(
    () => archiveYears.find((item) => item.year === activeYear) ?? archiveYears[archiveYears.length - 1],
    [activeYear],
  )
  const photos = entry.photos
  const photo = photos[Math.min(photoIndex, photos.length - 1)]

  const selectYear = useCallback((year: number) => {
    setActiveYear(year)
    setPhotoIndex(0)
  }, [])

  const step = useCallback(
    (dir: number) => {
      setPhotoIndex((prev) => (prev + dir + photos.length) % photos.length)
    },
    [photos.length],
  )

  // all 26 archived photographs, in year order
  const moments = useMemo(
    () =>
      archiveYears
        .flatMap((item) => item.photos.map((shot) => ({ ...shot, year: item.year })))
        .map((shot, index) => ({ ...shot, index })),
    [],
  )

  const rows = useMemo(() => {
    const third = Math.ceil(moments.length / 3)
    return [moments.slice(0, third), moments.slice(third, third * 2), moments.slice(third * 2)]
  }, [moments])

  // The wall's photographs mount only as the section comes within a screen, then
  // load eagerly together — so it is never a row of empty frames when you arrive,
  // and the first paint is not asked to fetch 26 images.
  const wallOn = useInView(wallRef, { once: true, margin: '900px 0px 900px 0px' })

  // the wall keeps travelling while it is on screen, with or without a scroll
  const wallInView = useInView(wallRef, { margin: '300px 0px 300px 0px' })

  return (
    <section id="archive" ref={sectionRef} className="relative overflow-hidden bg-ink text-paper">
      <div className="mx-auto max-w-[1440px] px-6 pt-24 md:px-12 md:pt-36">
        <SectionMark index="04" label={t.archive.eyebrow} />

        <div className="mt-10 grid gap-8 md:mt-16 md:grid-cols-[minmax(0,1.25fr)_minmax(0,0.6fr)] md:items-end md:gap-16">
          <h2 className="d-xl max-w-[14em] text-paper">
            {t.archive.title.split(' ').slice(0, -1).join(' ')}{' '}
            <span className="serif-italic text-amber">{t.archive.title.split(' ').slice(-1)}</span>
          </h2>
          <p className="lede max-w-[24rem] text-paper/50 md:pb-2">{t.archive.subtitle}</p>
        </div>

        {/* ------------------------------------------------------ year rail */}
        <div className="hide-scroll mt-14 flex items-stretch gap-0 overflow-x-auto md:mt-20" role="group" aria-label={t.archive.title}>
          {archiveYears.map((item) => {
            const active = item.year === activeYear
            return (
              <button
                key={item.year}
                type="button"
                aria-pressed={active}
                onClick={() => selectYear(item.year)}
                className="group relative shrink-0 px-4 py-4 text-left transition-colors duration-500 first:pl-0 md:px-6 md:py-5"
              >
                <span
                  className={cn(
                    'block text-[1.05rem] font-medium tabular tracking-[-0.01em] transition-colors duration-500 md:text-[1.35rem]',
                    active ? 'text-amber' : 'text-paper/40 group-hover:text-paper/80',
                  )}
                >
                  {item.year}
                </span>
                <span
                  className={cn(
                    'label-sm mt-2 block tabular transition-colors duration-500',
                    active ? 'text-paper/45' : 'text-paper/20',
                  )}
                >
                  {String(item.photos.length).padStart(2, '0')}
                </span>
                <span
                  aria-hidden="true"
                  className={cn(
                    'absolute inset-x-4 bottom-1 h-px origin-left bg-amber transition-transform duration-500 first:left-0',
                    active ? 'scale-x-100' : 'scale-x-0',
                  )}
                />
              </button>
            )
          })}
        </div>

        {/* ------------------------------------------------- featured print */}
        <div className="mt-10 grid gap-10 md:mt-14 md:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] md:gap-16">
          <div>
            <AnimatePresence mode="wait" initial={false}>
              <motion.button
                key={`${entry.year}-${photo?.src}`}
                type="button"
                onClick={() => setLightbox(photoIndex)}
                initial={reduced ? false : { opacity: 0, clipPath: 'inset(0 0 100% 0)' }}
                animate={{ opacity: 1, clipPath: 'inset(0 0 0 0)' }}
                exit={reduced ? undefined : { opacity: 0 }}
                transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
                className="group block w-full text-left"
                aria-label={`${t.archive.gallery}: ${photo?.caption}`}
              >
                <span className="print print-lift relative block aspect-[4/5] w-full">
                  {photo ? (
                    <Image src={photo.src} alt={photo.caption} fill sizes="(max-width: 768px) 92vw, 52vw" loading="eager" className="object-cover" />
                  ) : null}
                </span>
              </motion.button>
            </AnimatePresence>
            <div className="mt-3 flex items-center justify-between gap-4">
              <span className="label-sm text-paper/40">{photo?.caption}</span>
              <span className="label-sm tabular shrink-0 text-paper/30">
                {String(Math.min(photoIndex + 1, photos.length)).padStart(2, '0')} / {String(photos.length).padStart(2, '0')}
              </span>
            </div>
          </div>

          <div className="flex flex-col justify-between">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={`meta-${entry.year}`}
                initial={reduced ? false : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduced ? undefined : { opacity: 0, y: -12 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              >
                <p className="label text-amber">{entry.year}</p>
                <h3 className="d-lg mt-4 max-w-[14em] text-paper">{entry.theme}</h3>
                {entry.verse ? (
                  <p className="serif-italic mt-6 max-w-[26rem] border-l border-amber/40 pl-5 text-[1.05rem] leading-snug text-paper/70">
                    {entry.verse}
                  </p>
                ) : null}
              </motion.div>
            </AnimatePresence>

            <div className="mt-10">
              {photos.length > 1 ? (
                <div className="hide-scroll flex gap-1.5 overflow-x-auto pb-1">
                  {photos.map((thumb, index) => (
                    <button
                      key={thumb.src}
                      type="button"
                      onClick={() => setPhotoIndex(index)}
                      aria-label={thumb.caption}
                      aria-pressed={index === photoIndex}
                      className={cn(
                        'print relative h-12 w-16 shrink-0 transition-opacity duration-300 md:h-14 md:w-20',
                        index === photoIndex ? 'opacity-100' : 'opacity-40 hover:opacity-90',
                      )}
                    >
                      <Image src={thumb.src} alt="" fill sizes="80px" loading="lazy" className="object-cover" />
                    </button>
                  ))}
                </div>
              ) : null}

              <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
                {photos.length > 1 ? (
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => step(-1)}
                      aria-label={t.archive.prev}
                      className="flex h-9 w-9 items-center justify-center text-paper/60 transition-colors hover:text-amber"
                    >
                      <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                        <path d="M15 5l-7 7 7 7" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </button>
                    <button
                      type="button"
                      onClick={() => step(1)}
                      aria-label={t.archive.next}
                      className="flex h-9 w-9 items-center justify-center text-paper/60 transition-colors hover:text-amber"
                    >
                      <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                        <path d="M9 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </button>
                  </div>
                ) : null}

                <button
                  type="button"
                  onClick={() => setLightbox(photoIndex)}
                  className="bracket label-sm text-paper/55 transition-colors hover:text-paper"
                >
                  {t.archive.gallery}
                </button>

                {entry.year === 2026 ? (
                  <>
                    <button
                      type="button"
                      onClick={onOpen2026}
                      className="bracket label-sm text-amber transition-colors hover:text-paper"
                    >
                      {t.archive.open2026}
                    </button>
                    <a
                      href="https://www.youtube.com/watch?v=d93nzLd1SPM"
                      target="_blank"
                      rel="noreferrer"
                      className="bracket label-sm text-paper/55 transition-colors hover:text-paper"
                    >
                      {t.archive.watch}
                    </a>
                  </>
                ) : null}
              </div>

              {entry.year === 2026 ? (
                <p className="label-sm mt-6 max-w-[22rem] text-paper/30">{t.archive.archive2026body}</p>
              ) : null}
            </div>
          </div>
        </div>
      </div>

      {/* ------------------------------------------------------ print wall */}
      <div ref={wallRef} className="relative mt-20 overflow-hidden md:mt-28">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-20 w-16 bg-gradient-to-r from-ink to-transparent md:w-24" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-20 w-16 bg-gradient-to-l from-ink to-transparent md:w-24" />
        <div className="space-y-3 md:space-y-4">
          {rows.map((row, rowIndex) => (
            <ArchiveRow
              key={`row-${rowIndex}`}
              items={row}
              dir={rowIndex === 1 ? -1 : 1}
              reduced={reduced}
              active={wallInView}
              loaded={wallOn}
              galleryLabel={t.archive.gallery}
              onOpen={setMomentLightbox}
            />
          ))}
        </div>
      </div>

      <div className="mx-auto max-w-[1440px] px-6 pb-24 pt-10 md:px-12 md:pb-36 md:pt-12">
        <div className="flex flex-wrap items-center justify-between gap-6">
          <p className="label-sm max-w-[30rem] text-paper/30">{t.archive.swipe}</p>
          <BracketLink onClick={onOpen2026}>{t.archive.archive2026}</BracketLink>
        </div>
      </div>

      {lightbox !== null ? (
        <Lightbox
          images={photos}
          index={lightbox}
          onIndexChange={(next) => {
            setLightbox(next)
            setPhotoIndex(next)
          }}
          onClose={() => setLightbox(null)}
        />
      ) : null}

      {momentLightbox !== null && momentLightbox >= 0 ? (
        <Lightbox
          images={moments}
          index={momentLightbox}
          onIndexChange={setMomentLightbox}
          onClose={() => setMomentLightbox(null)}
        />
      ) : null}
    </section>
  )
}
