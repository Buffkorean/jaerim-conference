import { chromium } from 'playwright'
const EXEC = '/workspace/.cache/chrome/chrome-headless-shell-linux64/chrome-headless-shell'
const browser = await chromium.launch({ executablePath: EXEC, env: { ...process.env, LD_LIBRARY_PATH: '/workspace/.cache/chrome/root/usr/lib/x86_64-linux-gnu' }, args: ['--no-sandbox','--disable-dev-shm-usage','--hide-scrollbars'] })
const page = await browser.newPage({ viewport: { width: 1280, height: 900 } })
await page.goto('http://127.0.0.1:3111', { waitUntil: 'networkidle' })
await page.waitForTimeout(1500)
const info = await page.evaluate(() => {
  const el = document.getElementById('call')
  const h2 = el?.querySelector('h2')
  const rect = el?.getBoundingClientRect()
  const style = h2 ? getComputedStyle(h2) : null
  const story = el?.querySelector('h3')
  return {
    callTop: rect?.top, callHeight: rect?.height,
    h2text: h2?.innerText, h2opacity: style?.opacity, h2color: style?.color, h2rect: h2?.getBoundingClientRect(),
    bodyScrollHeight: document.body.scrollHeight,
  }
})
console.log(JSON.stringify(info, null, 1))
// scroll slowly
await page.evaluate(() => window.scrollTo({ top: document.getElementById('call').offsetTop + 200, behavior: 'instant' }))
await page.waitForTimeout(1500)
await page.screenshot({ path: '/workspace/work/jaerim-2027/qa/debug-call.png' })
const info2 = await page.evaluate(() => {
  const h2 = document.querySelector('#call h2')
  const s = h2 ? getComputedStyle(h2) : null
  return { opacity: s?.opacity, transform: s?.transform, top: h2?.getBoundingClientRect().top, scrollY: window.scrollY }
})
console.log(JSON.stringify(info2))
await browser.close()
