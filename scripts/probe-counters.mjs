import { chromium } from 'playwright'
const EXEC = '/workspace/.cache/chrome/chrome-headless-shell-linux64/chrome-headless-shell'
const BASE = process.env.BASE || 'https://jaerim-conference.vercel.app'
const browser = await chromium.launch({ executablePath: EXEC, env: { ...process.env, LD_LIBRARY_PATH: '/workspace/.cache/chrome/root/usr/lib/x86_64-linux-gnu' }, args: ['--no-sandbox', '--autoplay-policy=no-user-gesture-required'] })
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } })
await page.goto(BASE, { waitUntil: 'load' })
await page.waitForTimeout(1500)
const initial = await page.evaluate(() => [...document.querySelectorAll('#press .tabular')].map((e) => e.textContent.trim()).slice(0, 8))
console.log('at load:', initial)
await page.evaluate(() => document.getElementById('press')?.scrollIntoView({ block: 'start', behavior: 'instant' }))
await page.waitForTimeout(2500)
const scrolled = await page.evaluate(() => [...document.querySelectorAll('#press .tabular')].map((e) => e.textContent.trim()).slice(0, 8))
console.log('after scroll:', scrolled)
// also check a whileInView row opacity + a clip reveal
const misc = await page.evaluate(() => {
  const row = document.querySelector('#press a[href^="http"]')
  const clipEls = [...document.querySelectorAll('#chapter-1 .print, #chapter-1 figure')].map((e) => getComputedStyle(e).clipPath)
  return { rowOpacity: row ? getComputedStyle(row).opacity : null, clipEls }
})
console.log(JSON.stringify(misc))
await browser.close()
