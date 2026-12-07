import { chromium } from 'playwright'
import fs from 'node:fs'

const EXEC = '/workspace/.cache/chrome/chrome-headless-shell-linux64/chrome-headless-shell'
const OUT = '/workspace/work/jaerim-2027/qa'
const BASE = process.env.BASE || 'http://127.0.0.1:3111'
const only = process.argv[2] || 'all'

fs.mkdirSync(OUT, { recursive: true })

const browser = await chromium.launch({
  executablePath: EXEC,
  env: { ...process.env, LD_LIBRARY_PATH: '/workspace/.cache/chrome/root/usr/lib/x86_64-linux-gnu' },
  args: ['--no-sandbox', '--disable-dev-shm-usage', '--force-color-profile=srgb', '--hide-scrollbars'],
})

const shots = [
  { name: 'desktop', width: 1280, height: 900 },
  { name: 'mobile', width: 390, height: 844 },
]

for (const vp of shots) {
  if (only !== 'all' && only !== vp.name) continue
  const context = await browser.newContext({
    viewport: { width: vp.width, height: vp.height },
    deviceScaleFactor: 1,
    isMobile: vp.name === 'mobile',
    hasTouch: vp.name === 'mobile',
  })
  const page = await context.newPage()
  const errors = []
  page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()) })
  page.on('pageerror', (e) => errors.push('PAGEERROR ' + e.message))
  await page.goto(BASE, { waitUntil: 'networkidle', timeout: 60000 })
  await page.waitForTimeout(1800)
  await page.screenshot({ path: `${OUT}/${vp.name}-00-hero.png` })

  const sections = ['call', 'discipleship', 'leadership', 'archive', 'press', 'support', 'connect', 'contact']
  let i = 1
  for (const id of sections) {
    const exists = await page.$('#' + id)
    if (!exists) { console.log('missing section', id); continue }
    await page.evaluate((sid) => {
      const el = document.getElementById(sid)
      if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 60, behavior: 'instant' })
    }, id)
    await page.waitForTimeout(1500)
    await page.screenshot({ path: `${OUT}/${vp.name}-${String(i).padStart(2, '0')}-${id}.png` })
    i += 1
  }
  await page.evaluate(() => {
    const el = document.getElementById('call')
    if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY + window.innerHeight * 1.4, behavior: 'instant' })
  })
  await page.waitForTimeout(1200)
  await page.screenshot({ path: `${OUT}/${vp.name}-20-story-pinned.png` })

  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight))
  await page.waitForTimeout(1400)
  await page.screenshot({ path: `${OUT}/${vp.name}-30-footer.png` })

  fs.writeFileSync(`${OUT}/${vp.name}-console.txt`, errors.join('\n'))
  console.log(vp.name, 'done; errors:', errors.length)
  await context.close()
}

await browser.close()
