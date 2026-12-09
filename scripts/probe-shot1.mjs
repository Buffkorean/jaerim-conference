import { chromium } from 'playwright'
import fs from 'node:fs'
const EXEC = '/workspace/.cache/chrome/chrome-headless-shell-linux64/chrome-headless-shell'
const BASE = process.env.BASE
const OUT = process.env.OUT
fs.mkdirSync(OUT, { recursive: true })
const browser = await chromium.launch({ executablePath: EXEC, env: { ...process.env, LD_LIBRARY_PATH: '/workspace/.cache/chrome/root/usr/lib/x86_64-linux-gnu' }, args: ['--no-sandbox', '--autoplay-policy=no-user-gesture-required', '--hide-scrollbars'] })
const page = await browser.newPage({ viewport: { width: 1920, height: 1080 } })
await page.goto(BASE, { waitUntil: 'load' })
await page.waitForTimeout(2200)
for (const y of [900, 1300, 1700]) {
  await page.evaluate((yy) => window.scrollTo(0, yy), y)
  await page.waitForTimeout(800)
  await page.screenshot({ path: `${OUT}/d-${y}.png` })
}
const m = await page.evaluate(() => [...document.querySelectorAll('#call *')].filter((e) => e.children.length === 0 && e.textContent.trim() === '01').map((e) => Math.round(e.getBoundingClientRect().top)))
console.log('mark tops at y1700:', m)
await browser.close()
