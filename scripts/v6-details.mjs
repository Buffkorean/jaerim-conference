import { chromium } from 'playwright'
import fs from 'node:fs'
const EXEC = '/workspace/.cache/chrome/chrome-headless-shell-linux64/chrome-headless-shell'
const BASE = process.env.BASE || 'http://127.0.0.1:3007'
const OUT = '/workspace/work/jaerim-2027/qa6/details'
fs.mkdirSync(OUT, { recursive: true })
const browser = await chromium.launch({
  executablePath: EXEC,
  env: { ...process.env, LD_LIBRARY_PATH: '/workspace/.cache/chrome/root/usr/lib/x86_64-linux-gnu' },
  args: ['--no-sandbox', '--autoplay-policy=no-user-gesture-required', '--hide-scrollbars'],
})

for (const vp of [
  { n: 'mobile', w: 390, h: 844 },
  { n: 'desktop', w: 1440, h: 900 },
]) {
  const page = await browser.newPage({ viewport: { width: vp.w, height: vp.h }, isMobile: vp.n === 'mobile', hasTouch: vp.n === 'mobile', reducedMotion: 'no-preference' })
  await page.goto(BASE, { waitUntil: 'load' })
  await page.waitForTimeout(2200)
  const g = await page.evaluate(() => {
    const t = (s) => {
      const el = document.querySelector(s)
      return el ? Math.round(el.getBoundingClientRect().top + window.scrollY) : null
    }
    return { leader: t('#leadership'), support: t('#support'), contact: t('#contact'), disc: t('#discipleship'), doc: document.documentElement.scrollHeight }
  })
  const closing = g.disc - (vp.n === 'mobile' ? 253 + 1076 : 253 + 900)

  const go = async (y) => {
    await page.evaluate((top) => window.scrollTo({ top, behavior: 'instant' }), y)
    await page.waitForTimeout(450)
  }

  console.log(vp.n, JSON.stringify(g), 'closing', closing)

  // leadership rows arriving (3D pop-up)
  await go(g.leader - 260)
  await page.screenshot({ path: `${OUT}/${vp.n}-leader-enter-1.png` })
  const tf1 = await page.evaluate(() => {
    const li = document.querySelector('#leadership ul li')
    return li ? getComputedStyle(li).transform : null
  })
  await go(g.leader + 120)
  await page.screenshot({ path: `${OUT}/${vp.n}-leader-enter-2.png` })
  const tf2 = await page.evaluate(() => {
    const li = document.querySelector('#leadership ul li')
    return li ? getComputedStyle(li).transform : null
  })
  console.log(vp.n, 'leader transform', tf1, '→', tf2)

  // poster panel
  await go(closing + 120)
  await page.screenshot({ path: `${OUT}/${vp.n}-poster.png` })

  // support pills, one selected
  await go(g.support + 240)
  const pill = page.locator('#support button[aria-pressed]').nth(3)
  await pill.click()
  await page.waitForTimeout(500)
  await page.screenshot({ path: `${OUT}/${vp.n}-support-selected.png` })

  // contact + footer
  await go(g.contact + 20)
  await page.screenshot({ path: `${OUT}/${vp.n}-contact.png` })
  await go(g.doc - vp.h)
  await page.screenshot({ path: `${OUT}/${vp.n}-footer.png` })

  await page.close()
}
await browser.close()
