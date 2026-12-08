'use client'

import { AnimatePresence, motion } from 'framer-motion'
import Image from 'next/image'
import { useCallback, useEffect } from 'react'
import { useLang } from './lang-provider'
import { silk } from './ui'

export type LightboxImage = { src: string; caption: string; width?: number; height?: number }

export function Lightbox({
  images,
  index,
  onIndexChange,
  onClose,
}: {
  images: LightboxImage[]
  index: number
  onIndexChange: (next: number) => void
  onClose: () => void
}) {
  const { t } = useLang()
  const total = images.length
  const safeIndex = total ? ((index % total) + total) % total : 0
  const current = images[safeIndex]

  const next = useCallback(() => onIndexChange((safeIndex + 1) % total), [safeIndex, total, onIndexChange])
  const prev = useCallback(() => onIndexChange((safeIndex - 1 + total) % total), [safeIndex, total, onIndexChange])

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
      if (event.key === 'ArrowRight') next()
      if (event.key === 'ArrowLeft') prev()
    }
    document.addEventListener('keydown', onKey, true)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey, true)
      document.body.style.overflow = ''
    }
  }, [next, prev, onClose])

  if (!current) return null

  return (
      <motion.div
        className="fixed inset-0 z-[90] flex flex-col bg-midnight-deep/95 backdrop-blur-xl"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3 }}
        role="dialog"
        aria-modal="true"
        aria-label={current.caption}
        onClick={onClose}
      >
        <div className="flex items-center justify-between px-4 py-4 md:px-8" onClick={(event) => event.stopPropagation()}>
          <span className="eyebrow text-ivory/50">
            {safeIndex + 1} / {total}
          </span>
          <button
            type="button"
            onClick={onClose}
            autoFocus
            className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-ivory ring-1 ring-white/20 transition-colors hover:bg-white/20"
            aria-label={t.archive.close}
          >
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M5 5l14 14M19 5L5 19" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        <div
          className="relative flex flex-1 items-center justify-center px-3 pb-2 md:px-16"
          onClick={(event) => event.stopPropagation()}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={current.src}
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.01 }}
              transition={{ duration: 0.45, ease: silk }}
              drag={total > 1 ? 'x' : false}
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.16}
              onDragEnd={(_, info) => {
                const power = info.offset.x + info.velocity.x * 0.12
                if (power < -80) next()
                else if (power > 80) prev()
              }}
              style={{ touchAction: 'pan-y' }}
              className="relative flex h-full w-full cursor-grab items-center justify-center active:cursor-grabbing"
            >
              <Image
                src={current.src}
                alt={current.caption}
                width={current.width ?? 1600}
                height={current.height ?? 1100}
                draggable={false}
                className="h-full w-full select-none object-contain drop-shadow-[0_40px_120px_rgba(0,0,0,0.55)]"
                sizes="(max-width: 768px) 100vw, 90vw"
                unoptimized
              />
            </motion.div>
          </AnimatePresence>

          {total > 1 ? (
            <>
              <button
                type="button"
                onClick={prev}
                aria-label={t.archive.prev}
                className="absolute left-2 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-ivory ring-1 ring-white/20 backdrop-blur transition-colors hover:bg-white/20 md:left-5"
              >
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M15 5l-7 7 7 7" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
              <button
                type="button"
                onClick={next}
                aria-label={t.archive.next}
                className="absolute right-2 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-ivory ring-1 ring-white/20 backdrop-blur transition-colors hover:bg-white/20 md:right-5"
              >
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M9 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
            </>
          ) : null}
        </div>

        <div className="px-6 pb-6 text-center md:pb-7" onClick={(event) => event.stopPropagation()}>
          <p className="mx-auto max-w-2xl font-body text-xs uppercase tracking-[0.18em] text-ivory/55">
            {current.caption}
          </p>
          {total > 1 ? (
            <p className="mt-2 text-[9px] uppercase tracking-[0.22em] text-ivory/25">
              ← {t.archive.prev} · {t.archive.next} →
            </p>
          ) : null}
        </div>
      </motion.div>
  )
}
