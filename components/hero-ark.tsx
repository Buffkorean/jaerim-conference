'use client'

import { motion, useTransform, type MotionValue } from 'framer-motion'
import { cn } from './ui'

/**
 * Noah's ark + the animals — hand-drawn vector silhouettes for the v4 hero.
 *
 * Everything here is plain SVG (fills and strokes, no filters, no images), so it
 * paints instantly and animates on the GPU. Geometry is authored on a fixed
 * local baseline; the caller scales the whole piece with CSS.
 */

/* ------------------------------------------------------------------ ark --- */
/**
 * The ark. viewBox 0 0 360 260 with the waterline at y=250, so the caller can
 * anchor the element's bottom edge to the water surface.
 * The gangway runs down-left out of the viewBox (the SVG is `overflow-visible`).
 */
export function ArkArt({ className, rampOpacity }: { className?: string; rampOpacity?: MotionValue<number> }) {
  return (
    <svg
      viewBox="0 0 360 260"
      className={cn('h-auto w-full overflow-visible', className)}
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="ark-hull" x1="0" y1="168" x2="0" y2="252" gradientUnits="userSpaceOnUse">
          <stop stopColor="#33587a" />
          <stop offset="0.42" stopColor="#1d3853" />
          <stop offset="1" stopColor="#0a1725" />
        </linearGradient>
        <linearGradient id="ark-cabin" x1="0" y1="60" x2="0" y2="176" gradientUnits="userSpaceOnUse">
          <stop stopColor="#1d3550" />
          <stop offset="1" stopColor="#0d1e32" />
        </linearGradient>
        <linearGradient id="ark-roof" x1="50" y1="40" x2="310" y2="86" gradientUnits="userSpaceOnUse">
          <stop stopColor="#334d66" />
          <stop offset="0.55" stopColor="#1a2f47" />
          <stop offset="1" stopColor="#122438" />
        </linearGradient>
        <linearGradient id="ark-ramp" x1="0" y1="170" x2="0" y2="256" gradientUnits="userSpaceOnUse">
          <stop stopColor="#8a6224" />
          <stop offset="1" stopColor="#4c3517" />
        </linearGradient>
      </defs>

      {/* gangway: from the side door down-left onto the shore */}
      <motion.g style={{ opacity: rampOpacity }}>
        <path d="M30 176 L36 189 L-84 254 L-92 242 Z" fill="url(#ark-ramp)" opacity="0.95" />
        <path d="M30 176 L-92 242" stroke="#E8C170" strokeOpacity="0.45" strokeWidth="1.6" />
        {/* rail */}
        <path d="M12 160 L-104 230" stroke="#E8C170" strokeOpacity="0.28" strokeWidth="1.6" />
        <path d="M12 160 L12 180 M-28 184 L-28 202 M-68 206 L-68 224" stroke="#E8C170" strokeOpacity="0.25" strokeWidth="1.4" />
      </motion.g>

      {/* hull */}
      <path
        d="M12 172 C14 210 24 244 64 250 L296 250 C336 244 346 210 348 172 Z"
        fill="url(#ark-hull)"
      />
      <path d="M12 172 C14 210 24 244 64 250" stroke="#F3D79E" strokeOpacity="0.7" strokeWidth="2.4" />
      <path d="M348 172 C346 210 336 244 296 250" stroke="#E8C170" strokeOpacity="0.34" strokeWidth="2" />
      {/* planking */}
      <path d="M20 196 C50 216 310 216 340 196" stroke="#0a1725" strokeOpacity="0.45" strokeWidth="1.6" />
      <path d="M26 216 C60 234 300 234 334 216" stroke="#0a1725" strokeOpacity="0.45" strokeWidth="1.6" />
      <path d="M24 188 C56 206 306 206 338 188" stroke="#8FB2CC" strokeOpacity="0.16" strokeWidth="1.4" />
      {/* deck */}
      <rect x="8" y="164" width="344" height="12" rx="3" fill="#1b3149" stroke="#E8C170" strokeOpacity="0.4" />
      <rect x="8" y="164" width="344" height="3" rx="1.5" fill="#E8C170" fillOpacity="0.28" />

      {/* entry vestibule + door at the left end of the deck */}
      <path d="M22 164 L60 164 L60 118 L22 118 Z" fill="url(#ark-cabin)" stroke="#E8C170" strokeOpacity="0.34" strokeWidth="1.4" />
      <path
        d="M28 164 L28 132 A13 13 0 0 1 54 132 L54 164 Z"
        fill="#050d17"
      />
      <path d="M28 164 L28 132 A13 13 0 0 1 54 132 L54 164" stroke="#E8C170" strokeOpacity="0.5" strokeWidth="1.4" />
      <path d="M22 118 L60 118" stroke="#E8C170" strokeOpacity="0.3" strokeWidth="1.4" />

      {/* cabin */}
      <path
        d="M64 164 L64 74 C64 70 68 68 72 68 L288 68 C292 68 296 70 296 74 L296 164 Z"
        fill="url(#ark-cabin)"
        stroke="#E8C170"
        strokeOpacity="0.3"
        strokeWidth="1.4"
      />
      <path d="M64 164 L64 74" stroke="#E8C170" strokeOpacity="0.45" strokeWidth="2" />

      {/* two rows of warm windows */}
      {[0, 1, 2, 3, 4].map((i) => (
        <rect
          key={`w1-${i}`}
          x={82 + i * 42}
          y={96}
          width="24"
          height="20"
          rx="10"
          fill="#F8DFA8"
          fillOpacity="0.85"
        />
      ))}
      {[0, 1, 2, 3, 4].map((i) => (
        <rect
          key={`w2-${i}`}
          x={82 + i * 42}
          y={128}
          width="24"
          height="20"
          rx="10"
          fill="#F8DFA8"
          fillOpacity="0.6"
        />
      ))}
      <path d="M74 88 L286 88" stroke="#E8C170" strokeOpacity="0.22" strokeWidth="1.2" />

      {/* roof */}
      <path
        d="M50 74 C50 52 92 40 180 40 C268 40 310 52 310 74 Z"
        fill="url(#ark-roof)"
        stroke="#E8C170"
        strokeOpacity="0.55"
        strokeWidth="1.6"
      />
      <path d="M180 40 L180 74" stroke="#E8C170" strokeOpacity="0.18" strokeWidth="1.2" />
      <path d="M62 66 C78 52 112 44 150 42" stroke="#F4DDB0" strokeOpacity="0.3" strokeWidth="1.4" />
    </svg>
  )
}

/* -------------------------------------------------------------- animals --- */

type AnimalKind = 'elephant' | 'giraffe' | 'lion' | 'deer'

const ANIMALS: Record<AnimalKind, { viewBox: string; w: string; art: React.ReactNode }> = {
  elephant: {
    viewBox: '0 0 120 84',
    w: 'w-[13vw] max-w-[92px] md:max-w-[112px]',
    art: (
      <>
        <path d="M22 50c-3-18 8-30 28-30 17 0 29 7 33 19l2 12c1 11-6 19-17 19H35c-10 0-14-10-13-20Z" />
        <ellipse cx="96" cy="40" rx="15" ry="17" />
        <ellipse cx="86" cy="34" rx="10" ry="13" />
        <path d="M105 48c5 9 4 21-2 28-2 3-7 1-6-3 2-7 3-15 0-21Z" />
        <rect x="30" y="62" width="11" height="20" rx="3" />
        <rect x="48" y="62" width="11" height="20" rx="3" />
        <rect x="68" y="62" width="11" height="20" rx="3" />
        <rect x="84" y="62" width="11" height="20" rx="3" />
        <path d="M20 44c-7 3-9 12-6 18" stroke="currentColor" strokeWidth="3.4" fill="none" strokeLinecap="round" />
      </>
    ),
  },
  giraffe: {
    viewBox: '0 0 100 114',
    w: 'w-[9vw] max-w-[66px] md:max-w-[78px]',
    art: (
      <>
        <ellipse cx="42" cy="68" rx="26" ry="13" />
        <path d="M55 60 63 12 76 14 68 62Z" />
        <ellipse cx="71" cy="11" rx="13" ry="6.5" transform="rotate(-10 71 11)" />
        <path d="M66 2 64-4 M76 2 79-4" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
        <rect x="22" y="76" width="4.5" height="36" rx="2" />
        <rect x="34" y="76" width="4.5" height="36" rx="2" />
        <rect x="48" y="76" width="4.5" height="36" rx="2" />
        <rect x="58" y="76" width="4.5" height="34" rx="2" />
        <path d="M17 62c-5 4-6 12-4 18" stroke="currentColor" strokeWidth="2.6" fill="none" strokeLinecap="round" />
      </>
    ),
  },
  lion: {
    viewBox: '0 0 100 84',
    w: 'w-[8vw] max-w-[58px] md:max-w-[68px]',
    art: (
      <>
        <ellipse cx="40" cy="48" rx="26" ry="14" />
        <circle cx="70" cy="38" r="16" />
        <circle cx="75" cy="37" r="9" />
        <rect x="24" y="58" width="6" height="22" rx="3" />
        <rect x="36" y="58" width="6" height="22" rx="3" />
        <rect x="50" y="58" width="6" height="22" rx="3" />
        <rect x="60" y="58" width="6" height="20" rx="3" />
        <path d="M14 46c-7-3-9-12-5-19" stroke="currentColor" strokeWidth="3" fill="none" strokeLinecap="round" />
        <circle cx="9" cy="24" r="4.5" />
      </>
    ),
  },
  deer: {
    viewBox: '0 0 100 114',
    w: 'w-[8vw] max-w-[56px] md:max-w-[66px]',
    art: (
      <>
        <ellipse cx="44" cy="70" rx="24" ry="12" />
        <path d="M58 64 66 24 78 26 70 66Z" />
        <ellipse cx="76" cy="22" rx="10" ry="5.5" transform="rotate(-12 76 22)" />
        <path
          d="M73 17 69 6 M69 6 62 4 M69 6 66 13 M81 17 85 6 M85 6 92 4 M85 6 88 13"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <rect x="26" y="78" width="3.6" height="30" rx="1.8" />
        <rect x="38" y="78" width="3.6" height="30" rx="1.8" />
        <rect x="52" y="78" width="3.6" height="30" rx="1.8" />
        <rect x="60" y="78" width="3.6" height="28" rx="1.8" />
        <path d="M20 64c-5 4-6 12-3 17" stroke="currentColor" strokeWidth="2.4" fill="none" strokeLinecap="round" />
      </>
    ),
  },
}

/**
 * A pair of animals walking right, toward the ark. `progress` is the hero's
 * scroll progress; each pair is given its own slice of it so they trail one
 * another in a procession.
 */
export function AnimalPair({
  progress,
  kind,
  bottom,
  start,
  span,
  from,
  to,
  opacityRange = [0, 1, 1, 0],
  className,
}: {
  progress: MotionValue<number>
  kind: AnimalKind
  bottom: string
  start: number
  span: number
  from: string
  to: [string, string]
  opacityRange?: [number, number, number, number]
  className?: string
}) {
  const end = start + span
  const climb = start + span * 0.74
  const x = useTransform(progress, [start, climb, end], [from, to[0], to[1]])
  const y = useTransform(progress, [start, climb, end], ['0svh', '0svh', '-3.6svh'])
  const opacity = useTransform(
    progress,
    [Math.max(0, start - 0.015), start + 0.012, end - span * 0.05, end],
    opacityRange,
  )
  const animal = ANIMALS[kind]

  return (
    <motion.div
      style={{ x, y, opacity, bottom }}
      className={cn('pointer-events-none absolute left-0 will-change-transform', className)}
    >
      <div className="animal-bob flex items-end" style={{ animationDelay: `${start * 3}s` }}>
        <svg viewBox={animal.viewBox} className={cn(animal.w, 'h-auto text-[#071322]')} fill="currentColor" aria-hidden="true">
          {animal.art}
        </svg>
        <svg
          viewBox={animal.viewBox}
          className={cn(animal.w, 'ml-[-18%] h-auto translate-y-[1px] text-[#071322]/85')}
          fill="currentColor"
          aria-hidden="true"
        >
          {animal.art}
        </svg>
      </div>
    </motion.div>
  )
}

/** Two doves returning in act three. */
export function Doves({ progress }: { progress: MotionValue<number> }) {
  const x = useTransform(progress, [0.7, 0.95], ['14vw', '-4vw'])
  const y = useTransform(progress, [0.7, 0.95], ['2svh', '-2svh'])
  const opacity = useTransform(progress, [0.7, 0.8, 1], [0, 1, 1])

  return (
    <motion.div
      style={{ x, y, opacity }}
      className="pointer-events-none absolute left-[58%] bottom-[46svh] will-change-transform md:left-[64%] md:bottom-[52svh]"
      aria-hidden="true"
    >
      <svg viewBox="0 0 100 60" className="w-[5.5vw] max-w-[46px] text-[#0a1826]" fill="currentColor">
        <ellipse cx="46" cy="34" rx="21" ry="8.5" transform="rotate(-14 46 34)" />
        <circle cx="67" cy="24" r="6.5" />
        <path d="M73 23 82 26 73 29Z" />
        <path d="M40 30C46 14 60 6 70 10 66 21 56 28 46 31Z" />
        <path d="M28 32 4 22 10 40Z" />
      </svg>
    </motion.div>
  )
}
