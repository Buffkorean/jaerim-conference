import { chromium } from 'playwright'

const EXEC = '/workspace/.cache/chrome/chrome-headless-shell-linux64/chrome-headless-shell'
const BASE = process.env.BASE || 'http://127.0.0.1:3211'

const browser = await chromium.launch({
  executablePath: EXEC,
  env: { ...process.env, LD_LIBRARY_PATH: '/workspace/.cache/chrome/root/usr/lib/x86_64-linux-gnu' },
  args: ['--no-sandbox', '--disable-dev-shm-usage', '--hide-scrollbars'],
})

for (const vp of [
  { name: 'desktop', width: 1440, height: 900 },
  { name: 'mobile', width: 390, height: 844 },
]) {
  const context = await browser.newContext({ viewport: { width: vp.width, height: vp.height }, isMobile: vp.name === 'mobile', hasTouch: vp.name === 'mobile' })
  const page = await context.newPage()
  const byType = {}
  const reqs = []
  page.on('response', async (res) => {
    try {
      const req = res.request()
      const type = req.resourceType()
      const len = Number(res.headers()['content-length'] || 0)
      byType[type] = (byType[type] || 0) + len
      reqs.push({ type, url: req.url().replace(BASE, ''), len })
    } catch {}
  })
  await page.goto(BASE, { waitUntil: 'load' })
  await page.waitForTimeout(2500)

  const perf = await page.evaluate(() => {
    const nav = performance.getEntriesByType('navigation')[0]
    const paints = performance.getEntriesByType('paint').map((p) => ({ name: p.name, t: Math.round(p.startTime) }))
    const lcp = performance.getEntriesByType('largest-contentful-paint')
    const resources = performance.getEntriesByType('resource')
    const total = resources.reduce((sum, r) => sum + (r.transferSize || 0), 0)
    const imgs = [...document.images]
    const lazy = imgs.filter((i) => i.loading === 'lazy').length
    const eager = imgs.filter((i) => i.loading !== 'lazy').map((i) => i.currentSrc.split('/').pop())
    const loaded = imgs.filter((i) => i.complete && i.naturalWidth > 0).length
    return {
      domContentLoaded: Math.round(nav.domContentLoadedEventEnd),
      load: Math.round(nav.loadEventEnd),
      paints,
      lcp: lcp.length ? Math.round(lcp[lcp.length - 1].startTime) : null,
      resourceTransferKB: Math.round(total / 1024),
      imageCount: imgs.length,
      lazy,
      eager,
      loadedNow: loaded,
    }
  })
  console.log(vp.name, JSON.stringify(perf, null, 0))
  console.log(
    vp.name,
    'by type KB',
    JSON.stringify(Object.fromEntries(Object.entries(byType).map(([k, v]) => [k, Math.round(v / 1024)]))),
  )
  const big = reqs.filter((r) => r.len > 40000).map((r) => `${Math.round(r.len / 1024)}KB ${r.url}`)
  console.log(vp.name, 'requests', reqs.length, 'big:', big.slice(0, 8))
  await context.close()
}
await browser.close()
