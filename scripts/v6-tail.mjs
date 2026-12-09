import { chromium } from 'playwright'
const EXEC = '/workspace/.cache/chrome/chrome-headless-shell-linux64/chrome-headless-shell'
const BASE = process.env.BASE || 'http://127.0.0.1:3007'
const browser = await chromium.launch({
  executablePath: EXEC,
  env: { ...process.env, LD_LIBRARY_PATH: '/workspace/.cache/chrome/root/usr/lib/x86_64-linux-gnu' },
  args: ['--no-sandbox', '--autoplay-policy=no-user-gesture-required', '--hide-scrollbars'],
})
const page = await browser.newPage({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, reducedMotion: 'no-preference' })
await page.goto(BASE, { waitUntil: 'load' })
await page.waitForTimeout(2200)
for (const y of [18700, 19200, 19700]) {
  await page.evaluate((top) => window.scrollTo({ top, behavior: 'instant' }), y)
  await page.waitForTimeout(120)
  console.log(y, JSON.stringify(await page.evaluate(() => {
    const out = []
    for (const el of document.querySelectorAll('main > div, footer')) {
      const b = el.getBoundingClientRect()
      out.push({ tag: el.tagName, id: el.id, top: Math.round(b.top), bottom: Math.round(b.bottom), bg: getComputedStyle(el).backgroundColor, pos: getComputedStyle(el).position, z: getComputedStyle(el).zIndex, of: getComputedStyle(el).overflow })
    }
    return { y: Math.round(window.scrollY), out }
  }), null, 1))
}
await browser.close()
