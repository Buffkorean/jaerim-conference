import { chromium } from 'playwright'
const EXEC = '/workspace/.cache/chrome/chrome-headless-shell-linux64/chrome-headless-shell'
const BASE = process.env.BASE
const browser = await chromium.launch({ executablePath: EXEC, env: { ...process.env, LD_LIBRARY_PATH: '/workspace/.cache/chrome/root/usr/lib/x86_64-linux-gnu' }, args: ['--no-sandbox'] })
const page = await browser.newPage({ viewport: { width: 1920, height: 1080 } })
await page.goto(BASE, { waitUntil: 'load' })
await page.waitForTimeout(1200)
await page.evaluate(() => window.scrollTo(0, 900))
await page.waitForTimeout(800)
const info = await page.evaluate(() => {
  const sec = document.getElementById('call')
  const stage = sec.querySelector('div.sticky')
  const kids = [...stage.children].map((el) => ({ cls: el.className.slice(0, 60), top: Math.round(el.getBoundingClientRect().top), h: Math.round(el.getBoundingClientRect().height) }))
  const marks = [...sec.querySelectorAll('*')].filter((e) => e.children.length === 0 && e.textContent.trim() === '01').map((e) => Math.round(e.getBoundingClientRect().top))
  return { scrollY: window.scrollY, secTop: Math.round(sec.getBoundingClientRect().top), stageTop: Math.round(stage.getBoundingClientRect().top), kids, marks }
})
console.log(JSON.stringify(info, null, 2))
await browser.close()
