import { chromium } from 'playwright'
const EXEC = '/workspace/.cache/chrome/chrome-headless-shell-linux64/chrome-headless-shell'
const BASE = process.env.BASE
const browser = await chromium.launch({ executablePath: EXEC, env: { ...process.env, LD_LIBRARY_PATH: '/workspace/.cache/chrome/root/usr/lib/x86_64-linux-gnu' }, args: ['--no-sandbox'] })
const page = await browser.newPage({ viewport: { width: 390, height: 844 } })
await page.goto(BASE, { waitUntil: 'load' })
await page.waitForTimeout(1200)
// replicate the scan: walk down in 250px steps from 0
for (let y = 0; y <= 7250; y += 250) {
  await page.evaluate((yy) => window.scrollTo({ top: yy, behavior: 'instant' }), y)
  await page.waitForTimeout(240)
}
const state = await page.evaluate(() => {
  const li = document.querySelector('#discipleship li')
  const r = li.getBoundingClientRect()
  const cs = getComputedStyle(li)
  return { y: window.scrollY, top: Math.round(r.top), opacity: cs.opacity, transform: cs.transform, docH: document.body.scrollHeight }
})
await page.screenshot({ path: '/workspace/work/jaerim-2027/qa5/gap-walk.png' })
await page.waitForTimeout(900)
await page.screenshot({ path: '/workspace/work/jaerim-2027/qa5/gap-walk-late.png' })
console.log(JSON.stringify(state))
await browser.close()
