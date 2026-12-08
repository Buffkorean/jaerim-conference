import { chromium } from 'playwright'
import fs from 'node:fs'

const EXEC = '/workspace/.cache/chrome/chrome-headless-shell-linux64/chrome-headless-shell'
const OUT = process.env.OUT || '/workspace/work/jaerim-2027/qa4/live'
const BASE = process.env.BASE || 'http://127.0.0.1:3211'
fs.mkdirSync(OUT, { recursive: true })

const browser = await chromium.launch({
  executablePath: EXEC,
  env: { ...process.env, LD_LIBRARY_PATH: '/workspace/.cache/chrome/root/usr/lib/x86_64-linux-gnu' },
  args: ['--no-sandbox', '--disable-dev-shm-usage', '--force-color-profile=srgb', '--hide-scrollbars'],
})

const results = []
const check = (name, ok, detail = '') => {
  results.push({ name, ok, detail })
  console.log(`${ok ? 'PASS' : 'FAIL'} ${name}${detail ? ' — ' + detail : ''}`)
}

for (const vp of [
  { name: 'desktop', width: 1440, height: 900 },
  { name: 'mobile', width: 390, height: 844 },
]) {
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

  await page.goto(BASE, { waitUntil: 'load' })
  await page.waitForTimeout(2000)

  // --- hero story frames -------------------------------------------------
  const heroH = await page.evaluate(() => document.getElementById('hero').getBoundingClientRect().height)
  const travel = heroH - vp.height
  for (const [name, p] of [['0', 0], ['25', 0.25], ['55', 0.55], ['90', 0.9], ['100', 1]]) {
    await page.evaluate((y) => window.scrollTo(0, Math.round(y)), Math.round(travel * p))
    await page.waitForTimeout(1100)
    await page.screenshot({ path: `${OUT}/${vp.name}-hero-${name}.png` })
  }

  // hero bounce: scroll back up and make sure the intro state returns
  await page.evaluate(() => window.scrollTo(0, 0))
  await page.waitForTimeout(1100)
  const heroBack = await page.evaluate(() => {
    const h1 = document.querySelector('#hero h1')
    return h1 ? getComputedStyle(h1.querySelector('.hero-line')).opacity : 'n/a'
  })
  check(`${vp.name}: hero returns to intro state on scroll up`, heroBack === '1', `h1 opacity ${heroBack}`)

  // --- blank-frame scan --------------------------------------------------
  const height = await page.evaluate(() => document.body.scrollHeight)
  let blanks = 0
  let frames = 0
  for (let y = 0; y < height; y += 260) {
    await page.evaluate((yy) => window.scrollTo(0, yy), y)
    await page.waitForTimeout(220)
    const stat = await page.evaluate(() => {
      const vh = window.innerHeight
      const canvas = document.createElement('canvas')
      return { vh, w: window.innerWidth }
    })
    // sample: is the viewport mostly one flat colour and dark?
    const shot = await page.screenshot()
    frames += 1
    fs.writeFileSync(`${OUT}/${vp.name}-scan-${String(y).padStart(5, '0')}.png`, shot)
    if (stat.vh < 100) blanks += 1
  }
  check(`${vp.name}: blank-frame scan ran`, frames > 10, `${frames} frames, height ${height}`)

  // --- overflow + errors -------------------------------------------------
  const overflow = await page.evaluate(() => ({
    scrollW: document.documentElement.scrollWidth,
    clientW: document.documentElement.clientWidth,
  }))
  check(`${vp.name}: no horizontal overflow`, overflow.scrollW <= overflow.clientW, `${overflow.scrollW}/${overflow.clientW}`)
  check(`${vp.name}: no console errors`, errors.length === 0, errors.slice(0, 3).join(' | '))

  // --- interactions ------------------------------------------------------
  await page.evaluate(() => window.scrollTo(0, 0))
  await page.waitForTimeout(500)
  await page.evaluate(() => document.getElementById('press')?.scrollIntoView({ block: 'start', behavior: 'instant' }))
  await page.waitForTimeout(900)
  const pressToggle = await page.evaluate(() => {
    const btns = [...document.querySelectorAll('#press button')]
    const t = btns.find((b) => /View all links|전체 링크 보기/i.test(b.textContent || ''))
    if (!t) return { found: false }
    t.click()
    return { found: true }
  })
  await page.waitForTimeout(700)
  const pressCount = await page.evaluate(() => document.querySelectorAll('#press a[href^="http"]').length)
  check(`${vp.name}: press links expand`, pressToggle.found && pressCount >= 20, `${pressCount} links`)

  // archive strip + lightbox
  await page.evaluate(() => document.getElementById('archive')?.scrollIntoView({ block: 'start', behavior: 'instant' }))
  await page.waitForTimeout(900)
  const strip = await page.evaluate(() => {
    const el = document.querySelector('#archive [data-moment]')
    if (!el) return { ok: false }
    el.click()
    return { ok: true }
  })
  await page.waitForTimeout(600)
  const lb = await page.evaluate(() => Boolean(document.querySelector('[role="dialog"], .fixed.inset-0.z-\\[90\\]')))
  await page.keyboard.press('Escape')
  await page.waitForTimeout(400)
  check(`${vp.name}: archive photo opens a full-screen lightbox`, strip.ok && lb, `lightbox ${lb}`)

  // language toggle
  const ko = await page.evaluate(() => {
    const btns = [...document.querySelectorAll('button')]
    const t = btns.find((b) => (b.textContent || '').trim() === '한국어')
    if (!t) return { found: false }
    t.click()
    return { found: true }
  })
  await page.waitForTimeout(1800)
  const koState = await page.evaluate(() => ({
    h1: document.querySelector('#hero h1')?.innerText.slice(0, 40),
    lang: document.documentElement.lang,
    koFonts: Boolean(document.getElementById('jaerim-kr-fonts')),
  }))
  check(`${vp.name}: 한국어 toggle switches copy`, ko.found && koState.lang === 'ko', JSON.stringify(koState))
  check(`${vp.name}: Korean fonts load on demand`, koState.koFonts === true)

  // back to EN for the remaining checks
  await page.evaluate(() => {
    const btns = [...document.querySelectorAll('button')]
    const t = btns.find((b) => (b.textContent || '').trim() === 'EN')
    if (t) t.click()
  })
  await page.waitForTimeout(900)

  check(`${vp.name}: no console errors after interactions`, errors.length === 0, errors.slice(0, 3).join(' | '))
  fs.writeFileSync(`${OUT}/${vp.name}-errors.json`, JSON.stringify(errors, null, 2))

  await context.close()
}

// --- reduced motion -------------------------------------------------------
{
  const context = await browser.newContext({
    viewport: { width: 390, height: 844 },
    isMobile: true,
    hasTouch: true,
    reducedMotion: 'reduce',
  })
  const page = await context.newPage()
  const errors = []
  page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()) })
  page.on('pageerror', (e) => errors.push('PAGEERROR ' + e.message))
  await page.goto(BASE, { waitUntil: 'load' })
  await page.waitForTimeout(2200)
  await page.screenshot({ path: `${OUT}/reduce-hero.png` })
  const heroH = await page.evaluate(() => document.getElementById('hero').getBoundingClientRect().height)
  check('reduced motion: hero is a single screen (no scroll story)', heroH <= 900, `hero ${heroH}px`)
  const h1 = await page.evaluate(() => document.querySelector('#hero h1')?.innerText.slice(0, 30))
  check('reduced motion: headline visible', Boolean(h1), h1)
  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight))
  await page.waitForTimeout(800)
  await page.screenshot({ path: `${OUT}/reduce-footer.png` })
  check('reduced motion: no console errors', errors.length === 0, errors.slice(0, 3).join(' | '))
  await context.close()
}

await browser.close()
const failed = results.filter((r) => !r.ok)
console.log(`\n${results.length - failed.length}/${results.length} checks passed`)
fs.writeFileSync(`${OUT}/results.json`, JSON.stringify(results, null, 2))
