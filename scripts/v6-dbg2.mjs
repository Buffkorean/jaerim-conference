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
await page.waitForTimeout(2000)

const info = await page.evaluate(() => {
  const docTop = (el) => { let y = 0, n = el; while (n) { y += n.offsetTop; n = n.offsetParent } return y }
  const c0 = document.getElementById('chapter-0')
  const c1 = document.getElementById('chapter-1')
  return { docTop0: docTop(c0), docTop1: docTop(c1), offset0: c0.offsetTop, parent: c0.offsetParent?.tagName + '.' + c0.offsetParent?.className, rect0: c0.getBoundingClientRect().top, scrollY: window.scrollY }
})
console.log('initial', JSON.stringify(info))

await page.evaluate((y) => window.scrollTo({ top: y, behavior: 'instant' }), info.docTop0 + 520)
await page.waitForTimeout(400)
console.log('after scroll', JSON.stringify(await page.evaluate(() => ({
  scrollY: Math.round(window.scrollY),
  r0: Math.round(document.getElementById('chapter-0').getBoundingClientRect().top),
  r0b: Math.round(document.getElementById('chapter-0').getBoundingClientRect().bottom),
  r1: Math.round(document.getElementById('chapter-1').getBoundingClientRect().top),
  top0: getComputedStyle(document.getElementById('chapter-0')).top,
  pos0: getComputedStyle(document.getElementById('chapter-0')).position,
}))))

// poster button position
await page.evaluate((y) => window.scrollTo({ top: y, behavior: 'instant' }), info.docTop1 + 2500)
await page.waitForTimeout(500)
console.log('poster', JSON.stringify(await page.evaluate(() => {
  const docTop = (el) => { let y = 0, n = el; while (n) { y += n.offsetTop; n = n.offsetParent } return y }
  const btn = document.querySelector('button[aria-label*="poster" i]')
  const b = btn.getBoundingClientRect()
  const panel = btn.closest('div.sticky')
  return {
    docTopBtn: docTop(btn), rect: [Math.round(b.top), Math.round(b.bottom), Math.round(b.left), Math.round(b.right)],
    docTopPanel: docTop(panel), panelRect: [Math.round(panel.getBoundingClientRect().top), Math.round(panel.getBoundingClientRect().bottom)],
    scrollY: Math.round(window.scrollY),
    hit: (() => { const el = document.elementFromPoint(b.left + b.width / 2, Math.min(window.innerHeight - 2, Math.max(2, b.top + b.height / 2))); return el ? el.tagName + '.' + (el.className || '').toString().slice(0, 50) : 'none' })(),
  }
})))
await browser.close()
