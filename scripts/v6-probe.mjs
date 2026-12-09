import { chromium } from 'playwright'
import fs from 'node:fs'

const EXEC = '/workspace/.cache/chrome/chrome-headless-shell-linux64/chrome-headless-shell'
const BASE = process.env.BASE || 'http://127.0.0.1:3007'
const OUT = process.env.OUT || '/workspace/work/jaerim-2027/qa6'

fs.mkdirSync(OUT, { recursive: true })

const browser = await chromium.launch({
  executablePath: EXEC,
  env: { ...process.env, LD_LIBRARY_PATH: '/workspace/.cache/chrome/root/usr/lib/x86_64-linux-gnu' },
  args: ['--no-sandbox', '--autoplay-policy=no-user-gesture-required', '--hide-scrollbars'],
})

for (const vp of [
  { n: 'mobile', w: 390, h: 844 },
  { n: 'desktop', w: 1440, h: 900 },
]) {
  const page = await browser.newPage({
    viewport: { width: vp.w, height: vp.h },
    isMobile: vp.n === 'mobile',
    hasTouch: vp.n === 'mobile',
    reducedMotion: 'no-preference',
  })
  const errors = []
  page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()) })
  page.on('pageerror', (e) => errors.push('PAGEERROR ' + e.message))
  await page.goto(BASE, { waitUntil: 'load' })
  await page.waitForTimeout(2400)

  const geo = await page.evaluate(() => {
    const g = (sel) => {
      const el = document.querySelector(sel)
      if (!el) return null
      const b = el.getBoundingClientRect()
      return Math.round(b.top + window.scrollY)
    }
    return {
      doc: document.documentElement.scrollHeight,
      hero: g('#hero'),
      call: g('#call'),
      ch0: g('#chapter-0'),
      ch1: g('#chapter-1'),
      ch2: g('#chapter-2'),
      ch3: g('#chapter-3'),
      closing: document.querySelectorAll('main > div')[2]?.getBoundingClientRect().top + window.scrollY,
      discipleship: g('#discipleship'),
      leadership: g('#leadership'),
      archive: g('#archive'),
      press: g('#press'),
      support: g('#support'),
      connect: g('#connect'),
      contact: g('#contact'),
      footer: g('footer'),
    }
  })
  console.log(`\n== ${vp.n} vh=${vp.h}`, JSON.stringify(geo))

  // gap scan: every panel plus the footer must cover the whole screen at all times
  const misses = []
  for (let y = 0; y <= geo.doc - vp.h; y += 100) {
    await page.evaluate((top) => window.scrollTo({ top, behavior: 'instant' }), y)
    const r = await page.evaluate(() => {
      const vw = window.innerWidth
      const vh = window.innerHeight
      const pts = [4, Math.round(vh * 0.25), Math.round(vh * 0.5), Math.round(vh * 0.75), vh - 4]
      const uncovered = []
      for (const py of pts) {
        let el = document.elementFromPoint(2, py) || document.elementFromPoint(vw - 2, py)
        let covered = false
        while (el) {
          const bg = getComputedStyle(el).backgroundColor
          if (bg && bg !== 'rgba(0, 0, 0, 0)' && bg !== 'transparent') { covered = true; break }
          el = el.parentElement
        }
        if (!covered) uncovered.push(py)
      }
      return { uncovered, sw: document.documentElement.scrollWidth, cw: document.documentElement.clientWidth }
    })
    if (r.uncovered.length || r.sw > r.cw) misses.push({ y, ...r })
  }
  console.log('frames with a gap or overflow:', misses.length, JSON.stringify(misses.slice(0, 4)))
  console.log('console errors:', errors.length, errors.slice(0, 5))

  const shots = [
    ['01-hero', geo.hero],
    ['02-call-intro', geo.ch0 - vp.h - 120],
    ['03-ch1-pinned', geo.ch1 - 260],
    ['04-ch3-covered', geo.ch3 + 520],
    ['05-poster-panel', geo.closing + 60],
    ['06-leadership', geo.leadership + 40],
    ['07-support', geo.support + 40],
    ['08-contact', geo.contact + 40],
    ['09-footer', geo.doc - vp.h],
  ]
  for (const [name, y] of shots) {
    await page.evaluate((top) => window.scrollTo({ top: Math.max(0, top), behavior: 'instant' }), y)
    await page.waitForTimeout(450)
    await page.screenshot({ path: `${OUT}/${vp.n}-${name}.png` })
  }
  await page.close()
}

await browser.close()
