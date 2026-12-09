import { chromium } from 'playwright'
const EXEC = '/workspace/.cache/chrome/chrome-headless-shell-linux64/chrome-headless-shell'
const BASE = process.env.BASE
const browser = await chromium.launch({ executablePath: EXEC, env: { ...process.env, LD_LIBRARY_PATH: '/workspace/.cache/chrome/root/usr/lib/x86_64-linux-gnu' }, args: ['--no-sandbox'] })
const page = await browser.newPage({ viewport: { width: 1920, height: 1080 } })
await page.goto(BASE, { waitUntil: 'load' })
await page.waitForTimeout(1500)
const info = await page.evaluate(() => {
  const sec = document.getElementById('call')
  const mark = [...sec.querySelectorAll('div')].find((d) => d.className.includes?.('absolute') && d.textContent.trim().startsWith('01'))
  const scroll = document.getElementById('hero').getBoundingClientRect().height
  return {
    heroH: Math.round(scroll),
    callH: Math.round(sec.getBoundingClientRect().height),
    markClass: mark?.className,
    markTop: mark ? Math.round(mark.getBoundingClientRect().top) : null,
    markCssTop: mark ? getComputedStyle(mark).top : null,
    parentPos: mark ? getComputedStyle(mark.parentElement).position : null,
  }
})
console.log(JSON.stringify(info, null, 2))
await browser.close()
