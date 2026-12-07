'use client'

import { useEffect, useRef } from 'react'
import { useReducedMotionSafe } from './ui'

type Beam = {
  angle: number
  spread: number
  length: number
  phase: number
  speed: number
  alpha: number
}

type Mote = {
  x: number
  y: number
  r: number
  vy: number
  vx: number
  phase: number
  twinkle: number
}

type Ember = {
  x: number
  y: number
  r: number
  vy: number
  vx: number
  phase: number
  flicker: number
  sway: number
}

/**
 * Volumetric golden sunbeams, floating dust and a soft water shimmer.
 * Purely decorative; disabled (static wash retained) for reduced motion.
 */
export function BeamCanvas({ className }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const reduced = useReducedMotionSafe()

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d', { alpha: true })
    if (!ctx) return

    let raf = 0
    let width = 0
    let height = 0
    let dpr = 1
    let visible = true
    let time = 0

    const beams: Beam[] = []
    const motes: Mote[] = []
    const embers: Ember[] = []

    const rand = (min: number, max: number) => min + Math.random() * (max - min)

    function seed() {
      beams.length = 0
      motes.length = 0
      embers.length = 0
      const beamCount = width < 640 ? 6 : 9
      for (let i = 0; i < beamCount; i += 1) {
        beams.push({
          angle: rand(1.02, 1.72), // radians, fanning down-right from the sun
          spread: rand(0.035, 0.11),
          length: rand(0.85, 1.45),
          phase: rand(0, Math.PI * 2),
          speed: rand(0.12, 0.3),
          alpha: rand(0.05, 0.16),
        })
      }
      const moteCount = width < 640 ? 34 : 78
      for (let i = 0; i < moteCount; i += 1) {
        motes.push({
          x: rand(0, width),
          y: rand(height * 0.05, height * 1.02),
          r: rand(0.7, 2.4),
          vy: rand(-0.22, -0.05),
          vx: rand(-0.16, 0.24),
          phase: rand(0, Math.PI * 2),
          twinkle: rand(0.4, 1.4),
        })
      }
      // brighter rising golden embers
      const emberCount = width < 640 ? 16 : 30
      for (let i = 0; i < emberCount; i += 1) {
        embers.push({
          x: rand(0, width),
          y: rand(height * 0.1, height * 1.05),
          r: rand(1.1, 3.1),
          vy: rand(-0.95, -0.32),
          vx: rand(-0.22, 0.42),
          phase: rand(0, Math.PI * 2),
          flicker: rand(0.8, 2.4),
          sway: rand(0.25, 0.9),
        })
      }
    }

    function resize() {
      const rect = canvas!.getBoundingClientRect()
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      width = Math.max(rect.width, 1)
      height = Math.max(rect.height, 1)
      canvas!.width = Math.round(width * dpr)
      canvas!.height = Math.round(height * dpr)
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0)
      seed()
    }

    function drawBeams(staticFrame: boolean) {
      const sunX = width * 0.19
      const sunY = height * 0.06
      const maxLen = Math.max(width, height) * 1.5
      ctx!.save()
      ctx!.globalCompositeOperation = 'screen'
      for (const beam of beams) {
        const wob = staticFrame ? 0 : Math.sin(time * beam.speed + beam.phase) * 0.035
        const angle = beam.angle + wob
        const a = beam.alpha * (staticFrame ? 1 : 0.72 + 0.28 * Math.sin(time * beam.speed + beam.phase))
        const len = maxLen * beam.length
        const x2 = sunX + Math.cos(angle) * len
        const y2 = sunY + Math.sin(angle) * len
        const halfW = len * beam.spread * 0.5
        const nx = Math.cos(angle + Math.PI / 2) * halfW
        const ny = Math.sin(angle + Math.PI / 2) * halfW
        const grad = ctx!.createLinearGradient(sunX, sunY, x2, y2)
        grad.addColorStop(0, `rgba(255, 238, 197, ${a * 1.5})`)
        grad.addColorStop(0.35, `rgba(232, 193, 112, ${a * 0.8})`)
        grad.addColorStop(1, 'rgba(232, 193, 112, 0)')
        ctx!.fillStyle = grad
        ctx!.beginPath()
        ctx!.moveTo(sunX - nx * 0.25, sunY - ny * 0.25)
        ctx!.lineTo(x2 - nx, y2 - ny)
        ctx!.lineTo(x2 + nx, y2 + ny)
        ctx!.lineTo(sunX + nx * 0.25, sunY + ny * 0.25)
        ctx!.closePath()
        ctx!.fill()
      }
      // sun bloom
      const bloom = ctx!.createRadialGradient(sunX, sunY, 0, sunX, sunY, Math.min(width, height) * 0.55)
      bloom.addColorStop(0, 'rgba(255, 244, 214, 0.5)')
      bloom.addColorStop(0.25, 'rgba(244, 205, 130, 0.16)')
      bloom.addColorStop(1, 'rgba(244, 205, 130, 0)')
      ctx!.fillStyle = bloom
      ctx!.fillRect(0, 0, width, height)
      ctx!.restore()
    }

    function drawMotes(staticFrame: boolean) {
      ctx!.save()
      ctx!.globalCompositeOperation = 'lighter'
      for (const mote of motes) {
        if (!staticFrame) {
          mote.x += mote.vx * 0.6
          mote.y += mote.vy * 0.6
          if (mote.y < -12) {
            mote.y = height + 8
            mote.x = rand(0, width)
          }
          if (mote.x < -12) mote.x = width + 8
          if (mote.x > width + 12) mote.x = -8
        }
        const tw = staticFrame ? 0.8 : 0.35 + 0.65 * Math.abs(Math.sin(time * 0.9 * mote.twinkle + mote.phase))
        const grad = ctx!.createRadialGradient(mote.x, mote.y, 0, mote.x, mote.y, mote.r * 5)
        grad.addColorStop(0, `rgba(255, 243, 209, ${0.55 * tw})`)
        grad.addColorStop(0.35, `rgba(240, 199, 118, ${0.22 * tw})`)
        grad.addColorStop(1, 'rgba(240, 199, 118, 0)')
        ctx!.fillStyle = grad
        ctx!.beginPath()
        ctx!.arc(mote.x, mote.y, mote.r * 5, 0, Math.PI * 2)
        ctx!.fill()
      }
      ctx!.restore()
    }

    function drawEmbers(staticFrame: boolean) {
      ctx!.save()
      ctx!.globalCompositeOperation = 'lighter'
      for (const ember of embers) {
        if (!staticFrame) {
          ember.y += ember.vy
          ember.x += ember.vx + Math.sin(time * 0.7 + ember.phase) * ember.sway * 0.35
          if (ember.y < -20) {
            ember.y = height + rand(4, 40)
            ember.x = rand(0, width)
          }
          if (ember.x < -20) ember.x = width + 10
          if (ember.x > width + 20) ember.x = -10
        }
        const flick = staticFrame ? 0.85 : 0.45 + 0.55 * Math.abs(Math.sin(time * ember.flicker + ember.phase))
        const halo = ctx!.createRadialGradient(ember.x, ember.y, 0, ember.x, ember.y, ember.r * 7)
        halo.addColorStop(0, `rgba(255,246,214,${0.52 * flick})`)
        halo.addColorStop(0.28, `rgba(244,205,126,${0.22 * flick})`)
        halo.addColorStop(1, 'rgba(244,205,126,0)')
        ctx!.fillStyle = halo
        ctx!.beginPath()
        ctx!.arc(ember.x, ember.y, ember.r * 7, 0, Math.PI * 2)
        ctx!.fill()
        ctx!.fillStyle = `rgba(255,250,232,${0.75 * flick})`
        ctx!.beginPath()
        ctx!.arc(ember.x, ember.y, Math.max(ember.r * 0.55, 0.5), 0, Math.PI * 2)
        ctx!.fill()
        const trail = ctx!.createLinearGradient(ember.x, ember.y, ember.x, ember.y + ember.r * 16)
        trail.addColorStop(0, `rgba(244,205,126,${0.28 * flick})`)
        trail.addColorStop(1, 'rgba(244,205,126,0)')
        ctx!.strokeStyle = trail
        ctx!.lineWidth = Math.max(ember.r * 0.5, 0.6)
        ctx!.beginPath()
        ctx!.moveTo(ember.x, ember.y)
        ctx!.lineTo(ember.x - ember.vx * 6, ember.y + ember.r * 16)
        ctx!.stroke()
      }
      ctx!.restore()
    }

    function drawWater(staticFrame: boolean) {
      const top = height * 0.74
      ctx!.save()
      ctx!.globalCompositeOperation = 'screen'
      for (let i = 0; i < 26; i += 1) {
        const p = i / 26
        const y = top + p * (height - top)
        const wave = staticFrame ? 0 : Math.sin(time * 0.55 + p * 9) * (6 + p * 12)
        const alpha = 0.05 + 0.1 * (1 - p)
        const grad = ctx!.createLinearGradient(0, y, width, y)
        grad.addColorStop(0, 'rgba(232, 193, 112, 0)')
        grad.addColorStop(0.32, `rgba(232, 193, 112, ${alpha * 0.5})`)
        grad.addColorStop(0.55, `rgba(255, 238, 200, ${alpha})`)
        grad.addColorStop(0.78, `rgba(232, 193, 112, ${alpha * 0.45})`)
        grad.addColorStop(1, 'rgba(232, 193, 112, 0)')
        ctx!.fillStyle = grad
        ctx!.fillRect(0, y + wave, width, 1.4)
      }
      ctx!.restore()
    }

    function frame() {
      if (!visible) {
        raf = window.requestAnimationFrame(frame)
        return
      }
      time += 0.016
      ctx!.clearRect(0, 0, width, height)
      drawBeams(false)
      drawMotes(false)
      drawEmbers(false)
      drawWater(false)
      raf = window.requestAnimationFrame(frame)
    }

    function staticFrame() {
      ctx!.clearRect(0, 0, width, height)
      drawBeams(true)
      drawMotes(true)
      drawEmbers(true)
      drawWater(true)
    }

    resize()
    const onResize = () => {
      resize()
      if (reduced) staticFrame()
    }
    window.addEventListener('resize', onResize)

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          visible = entry.isIntersecting
        })
      },
      { threshold: 0 },
    )
    io.observe(canvas)

    const onVisibility = () => {
      visible = !document.hidden
    }
    document.addEventListener('visibilitychange', onVisibility)

    if (reduced) {
      staticFrame()
    } else {
      raf = window.requestAnimationFrame(frame)
    }

    return () => {
      window.cancelAnimationFrame(raf)
      window.removeEventListener('resize', onResize)
      document.removeEventListener('visibilitychange', onVisibility)
      io.disconnect()
    }
  }, [reduced])

  return <canvas ref={canvasRef} className={className} aria-hidden="true" />
}
