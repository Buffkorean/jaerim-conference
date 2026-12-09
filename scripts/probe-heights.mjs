import { chromium } from 'playwright'
const EXEC = '/workspace/.cache/chrome/chrome-headless-shell-linux64/chrome-headless-shell'
const BASE = process.env.BASE || 'http://127.0.0.1:3007'
const browser = await chromium.launch({
  executablePath: EXEC,
  env: { ...process.env, LD_LIBRARY_PATH: '/workspace/.cache/chrome/root/usr/lib/x86_64-linux-gnu' },
  args: ['--no-sandbox', '--autoplay-policy=no-user-gesture-required', '--hide-scrollbars'],
})
for (const vp of [{ n: 'mobile', w: 390, h: 844 }, { n: 'desktop', w: 1440, h: 900 }]) {
  const page = await browser.newPage({ viewport: { width: vp.w, height: vp.h }, isMobile: vp.n === 'mobile', hasTouch: vp.n === 'mobile' })
  await page.goto(BASE, { waitUntil: 'load' })
  await page.waitForTimeout(2500)
  const data = await page.evaluate(() => {
    const out = []
    const push = (label, el) => {
      if (!el) return
      const r = el.getBoundingClientRect()
      out.push({ label, h: Math.round(r.height), top: Math.round(r.top + window.scrollY) })
    }
    push('hero', document.getElementById('hero'))
    push('call', document.getElementById('call'))
    document.querySelectorAll('[id^="chapter-"]').forEach((n, i) => push('chapter-' + i, n))
    ;['discipleship', 'leadership', 'archive', 'press', 'support', 'connect', 'contact'].forEach((id) => push(id, document.getElementById(id)))
    push('footer', document.querySelector('footer'))
    return { vh: window.innerHeight, doc: document.documentElement.scrollHeight, out }
  })
  console.log('==', vp.n, data.vh, 'doc', data.doc)
  for (const row of data.out) console.log(row.label.padEnd(14), 'h', String(row.h).padStart(6), 'top', row.top, row.h > data.vh ? '(TALL)' : '')
  await page.close()
}
await browser.close()
