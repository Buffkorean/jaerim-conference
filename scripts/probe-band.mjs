import { chromium } from 'playwright'
const EXEC = '/workspace/.cache/chrome/chrome-headless-shell-linux64/chrome-headless-shell'
const BASE = process.env.BASE || 'http://127.0.0.1:3225'
const OUT = process.env.OUT || '/workspace/work/jaerim-2027/qa5/band'
import fs from 'node:fs'
fs.mkdirSync(OUT, { recursive: true })
const browser = await chromium.launch({ executablePath: EXEC, env: { ...process.env, LD_LIBRARY_PATH: '/workspace/.cache/chrome/root/usr/lib/x86_64-linux-gnu' }, args: ['--no-sandbox', '--autoplay-policy=no-user-gesture-required', '--hide-scrollbars'] })
for (const vp of [{ name: 'desktop', w: 1920, h: 1080 }, { name: 'mobile', w: 390, h: 844 }]) {
  const page = await browser.newPage({ viewport: { width: vp.w, height: vp.h } })
  await page.goto(BASE, { waitUntil: 'load' })
  await page.waitForTimeout(2500)
  for (const y of [0, 500, 900, 1300, 1700]) {
    await page.evaluate((yy) => window.scrollTo(0, yy), y)
    await page.waitForTimeout(700)
    await page.screenshot({ path: `${OUT}/${vp.name}-y${y}.png` })
  }
  await page.close()
}
await browser.close()
