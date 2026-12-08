import { chromium } from 'playwright'
import fs from 'node:fs'

const EXEC = '/workspace/.cache/chrome/chrome-headless-shell-linux64/chrome-headless-shell'
const OUT = process.env.OUT || '/workspace/work/jaerim-2027/qa4/local'
const BASE = process.env.BASE || 'http://127.0.0.1:3211'
const only = process.argv[2] || 'all'

fs.mkdirSync(OUT, { recursive: true })

const browser = await chromium.launch({
  executablePath: EXEC,
  env: { ...process.env, LD_LIBRARY_PATH: '/workspace/.cache/chrome/root/usr/lib/x86_64-linux-gnu' },
  args: ['--no-sandbox', '--disable-dev-shm-usage', '--force-color-profile=srgb', '--hide-scrollbars'],
})

const viewports = [
  { name: 'desktop', width: 1440, height: 900 },
  { name: 'mobile', width: 390, height: 844 },
]

for (const vp of viewports) {
  if (only !== 'all' && only !== vp.name) continue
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
  await page.goto(BASE, { waitUntil: 'load', timeout: 60000 })
  await page.waitForTimeout(2200)

  // hero scroll positions, as a fraction of the sticky travel
  const heroH = await page.evaluate(() => {
    const el = document.getElementById('hero')
    return el ? el.getBoundingClientRect().height : 0
  })
  const travel = Math.max(heroH - vp.height, 1)

  const stops = [
    { name: '00-hero', p: 0 },
    { name: '10-act1', p: 0.14 },
    { name: '20-act1-late', p: 0.27 },
    { name: '30-act2-early', p: 0.42 },
    { name: '40-act2-mid', p: 0.56 },
    { name: '50-act3-early', p: 0.74 },
    { name: '60-act3-full', p: 0.93 },
    { name: '70-act3-end', p: 1 },
  ]
  for (const stop of stops) {
    await page.evaluate((y) => window.scrollTo(0, y), Math.round(travel * stop.p))
    await page.waitForTimeout(900)
    await page.screenshot({ path: `${OUT}/${vp.name}-${stop.name}.png` })
  }

  // 3D depth transition: park a section just as it enters
  const depth = await page.evaluate(async () => {
    const el = document.getElementById('discipleship')
    if (!el) return null
    const top = el.getBoundingClientRect().top + window.scrollY
    return top
  })
  if (depth) {
    await page.evaluate((y) => window.scrollTo(0, y - window.innerHeight * 0.86), depth)
    await page.waitForTimeout(120)
    await page.screenshot({ path: `${OUT}/${vp.name}-80-depth-enter.png` })
    await page.evaluate((y) => window.scrollTo(0, y - window.innerHeight * 0.62), depth)
    await page.waitForTimeout(120)
    await page.screenshot({ path: `${OUT}/${vp.name}-81-depth-mid.png` })
  }

  const overflow = await page.evaluate(() => ({
    scrollW: document.documentElement.scrollWidth,
    clientW: document.documentElement.clientWidth,
  }))
  console.log(vp.name, 'overflow', overflow, 'errors', errors.length, errors.slice(0, 6))
  await context.close()
}

await browser.close()
