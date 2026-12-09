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
await page.waitForTimeout(2500)
console.log(await page.evaluate(() => ({
  reduced: matchMedia('(prefers-reduced-motion: reduce)').matches,
  chapter0: (() => {
    const el = document.getElementById('chapter-0')
    const cs = getComputedStyle(el)
    return { position: cs.position, top: cs.top, height: el.offsetHeight, zIndex: cs.zIndex, overflow: cs.overflow }
  })(),
  parents: (() => {
    const out = []
    let el = document.getElementById('chapter-0')?.parentElement
    while (el) {
      const cs = getComputedStyle(el)
      out.push({ tag: el.tagName, cls: el.className?.toString().slice(0, 60), pos: cs.position, overflow: cs.overflow, transform: cs.transform.slice(0, 20), willChange: cs.willChange })
      el = el.parentElement
    }
    return out
  })(),
})))
await page.evaluate(() => window.scrollTo({ top: 2992, behavior: 'instant' }))
await page.waitForTimeout(600)
console.log(await page.evaluate(() => {
  const el = document.getElementById('chapter-0')
  const b = el.getBoundingClientRect()
  const clipEl = el.querySelector('[style*="clip-path"]')
  return {
    rect: { top: Math.round(b.top), bottom: Math.round(b.bottom), height: Math.round(b.height) },
    scrollY: Math.round(window.scrollY),
    clip: clipEl ? getComputedStyle(clipEl).clipPath : 'none',
    opacity: getComputedStyle(el.firstElementChild).opacity,
  }
}))
await page.screenshot({ path: '/workspace/work/jaerim-2027/qa6/dbg-2992.png' })
await page.evaluate(() => window.scrollTo({ top: 3032, behavior: 'instant' }))
await page.waitForTimeout(500)
await page.screenshot({ path: '/workspace/work/jaerim-2027/qa6/dbg-3032.png' })
await browser.close()
