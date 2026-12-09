import { chromium } from 'playwright'
const EXEC = '/workspace/.cache/chrome/chrome-headless-shell-linux64/chrome-headless-shell'
const BASE = process.env.BASE
const browser = await chromium.launch({ executablePath: EXEC, env: { ...process.env, LD_LIBRARY_PATH: '/workspace/.cache/chrome/root/usr/lib/x86_64-linux-gnu' }, args: ['--no-sandbox', '--autoplay-policy=no-user-gesture-required'] })
for (const vp of [{ n: 'desktop', w: 1440, h: 900 }, { n: 'mobile', w: 390, h: 844 }]) {
  const context = await browser.newContext({ viewport: { width: vp.w, height: vp.h }, isMobile: vp.n === 'mobile', hasTouch: vp.n === 'mobile' })
  const page = await context.newPage()
  await page.goto(BASE, { waitUntil: 'load' })
  await page.waitForTimeout(3000)
  const perf = await page.evaluate(() => {
    const res = performance.getEntriesByType('resource')
    const byType = {}
    for (const r of res) {
      const k = r.initiatorType
      byType[k] = (byType[k] || 0) + (r.transferSize || 0)
    }
    const total = res.reduce((a, r) => a + (r.transferSize || 0), 0)
    const nav = performance.getEntriesByType('navigation')[0]
    const paint = performance.getEntriesByType('paint').find((p) => p.name === 'first-contentful-paint')
    return { totalKB: Math.round(total / 1024), byType: Object.fromEntries(Object.entries(byType).map(([k, v]) => [k, Math.round(v / 1024)])), fcp: paint ? Math.round(paint.startTime) : null, domLoaded: Math.round(nav.domContentLoadedEventEnd) }
  })
  console.log(vp.n, JSON.stringify(perf))
  await context.close()
}
await browser.close()
