import { chromium } from 'playwright'
import fs from 'node:fs'
const EXEC = '/workspace/.cache/chrome/chrome-headless-shell-linux64/chrome-headless-shell'
const BASE = process.env.BASE || 'http://127.0.0.1:3007'
const OUT = '/workspace/work/jaerim-2027/qa6/series'
fs.mkdirSync(OUT, { recursive: true })
const browser = await chromium.launch({
  executablePath: EXEC,
  env: { ...process.env, LD_LIBRARY_PATH: '/workspace/.cache/chrome/root/usr/lib/x86_64-linux-gnu' },
  args: ['--no-sandbox', '--autoplay-policy=no-user-gesture-required', '--hide-scrollbars'],
})
const vp = { w: 390, h: 844 }
const page = await browser.newPage({ viewport: { width: vp.w, height: vp.h }, isMobile: true, hasTouch: true, reducedMotion: 'no-preference' })
await page.goto(BASE, { waitUntil: 'load' })
await page.waitForTimeout(2200)
const ch0 = await page.evaluate(() => document.getElementById('chapter-0').getBoundingClientRect().top + window.scrollY)
// cover start for chapter 0 = top + 844 + 253 - 844
const start = ch0 + 253
for (const [i, p] of [0, 0.15, 0.3, 0.45, 0.6, 0.8, 1].entries()) {
  const y = Math.round(start + p * 844)
  await page.evaluate((top) => window.scrollTo({ top, behavior: 'instant' }), y)
  await page.waitForTimeout(350)
  await page.screenshot({ path: `${OUT}/cover-${String(i).padStart(2, '0')}-p${Math.round(p * 100)}.png` })
}
// hold frame of chapter 0 (start - 120)
await page.evaluate((top) => window.scrollTo({ top, behavior: 'instant' }), start - 120)
await page.waitForTimeout(350)
await page.screenshot({ path: `${OUT}/hold-ch0.png` })
await browser.close()
