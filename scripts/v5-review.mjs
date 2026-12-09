import { chromium } from 'playwright'
import fs from 'node:fs'
const EXEC = '/workspace/.cache/chrome/chrome-headless-shell-linux64/chrome-headless-shell'
const BASE = process.env.BASE
const OUT = process.env.OUT
fs.mkdirSync(OUT, { recursive: true })
const browser = await chromium.launch({ executablePath: EXEC, env: { ...process.env, LD_LIBRARY_PATH: '/workspace/.cache/chrome/root/usr/lib/x86_64-linux-gnu' }, args: ['--no-sandbox', '--autoplay-policy=no-user-gesture-required', '--hide-scrollbars'] })
for (const vp of [{ n: 'd', w: 1440, h: 900 }, { n: 'm', w: 390, h: 844 }]) {
  const page = await browser.newPage({ viewport: { width: vp.w, height: vp.h } })
  await page.goto(BASE, { waitUntil: 'load' })
  await page.waitForTimeout(2200)
  for (const [key, sel, block] of [
    ['chapter1', '#chapter-0', 'start'],
    ['chapter3', '#chapter-2', 'start'],
    ['archive', '#archive', 'start'],
    ['archive2', '#archive', 'end'],
    ['connect', '#connect', 'center'],
    ['footer', 'footer', 'end'],
  ]) {
    await page.evaluate(({ s, b }) => document.querySelector(s)?.scrollIntoView({ block: b, behavior: 'instant' }), { s: sel, b: block })
    await page.waitForTimeout(1100)
    await page.screenshot({ path: `${OUT}/${vp.n}-${key}.png` })
  }
  await page.close()
}
await browser.close()
