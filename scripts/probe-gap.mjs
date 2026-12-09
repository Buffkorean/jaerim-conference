import { chromium } from 'playwright'
const EXEC = '/workspace/.cache/chrome/chrome-headless-shell-linux64/chrome-headless-shell'
const BASE = process.env.BASE
const browser = await chromium.launch({ executablePath: EXEC, env: { ...process.env, LD_LIBRARY_PATH: '/workspace/.cache/chrome/root/usr/lib/x86_64-linux-gnu' }, args: ['--no-sandbox'] })
const page = await browser.newPage({ viewport: { width: 390, height: 844 } })
await page.goto(BASE, { waitUntil: 'load' })
await page.waitForTimeout(1500)
await page.evaluate(() => window.scrollTo(0, 7250))
await page.waitForTimeout(1500)
const info = await page.evaluate(() => {
  const out = []
  for (const sel of ['#discipleship', '#discipleship ol', '#discipleship li', '#discipleship h2', '#discipleship span']) {
    const els = [...document.querySelectorAll(sel)].slice(0, 3)
    for (const el of els) {
      const r = el.getBoundingClientRect()
      const cs = getComputedStyle(el)
      out.push({ sel, top: Math.round(r.top), h: Math.round(r.height), opacity: cs.opacity, transform: cs.transform.slice(0, 30), text: (el.textContent || '').trim().slice(0, 24) })
    }
  }
  return { scrollY: window.scrollY, out }
})
console.log(JSON.stringify(info, null, 1))
await browser.close()
