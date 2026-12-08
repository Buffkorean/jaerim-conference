import { chromium } from 'playwright'
import fs from 'node:fs'

const EXEC = '/workspace/.cache/chrome/chrome-headless-shell-linux64/chrome-headless-shell'
const OUT = process.env.OUT || '/workspace/work/jaerim-2027/qa4/local'
const BASE = process.env.BASE || 'http://127.0.0.1:3211'

fs.mkdirSync(OUT, { recursive: true })

const browser = await chromium.launch({
  executablePath: EXEC,
  env: { ...process.env, LD_LIBRARY_PATH: '/workspace/.cache/chrome/root/usr/lib/x86_64-linux-gnu' },
  args: ['--no-sandbox', '--disable-dev-shm-usage', '--force-color-profile=srgb', '--hide-scrollbars'],
})

const vp = { width: 1440, height: 900 }
const context = await browser.newContext({ viewport: vp, deviceScaleFactor: 1 })
const page = await context.newPage()
await page.goto(BASE, { waitUntil: 'load' })
await page.waitForTimeout(1200)

const layers = await page.evaluate(() =>
  [...document.querySelectorAll('div[style*="perspective"]')].map((el, i) => ({
    i,
    top: Math.round(el.getBoundingClientRect().top + window.scrollY),
    h: Math.round(el.getBoundingClientRect().height),
  })),
)
console.log('depth layers', JSON.stringify(layers))

// layer 2 (discipleship-ish) just entering, and half way in
for (const [name, frac] of [['enter', 0.97], ['mid', 0.6], ['settled', 0.3]]) {
  const target = layers[2]
  await page.evaluate((y) => window.scrollTo(0, y), Math.max(0, target.top - vp.height * frac))
  await page.waitForTimeout(700)
  const m = await page.evaluate((i) => {
    const el = document.querySelectorAll('div[style*="perspective"]')[i]
    const inner = el.firstElementChild
    return getComputedStyle(inner).transform
  }, 2)
  console.log('layer2', name, m)
  await page.screenshot({ path: `${OUT}/depth2-${name}.png` })
}

await browser.close()
