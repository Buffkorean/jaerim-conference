import { chromium } from 'playwright'
const EXEC = '/workspace/.cache/chrome/chrome-headless-shell-linux64/chrome-headless-shell'
const browser = await chromium.launch({ executablePath: EXEC, env: { ...process.env, LD_LIBRARY_PATH: '/workspace/.cache/chrome/root/usr/lib/x86_64-linux-gnu' }, args: ['--no-sandbox','--disable-dev-shm-usage','--hide-scrollbars'] })
const page = await browser.newPage({ viewport: { width: 1280, height: 900 } })
await page.goto('http://127.0.0.1:3111', { waitUntil: 'networkidle' })
await page.waitForTimeout(800)
await page.evaluate(() => { const el = document.getElementById('call'); window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY + window.innerHeight * 1.4) })
await page.waitForTimeout(2000)
const info = await page.evaluate(() => {
  const stack = document.elementsFromPoint(300, 396).slice(0, 6).map(e => ({ tag: e.tagName, cls: (e.className||'').toString().slice(0,60), bg: getComputedStyle(e).backgroundColor, op: getComputedStyle(e).opacity }))
  // measure text color rendering by drawing a test element
  const probe = document.createElement('div')
  probe.textContent = 'TEST'
  probe.style.cssText = 'position:fixed;left:20px;top:20px;color:rgb(250,247,240);background:#0B1E36;font:16px serif;z-index:9999;padding:4px'
  document.body.appendChild(probe)
  return stack
})
console.log(JSON.stringify(info, null, 1))
await page.screenshot({ path: '/workspace/work/jaerim-2027/qa/debug-probe.png' })
await browser.close()
