'use client'

import { motion, useSpring, useTransform, type MotionValue } from 'framer-motion'
import { useReducedMotionSafe } from './ui'

/**
 * Animated rainbow over Noah's ark.
 *
 * The hero photograph already carries a faint rainbow in the sky; this draws a
 * crisp, banded arc over the same coordinates and lets scroll drive it: the arc
 * draws itself, brightens, and a band of light sweeps along it as the hero
 * scrolls away. Geometry is expressed in the hero image's own 1672×941 space and
 * sliced like `object-cover`, so it stays aligned from phone to desktop.
 */
const BANDS = [
  { color: '#ff9a84', offset: 0 },
  { color: '#ffc07d', offset: 4.4 },
  { color: '#ffe6a0', offset: 8.8 },
  { color: '#9fe3b6', offset: 13.2 },
  { color: '#93c4ff', offset: 17.6 },
  { color: '#cbb0ff', offset: 22 },
]

const arc = (offset: number) => `M 598 ${214 + offset} Q 998 ${-57 + offset} 1506 ${150 + offset}`

export function HeroRainbow({ progress }: { progress: MotionValue<number> }) {
  const reduced = useReducedMotionSafe()
  const p = useSpring(progress, { stiffness: 90, damping: 26, restDelta: 0.0005 })

  const draw = useTransform(p, [0, 0.1, 0.45], [0.92, 0.97, 1])
  const arcOpacity = useTransform(p, [0, 0.14, 0.5, 1], [0.42, 0.6, 0.78, 0.5])
  const glowOpacity = useTransform(p, [0, 0.2, 0.7], [0.22, 0.55, 0.35])
  const sweepY = useTransform(p, [0, 1], [0, -34])
  const maskPos = useTransform(p, [0, 1], ['-110% 0%', '250% 0%'])

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-[-9] h-full w-full max-md:-translate-x-[9%]"
      style={{ y: reduced ? 0 : sweepY }}
      animate={reduced ? undefined : { scale: [1, 1.012, 1] }}
      transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut' }}
    >
      {/* soft glow underneath the bands */}
      <motion.svg
        viewBox="0 0 1672 941"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full"
        style={{
          opacity: glowOpacity,
          filter: 'blur(10px)',
          WebkitMaskImage: 'linear-gradient(96deg, transparent 12%, #000 34%, #000 100%)',
          maskImage: 'linear-gradient(96deg, transparent 12%, #000 34%, #000 100%)',
        }}
      >
        <path
          d={arc(9)}
          fill="none"
          stroke="#fff4d8"
          strokeWidth="10"
          strokeLinecap="round"
          opacity="0.7"
        />
      </motion.svg>

      {/* the rainbow itself — brightens as the hero scrolls */}
      <motion.svg
        viewBox="0 0 1672 941"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full [mix-blend-mode:screen]"
        style={{
          opacity: reduced ? 0.62 : arcOpacity,
          filter: 'blur(1.4px)',
          WebkitMaskImage: 'linear-gradient(100deg, transparent 16%, rgba(0,0,0,0.55) 40%, #000 62%, #000 100%)',
          maskImage: 'linear-gradient(100deg, transparent 16%, rgba(0,0,0,0.55) 40%, #000 62%, #000 100%)',
        }}
        fill="none"
      >
        {BANDS.map((band) => (
          <motion.path
            key={band.color}
            d={arc(band.offset)}
            stroke={band.color}
            strokeWidth="4.2"
            strokeLinecap="round"
            style={{ pathLength: (reduced ? 1 : draw) as never }}
          />
        ))}
      </motion.svg>

      {/* travelling highlight: a brighter copy seen through a moving mask */}
      <motion.svg
        viewBox="0 0 1672 941"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full [mix-blend-mode:screen]"
        fill="none"
        style={{
          opacity: reduced ? 0 : 1,
          WebkitMaskImage:
            'linear-gradient(103deg, transparent 0%, rgba(0,0,0,0.25) 22%, #000 46%, rgba(0,0,0,0.3) 68%, transparent 100%)',
          maskImage:
            'linear-gradient(103deg, transparent 0%, rgba(0,0,0,0.25) 22%, #000 46%, rgba(0,0,0,0.3) 68%, transparent 100%)',
          WebkitMaskSize: '30% 100%',
          maskSize: '30% 100%',
          WebkitMaskRepeat: 'no-repeat',
          maskRepeat: 'no-repeat',
          WebkitMaskPosition: maskPos as unknown as string,
          maskPosition: maskPos as unknown as string,
        }}
      >
        {BANDS.map((band) => (
          <motion.path
            key={`sweep-${band.color}`}
            d={arc(band.offset)}
            stroke={band.color}
            strokeWidth="3.2"
            strokeLinecap="round"
            style={{ pathLength: (reduced ? 1 : draw) as never }}
          />
        ))}
        <motion.path
          d={arc(9)}
          stroke="#fffdf4"
          strokeWidth="1.4"
          strokeLinecap="round"
          style={{ pathLength: (reduced ? 1 : draw) as never }}
        />
      </motion.svg>
    </motion.div>
  )
}
