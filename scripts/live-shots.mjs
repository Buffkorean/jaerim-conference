import { chromium } from 'playwright'
import fs from 'node:fs'

const EXEC = '/workspace/.cache/chrome/chrome-headless-shell-linux64/chrome-headless-shell'
const OUT = '/workspace/work/jaerim-2027/screenshots'
const BASE = 'https://jaerim-conference.vercel.app'
fs.mkdirSync(OUT, { recursive: true })

const browser = await chromium.launch({ executablePath: EXEC, env: { ...process.env, LD_LIBRARY_PATH: '/workspace/.cache/chrome/root/usr/lib/x86_64-linux-gnu' }, args: ['--no-sandbox','--disable-dev-shm-usage','--hide-scrollbars'] })
const report = []

async function scrollTo(page, id, offset = 60) {
  await page.evaluate(([sid, off]) => {
    const el = document.getElementById(sid)
    if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - off, behavior: 'instant' })
  }, [id, offset])
  await page.waitForTimeout(1400)
}

for (const [name, width, height, isMobile] of [['desktop', 1280, 900, false], ['mobile', 390, 844, true]]) {
  const ctx = await browser.newContext({ viewport: { width, height }, isMobile, hasTouch: isMobile, deviceScaleFactor: 2 })
  const page = await ctx.newPage()
  const errors = []
  page.on('pageerror', e => errors.push('PAGEERROR ' + e.message))
  page.on('console', m => { if (m.type() === 'error') errors.push(m.text()) })
  const t0 = Date.now()
  await page.goto(BASE, { waitUntil: 'networkidle', timeout: 60000 })
  const loadMs = Date.now() - t0
  await page.waitForTimeout(2000)
  await page.screenshot({ path: `${OUT}/${name}-01-hero-en.png` })

  await scrollTo(page, 'call', 0)
  await page.screenshot({ path: `${OUT}/${name}-02-the-call.png` })

  await page.evaluate(() => { const el = document.getElementById('call'); window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY + window.innerHeight * 1.2, behavior: 'instant' }) })
  await page.waitForTimeout(1400)
  await page.screenshot({ path: `${OUT}/${name}-03-story-pinned.png` })

  await scrollTo(page, 'discipleship')
  await page.screenshot({ path: `${OUT}/${name}-04-discipleship.png` })

  await scrollTo(page, 'leadership')
  await page.screenshot({ path: `${OUT}/${name}-05-leadership.png` })

  await scrollTo(page, 'archive')
  await page.screenshot({ path: `${OUT}/${name}-06-archive.png` })

  await scrollTo(page, 'press')
  await page.screenshot({ path: `${OUT}/${name}-07-press.png` })

  await scrollTo(page, 'support')
  await page.screenshot({ path: `${OUT}/${name}-08-support.png` })

  await scrollTo(page, 'connect')
  await page.screenshot({ path: `${OUT}/${name}-09-connect.png` })

  await scrollTo(page, 'contact')
  await page.screenshot({ path: `${OUT}/${name}-10-contact.png` })

  // Korean view
  await page.getByRole('button', { name: '한국어' }).first().click()
  await page.waitForTimeout(1200)
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }))
  await page.waitForTimeout(1600)
  await page.screenshot({ path: `${OUT}/${name}-11-hero-ko.png` })

  await scrollTo(page, 'archive')
  await page.screenshot({ path: `${OUT}/${name}-12-archive-ko.png` })

  // 2026 archive drawer
  await page.getByRole('button', { name: /2026 아카이브 열기|Open the 2026 archive/ }).first().click()
  await page.waitForTimeout(1200)
  await page.screenshot({ path: `${OUT}/${name}-13-2026-archive-ko.png` })
  await page.getByRole('button', { name: /^시사$|^강사$|^Speakers$/ }).first().click().catch(() => {})
  await page.waitForTimeout(900)
  await page.screenshot({ path: `${OUT}/${name}-14-2026-speakers.png` })
  await page.keyboard.press('Escape')
  await page.waitForTimeout(700)

  const overflow = await page.evaluate(() => ({ doc: document.documentElement.scrollWidth, win: window.innerWidth }))
  report.push({ name, loadMs, errors: errors.length, overflow })
  fs.writeFileSync(`${OUT}/${name}-console.txt`, errors.join('\n'))
  await ctx.close()
}

console.log(JSON.stringify(report, null, 1))
await browser.close()
