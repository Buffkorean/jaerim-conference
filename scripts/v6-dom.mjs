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
for (const y of [2030, 2600, 2992, 3400]) {
  await page.evaluate((top) => window.scrollTo({ top, behavior: 'instant' }), y)
  await page.waitForTimeout(400)
  const info = await page.evaluate(() => {
    const probe = [80, 250, 420, 600, 800].map((py) => {
      const el = document.elementFromPoint(195, py)
      let node = el
      const chain = []
      while (node && chain.length < 6) {
        const cs = getComputedStyle(node)
        chain.push(`${node.tagName}${node.id ? '#' + node.id : ''}.${(node.className || '').toString().split(' ').slice(0, 2).join('.')}[${cs.backgroundColor}|${cs.position}|${Math.round(node.getBoundingClientRect().top)}..${Math.round(node.getBoundingClientRect().bottom)}]`)
        node = node.parentElement
      }
      return { py, chain }
    })
    const ch = [0, 1].map((i) => {
      const el = document.getElementById('chapter-' + i)
      const b = el.getBoundingClientRect()
      const sec = el.querySelector('section')
      const sb = sec.getBoundingClientRect()
      return { i, wrap: [Math.round(b.top), Math.round(b.bottom)], sec: [Math.round(sb.top), Math.round(sb.bottom)], bg: getComputedStyle(el).backgroundColor, secbg: getComputedStyle(sec).backgroundColor, secH: Math.round(sb.height) }
    })
    return { scrollY: Math.round(window.scrollY), probe, ch }
  })
  console.log(JSON.stringify(info, null, 1))
}
await browser.close()
