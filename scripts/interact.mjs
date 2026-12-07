import { chromium } from 'playwright'
import fs from 'node:fs'

const EXEC = '/workspace/.cache/chrome/chrome-headless-shell-linux64/chrome-headless-shell'
const OUT = '/workspace/work/jaerim-2027/qa'
const BASE = process.env.BASE || 'http://127.0.0.1:3111'
fs.mkdirSync(OUT, { recursive: true })

const browser = await chromium.launch({ executablePath: EXEC, env: { ...process.env, LD_LIBRARY_PATH: '/workspace/.cache/chrome/root/usr/lib/x86_64-linux-gnu' }, args: ['--no-sandbox','--disable-dev-shm-usage','--hide-scrollbars'] })
const log = []

async function run(name, viewport, isMobile) {
  const context = await browser.newContext({ viewport, deviceScaleFactor: 1, isMobile, hasTouch: isMobile })
  const page = await context.newPage()
  const errors = []
  page.on('pageerror', e => errors.push('PAGEERROR ' + e.message))
  page.on('console', m => { if (m.type() === 'error') errors.push(m.text()) })
  await page.goto(BASE, { waitUntil: 'networkidle' })
  await page.waitForTimeout(1500)
  const overflow = await page.evaluate(() => ({ doc: document.documentElement.scrollWidth, win: window.innerWidth }))
  log.push(`${name}: scrollWidth ${overflow.doc} vs window ${overflow.win}` + (overflow.doc > overflow.win + 1 ? '  <<< HORIZONTAL OVERFLOW' : ''))

  // 1. menu open
  await page.getByRole('button', { name: /Menu|메뉴/i }).click()
  await page.waitForTimeout(900)
  await page.screenshot({ path: `${OUT}/${name}-x1-menu.png` })
  // accordion: open Archive group
  const archiveGroup = page.locator('#site-menu').getByRole('button', { name: /^(Archive|아카이브)$/ }).first()
  await archiveGroup.click().catch((e) => log.push('accordion click: ' + e.message.split('\n')[0]))
  await page.waitForTimeout(700)
  await page.screenshot({ path: `${OUT}/${name}-x2-menu-accordion.png` })
  // switch language inside menu
  await page.locator('#site-menu').getByRole('button', { name: '한국어' }).first().click().catch((e) => log.push('lang click: ' + e.message.split('\n')[0]))
  await page.waitForTimeout(900)
  await page.screenshot({ path: `${OUT}/${name}-x3-menu-ko.png` })
  // close
  await page.keyboard.press('Escape')
  await page.waitForTimeout(700)
  await page.screenshot({ path: `${OUT}/${name}-x4-hero-ko.png` })
  log.push(`${name}: lang after toggle = ${await page.evaluate(() => document.documentElement.lang)}`)

  // 2. archive: select 2012, open lightbox
  await page.evaluate(() => { const el = document.getElementById('archive'); window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 40, behavior: 'instant' }) })
  await page.waitForTimeout(900)
  await page.getByRole('button', { name: '2012' }).first().click()
  await page.waitForTimeout(1100)
  await page.screenshot({ path: `${OUT}/${name}-x5-archive-2012-ko.png` })
  // open gallery via the main photo
  await page.locator('#archive button[aria-label^="갤러리"], #archive button[aria-label^="Gallery"]').first().click()
  await page.waitForTimeout(900)
  await page.screenshot({ path: `${OUT}/${name}-x6-lightbox.png` })
  await page.keyboard.press('ArrowRight')
  await page.waitForTimeout(700)
  await page.screenshot({ path: `${OUT}/${name}-x7-lightbox-next.png` })
  await page.keyboard.press('Escape')
  await page.waitForTimeout(600)

  // 3. open 2026 archive drawer
  await page.getByRole('button', { name: /2026 아카이브 열기|Open the 2026 archive/i }).first().click()
  await page.waitForTimeout(1000)
  await page.screenshot({ path: `${OUT}/${name}-x8-drawer-overview-ko.png` })
  // schedule tab
  await page.getByRole('button', { name: /^일정$|^Schedule$/ }).first().click()
  await page.waitForTimeout(800)
  await page.screenshot({ path: `${OUT}/${name}-x9-drawer-schedule.png` })
  // speakers tab
  await page.getByRole('button', { name: /^강사$|^Speakers$/ }).first().click()
  await page.waitForTimeout(800)
  await page.screenshot({ path: `${OUT}/${name}-x10-drawer-speakers.png` })
  await page.keyboard.press('Escape')
  await page.waitForTimeout(600)

  // 4. copy button
  await page.evaluate(() => { const el = document.getElementById('support'); window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 40, behavior: 'instant' }) })
  await page.waitForTimeout(900)
  await page.getByRole('button', { name: /계좌번호 복사|Copy account number/i }).first().click().catch(e => errors.push('copy:' + e.message))
  await page.waitForTimeout(700)
  await page.screenshot({ path: `${OUT}/${name}-x11-copy.png` })

  fs.writeFileSync(`${OUT}/${name}-interact-errors.txt`, errors.join('\n'))
  log.push(`${name}: errors=${errors.length}`)
  await context.close()
}

await run('desktop', { width: 1280, height: 900 }, false)
await run('mobile', { width: 390, height: 844 }, true)
console.log(log.join('\n'))
await browser.close()
