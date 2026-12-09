import { chromium } from 'playwright'
const EXEC = '/workspace/.cache/chrome/chrome-headless-shell-linux64/chrome-headless-shell'
const BASE = process.env.BASE
const browser = await chromium.launch({ executablePath: EXEC, env: { ...process.env, LD_LIBRARY_PATH: '/workspace/.cache/chrome/root/usr/lib/x86_64-linux-gnu' }, args: ['--no-sandbox', '--hide-scrollbars'] })
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } })
await page.goto(BASE, { waitUntil: 'load' })
await page.waitForTimeout(1200)
await page.evaluate(() => document.querySelector('#archive').scrollIntoView({ block: 'end', behavior: 'instant' }))
await page.waitForTimeout(2500)
const st = await page.evaluate(() => {
  const imgs = [...document.querySelectorAll('#archive .print > img')]
  return { total: imgs.length, loaded: imgs.filter((i) => i.complete && i.naturalWidth > 0).length }
})
console.log(JSON.stringify(st))
await page.screenshot({ path: '/workspace/work/jaerim-2027/qa5/wall3.png' })
await browser.close()
