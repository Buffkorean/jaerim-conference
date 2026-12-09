import { chromium } from 'playwright'
import fs from 'node:fs'
const EXEC = '/workspace/.cache/chrome/chrome-headless-shell-linux64/chrome-headless-shell'
const BASE = process.env.BASE || 'http://127.0.0.1:3007'
const OUT = '/workspace/work/jaerim-2027/qa6/frames'
fs.mkdirSync(OUT, { recursive: true })
const browser = await chromium.launch({ executablePath: EXEC, env: { ...process.env, LD_LIBRARY_PATH: '/workspace/.cache/chrome/root/usr/lib/x86_64-linux-gnu' }, args: ['--no-sandbox', '--autoplay-policy=no-user-gesture-required', '--hide-scrollbars'] })
for (const vp of [{ n: 'm', w: 390, h: 844, m: true }, { n: 'd', w: 1440, h: 900, m: false }]) {
  const page = await browser.newPage({ viewport: { width: vp.w, height: vp.h }, isMobile: vp.m, hasTouch: vp.m, reducedMotion: 'no-preference' })
  await page.goto(BASE, { waitUntil: 'load' })
  await page.waitForTimeout(2200)
  const pos = await page.evaluate(() => {
    const t = (id) => { const el = document.getElementById(id); return el ? Math.round(el.getBoundingClientRect().top + window.scrollY) : null }
    return { call: t('call'), disc: t('discipleship'), leader: t('leadership'), archive: t('archive'), press: t('press'), support: t('support'), connect: t('connect'), contact: t('contact') }
  })
  const marks = [
    ['hero-call', pos.call - 500],
    ['disc-cover', pos.disc - 300],
    ['archive-cover', pos.archive - 300],
    ['press-cover', pos.press - 300],
    ['support-cover', pos.support - 300],
    ['connect-cover', pos.connect - 300],
  ]
  for (const [name, y] of marks) {
    await page.evaluate((t) => window.scrollTo({ top: t, behavior: 'instant' }), y)
    await page.waitForTimeout(450)
    await page.screenshot({ path: `${OUT}/${vp.n}-${name}.png` })
  }
  await page.close()
}
await browser.close()
