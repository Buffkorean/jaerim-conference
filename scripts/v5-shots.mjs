import { chromium } from 'playwright'
import fs from 'node:fs'

const EXEC = '/workspace/.cache/chrome/chrome-headless-shell-linux64/chrome-headless-shell'
const OUT = process.env.OUT || '/workspace/work/jaerim-2027/qa5/local'
const BASE = process.env.BASE || 'http://127.0.0.1:3225'
fs.mkdirSync(OUT, { recursive: true })

const browser = await chromium.launch({
  executablePath: EXEC,
  env: { ...process.env, LD_LIBRARY_PATH: '/workspace/.cache/chrome/root/usr/lib/x86_64-linux-gnu' },
  args: ['--no-sandbox', '--disable-dev-shm-usage', '--force-color-profile=srgb', '--hide-scrollbars'],
})

const sections = ['hero', 'call', 'discipleship', 'leadership', 'archive', 'press', 'support', 'connect', 'contact']

for (const vp of [
  { name: 'desktop', width: 1440, height: 900 },
  { name: 'mobile', width: 390, height: 844 },
]) {
  const context = await browser.newContext({
    viewport: { width: vp.width, height: vp.height },
    deviceScaleFactor: 1,
    isMobile: vp.name === 'mobile',
    hasTouch: vp.name === 'mobile',
  })
  const page = await context.newPage()
  const errors = []
  page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()) })
  page.on('pageerror', (e) => errors.push('PAGEERROR ' + e.message))

  await page.goto(BASE, { waitUntil: 'load' })
  // wait until the film is actually painting (readyState >= 2 and playing)
  await page
    .waitForFunction(
      () => {
        const v = document.querySelector('#hero video')
        return !!v && v.readyState >= 2 && !v.paused
      },
      null,
      { timeout: 20000 },
    )
    .catch(() => console.log('video not painting (fallback poster/gradient)'))
  await page.waitForTimeout(1800)
  await page.screenshot({ path: `${OUT}/${vp.name}-00-hero.png` })

  // chapter panels inside The Call
  for (const n of [0, 1, 2, 3]) {
    await page.evaluate((cid) => document.getElementById(cid)?.scrollIntoView({ block: 'start', behavior: 'instant' }), `chapter-${n}`)
    await page.waitForTimeout(1200)
    await page.screenshot({ path: `${OUT}/${vp.name}-call-chapter-${n + 1}.png` })
  }

  for (const [i, id] of sections.entries()) {
    if (id === 'hero') continue
    await page.evaluate((sid) => document.getElementById(sid)?.scrollIntoView({ block: 'start', behavior: 'instant' }), id)
    await page.waitForTimeout(1400)
    await page.screenshot({ path: `${OUT}/${vp.name}-${String(i).padStart(2, '0')}-${id}.png` })
  }

  // footer
  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight))
  await page.waitForTimeout(1200)
  await page.screenshot({ path: `${OUT}/${vp.name}-30-footer.png` })

  // hero in-motion frames (scroll through the sticky stage)
  const heroH = await page.evaluate(() => document.getElementById('hero').getBoundingClientRect().height)
  const travel = heroH - vp.height
  for (const p of [0.3, 0.66, 0.95]) {
    await page.evaluate((y) => window.scrollTo(0, Math.round(y)), Math.round(travel * p))
    await page.waitForTimeout(700)
    await page.screenshot({ path: `${OUT}/${vp.name}-hero-motion-${Math.round(p * 100)}.png` })
  }

  fs.writeFileSync(`${OUT}/${vp.name}-errors.json`, JSON.stringify(errors, null, 2))
  console.log(vp.name, 'errors:', errors.length, errors.slice(0, 3))
  await context.close()
}

await browser.close()
