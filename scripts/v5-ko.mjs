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
  await page.waitForTimeout(2000)
  await page.evaluate(() => {
    const btn = [...document.querySelectorAll('button')].find((b) => (b.textContent || '').trim() === '한국어')
    if (btn) btn.click()
  })
  await page.waitForTimeout(2200)
  await page.screenshot({ path: `${OUT}/${vp.n}-ko-hero.png` })
  await page.evaluate(() => document.getElementById('chapter-0')?.scrollIntoView({ block: 'start', behavior: 'instant' }))
  await page.waitForTimeout(1200)
  await page.screenshot({ path: `${OUT}/${vp.n}-ko-chapter.png` })
  const overflow = await page.evaluate(() => ({ s: document.documentElement.scrollWidth, c: document.documentElement.clientWidth }))
  console.log(vp.n, 'ko overflow', JSON.stringify(overflow))
  await page.close()
}
await browser.close()
