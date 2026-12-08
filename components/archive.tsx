'use client'

import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import Image from 'next/image'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { archiveYears } from '@/lib/data'
import { useLang } from './lang-provider'
import { Lightbox } from './lightbox'
import { cn, silk, useReducedMotionSafe } from './ui'
import { DepthLayer } from './ui'

export function Archive({ onOpen2026 }: { onOpen2026: () => void }) {
  const { t, lang } = useLang()
  const reduced = useReducedMotionSafe()
  const [activeYear, setActiveYear] = useState(2026)
  const [direction, setDirection] = useState(-1)
  const [photoIndex, setPhotoIndex] = useState(0)
  const [lightbox, setLightbox] = useState<number | null>(null)
  const [momentLightbox, setMomentLightbox] = useState<number | null>(null)
  const [stripPaused, setStripPaused] = useState(false)
  const momentsRef = useRef<HTMLDivElement>(null)
  const resumeTimer = useRef<number | null>(null)

  const stripRef = useRef<HTMLDivElement>(null)

  const selectYear = useCallback((year: number) => {
    setActiveYear((prev) => {
      setDirection(year > prev ? 1 : -1)
      return year
    })
  }, [])

  useEffect(() => {
    const handler = (event: Event) => {
      const detail = (event as CustomEvent<number>).detail
      if (typeof detail === 'number') selectYear(detail)
    }
    window.addEventListener('jaerim:year', handler as EventListener)
    return () => window.removeEventListener('jaerim:year', handler as EventListener)
  }, [selectYear])

  const entry = useMemo(
    () => archiveYears.find((item) => item.year === activeYear) ?? archiveYears[archiveYears.length - 1],
    [activeYear],
  )

  useEffect(() => {
    setPhotoIndex(0)
  }, [activeYear])

  useEffect(() => {
    const strip = stripRef.current
    if (!strip) return
    const button = strip.querySelector<HTMLButtonElement>(`[data-year="${activeYear}"]`)
    if (button) {
      const target = button.offsetLeft - strip.clientWidth / 2 + button.clientWidth / 2
      strip.scrollTo({ left: Math.max(target, 0), behavior: 'smooth' })
    }
  }, [activeYear])

  const photos = entry.photos
  const photo = photos[Math.min(photoIndex, photos.length - 1)]

  // every archived photo, in year order, for the swipeable strip
  const moments = useMemo(
    () =>
      archiveYears
        .flatMap((item) => item.photos.map((shot) => ({ ...shot, year: item.year })))
        .slice(0, 60),
    [],
  )

  // pointer tilt (inner layer) — kept separate from the year-swap transform
  const rx = useSpring(useMotionValue(0), { stiffness: 140, damping: 18 })
  const ry = useSpring(useMotionValue(0), { stiffness: 140, damping: 18 })
  const tiltRotateX = useTransform(rx, (v) => `${v}deg`)
  const tiltRotateY = useTransform(ry, (v) => `${v}deg`)

  const onTilt = useCallback(
    (event: React.MouseEvent<HTMLDivElement>) => {
      if (reduced) return
      const rect = event.currentTarget.getBoundingClientRect()
      const px = (event.clientX - rect.left) / rect.width - 0.5
      const py = (event.clientY - rect.top) / rect.height - 0.5
      ry.set(px * 10)
      rx.set(-py * 8)
    },
    [reduced, rx, ry],
  )

  const resetTilt = useCallback(() => {
    rx.set(0)
    ry.set(0)
  }, [rx, ry])

  const step = useCallback(
    (dir: number) => {
      setPhotoIndex((prev) => {
        const next = (prev + dir + photos.length) % photos.length
        return next
      })
    },
    [photos.length],
  )

  const pauseStrip = useCallback((resumeAfter = 0) => {
    setStripPaused(true)
    if (resumeTimer.current) window.clearTimeout(resumeTimer.current)
    if (resumeAfter > 0) {
      resumeTimer.current = window.setTimeout(() => setStripPaused(false), resumeAfter)
    }
  }, [])

  useEffect(() => () => {
    if (resumeTimer.current) window.clearTimeout(resumeTimer.current)
  }, [])

  const scrollStrip = useCallback((dir: number) => {
    const el = momentsRef.current
    if (!el) return
    const card = el.querySelector<HTMLElement>('[data-moment]')
    const stepSize = card ? card.offsetWidth + 12 : 160
    pauseStrip(2200)
    el.scrollBy({ left: dir * stepSize * 2, behavior: 'smooth' })
  }, [pauseStrip])

  // gentle auto-rotation: pauses on hover/touch/focus and never blocks manual scrolling
  useEffect(() => {
    if (reduced || stripPaused || momentLightbox !== null) return
    const id = window.setInterval(() => {
      const el = momentsRef.current
      if (!el) return
      const card = el.querySelector<HTMLElement>('[data-moment]')
      const stepSize = card ? card.offsetWidth + 12 : 160
      const max = el.scrollWidth - el.clientWidth
      if (max <= 8) return
      if (el.scrollLeft >= max - 8) el.scrollTo({ left: 0, behavior: 'smooth' })
      else el.scrollBy({ left: stepSize, behavior: 'smooth' })
    }, 4800)
    return () => window.clearInterval(id)
  }, [reduced, stripPaused, momentLightbox])

  return (
    <section id="archive" className="relative overflow-hidden bg-midnight py-12 text-ivory md:py-16">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-0 h-px w-2/3 -translate-x-1/2 bg-gradient-to-r from-transparent via-gold/30 to-transparent" />
        <div className="absolute -right-40 bottom-0 h-[520px] w-[520px] rounded-full bg-sky/15 blur-[130px]" />
      </div>

      <DepthLayer className="relative">
      <div className="relative mx-auto max-w-[1320px] px-5 md:px-10">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.8, ease: silk }}
              className="eyebrow mb-4 text-gold-pale/75"
            >
              {t.archive.eyebrow}
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 1, ease: silk, delay: 0.06 }}
              className="font-display display-lg max-w-2xl font-light text-ivory"
            >
              {t.archive.title}
            </motion.h2>
          </div>
          <p className="max-w-xs text-sm leading-relaxed text-ivory/50">{t.archive.subtitle}</p>
        </div>

        {/* year tabs */}
        <div ref={stripRef} className="no-scrollbar mt-10 flex gap-1 overflow-x-auto pb-1 md:mt-12">
          {archiveYears.map((item) => {
            const active = item.year === activeYear
            return (
              <button
                key={item.year}
                type="button"
                data-year={item.year}
                onClick={() => selectYear(item.year)}
                aria-pressed={active}
                className={cn(
                  'relative shrink-0 rounded-full px-4 py-2 font-display text-sm transition-colors duration-300 md:text-base',
                  active ? 'text-midnight' : 'text-ivory/55 hover:text-ivory',
                )}
              >
                {active ? (
                  <motion.span
                    layoutId="year-pill"
                    className="absolute inset-0 rounded-full bg-gold-pale shadow-[0_10px_30px_-12px_rgba(232,193,112,0.85)]"
                    transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                  />
                ) : null}
                <span className="relative z-10">{item.year}</span>
                {item.year === 2026 ? (
                  <span
                    className={cn(
                      'relative z-10 ml-1.5 rounded-full px-1.5 py-0.5 text-[8px] uppercase tracking-[0.14em]',
                      active ? 'bg-midnight/10 text-midnight/70' : 'bg-white/10 text-ivory/50',
                    )}
                  >
                    {` ${lang === 'ko' ? '아카이브' : 'Archive'}`}
                  </span>
                ) : null}
              </button>
            )
          })}
        </div>

        <div className="mt-8 grid gap-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-12">
          {/* photo card */}
          <div className="relative [perspective:1400px]">
            <AnimatePresence mode="wait" custom={direction} initial={false}>
              <motion.div
                key={`${entry.year}-${photo?.src}`}
                custom={direction}
                initial={{ opacity: 0, rotateY: direction > 0 ? 22 : -22, scale: 0.93, x: direction * 48 }}
                animate={{ opacity: 1, rotateY: 0, scale: 1, x: 0 }}
                exit={{ opacity: 0, rotateY: direction > 0 ? -18 : 18, scale: 0.93, x: -direction * 40 }}
                transition={{ duration: 0.62, ease: silk }}
                style={{ transformStyle: 'preserve-3d' }}
                className="group relative"
              >
                <motion.div
                  onMouseMove={onTilt}
                  onMouseLeave={resetTilt}
                  style={{ rotateX: tiltRotateX, rotateY: tiltRotateY, transformPerspective: 1200 }}
                >
                  <button
                    type="button"
                    onClick={() => setLightbox(photoIndex)}
                    className="relative block w-full overflow-hidden rounded-sm border border-white/15 bg-midnight-deep text-left shadow-[0_50px_120px_-50px_rgba(0,0,0,0.9)]"
                    aria-label={`${t.archive.gallery}: ${photo?.caption}`}
                  >
                    <div className="relative aspect-[4/3] w-full overflow-hidden bg-midnight-deep">
                      {photo ? (
                        <Image
                          src={photo.src}
                          alt={photo.caption}
                          fill
                          sizes="(max-width: 1024px) 92vw, 58vw"
                          unoptimized
                          className="object-cover transition-transform duration-[1400ms] ease-silk group-hover:scale-[1.05]"
                        />
                      ) : null}
                      <div className="absolute inset-0 bg-gradient-to-t from-midnight/85 via-midnight/5 to-transparent" />
                      <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5">
                        <div>
                          <p className="font-display text-2xl font-light text-ivory">{entry.year}</p>
                          <p className="mt-1 text-[10px] uppercase tracking-[0.22em] text-gold-pale/80">
                            {entry.theme.replace(/^JAERIM (Conference )?/, '')}
                          </p>
                        </div>
                        <span className="rounded-full border border-white/25 bg-white/10 px-3 py-1 text-[9px] uppercase tracking-[0.2em] text-ivory/70 backdrop-blur">
                          {photos.length} {t.archive.photos}
                        </span>
                      </div>
                    </div>
                  </button>

                  {photos.length > 1 ? (
                    <div className="mt-4 flex items-center justify-between">
                      <div className="flex gap-1.5">
                        {photos.map((thumb, index) => (
                          <button
                            key={thumb.src}
                            type="button"
                            onClick={() => setPhotoIndex(index)}
                            aria-label={thumb.caption}
                            aria-pressed={index === photoIndex}
                            className={cn(
                              'relative h-10 w-14 overflow-hidden rounded-[2px] border transition-all duration-300',
                              index === photoIndex
                                ? 'border-gold-pale opacity-100'
                                : 'border-white/15 opacity-55 hover:opacity-90',
                            )}
                          >
                            <Image src={thumb.src} alt="" fill sizes="56px" unoptimized className="object-cover" />
                          </button>
                        ))}
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => step(-1)}
                          aria-label={t.archive.prev}
                          className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 text-ivory/70 transition-colors hover:border-gold/50 hover:text-ivory"
                        >
                          <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="1.6">
                            <path d="M15 5l-7 7 7 7" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                        </button>
                        <button
                          type="button"
                          onClick={() => step(1)}
                          aria-label={t.archive.next}
                          className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 text-ivory/70 transition-colors hover:border-gold/50 hover:text-ivory"
                        >
                          <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="1.6">
                            <path d="M9 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                        </button>
                      </div>
                    </div>
                  ) : null}
                </motion.div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* info panel */}
          <div className="relative flex flex-col justify-between rounded-sm border border-white/10 bg-white/[0.03] p-6 backdrop-blur-sm md:p-8">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={`info-${entry.year}`}
                initial={{ opacity: 0, y: direction * 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: direction * -14 }}
                transition={{ duration: 0.5, ease: silk }}
              >
                <p className="eyebrow text-gold-pale/60">{lang === 'ko' ? '주제' : 'Theme'}</p>
                <h3 className="mt-3 font-display text-2xl font-light leading-tight text-ivory md:text-3xl">
                  {entry.theme}
                </h3>
                {entry.verse ? (
                  <p className="mt-5 border-l border-gold/40 pl-4 font-display text-base italic leading-relaxed text-ivory/75">
                    {entry.verse}
                  </p>
                ) : null}
                <p className="mt-6 text-xs leading-relaxed text-ivory/45">{photo?.caption}</p>
              </motion.div>
            </AnimatePresence>

            <div className="mt-8 space-y-3">
              <button
                type="button"
                onClick={() => setLightbox(photoIndex)}
                className="group flex w-full items-center justify-between rounded-sm border border-white/15 px-4 py-3 text-left text-[11px] uppercase tracking-[0.18em] text-ivory/70 transition-colors hover:border-gold/40 hover:text-ivory"
              >
                {t.archive.gallery}
                <span className="flex items-center gap-2 text-gold-pale/80">
                  {photos.length} {t.archive.photos}
                  <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" strokeWidth="1.6">
                    <path d="M5 12h14M13 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
              </button>

              {entry.year === 2026 ? (
                <>
                  <button
                    type="button"
                    onClick={onOpen2026}
                    className="group flex w-full items-center justify-between rounded-sm bg-gold-pale px-4 py-3 text-left text-[11px] uppercase tracking-[0.18em] text-midnight transition-colors hover:bg-ivory"
                  >
                    {t.archive.open2026}
                    <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" strokeWidth="1.8">
                      <path d="M5 12h14M13 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </button>
                  <a
                    href="https://www.youtube.com/watch?v=d93nzLd1SPM"
                    target="_blank"
                    rel="noreferrer"
                    className="flex w-full items-center justify-between rounded-sm border border-white/15 px-4 py-3 text-[11px] uppercase tracking-[0.18em] text-ivory/60 transition-colors hover:border-gold/40 hover:text-ivory"
                  >
                    {t.archive.watch}
                    <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="currentColor" aria-hidden="true">
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </a>
                </>
              ) : (
                <p className="text-[10px] uppercase tracking-[0.2em] text-ivory/30">{t.archive.archive2026body}</p>
              )}
            </div>
          </div>
        </div>

        {/* photo strip — native horizontal scroll with snap; tap a photo for full screen */}
        <div className="relative mt-8 rounded-sm border border-white/10 bg-white/[0.02] md:mt-10">
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-midnight to-transparent md:w-16" />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-midnight to-transparent md:w-16" />
          <div
            ref={momentsRef}
            role="region"
            aria-label={t.archive.gallery}
            className="no-scrollbar flex snap-x snap-mandatory gap-3 overflow-x-auto overscroll-x-contain scroll-smooth px-3 py-4 touch-pan-x"
            onPointerEnter={() => pauseStrip()}
            onPointerLeave={() => pauseStrip(1500)}
            onTouchStart={() => pauseStrip()}
            onTouchEnd={() => pauseStrip(3500)}
            onFocus={() => pauseStrip()}
            onBlur={() => pauseStrip(2000)}
          >
            {moments.map((moment, index) => (
              <button
                type="button"
                data-moment
                key={`${moment.src}-${index}`}
                onClick={() => setMomentLightbox(index)}
                aria-label={`${t.archive.gallery}: ${moment.caption}`}
                className="group relative h-24 w-32 shrink-0 snap-start overflow-hidden rounded-[2px] border border-white/10 transition-colors duration-300 hover:border-gold/50 focus-visible:border-gold-pale md:h-28 md:w-40"
              >
                <Image
                  src={moment.src}
                  alt={moment.caption}
                  fill
                  sizes="160px"
                  unoptimized
                  draggable={false}
                  className="pointer-events-none object-cover opacity-80 transition-all duration-500 group-hover:scale-[1.06] group-hover:opacity-100"
                />
                <span className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-midnight/90 to-transparent px-2 pb-1 pt-4 text-left text-[8px] uppercase tracking-[0.18em] text-gold-pale/80">
                  {moment.year}
                </span>
                <span className="pointer-events-none absolute inset-0 flex items-center justify-center bg-midnight/25 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-midnight/60 ring-1 ring-white/40 backdrop-blur">
                    <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 text-ivory" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
                      <path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                </span>
              </button>
            ))}
          </div>

          <div className="flex items-center justify-between gap-3 px-3 pb-3">
            <p className="text-[9px] uppercase tracking-[0.2em] text-ivory/35">{t.archive.swipe}</p>
            <div className="flex shrink-0 items-center gap-1.5">
              <button
                type="button"
                onClick={() => scrollStrip(-1)}
                aria-label={t.archive.prev}
                className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 text-ivory/70 transition-colors hover:border-gold/50 hover:text-ivory"
              >
                <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="1.6">
                  <path d="M15 5l-7 7 7 7" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
              <button
                type="button"
                onClick={() => scrollStrip(1)}
                aria-label={t.archive.next}
                className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 text-ivory/70 transition-colors hover:border-gold/50 hover:text-ivory"
              >
                <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="1.6">
                  <path d="M9 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
            </div>
          </div>
        </div>

        <p className="mt-8 text-[10px] uppercase tracking-[0.24em] text-ivory/30">{t.archive.hint}</p>
      </div>
      </DepthLayer>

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

      {momentLightbox !== null ? (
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
