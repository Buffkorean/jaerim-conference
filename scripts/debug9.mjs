import { chromium } from 'playwright'
const EXEC = '/workspace/.cache/chrome/chrome-headless-shell-linux64/chrome-headless-shell'
const browser = await chromium.launch({ executablePath: EXEC, env: { ...process.env, LD_LIBRARY_PATH: '/workspace/.cache/chrome/root/usr/lib/x86_64-linux-gnu' }, args: ['--no-sandbox','--disable-dev-shm-usage','--hide-scrollbars'] })
const page = await browser.newPage({ viewport: { width: 1280, height: 900 } })
await page.goto('http://127.0.0.1:3111', { waitUntil: 'networkidle' })
await page.waitForTimeout(800)
await page.getByRole('button', { name: '한국어' }).first().click()
await page.waitForTimeout(900)
const info = await page.evaluate(() => {
  const h1 = document.querySelector('h1')
  const span = h1?.querySelector('span[aria-hidden] > span > span')
  return {
    h1class: h1?.className,
    firstLineClass: span?.className,
    size: span ? getComputedStyle(span).fontSize : null,
    lh: span ? getComputedStyle(span).lineHeight : null,
    ls: span ? getComputedStyle(span).letterSpacing : null,
  }
})
console.log(JSON.stringify(info, null, 1))
await browser.close()
