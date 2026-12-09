// Capture the pendulum stage across its track at desktop and mobile widths,
// and check the reveal seam against the cord at every frame.
// usage: scripts/with-server.sh scripts/pendulum-shots.mjs [port]
//    or: BASE=http://127.0.0.1:3111 node scripts/pendulum-shots.mjs
import { chromium } from 'playwright'
import { mkdirSync } from 'node:fs'

const BASE = process.env.BASE || 'http://127.0.0.1:3111'
const OUT = process.env.OUT || '/workspace/downloads/pendulum-v2'
mkdirSync(OUT, { recursive: true })

const LIB_PATH =
  process.env.CHROME_LIBS || '/workspace/.cache/chrome/root/usr/lib/x86_64-linux-gnu:/workspace/.cache/chrome/root/lib/x86_64-linux-gnu'

const browser = await chromium.launch({
  env: { ...process.env, LD_LIBRARY_PATH: LIB_PATH },
  args: ['--no-sandbox', '--disable-dev-shm-usage', '--hide-scrollbars'],
})
const errors = []

/**
 * In-page probe: where the ink copy's clip edge sits at the copy's mid line,
 * and where the cord actually is at that same height. The delta must be ~0.
 */
async function probe(page) {
  return page.evaluate(() => {
    const stage = document.getElementById('questions')?.querySelector('.sticky')
    const beats = [...(stage?.querySelectorAll('.absolute.inset-0') ?? [])]
    let visible = null
    let best = 0
    for (const el of beats) {
      const op = Number(getComputedStyle(el).opacity)
      if (op > best) {
        best = op
        visible = el
      }
    }
    if (!visible) return { error: 'no visible beat' }
    const ink = visible.querySelectorAll('p')[1]
    const ghost = visible.querySelectorAll('p')[0]
    const box = ghost.getBoundingClientRect()
    const clip = getComputedStyle(ink).clipPath
    // the rotating cord column
    const rot = [...(stage?.querySelectorAll('div') ?? [])].find((d) => {
      const t = getComputedStyle(d).transform
      return t !== 'none' && t.startsWith('matrix') && d.className.includes('origin-top')
    })
    const m = rot ? getComputedStyle(rot).transform.match(/matrix\(([^)]+)\)/) : null
    const angle = m ? Math.atan2(Number(m[1].split(',')[1]), Number(m[1].split(',')[0])) : 0
    const pivotWrap = rot?.parentElement?.parentElement
    const pivot = pivotWrap ? -pivotWrap.offsetTop : 0
    const midY = box.top + box.height / 2
    // a positive rotate swings the hanging weight left, so the cord's x falls as θ grows
    const cordX = window.innerWidth / 2 - (midY + pivot) * Math.tan(angle)
    // seam: read the two vertices of the clip edge and interpolate at midY
    let seamX = null
    const nums = clip.match(/-?[\d.]+px/g)
    if (nums && nums.length >= 8) {
      const p = nums.map((n) => parseFloat(n))
      // vertices: (p0,p1) (p2,p3) (p4,p5) (p6,p7)
      const pairs = [
        [p[0], p[1]],
        [p[2], p[3]],
        [p[4], p[5]],
        [p[6], p[7]],
      ]
      const local = midY - box.top
      const edges = pairs.filter(([x, y]) => !(Math.abs(x) > 1000))
      // the seam is the two vertices near the copy; the far ones sit at ±3000
      const seamPts = edges.length >= 2 ? [pairs[0], pairs[pairs.length - 1]] : null
      if (seamPts) {
        const [[x0, y0], [x1, y1]] = seamPts
        const t = y1 === y0 ? 0 : (local - y0) / (y1 - y0)
        seamX = box.left + x0 + (x1 - x0) * t
      }
    }
    return {
      beatText: ghost.textContent.slice(0, 22),
      opacity: best.toFixed(2),
      angleDeg: ((angle * 180) / Math.PI).toFixed(2),
      box: { left: Math.round(box.left), width: Math.round(box.width), top: Math.round(box.top), height: Math.round(box.height) },
      pivot: Math.round(pivot),
      clip: clip.slice(0, 90),
      cordX: Math.round(cordX),
      seamX: seamX === null ? null : Math.round(seamX),
      delta: seamX === null ? null : Math.round(seamX - cordX),
    }
  })
}

async function capture(name, viewport, points, { lang = 'en', reduced = false, extra = [] } = {}) {
  const page = await browser.newPage({ viewport, reducedMotion: reduced ? 'reduce' : 'no-preference' })
  page.on('console', (m) => {
    if (m.type() === 'error') errors.push(`${name}: ${m.text()}`)
  })
  page.on('pageerror', (e) => errors.push(`${name}: pageerror ${e.message}`))
  await page.goto(BASE, { waitUntil: 'networkidle' })
  if (lang === 'ko') {
    await page.evaluate(() => window.localStorage.setItem('jaerim-lang', 'ko'))
    await page.reload({ waitUntil: 'networkidle' })
  }
  await page.waitForTimeout(1400)

  const track = await page.evaluate(() => {
    const section = document.getElementById('questions')
    const el = section?.firstElementChild
    if (!el) return null
    const top = el.getBoundingClientRect().top + window.scrollY
    return { top, height: el.offsetHeight, vh: window.innerHeight, sectionTop: section.getBoundingClientRect().top + window.scrollY }
  })
  console.log(name, JSON.stringify(track))
  if (!track) throw new Error('no track')

  if (reduced) {
    for (const [label, offset] of points) {
      await page.evaluate((y) => window.scrollTo({ top: y, behavior: 'instant' }), Math.round(track.sectionTop - 70 + offset))
      await page.waitForTimeout(600)
      await page.screenshot({ path: `${OUT}/${name}-${label}.png` })
    }
    await page.close()
    return
  }

  for (const [label, p] of points) {
    const pinned = Math.min(1, Math.max(0, p))
    const y = p < 0 ? track.top + p * track.vh : track.top + pinned * (track.height - track.vh)
    await page.evaluate((top) => window.scrollTo({ top, behavior: 'instant' }), Math.round(y))
    await page.waitForTimeout(1600)
    const info = await probe(page)
    console.log('  ', `${name}-${label}`, JSON.stringify(info))
    await page.screenshot({ path: `${OUT}/${name}-${label}.png` })
  }

  for (const dy of extra) {
    const y = track.top + (track.height - track.vh) + dy
    await page.evaluate((top) => window.scrollTo({ top, behavior: 'instant' }), Math.round(y))
    await page.waitForTimeout(1400)
    await page.screenshot({ path: `${OUT}/${name}-cover${dy}.png` })
  }
  await page.close()
}

/**
 * h → scroll progress. h = 0.5 is the left extreme (beat 1's start), 1.5 the
 * right (beat 1's end / beat 2's start), and so on; the landing sits past 4.88.
 */
const p = (h) => 0.07 + (h - 0.5) * ((0.85 - 0.07) / 4)

const beats = [
  ['rise', -0.55],
  ['entry', -0.06],
  ['drop', 0.012],
  ['b1-start', p(0.56)],
  ['b1-mid', p(1.0)],
  ['b1-late', p(1.3)],
  ['b1-end', p(1.46)],
  ['b2-start', p(1.54)],
  ['b2-mid', p(2.0)],
  ['b2-end', p(2.46)],
  ['b3-mid', p(3.0)],
  ['b3-end', p(3.46)],
  ['b4-mid', p(4.0)],
  ['b4-end', p(4.46)],
  ['land', 0.97],
  ['ch1', 1.05],
]

await capture('desk', { width: 1440, height: 900 }, beats, { extra: [280, 620] })
await capture('wide', { width: 1920, height: 1080 }, [['b1-mid', p(1.0)], ['b3-mid', p(3.0)], ['land', 0.97]])
await capture('mob', { width: 390, height: 844 }, beats)
await capture('ko', { width: 1440, height: 900 }, [['b1-mid', p(1.0)], ['b2-mid', p(2.0)], ['land', 0.97]], { lang: 'ko' })
await capture('mobko', { width: 390, height: 844 }, [['b1-mid', p(1.0)], ['b3-mid', p(3.0)], ['land', 0.97]], { lang: 'ko' })
await capture('reduce', { width: 1440, height: 900 }, [['static', 0]], { reduced: true })
await capture('reduce2', { width: 1440, height: 900 }, [['static', 620]], { reduced: true })
await capture('reducemob', { width: 390, height: 844 }, [['static', 0]], { reduced: true })
await capture('reducemob2', { width: 390, height: 844 }, [['static', 480]], { reduced: true })

console.log('CONSOLE ERRORS:', errors.length ? JSON.stringify(errors, null, 1) : 'none')
await browser.close()
