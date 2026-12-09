'use client'

import Image from 'next/image'
import { useCallback, useEffect, useRef, useState } from 'react'
import type { MouseEvent as ReactMouseEvent, PointerEvent as ReactPointerEvent } from 'react'
import type { ArchivePhoto } from '@/lib/data'
import { cn } from './ui'

export type WallMoment = ArchivePhoto & { year: number; index: number }

/**
 * One row of the archive print wall.
 *
 * The row is a real horizontal scroller (`overflow-x-auto`), so a trackpad
 * swipe, a touch swipe and the arrow keys move it natively — that is the
 * sideways browsing the wall was missing. On top of that a small rAF loop
 * nudges `scrollLeft` a few pixels per second, so the strip keeps travelling
 * on its own even when the page is standing still.
 *
 * The items are printed three times in a row; the loop keeps `scrollLeft`
 * inside the span of a single copy and folds it over by exactly one copy
 * width when it leaves, which is pixel-identical — so both the drift and the
 * hand-scrolling feel endless and no blank edge is ever shown.
 *
 * `dir` is the way the strip travels: 1 → to the left, -1 → to the right.
 */
export function ArchiveRow({
  items,
  dir,
  reduced,
  active,
  loaded,
  galleryLabel,
  onOpen,
}: {
  items: WallMoment[]
  dir: 1 | -1
  reduced: boolean
  active: boolean
  loaded: boolean
  galleryLabel: string
  onOpen: (index: number) => void
}) {
  const scrollerRef = useRef<HTMLDivElement>(null)
  const copyRef = useRef<HTMLDivElement>(null)
  const periodRef = useRef(0)
  const posRef = useRef(0)
  const speedRef = useRef(0)
  const pausedRef = useRef(false)
  const resumeTimer = useRef<number | null>(null)
  const suppressClickRef = useRef(false)
  const dragRef = useRef({ active: false, moved: false, startX: 0, startLeft: 0, pointerId: -1 })
  const [dragging, setDragging] = useState(false)

  const copies = reduced ? 1 : 3

  /* ---------------------------------------------------- pause / resume --- */

  const hold = useCallback(() => {
    if (resumeTimer.current !== null) {
      window.clearTimeout(resumeTimer.current)
      resumeTimer.current = null
    }
    pausedRef.current = true
  }, [])

  const release = useCallback((delay = 0) => {
    if (resumeTimer.current !== null) window.clearTimeout(resumeTimer.current)
    resumeTimer.current = window.setTimeout(() => {
      pausedRef.current = false
      resumeTimer.current = null
    }, delay)
  }, [])

  useEffect(() => () => {
    if (resumeTimer.current !== null) window.clearTimeout(resumeTimer.current)
  }, [])

  /* ---------------------------------------------------- measure a copy --- */

  useEffect(() => {
    const scroller = scrollerRef.current
    const copy = copyRef.current
    if (!scroller || !copy) return

    const measure = () => {
      const width = copy.offsetWidth
      if (!width) return
      const first = periodRef.current === 0
      periodRef.current = width
      if (reduced) {
        // reduced motion: the strip is a plain scroller, starting at its head
        scroller.scrollLeft = 0
        posRef.current = 0
        return
      }
      if (first) {
        // start in the middle copy so there is a full copy to travel into in
        // both directions
        scroller.scrollLeft = width
        posRef.current = width
      } else {
        const maxLeft = scroller.scrollWidth - scroller.clientWidth
        scroller.scrollLeft = Math.min(Math.max(scroller.scrollLeft, 0), Math.max(maxLeft, 0))
        posRef.current = scroller.scrollLeft
      }
    }

    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(copy)
    window.addEventListener('resize', measure)
    return () => {
      observer.disconnect()
      window.removeEventListener('resize', measure)
    }
  }, [reduced, copies])

  /* ------------------------------------------------- continuous motion --- */

  useEffect(() => {
    if (reduced) return
    const scroller = scrollerRef.current
    if (!scroller) return

    let frame = 0
    let last = performance.now()

    const tick = (now: number) => {
      frame = requestAnimationFrame(tick)
      const dt = Math.min((now - last) / 1000, 0.064)
      last = now

      const period = periodRef.current
      if (!period) return
      const maxLeft = scroller.scrollWidth - scroller.clientWidth
      if (maxLeft <= 0) return

      // off screen, hovered, being dragged or being swiped: stand still and
      // follow whatever the reader is doing to the strip
      if (!active || pausedRef.current) {
        speedRef.current = 0
        posRef.current = scroller.scrollLeft
        return
      }

      // the strip was moved by a swipe, a trackpad flick or a scrollbar — take
      // that position over instead of snapping back
      if (Math.abs(scroller.scrollLeft - posRef.current) > 2) {
        posRef.current = scroller.scrollLeft
      }

      // a photograph a little wider takes a little longer to pass: the pace
      // stays calm and cinematic at every width
      const pace = Math.min(26, Math.max(8, (period / Math.max(items.length, 1)) * 0.075))
      speedRef.current += (pace - speedRef.current) * Math.min(1, dt * 1.6)

      let next = posRef.current + dir * speedRef.current * dt

      // fold over inside one copy: the copies are identical, so stepping by a
      // copy width is invisible and there is always more strip on both sides
      const low = period * 0.25
      const high = Math.min(period * 2.05, maxLeft - period * 0.12)
      if (high > low) {
        while (next > high) next -= period
        while (next < low) next += period
      }
      next = Math.max(0, Math.min(next, maxLeft))

      posRef.current = next
      scroller.scrollLeft = next
    }

    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [reduced, active, dir, items.length])

  /* -------------------------------------------------------- drag to scroll --- */

  const onPointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    const scroller = scrollerRef.current
    if (!scroller) return
    if (event.pointerType === 'touch') {
      hold()
      return
    }
    if (event.button !== 0) return
    dragRef.current = {
      active: true,
      moved: false,
      startX: event.clientX,
      startLeft: scroller.scrollLeft,
      pointerId: event.pointerId,
    }
    hold()
  }

  const onPointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    const scroller = scrollerRef.current
    const drag = dragRef.current
    if (!scroller || !drag.active) return
    const dx = event.clientX - drag.startX
    if (!drag.moved) {
      if (Math.abs(dx) <= 5) return
      drag.moved = true
      setDragging(true)
      if (event.currentTarget.setPointerCapture) {
        try {
          event.currentTarget.setPointerCapture(drag.pointerId)
        } catch {
          /* the pointer is already gone */
        }
      }
    }
    scroller.scrollLeft = drag.startLeft - dx
    posRef.current = scroller.scrollLeft
  }

  const endDrag = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.pointerType === 'touch') {
      release(1100)
      return
    }
    const drag = dragRef.current
    if (!drag.active) return
    drag.active = false
    if (drag.moved) {
      // a drag that started on a photo should not also open the lightbox
      suppressClickRef.current = true
      window.setTimeout(() => {
        suppressClickRef.current = false
      }, 320)
      setDragging(false)
    }
    if (event.currentTarget.hasPointerCapture?.(drag.pointerId)) {
      try {
        event.currentTarget.releasePointerCapture(drag.pointerId)
      } catch {
        /* already released */
      }
    }
    release(700)
  }

  const onClickCapture = (event: ReactMouseEvent<HTMLDivElement>) => {
    if (!suppressClickRef.current) return
    event.preventDefault()
    event.stopPropagation()
    suppressClickRef.current = false
  }

  /* ---------------------------------------------------------------- render --- */

  return (
    <div
      ref={scrollerRef}
      className={cn(
        'hide-scroll flex overflow-x-auto overscroll-x-contain select-none',
        dragging ? 'cursor-grabbing' : 'cursor-grab',
      )}
      role="group"
      aria-label={galleryLabel}
      data-wall-row={dir === 1 ? 'left' : 'right'}
      tabIndex={0}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={endDrag}
      onPointerCancel={endDrag}
      onPointerEnter={(event) => {
        if (event.pointerType === 'mouse') hold()
      }}
      onPointerLeave={(event) => {
        if (event.pointerType === 'mouse') release(600)
      }}
      onClickCapture={onClickCapture}
    >
      {Array.from({ length: copies }, (_, copy) => (
        <div
          key={`copy-${copy}`}
          ref={copy === 0 ? copyRef : undefined}
          className="flex shrink-0 gap-3 pr-3 md:gap-4 md:pr-4"
          aria-hidden={copy > 0 ? true : undefined}
        >
          {items.map((moment, index) => (
            <button
              key={`${copy}-${moment.src}-${index}`}
              type="button"
              tabIndex={copy > 0 ? -1 : undefined}
              onClick={() => onOpen(moment.index)}
              onDragStart={(event) => event.preventDefault()}
              className="print print-mat group relative h-[22vh] w-[34vw] shrink-0 md:h-[30vh] md:w-[19vw]"
              aria-label={`${galleryLabel}: ${moment.caption}`}
            >
              {loaded ? (
                <Image
                  src={moment.src}
                  alt={copy > 0 ? '' : moment.caption}
                  fill
                  sizes="(max-width: 768px) 34vw, 19vw"
                  loading="eager"
                  draggable={false}
                  className="object-cover transition-transform duration-[1400ms] ease-silk group-hover:scale-[1.04]"
                />
              ) : null}
              <span className="pointer-events-none absolute inset-x-0 bottom-0 z-10 flex items-end justify-between px-2.5 pb-2 text-left">
                <span className="label-sm text-paper/80">{moment.year}</span>
              </span>
            </button>
          ))}
        </div>
      ))}
    </div>
  )
}
