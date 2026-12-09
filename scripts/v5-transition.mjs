import { chromium } from 'playwright'
import fs from 'node:fs'
const EXEC = '/workspace/.cache/chrome/chrome-headless-shell-linux64/chrome-headless-shell'
const BASE = process.env.BASE
const OUT = process.env.OUT
fs.mkdirSync(OUT, { recursive: true })
const browser = await chromium.launch({ executablePath: EXEC, env: { ...process.env, LD_LIBRARY_PATH: '/workspace/.cache/chrome/root/usr/lib/x86_64-linux-gnu' }, args: ['--no-sandbox', '--autoplay-policy=no-user-gesture-required', '--hide-scrollbars'] })
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } })
await page.goto(BASE, { waitUntil: 'load' })
await page.waitForTimeout(2000)
const top = await page.evaluate(() => document.getElementById('chapter-0').getBoundingClientRect().top + window.scrollY)
for (const [i, off] of [-700, -450, -220, 0, 260].entries()) {
  await page.evaluate((y) => window.scrollTo({ top: y, behavior: 'instant' }), Math.round(top + off))
  await page.waitForTimeout(700)
  await page.screenshot({ path: `${OUT}/transition-${i + 1}.png` })
}
await browser.close()
