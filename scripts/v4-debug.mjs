import { chromium } from 'playwright'

const EXEC = '/workspace/.cache/chrome/chrome-headless-shell-linux64/chrome-headless-shell'
const BASE = process.env.BASE || 'http://127.0.0.1:3211'

const browser = await chromium.launch({
  executablePath: EXEC,
  env: { ...process.env, LD_LIBRARY_PATH: '/workspace/.cache/chrome/root/usr/lib/x86_64-linux-gnu' },
  args: ['--no-sandbox', '--disable-dev-shm-usage', '--hide-scrollbars'],
})
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } })
await page.goto(BASE, { waitUntil: 'load' })
await page.waitForTimeout(1500)
const heroH = await page.evaluate(() => document.getElementById('hero').getBoundingClientRect().height)
const vh = 900
console.log('heroH', heroH, 'travel', heroH - vh)

for (const p of [0, 0.1, 0.2, 0.27, 0.35, 0.5]) {
  await page.evaluate((y) => window.scrollTo(0, y), Math.round((heroH - vh) * p))
  await page.waitForTimeout(1400)
  const info = await page.evaluate(() => {
    const out = []
    document.querySelectorAll('#hero [style*="translate"] , #hero .animal-bob').forEach(() => {})
    const hero = document.getElementById('hero')
    const kids = hero.querySelectorAll('div')
    // find animal wrappers by their inner .animal-bob
    document.querySelectorAll('#hero .animal-bob').forEach((el) => {
      const wrap = el.parentElement
      const cs = getComputedStyle(wrap)
      const rect = wrap.getBoundingClientRect()
      out.push({
        op: Number(cs.opacity).toFixed(2),
        tr: cs.transform,
        x: Math.round(rect.x),
        w: Math.round(rect.width),
        b: Math.round(rect.bottom),
      })
    })
    return { scrollY: Math.round(window.scrollY), out }
  })
  console.log('p', p, JSON.stringify(info))
}
await browser.close()
