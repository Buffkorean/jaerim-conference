import { chromium } from 'playwright'
const EXEC = '/workspace/.cache/chrome/chrome-headless-shell-linux64/chrome-headless-shell'
const BASE = process.env.BASE || 'http://127.0.0.1:3007'
const browser = await chromium.launch({
  executablePath: EXEC,
  env: { ...process.env, LD_LIBRARY_PATH: '/workspace/.cache/chrome/root/usr/lib/x86_64-linux-gnu' },
  args: ['--no-sandbox', '--autoplay-policy=no-user-gesture-required', '--hide-scrollbars'],
})
for (const vp of [{ w: 1440, h: 900, mobile: false }, { w: 390, h: 844, mobile: true }]) {
  const page = await browser.newPage({ viewport: { width: vp.w, height: vp.h }, isMobile: vp.mobile, hasTouch: vp.mobile, reducedMotion: 'no-preference' })
  await page.goto(BASE, { waitUntil: 'load' })
  await page.waitForTimeout(2000)
  console.log(vp.w, JSON.stringify(await page.evaluate(() => {
    const el = document.getElementById('chapter-0')
    const cs = getComputedStyle(el)
    return {
      pos: cs.position,
      top: cs.top,
      minH: cs.minHeight,
      offsetH: el.offsetHeight,
      reduced: matchMedia('(prefers-reduced-motion: reduce)').matches,
      inline: el.getAttribute('style'),
      svhProbe: (() => { const d = document.createElement('div'); d.style.height = '100svh'; d.style.position = 'absolute'; document.body.appendChild(d); const h = d.offsetHeight; d.remove(); return h })(),
    }
  }), null, 1))
  await page.close()
}
await browser.close()
