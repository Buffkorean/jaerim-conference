'use client'

import { motion, useScroll, useSpring, useTransform } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import { Countdown } from './countdown'
import { Marquee } from './marquee'
import { RegisterCta } from './register-cta'
import { useLang } from './lang-provider'
import { cn, useReducedMotionSafe } from './ui'

const FILM_SRC = '/video/ark-loop.mp4'
const FILM_POSTER = '/video/ark-loop-poster.jpg'
const NARRATION_SRC = '/video/ark-narration.mp3'

/**
 * Hero — a cinematic stage.
 *
 * The room is a seamless ark film; the headline stands in it. The film is
 * composed, not decorated: it scales and drifts as the hero scrolls out, and a
 * scrim deepens so the type never fights the picture. If the films are not in
 * `public/video/` yet, the poster → ink gradient fallback shows instead and
 * nothing shifts.
 */
export function Hero() {
  const { t, isKo } = useLang()
  const reduced = useReducedMotionSafe()
  const sectionRef = useRef<HTMLDivElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)
  const narrationRef = useRef<HTMLAudioElement | null>(null)
  const narrationPlayed = useRef(false)

  const [hasFilm, setHasFilm] = useState(false)
  const [soundOn, setSoundOn] = useState(false)

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end end'] })
  const q = useSpring(scrollYProgress, { stiffness: 120, damping: 26, mass: 0.4, restDelta: 0.0004 })

  const contentY = useTransform(q, [0, 1], [0, -70])
  const contentOpacity = useTransform(q, [0, 0.8], [1, 0.45])
  const tracking = useTransform(q, [0, 1], ['-0.045em', '-0.075em'])
  const filmScale = useTransform(q, [0, 1], [1, 1.12])
  const filmY = useTransform(q, [0, 1], ['0%', '-6%'])
  const scrimDeepen = useTransform(q, [0, 1], [0, 0.28])

  /* ------------------------------------------------ the film's availability */
  useEffect(() => {
    if (reduced) return
    let alive = true
    fetch(FILM_SRC, { method: 'HEAD' })
      .then((response) => {
        if (alive && response.ok) setHasFilm(true)
      })
      .catch(() => {
        /* no film yet — the poster/gradient fallback stands in */
      })
    return () => {
      alive = false
    }
  }, [reduced])

  /* --------------------------------------------- play only while in the room */
  useEffect(() => {
    const node = sectionRef.current
    const video = videoRef.current
    if (!node || !video) return
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries.some((entry) => entry.isIntersecting)
        if (visible) void video.play().catch(() => undefined)
        else {
          video.pause()
          narrationRef.current?.pause()
        }
      },
      { threshold: 0.02 },
    )
    io.observe(node)
    return () => io.disconnect()
  }, [hasFilm])

  useEffect(() => {
    const video = videoRef.current
    if (!video) return
    video.muted = true
    video.volume = 1
  }, [hasFilm])

  const toggleSound = () => {
    const next = !soundOn
    setSoundOn(next)
    const video = videoRef.current

    if (!next) {
      if (video) video.muted = true
      narrationRef.current?.pause()
      return
    }

    if (video) {
      video.muted = false
      video.volume = 1
      void video.play().catch(() => undefined)
    }

    // The narration speaks once per visit, over the film, and never loops.
    if (narrationPlayed.current) return
    if (!narrationRef.current) {
      const audio = new Audio(NARRATION_SRC)
      audio.preload = 'auto'
      audio.volume = 0.9
      narrationRef.current = audio
    }
    narrationPlayed.current = true
    narrationRef.current.currentTime = 0
    void narrationRef.current.play().catch(() => undefined)
  }

  useEffect(
    () => () => {
      narrationRef.current?.pause()
    },
    [],
  )
  const lines = [t.hero.top, t.hero.mid, t.hero.bottom]

  return (
    <section ref={sectionRef} id="hero" className={cn('relative isolate bg-ink text-paper', reduced ? 'h-[100svh]' : 'h-[135vh]')}>
      <div className="sticky top-0 h-[100svh] w-full overflow-hidden">
        {/* --------------------------------------------------------- the room */}
        <motion.div
          aria-hidden="true"
          style={reduced ? undefined : { scale: filmScale, y: filmY }}
          className="absolute inset-0 -z-10"
        >
          {/* poster → ink gradient. Both layers are CSS, so a missing poster
              simply reveals the gradient: never a black box, never a shift. */}
          <div
            className="hero-wipe absolute inset-0"
            style={{
              backgroundImage: `url(${FILM_POSTER}), linear-gradient(158deg, #1b1e23 0%, #101215 38%, #1c1710 72%, #0a0b0c 100%)`,
              backgroundSize: 'cover, cover',
              backgroundPosition: '50% 50%, 50% 50%',
            }}
          />
          {hasFilm && !reduced ? (
            <video
              ref={videoRef}
              className="hero-wipe absolute inset-0 h-full w-full object-cover"
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              poster={FILM_POSTER}
              disablePictureInPicture
              tabIndex={-1}
            >
              <source src={FILM_SRC} type="video/mp4" />
            </video>
          ) : null}
        </motion.div>

        {/* the scrim: ink, bottom 70% → top-left 20%. No colour cast over the film. */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0"
          style={{
            backgroundImage:
              'linear-gradient(to top, rgba(10,11,12,0.74) 0%, rgba(10,11,12,0.46) 34%, rgba(10,11,12,0.22) 74%, rgba(10,11,12,0.18) 100%)',
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0"
          style={{
            backgroundImage:
              'linear-gradient(100deg, rgba(10,11,12,0.58) 0%, rgba(10,11,12,0.34) 32%, rgba(10,11,12,0.06) 62%, rgba(10,11,12,0.16) 100%)',
          }}
        />
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 z-0 h-[18svh] bg-gradient-to-b from-ink/70 to-transparent" />
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 bg-ink"
          style={{ opacity: reduced ? 0 : scrimDeepen }}
        />

        {/* ---------------------------------------------------------- the type */}
        <div className="relative z-10 flex h-full flex-col justify-between px-6 pb-[62px] pt-[calc(env(safe-area-inset-top)+82px)] md:px-12 md:pb-[74px] md:pt-[104px]">
          <div className="hero-fade flex items-center gap-4" style={{ animationDelay: '0.1s' }}>
            <span className="block h-px w-10 bg-amber" aria-hidden="true" />
            <p className="label text-paper/60">{t.hero.eyebrow}</p>
          </div>

          <div className="mt-auto">
            <motion.div style={reduced ? undefined : { y: contentY, opacity: contentOpacity }}>
              <h1 className={cn('w-full', isKo && 'ko-type')}>
                <span className="sr-only">
                  {t.hero.eyebrow} — {lines.join(' ')}
                </span>
                <motion.span aria-hidden="true" className="block" style={{ letterSpacing: reduced ? undefined : tracking }}>
                  {lines.map((line, index) => (
                    <span key={line} className="block overflow-hidden pb-[0.04em]">
                      <span className="hero-line d-hero block" style={{ animationDelay: `${0.28 + index * 0.075}s` }}>
                        {index === 2 ? <span className="serif-italic text-amber">{line}</span> : <span className="text-paper">{line}</span>}
                      </span>
                    </span>
                  ))}
                </motion.span>
              </h1>

              <div className="hair mt-7 max-w-[52rem] md:mt-9" />

              <div className="grid gap-5 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-end md:gap-12">
                <div>
                  <p className="d-md text-paper">{t.hero.dates}</p>
                  <p className="label-sm mt-2 text-paper/45">{t.hero.venue}</p>
                </div>
                <blockquote className="max-w-[26rem] border-l border-amber/50 pl-4">
                  <p className="serif-italic text-[0.95rem] leading-snug text-paper/80 md:text-[1.05rem]">{t.hero.scripture}</p>
                  <cite className="label-sm mt-1.5 block not-italic text-amber/80">{t.hero.ref}</cite>
                </blockquote>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-x-7 gap-y-3 md:mt-7">
                <RegisterCta />
                <a href="#archive" className="bracket label-sm text-paper/60 transition-colors duration-300 hover:text-paper">
                  {t.hero.ctaSecondary}
                </a>
              </div>
            </motion.div>

            {/* lower edge: countdown left, sound right */}
            <motion.div
              style={reduced ? undefined : { opacity: contentOpacity }}
              className="mt-7 flex flex-wrap items-end justify-between gap-5 md:mt-9"
            >
              <Countdown compact />
              <button
                type="button"
                onClick={toggleSound}
                aria-pressed={soundOn}
                aria-label={soundOn ? t.hero.soundOff : t.hero.soundOn}
                className="group flex items-center gap-2.5 self-end text-paper/45 transition-colors duration-300 hover:text-paper"
              >
                <span className="flex h-6 w-6 items-center justify-center" aria-hidden="true">
                  <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M4 9.5h3.2L12 5.6v12.8L7.2 14.5H4z" />
                    {soundOn ? (
                      <>
                        <path d="M15.6 9.2a4 4 0 010 5.6" />
                        <path d="M18.2 6.6a7.6 7.6 0 010 10.8" />
                      </>
                    ) : (
                      <>
                        <path d="M15.6 9.6l4.4 4.8" />
                        <path d="M20 9.6l-4.4 4.8" />
                      </>
                    )}
                  </svg>
                </span>
                <span className="label-sm whitespace-nowrap">{soundOn ? t.hero.soundOff : t.hero.soundOn}</span>
              </button>
            </motion.div>
          </div>
        </div>

        {/* the ticker closes the room: it rides the hero's bottom edge and
            leaves with it */}
        <div className="absolute inset-x-0 bottom-0 z-20">
          <Marquee />
        </div>
      </div>
    </section>
  )
}
