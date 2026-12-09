import { chromium } from 'playwright'
import fs from 'node:fs'
const EXEC = '/workspace/.cache/chrome/chrome-headless-shell-linux64/chrome-headless-shell'
const BASE = process.env.BASE || 'http://127.0.0.1:3007'
const OUT = '/workspace/work/jaerim-2027/qa6/frames'
fs.mkdirSync(OUT, { recursive: true })
const browser = await chromium.launch({ executablePath: EXEC, env: { ...process.env, LD_LIBRARY_PATH: '/workspace/.cache/chrome/root/usr/lib/x86_64-linux-gnu' }, args: ['--no-sandbox', '--autoplay-policy=no-user-gesture-required', '--hide-scrollbars'] })
const page = await browser.newPage({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, reducedMotion: 'no-preference' })
await page.goto(BASE, { waitUntil: 'load' })
await page.waitForTimeout(2200)
const pos = await page.evaluate(() => {
  const t = (id) => { const el = document.getElementById(id); return Math.round(el.getBoundingClientRect().top + window.scrollY) }
  return { support: t('support'), press: t('press'), archive: t('archive'), leader: t('leadership') }
})
for (const [name, y] of [['support-hold', pos.support + 260], ['press-hold', pos.press + 300], ['archive-hold', pos.archive + 900], ['leader-hold', pos.leader + 260]]) {
  await page.evaluate((t) => window.scrollTo({ top: t, behavior: 'instant' }), y)
  await page.waitForTimeout(450)
  await page.screenshot({ path: `${OUT}/rest-${name}.png` })
}
await browser.close()
