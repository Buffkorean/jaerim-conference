import { chromium } from 'playwright'
const EXEC = '/workspace/.cache/chrome/chrome-headless-shell-linux64/chrome-headless-shell'
const BASE = process.env.BASE || 'http://127.0.0.1:3007'
const browser = await chromium.launch({ executablePath: EXEC, env: { ...process.env, LD_LIBRARY_PATH: '/workspace/.cache/chrome/root/usr/lib/x86_64-linux-gnu' }, args: ['--no-sandbox', '--autoplay-policy=no-user-gesture-required', '--hide-scrollbars'] })
const page = await browser.newPage({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, reducedMotion: 'no-preference' })
await page.goto(BASE, { waitUntil: 'load' })
await page.waitForTimeout(2000)
// mimic the gap scan: walk to the bottom
const doc = await page.evaluate(() => document.documentElement.scrollHeight)
for (let y = 0; y <= doc - 844; y += 90) {
  await page.evaluate((top) => window.scrollTo({ top, behavior: 'instant' }), y)
}
console.log('at bottom', await page.evaluate(() => Math.round(window.scrollY)))
await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }))
await page.waitForTimeout(300)
console.log('back to top', await page.evaluate(() => Math.round(window.scrollY)))
await page.evaluate(() => window.scrollTo({ top: 3221, behavior: 'instant' }))
await page.waitForTimeout(300)
console.log('direct 3221', JSON.stringify(await page.evaluate(() => ({ y: Math.round(window.scrollY), r0: Math.round(document.getElementById('chapter-0').getBoundingClientRect().top) }))))
await page.evaluate(() => {
  const docTop = (el) => { let y = 0, n = el; while (n) { y += n.offsetTop; n = n.offsetParent } return y }
  const c0 = document.getElementById('chapter-0')
  window.scrollTo({ top: docTop(c0) + 520, behavior: 'instant' })
})
await page.waitForTimeout(300)
console.log(JSON.stringify(await page.evaluate(() => ({
  scrollY: Math.round(window.scrollY),
  r0: Math.round(document.getElementById('chapter-0').getBoundingClientRect().top),
  r1: Math.round(document.getElementById('chapter-1').getBoundingClientRect().top),
  top: getComputedStyle(document.getElementById('chapter-0')).top,
  pos: getComputedStyle(document.getElementById('chapter-0')).position,
  docH: document.documentElement.scrollHeight,
  docTop0: (() => { let y = 0, n = document.getElementById('chapter-0'); while (n) { y += n.offsetTop; n = n.offsetParent } return y })(),
}))))
await browser.close()
