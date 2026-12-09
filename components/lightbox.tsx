'use client'

import { AnimatePresence, motion } from 'framer-motion'
import Image from 'next/image'
import { useCallback, useEffect } from 'react'
import { useLang } from './lang-provider'
import { out5 } from './ui'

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
      className="fixed inset-0 z-[90] flex flex-col bg-ink-deep"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
      role="dialog"
      aria-modal="true"
      aria-label={current.caption}
      onClick={onClose}
    >
      <div className="flex items-center justify-between px-5 py-4 md:px-10 md:py-6" onClick={(event) => event.stopPropagation()}>
        <span className="label-sm tabular text-paper/50">
          {String(safeIndex + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
        </span>
        <button
          type="button"
          onClick={onClose}
          autoFocus
          className="label-sm flex items-center gap-2 text-paper/60 transition-colors hover:text-paper"
          aria-label={t.archive.close}
        >
          {t.nav.close}
          <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
            <path d="M5 5l14 14M19 5L5 19" strokeLinecap="round" />
          </svg>
        </button>
      </div>

      <div className="relative flex flex-1 items-center justify-center px-4 pb-2 md:px-20" onClick={(event) => event.stopPropagation()}>
        <AnimatePresence mode="wait">
          <motion.div
            key={current.src}
            initial={{ opacity: 0, clipPath: 'inset(0 0 100% 0)' }}
            animate={{ opacity: 1, clipPath: 'inset(0 0 0 0)' }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease: out5 }}
            drag={total > 1 ? 'x' : false}
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.14}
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
              className="h-full w-full select-none object-contain"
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
              className="absolute left-2 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center border border-paper/20 text-paper/70 transition-colors hover:border-amber hover:text-amber md:left-6"
            >
              <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
                <path d="M15 5l-7 7 7 7" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
            <button
              type="button"
              onClick={next}
              aria-label={t.archive.next}
              className="absolute right-2 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center border border-paper/20 text-paper/70 transition-colors hover:border-amber hover:text-amber md:right-6"
            >
              <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
                <path d="M9 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </>
        ) : null}
      </div>

      <div className="px-6 pb-6 text-center md:pb-8" onClick={(event) => event.stopPropagation()}>
        <p className="mx-auto max-w-2xl text-[10px] uppercase tracking-[0.18em] text-paper/55">{current.caption}</p>
        {total > 1 ? (
          <p className="label-sm mt-2 text-paper/25">
            ← {t.archive.prev} · {t.archive.next} →
          </p>
        ) : null}
      </div>
    </motion.div>
  )
}
