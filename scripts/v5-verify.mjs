import { chromium } from 'playwright'
import fs from 'node:fs'

const EXEC = '/workspace/.cache/chrome/chrome-headless-shell-linux64/chrome-headless-shell'
const OUT = process.env.OUT || '/workspace/work/jaerim-2027/qa5/live'
const BASE = process.env.BASE || 'https://jaerim-conference.vercel.app'
const SCAN = process.env.SCAN !== '0'
fs.mkdirSync(OUT, { recursive: true })

const browser = await chromium.launch({
  executablePath: EXEC,
  env: { ...process.env, LD_LIBRARY_PATH: '/workspace/.cache/chrome/root/usr/lib/x86_64-linux-gnu' },
  args: [
    '--no-sandbox',
    '--disable-dev-shm-usage',
    '--force-color-profile=srgb',
    '--hide-scrollbars',
    '--autoplay-policy=no-user-gesture-required',
  ],
})

const results = []
const check = (name, ok, detail = '') => {
  results.push({ name, ok, detail })
  console.log(`${ok ? 'PASS' : 'FAIL'} ${name}${detail ? ' — ' + detail : ''}`)
}

const SECTIONS = ['hero', 'call', 'discipleship', 'leadership', 'archive', 'press', 'support', 'connect', 'contact']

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
  await context.grantPermissions(['clipboard-read', 'clipboard-write'], { origin: BASE }).catch(() => {})
  const page = await context.newPage()
  const errors = []
  page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()) })
  page.on('pageerror', (e) => errors.push('PAGEERROR ' + e.message))

  await page.goto(BASE, { waitUntil: 'load' })
  const painting = await page
    .waitForFunction(
      () => {
        const v = document.querySelector('#hero video')
        return !!v && v.readyState >= 2 && !v.paused
      },
      null,
      { timeout: 20000 },
    )
    .then(() => true)
    .catch(() => false)
  await page.waitForTimeout(1500)
  await page.screenshot({ path: `${OUT}/${vp.name}-00-hero.png` })
  check(`${vp.name}: film is painting in the hero`, painting)

  const heroState = await page.evaluate(() => {
    const v = document.querySelector('#hero video')
    return v ? { w: v.videoWidth, h: v.videoHeight, muted: v.muted } : null
  })
  check(`${vp.name}: hero film is 1280×720 and starts muted`, !!heroState && heroState.w === 1280 && heroState.muted, JSON.stringify(heroState))

  // ---- every section renders visible content
  const visible = await page.evaluate((ids) => {
    return ids.map((id) => {
      const el = document.getElementById(id)
      if (!el) return { id, ok: false, why: 'missing' }
      const text = (el.innerText || '').trim()
      const box = el.getBoundingClientRect()
      return { id, ok: text.length > 40 && box.height > 200, why: `text ${text.length}, h ${Math.round(box.height)}` }
    })
  }, SECTIONS)
  for (const row of visible) check(`${vp.name}: #${row.id} has content`, row.ok, row.why)

  // ---- screenshots of each section
  for (const [i, id] of SECTIONS.entries()) {
    if (id === 'hero') continue
    await page.evaluate((sid) => document.getElementById(sid)?.scrollIntoView({ block: 'start', behavior: 'instant' }), id)
    await page.waitForTimeout(1300)
    await page.screenshot({ path: `${OUT}/${vp.name}-${String(i).padStart(2, '0')}-${id}.png` })
  }

  // ---- section transition frames (chapter boundary)
  for (const [n, offset] of [[0, -520], [1, -260], [2, 0], [3, 160]].entries()) {
    await page.evaluate((y) => {
      const el = document.getElementById('chapter-1')
      const top = el.getBoundingClientRect().top + window.scrollY
      window.scrollTo({ top: top + y, behavior: 'instant' })
    }, offset[1])
    await page.waitForTimeout(900)
    await page.screenshot({ path: `${OUT}/${vp.name}-transition-${n + 1}.png` })
  }

  // ---- countdown ticking
  await page.evaluate(() => document.getElementById('hero')?.scrollIntoView({ block: 'start', behavior: 'instant' }))
  await page.waitForTimeout(600)
  const tick1 = await page.evaluate(() => document.querySelector('[role="timer"]')?.innerText.replace(/\s+/g, ' '))
  await page.waitForTimeout(1400)
  const tick2 = await page.evaluate(() => document.querySelector('[role="timer"]')?.innerText.replace(/\s+/g, ' '))
  check(`${vp.name}: countdown ticks`, Boolean(tick1) && tick1 !== tick2, `${tick1} → ${tick2}`)

  // ---- press accordion
  await page.evaluate(() => document.getElementById('press')?.scrollIntoView({ block: 'start', behavior: 'instant' }))
  await page.waitForTimeout(800)
  const before = await page.evaluate(() => [...document.querySelectorAll('#press a[href]')].filter((a) => getComputedStyle(a).visibility !== 'hidden').length)
  const pressed = await page.evaluate(() => {
    const btn = [...document.querySelectorAll('#press button')].find((b) => /View all links|전체 링크 보기/i.test(b.textContent || ''))
    if (!btn) return false
    btn.click()
    return true
  })
  await page.waitForTimeout(900)
  const after = await page.evaluate(() => [...document.querySelectorAll('#press a[href]')].filter((a) => getComputedStyle(a).visibility !== 'hidden').length)
  check(`${vp.name}: press links expand 6 → 20`, pressed && after >= 20 && before <= 8, `${before} → ${after}`)

  // ---- archive featured print → lightbox → arrow → escape
  await page.evaluate(() => document.getElementById('archive')?.scrollIntoView({ block: 'start', behavior: 'instant' }))
  await page.waitForTimeout(1200)
  const opened = await page.evaluate(() => {
    const btn = document.querySelector('#archive button[aria-label*="Gallery"]')
    if (!btn) return false
    btn.click()
    return true
  })
  await page.waitForTimeout(700)
  const first = await page.evaluate(() => document.querySelector('[role="dialog"]')?.getAttribute('aria-label') || '')
  await page.keyboard.press('ArrowRight')
  await page.waitForTimeout(600)
  const second = await page.evaluate(() => document.querySelector('[role="dialog"]')?.getAttribute('aria-label') || '')
  await page.keyboard.press('Escape')
  await page.waitForTimeout(500)
  const closed = await page.evaluate(() => !document.querySelector('[role="dialog"]'))
  check(`${vp.name}: archive photo opens the lightbox`, opened && Boolean(first), first.slice(0, 40))
  check(`${vp.name}: lightbox arrow key moves to the next photo`, first !== second, `${first.slice(0, 24)} → ${second.slice(0, 24)}`)
  check(`${vp.name}: lightbox closes on Escape`, closed)

  // ---- 2026 archive drawer + tabs + escape
  const drawer = await page.evaluate(() => {
    const btn = [...document.querySelectorAll('button')].find((b) => /Open the 2026 archive|2026 아카이브 열기/i.test(b.textContent || ''))
    if (!btn) return false
    btn.click()
    return true
  })
  await page.waitForTimeout(900)
  await page.screenshot({ path: `${OUT}/${vp.name}-20-drawer.png` })
  const drawerTab = await page.evaluate(() => {
    const btn = [...document.querySelectorAll('[role="dialog"] button')].find((b) => /^Schedule$|^일정$/i.test((b.textContent || '').trim()))
    if (!btn) return false
    btn.click()
    return true
  })
  await page.waitForTimeout(800)
  const drawerText = await page.evaluate(() => document.querySelector('[role="dialog"]')?.innerText || '')
  await page.screenshot({ path: `${OUT}/${vp.name}-21-drawer-schedule.png` })
  await page.keyboard.press('Escape')
  await page.waitForTimeout(600)
  const drawerClosed = await page.evaluate(() => !document.querySelector('[role="dialog"]'))
  check(`${vp.name}: 2026 archive drawer opens`, drawer)
  check(`${vp.name}: drawer schedule tab shows the timetable`, drawerTab && /Sabbath|Friday|안식일|금요일/.test(drawerText), drawerText.replace(/\s+/g, ' ').slice(0, 90))
  check(`${vp.name}: drawer closes on Escape`, drawerClosed)

  // ---- support: copy + KakaoPay fallback
  await page.evaluate(() => document.getElementById('support')?.scrollIntoView({ block: 'center', behavior: 'instant' }))
  await page.waitForTimeout(900)
  const copied = await page.evaluate(() => {
    const btn = [...document.querySelectorAll('#support button')].find((b) => /Copy account number|계좌번호 복사/i.test(b.textContent || ''))
    if (!btn) return false
    btn.click()
    return true
  })
  await page.waitForTimeout(700)
  const clip = await page.evaluate(() => navigator.clipboard.readText().catch(() => '')).catch(() => '')
  check(`${vp.name}: copy account copies 3333268273851`, copied && clip.replace(/\D/g, '') === '3333268273851', clip)
  const pay = await page.evaluate(() => {
    const btn = [...document.querySelectorAll('#support button')].find((b) => /KakaoPay/i.test(b.getAttribute('aria-label') || ''))
    if (!btn) return false
    btn.click()
    return true
  })
  await page.waitForTimeout(700)
  const notice = await page.evaluate(() => document.querySelector('#support [role="status"]')?.innerText || '')
  check(`${vp.name}: KakaoPay falls back to copy + notice`, pay && /copied|복사/i.test(notice), notice.replace(/\s+/g, ' ').slice(0, 60))

  // ---- links & controls audit (v4 parity)
  const controls = await page.evaluate(() => {
    const hrefs = [...document.querySelectorAll('a[href]')].map((a) => a.getAttribute('href') || '')
    const social = ['https://www.instagram.com/jaerim_conference', 'https://www.facebook.com/GOJAERIM', 'https://www.youtube.com/@jaerimconference']
      .map((u) => hrefs.some((h) => h.includes(u)))
    const discs = [...document.querySelectorAll('#connect a[style*="background"]')].filter((a) => (a.textContent || '').trim() === '').length
    const buttons = [...document.querySelectorAll('button')].map((b) => (b.getAttribute('aria-label') || b.textContent || '').trim())
    return {
      social,
      discs,
      film: hrefs.some((h) => h.includes('d93nzLd1SPM')),
      kakao: hrefs.some((h) => h.includes('invite.kakao.com')),
      mail: hrefs.some((h) => h.startsWith('mailto:')),
      whatsappSlot: /whatsapp \(coming soon\)/i.test(document.body.innerText),
      backToTop: buttons.some((b) => /back to top/i.test(b)),
      langToggle: buttons.filter((b) => b === 'EN' || b === '한국어').length >= 2,
      skip: hrefs.includes('#main'),
      archive2026: buttons.filter((b) => /2026 archive|아카이브 열기/i.test(b)).length >= 2,
    }
  })
  check(`${vp.name}: three social channels linked with brand icons`, controls.social.every(Boolean) && controls.discs >= 3, JSON.stringify({ social: controls.social, discs: controls.discs }))
  check(`${vp.name}: 2026 film, KakaoTalk chat and email links present`, controls.film && controls.kakao && controls.mail, JSON.stringify(controls))
  check(`${vp.name}: WhatsApp slot, back-to-top, language toggle, skip link, 2026 archive`, controls.whatsappSlot && controls.backToTop && controls.langToggle && controls.skip && controls.archive2026, JSON.stringify(controls))

  // ---- language toggle
  const ko = await page.evaluate(() => {
    const btn = [...document.querySelectorAll('button')].find((b) => (b.textContent || '').trim() === '한국어')
    if (!btn) return false
    btn.click()
    return true
  })
  await page.waitForTimeout(1800)
  const koState = await page.evaluate(() => ({
    lang: document.documentElement.lang,
    fonts: Boolean(document.getElementById('jaerim-kr-fonts')),
    h1: document.querySelector('#hero h1')?.innerText.slice(0, 30),
  }))
  check(`${vp.name}: 한국어 toggle switches the copy`, ko && koState.lang === 'ko' && /영원|부르심/.test(koState.h1 || ''), JSON.stringify(koState))
  check(`${vp.name}: Korean fonts load on demand`, koState.fonts)
  await page.screenshot({ path: `${OUT}/${vp.name}-22-ko-hero.png` })
  await page.evaluate(() => document.getElementById('call')?.scrollIntoView({ block: 'start', behavior: 'instant' }))
  await page.waitForTimeout(900)
  await page.screenshot({ path: `${OUT}/${vp.name}-23-ko-call.png` })
  await page.evaluate(() => {
    const btn = [...document.querySelectorAll('button')].find((b) => (b.textContent || '').trim() === 'EN')
    if (btn) btn.click()
  })
  await page.waitForTimeout(900)

  // ---- overflow + console
  const overflow = await page.evaluate(() => ({
    scrollW: document.documentElement.scrollWidth,
    clientW: document.documentElement.clientWidth,
  }))
  check(`${vp.name}: no horizontal overflow`, overflow.scrollW <= overflow.clientW, `${overflow.scrollW}/${overflow.clientW}`)
  check(`${vp.name}: no console errors`, errors.length === 0, errors.slice(0, 3).join(' | '))
  fs.writeFileSync(`${OUT}/${vp.name}-errors.json`, JSON.stringify(errors, null, 2))

  // ---- 250px scroll scan
  if (SCAN) {
    const dir = `${OUT}/${vp.name}-scan`
    fs.mkdirSync(dir, { recursive: true })
    const height = await page.evaluate(() => document.body.scrollHeight)
    let frames = 0
    const positions = []
    for (let y = 0; y < height; y += 250) {
      await page.evaluate((yy) => window.scrollTo({ top: yy, behavior: 'instant' }), y)
      await page.waitForTimeout(240)
      const actual = await page.evaluate(() => Math.round(window.scrollY))
      if (Math.abs(actual - y) > 4) positions.push({ asked: y, at: actual })
      await page.screenshot({ path: `${dir}/f-${String(y).padStart(5, '0')}.png` })
      frames += 1
    }
    fs.writeFileSync(`${dir}/positions.json`, JSON.stringify(positions, null, 2))
    if (positions.length) console.log('scroll mismatches:', JSON.stringify(positions.slice(0, 6)))
    check(`${vp.name}: 250px scroll scan captured`, frames > 20, `${frames} frames over ${height}px`)
  }

  await context.close()
}

// ---- reduced motion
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
  const state = await page.evaluate(() => ({
    heroH: document.getElementById('hero')?.getBoundingClientRect().height,
    video: Boolean(document.querySelector('#hero video')),
    h1: document.querySelector('#hero h1')?.innerText.slice(0, 24),
    wordCount: (document.querySelector('#call h2')?.innerText || '').length,
  }))
  check('reduced motion: hero is one screen', state.heroH <= 900, `${state.heroH}px`)
  check('reduced motion: no film is loaded or played', state.video === false)
  check('reduced motion: headline is visible', Boolean(state.h1), state.h1)
  await page.evaluate(() => window.scrollTo({ top: document.body.scrollHeight, behavior: 'instant' }))
  await page.waitForTimeout(900)
  await page.screenshot({ path: `${OUT}/reduce-footer.png` })
  check('reduced motion: no console errors', errors.length === 0, errors.slice(0, 3).join(' | '))
  await context.close()
}

await browser.close()
const failed = results.filter((r) => !r.ok)
console.log(`\n${results.length - failed.length}/${results.length} checks passed`)
fs.writeFileSync(`${OUT}/results.json`, JSON.stringify(results, null, 2))
