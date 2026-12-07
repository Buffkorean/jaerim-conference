import { chromium } from 'playwright'
const EXEC = '/workspace/.cache/chrome/chrome-headless-shell-linux64/chrome-headless-shell'
const browser = await chromium.launch({ executablePath: EXEC, env: { ...process.env, LD_LIBRARY_PATH: '/workspace/.cache/chrome/root/usr/lib/x86_64-linux-gnu' }, args: ['--no-sandbox','--disable-dev-shm-usage','--hide-scrollbars'] })
const page = await browser.newPage({ viewport: { width: 1280, height: 900 } })
await page.goto('http://127.0.0.1:3111', { waitUntil: 'networkidle' })
await page.waitForTimeout(1200)
await page.evaluate(() => { const el = document.getElementById('call'); window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY + window.innerHeight * 1.4) })
await page.waitForTimeout(1500)
const out = await page.evaluate(() => {
  const section = document.getElementById('call')
  const track = section.children[2]
  const sticky = track?.firstElementChild
  const h3 = section.querySelector('h3')
  const r = (el) => el ? { top: Math.round(el.getBoundingClientRect().top), h: Math.round(el.getBoundingClientRect().height), pos: getComputedStyle(el).position, op: getComputedStyle(el).opacity, disp: getComputedStyle(el).display } : null
  return {
    scrollY: window.scrollY,
    sectionTop: Math.round(section.getBoundingClientRect().top),
    children: [...section.children].map((c, i) => ({ i, cls: c.className.slice(0, 50), ...r(c) })),
    trackChildren: track ? [...track.children].map((c, i) => ({ i, cls: c.className.slice(0, 60), ...r(c) })) : null,
    h3: h3 ? { text: h3.innerText, ...r(h3) } : null,
  }
})
console.log(JSON.stringify(out, null, 1))
await page.screenshot({ path: '/workspace/work/jaerim-2027/qa/debug-story.png' })
await browser.close()
