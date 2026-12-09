import { chromium } from 'playwright'
import fs from 'node:fs'
const EXEC = '/workspace/.cache/chrome/chrome-headless-shell-linux64/chrome-headless-shell'
const BASE = 'https://jaerim-conference.vercel.app'
const OUT = '/workspace/work/jaerim-2027/qa6/live-shots'
fs.mkdirSync(OUT, { recursive: true })
const browser = await chromium.launch({ executablePath: EXEC, env: { ...process.env, LD_LIBRARY_PATH: '/workspace/.cache/chrome/root/usr/lib/x86_64-linux-gnu' }, args: ['--no-sandbox', '--autoplay-policy=no-user-gesture-required', '--hide-scrollbars'] })
for (const vp of [{ n: 'mobile', w: 390, h: 844, m: true }, { n: 'desktop', w: 1440, h: 900, m: false }]) {
  const page = await browser.newPage({ viewport: { width: vp.w, height: vp.h }, isMobile: vp.m, hasTouch: vp.m, reducedMotion: 'no-preference' })
  await page.goto(BASE, { waitUntil: 'load' })
  await page.waitForTimeout(2600)
  const pos = await page.evaluate(() => {
    const t = (sel) => { const el = document.querySelector(sel); return el ? Math.round(el.getBoundingClientRect().top + window.scrollY) : null }
    return { ch0: t('#chapter-0'), ch1: t('#chapter-1'), poster: t('button[aria-label*="poster" i]'), leader: t('#leadership'), support: t('#support'), contact: t('#contact'), doc: document.documentElement.scrollHeight }
  })
  const shots = [
    ['01-hero', 0],
    ['02-chapter-curtain', pos.ch1 - 200],
    ['03-leadership-3d', pos.leader + 250],
    ['04-support-amounts', pos.support + 260],
    ['05-poster', pos.poster - 480],
    ['06-contact-fall2027', pos.contact + 40],
  ]
  for (const [name, y] of shots) {
    await page.evaluate((t) => window.scrollTo({ top: Math.max(0, t), behavior: 'instant' }), y)
    await page.waitForTimeout(500)
    await page.screenshot({ path: `${OUT}/${vp.n}-${name}.png` })
  }
  await page.close()
}
await browser.close()
