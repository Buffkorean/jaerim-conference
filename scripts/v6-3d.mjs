import { chromium } from 'playwright'
import fs from 'node:fs'
const EXEC = '/workspace/.cache/chrome/chrome-headless-shell-linux64/chrome-headless-shell'
const BASE = process.env.BASE || 'http://127.0.0.1:3007'
const OUT = '/workspace/work/jaerim-2027/qa6/details'
fs.mkdirSync(OUT, { recursive: true })
const browser = await chromium.launch({
  executablePath: EXEC,
  env: { ...process.env, LD_LIBRARY_PATH: '/workspace/.cache/chrome/root/usr/lib/x86_64-linux-gnu' },
  args: ['--no-sandbox', '--autoplay-policy=no-user-gesture-required', '--hide-scrollbars'],
})
const page = await browser.newPage({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, reducedMotion: 'no-preference' })
await page.goto(BASE, { waitUntil: 'load' })
await page.waitForTimeout(2000)
const leader = await page.evaluate(() => document.getElementById('leadership').getBoundingClientRect().top + window.scrollY)
// land so the first rows are just below the fold, then jump in and film the spring
await page.evaluate((y) => window.scrollTo({ top: y, behavior: 'instant' }), leader - 700)
await page.waitForTimeout(400)
await page.evaluate((y) => window.scrollTo({ top: y, behavior: 'instant' }), leader + 380)
for (const i of [0, 1, 2, 3, 4]) {
  await page.waitForTimeout(i === 0 ? 60 : 130)
  const tf = await page.evaluate(() => {
    const li = document.querySelectorAll('#leadership ul li')
    return [...li].slice(0, 3).map((n) => {
      const cs = getComputedStyle(n)
      return { tf: cs.transform.slice(0, 80), op: Number(cs.opacity).toFixed(2) }
    })
  })
  console.log(i, JSON.stringify(tf))
  await page.screenshot({ path: `${OUT}/leader-3d-${i}.png` })
}
await browser.close()
