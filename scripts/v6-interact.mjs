import { chromium } from 'playwright'
const EXEC = '/workspace/.cache/chrome/chrome-headless-shell-linux64/chrome-headless-shell'
const BASE = 'https://jaerim-conference.vercel.app'
const browser = await chromium.launch({ executablePath: EXEC, env: { ...process.env, LD_LIBRARY_PATH: '/workspace/.cache/chrome/root/usr/lib/x86_64-linux-gnu' }, args: ['--no-sandbox', '--autoplay-policy=no-user-gesture-required', '--hide-scrollbars'] })
const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, reducedMotion: 'no-preference' })
await ctx.grantPermissions(['clipboard-read', 'clipboard-write'], { origin: BASE }).catch(() => {})
const page = await ctx.newPage()
const errors = []
page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()) })
page.on('pageerror', (e) => errors.push('PAGEERROR ' + e.message))
await page.goto(BASE, { waitUntil: 'load' })
await page.waitForTimeout(2500)
const pos = await page.evaluate(() => {
  const t = (id) => { const el = document.getElementById(id); return Math.round(el.getBoundingClientRect().top + window.scrollY) }
  return { press: t('press'), support: t('support'), leader: t('leadership') }
})
// press accordion
await page.evaluate((y) => window.scrollTo({ top: y, behavior: 'instant' }), pos.press + 60)
await page.waitForTimeout(500)
const openBtn = page.getByRole('button', { name: /view all|전체/i }).first()
const hadBtn = await openBtn.count()
if (hadBtn) { await openBtn.click({ force: true }).catch(() => {}); await page.waitForTimeout(700) }
const rowsAfter = await page.evaluate(() => document.querySelectorAll('#press a[href^="http"]').length)
console.log('press links after expand:', rowsAfter, 'button found:', hadBtn)

// copy account
await page.evaluate((y) => window.scrollTo({ top: y, behavior: 'instant' }), pos.support + 400)
await page.waitForTimeout(500)
await page.getByRole('button', { name: /copy account|계좌번호 복사/i }).first().click({ force: true })
await page.waitForTimeout(400)
const clip = await page.evaluate(() => navigator.clipboard.readText().catch(() => 'denied'))
console.log('clipboard:', clip)

// 2026 committee drawer from leadership
await page.evaluate((y) => window.scrollTo({ top: y, behavior: 'instant' }), pos.leader + 100)
await page.waitForTimeout(400)
const committee = page.getByRole('button', { name: /2026/i }).first()
await committee.scrollIntoViewIfNeeded().catch(() => {})
await committee.click({ force: true }).catch((e) => console.log('committee click failed', e.message.slice(0, 80)))
await page.waitForTimeout(800)
const drawer = await page.evaluate(() => {
  const d = [...document.querySelectorAll('div')].find((el) => el.className.includes('z-[86]'))
  return d ? { open: true, text: d.innerText.slice(0, 60).replace(/\n/g, ' '), z: getComputedStyle(d).zIndex } : { open: false }
})
console.log('drawer:', JSON.stringify(drawer))
await page.keyboard.press('Escape')
await page.waitForTimeout(500)
console.log('errors:', errors.length, errors.slice(0, 3))
await browser.close()
