import { chromium } from 'playwright'
const EXEC = '/workspace/.cache/chrome/chrome-headless-shell-linux64/chrome-headless-shell'
const BASE = process.env.BASE
const browser = await chromium.launch({ executablePath: EXEC, env: { ...process.env, LD_LIBRARY_PATH: '/workspace/.cache/chrome/root/usr/lib/x86_64-linux-gnu' }, args: ['--no-sandbox'] })
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } })
await page.goto(BASE, { waitUntil: 'load' })
await page.waitForTimeout(1500)
await page.evaluate(() => document.querySelector('#archive').scrollIntoView({ block: 'end', behavior: 'instant' }))
for (const wait of [1000, 3000, 6000]) {
  await page.waitForTimeout(wait === 1000 ? 1000 : 2000)
  const st = await page.evaluate(() => {
    const imgs = [...document.querySelectorAll('#archive .print > img')]
    return { total: imgs.length, loaded: imgs.filter((i) => i.complete && i.naturalWidth > 0).length, sample: imgs.slice(0, 3).map((i) => i.currentSrc.slice(-30)) }
  })
  console.log(wait, JSON.stringify(st))
}
await browser.close()
