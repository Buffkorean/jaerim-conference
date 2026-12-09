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
for (const y of [3400, 4000, 6512]) {
  await page.evaluate((top) => window.scrollTo({ top, behavior: 'instant' }), y)
  await page.waitForTimeout(150)
  console.log(y, JSON.stringify(await page.evaluate(() => {
    const at = (py) => {
      let el = document.elementFromPoint(195, py)
      const chain = []
      while (el && chain.length < 7) {
        const cs = getComputedStyle(el)
        chain.push(`${el.tagName}${el.id ? '#' + el.id : ''}|${cs.backgroundColor}|op${Number(cs.opacity).toFixed(2)}|z${cs.zIndex}|${Math.round(el.getBoundingClientRect().top)}..${Math.round(el.getBoundingClientRect().bottom)}`)
        el = el.parentElement
      }
      return chain
    }
    return { y: Math.round(window.scrollY), p100: at(100), p400: at(400), p700: at(700) }
  }), null, 1))
}
await browser.close()
