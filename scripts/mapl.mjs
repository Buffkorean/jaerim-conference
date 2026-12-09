import { chromium } from 'playwright'
const EXEC = '/workspace/.cache/chrome/chrome-headless-shell-linux64/chrome-headless-shell'
const BASE = process.env.BASE
const browser = await chromium.launch({ executablePath: EXEC, env: { ...process.env, LD_LIBRARY_PATH: '/workspace/.cache/chrome/root/usr/lib/x86_64-linux-gnu' }, args: ['--no-sandbox'] })
for (const vp of [{n:'mobile',w:390,h:844},{n:'desktop',w:1440,h:900}]) {
  const page = await browser.newPage({ viewport: { width: vp.w, height: vp.h } })
  await page.goto(BASE, { waitUntil: 'load' })
  await page.waitForTimeout(1500)
  const map = await page.evaluate(() => {
    const out = []
    for (const sel of ['#hero','#call','#chapter-0','#chapter-1','#chapter-2','#chapter-3','#discipleship','#leadership','#archive','#press','#support','#connect','#contact','footer']) {
      const el = document.querySelector(sel)
      if (!el) { out.push([sel, null, null]); continue }
      const r = el.getBoundingClientRect()
      out.push([sel, Math.round(r.top + window.scrollY), Math.round(r.height)])
    }
    return { out, total: document.body.scrollHeight }
  })
  console.log(vp.n, JSON.stringify(map))
  await page.close()
}
await browser.close()
