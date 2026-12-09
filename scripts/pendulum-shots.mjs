// Capture the pendulum stage across its track at desktop and mobile widths.
// usage: scripts/with-server.sh scripts/pendulum-shots.mjs [port]
//    or: BASE=http://127.0.0.1:3111 node scripts/pendulum-shots.mjs
import { chromium } from 'playwright'
import { mkdirSync } from 'node:fs'

const BASE = process.env.BASE || 'http://127.0.0.1:3111'
const OUT = process.env.OUT || '/workspace/downloads/pendulum'
mkdirSync(OUT, { recursive: true })

const LIB_PATH =
  process.env.CHROME_LIBS || '/workspace/.cache/chrome/root/usr/lib/x86_64-linux-gnu:/workspace/.cache/chrome/root/lib/x86_64-linux-gnu'

const browser = await chromium.launch({
  env: { ...process.env, LD_LIBRARY_PATH: LIB_PATH },
  args: ['--no-sandbox', '--disable-dev-shm-usage', '--hide-scrollbars'],
})
const errors = []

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
  await page.waitForTimeout(1200)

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
    await page.waitForTimeout(1400)
    await page.screenshot({ path: `${OUT}/${name}-${label}.png` })
    console.log('shot', `${name}-${label}`, Math.round(y))
  }

  for (const dy of extra) {
    const y = track.top + (track.height - track.vh) + dy
    await page.evaluate((top) => window.scrollTo({ top, behavior: 'instant' }), Math.round(y))
    await page.waitForTimeout(1400)
    await page.screenshot({ path: `${OUT}/${name}-cover${dy}.png` })
  }
  await page.close()
}

const points = [
  ['rise', -0.55],
  ['entry', -0.06],
  ['drop', 0.015],
  ['b1', 0.18],
  ['b2', 0.38],
  ['b3', 0.58],
  ['b4', 0.78],
  ['land', 0.97],
  ['ch1', 1.05],
]

await capture('desk', { width: 1440, height: 900 }, points, { extra: [280, 620] })
await capture('wide', { width: 1920, height: 1080 }, [['b1', 0.2], ['land', 0.97]])
await capture('mob', { width: 390, height: 844 }, points)
await capture('ko', { width: 1440, height: 900 }, [['b2', 0.38], ['land', 0.97]], { lang: 'ko' })
await capture('mobko', { width: 390, height: 844 }, [['b1', 0.2], ['land', 0.97]], { lang: 'ko' })
await capture('reduce', { width: 1440, height: 900 }, [['static', 0]], { reduced: true })
await capture('reduce2', { width: 1440, height: 900 }, [['static', 620]], { reduced: true })
await capture('reducemob', { width: 390, height: 844 }, [['static', 0]], { reduced: true })
await capture('reducemob2', { width: 390, height: 844 }, [['static', 480]], { reduced: true })

console.log('CONSOLE ERRORS:', errors.length ? JSON.stringify(errors, null, 1) : 'none')
await browser.close()
