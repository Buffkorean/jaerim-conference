import { chromium } from 'playwright'
const EXEC = '/workspace/.cache/chrome/chrome-headless-shell-linux64/chrome-headless-shell'
const BASE = process.env.BASE || 'http://127.0.0.1:3007'
const browser = await chromium.launch({ executablePath: EXEC, env: { ...process.env, LD_LIBRARY_PATH: '/workspace/.cache/chrome/root/usr/lib/x86_64-linux-gnu' }, args: ['--no-sandbox', '--autoplay-policy=no-user-gesture-required', '--hide-scrollbars'] })
const page = await browser.newPage({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, reducedMotion: 'no-preference' })
await page.goto(BASE, { waitUntil: 'load' })
const snap = () => page.evaluate(() => {
  const chain = []
  let n = document.getElementById('chapter-0')
  while (n) { chain.push({ tag: n.tagName, id: n.id, cls: (n.className || '').toString().slice(0, 30), off: Math.round(n.offsetTop), h: Math.round(n.offsetHeight) }); n = n.offsetParent }
  return { y: Math.round(window.scrollY), heroH: document.getElementById('hero')?.offsetHeight, callH: document.getElementById('call')?.offsetHeight, chain }
})
for (const t of [400, 1200, 2500, 4000]) {
  await page.waitForTimeout(t === 400 ? 400 : t - 400)
  console.log(t, JSON.stringify(await snap()))
}
await page.evaluate(() => window.scrollTo({ top: 19620, behavior: 'instant' }))
await page.waitForTimeout(600)
console.log('bottom', JSON.stringify(await snap()))
await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }))
await page.waitForTimeout(600)
console.log('top again', JSON.stringify(await snap()))
await browser.close()
