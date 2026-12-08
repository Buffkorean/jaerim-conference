import { chromium } from 'playwright'
import fs from 'node:fs'

const EXEC = '/workspace/.cache/chrome/chrome-headless-shell-linux64/chrome-headless-shell'
const OUT = '/workspace/work/jaerim-2027/qa4/local'
const BASE = process.env.BASE || 'http://127.0.0.1:3211'
fs.mkdirSync(OUT, { recursive: true })

const browser = await chromium.launch({
  executablePath: EXEC,
  env: { ...process.env, LD_LIBRARY_PATH: '/workspace/.cache/chrome/root/usr/lib/x86_64-linux-gnu' },
  args: ['--no-sandbox', '--disable-dev-shm-usage', '--force-color-profile=srgb', '--hide-scrollbars'],
})

for (const vp of [
  { name: 'desktop', width: 1440, height: 900 },
  { name: 'mobile', width: 390, height: 844 },
]) {
  const context = await browser.newContext({ viewport: { width: vp.width, height: vp.height }, isMobile: vp.name === 'mobile', hasTouch: vp.name === 'mobile' })
  const page = await context.newPage()
  await page.goto(BASE, { waitUntil: 'load' })
  await page.waitForTimeout(1200)
  const layers = await page.evaluate(() =>
    [...document.querySelectorAll('div[style*="perspective"]')].map((el) => Math.round(el.getBoundingClientRect().top + window.scrollY)),
  )
  console.log(vp.name, 'layers', layers.length)
  // layer index 3 = Leadership/Archive area; capture as its top passes 88% -> 55% of the viewport
  for (const [name, frac] of [['a', 0.88], ['b', 0.7], ['c', 0.52]]) {
    const idx = 3
    await page.evaluate((y) => window.scrollTo(0, y), Math.max(0, layers[idx] - vp.height * frac))
    await page.waitForTimeout(600)
    await page.screenshot({ path: `${OUT}/${vp.name}-depth-${name}.png` })
  }
  await context.close()
}
await browser.close()
