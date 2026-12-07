import { chromium } from 'playwright'
const EXEC = '/workspace/.cache/chrome/chrome-headless-shell-linux64/chrome-headless-shell'
const browser = await chromium.launch({ executablePath: EXEC, env: { ...process.env, LD_LIBRARY_PATH: '/workspace/.cache/chrome/root/usr/lib/x86_64-linux-gnu' }, args: ['--no-sandbox','--disable-dev-shm-usage','--hide-scrollbars'] })
const page = await browser.newPage({ viewport: { width: 1280, height: 900 } })
await page.goto('http://127.0.0.1:3111', { waitUntil: 'networkidle' })
await page.waitForTimeout(800)
await page.evaluate(() => { const el = document.getElementById('call'); window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY + window.innerHeight * 1.4) })
await page.waitForTimeout(3000)
const out = await page.evaluate(() => {
  const h3 = document.querySelector('#call h3')
  const chain = []
  let el = h3
  while (el && chain.length < 14) {
    const s = getComputedStyle(el)
    chain.push({ tag: el.tagName, cls: (el.className || '').toString().slice(0, 70), op: s.opacity, filter: s.filter, transform: s.transform.slice(0, 40), color: s.color, zIndex: s.zIndex, position: s.position })
    el = el.parentElement
  }
  return chain
})
console.log(JSON.stringify(out, null, 1))
await browser.close()
