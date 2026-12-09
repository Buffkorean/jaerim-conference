import { chromium } from 'playwright'
import fs from 'node:fs'

const EXEC = '/workspace/.cache/chrome/chrome-headless-shell-linux64/chrome-headless-shell'
const OUT = process.env.OUT || '/workspace/work/jaerim-2027/qa5/live'
const BASE = process.env.BASE || 'https://jaerim-conference.vercel.app'
fs.mkdirSync(OUT, { recursive: true })

const browser = await chromium.launch({
  executablePath: EXEC,
  env: { ...process.env, LD_LIBRARY_PATH: '/workspace/.cache/chrome/root/usr/lib/x86_64-linux-gnu' },
  args: ['--no-sandbox', '--disable-dev-shm-usage', '--force-color-profile=srgb', '--hide-scrollbars', '--autoplay-policy=no-user-gesture-required'],
})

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
  const painting = await page
    .waitForFunction(
      () => {
        const v = document.querySelector('#hero video')
        return !!v && v.readyState >= 2 && !v.paused && v.currentTime > 0.2
      },
      null,
      { timeout: 25000 },
    )
    .then(() => true)
    .catch(() => false)
  await page.waitForTimeout(1200)
  await page.screenshot({ path: `${OUT}/${vp.name}-hero.png` })

  const state = await page.evaluate(() => {
    const v = document.querySelector('#hero video')
    return v
      ? { readyState: v.readyState, paused: v.paused, t: Number(v.currentTime.toFixed(2)), w: v.videoWidth, h: v.videoHeight, muted: v.muted }
      : null
  })
  console.log(vp.name, 'video:', JSON.stringify(state), 'painting:', painting, 'errors:', errors.length, errors.slice(0, 3))
  fs.writeFileSync(`${OUT}/${vp.name}-errors.json`, JSON.stringify(errors, null, 2))
  await context.close()
}

await browser.close()
