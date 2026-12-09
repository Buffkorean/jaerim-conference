import { chromium } from 'playwright'
import fs from 'node:fs'

const EXEC = '/workspace/.cache/chrome/chrome-headless-shell-linux64/chrome-headless-shell'
const BASE = process.env.BASE || 'http://127.0.0.1:3007'
const OUT = process.env.OUT || '/workspace/work/jaerim-2027/qa6/verify'
fs.mkdirSync(OUT, { recursive: true })

const browser = await chromium.launch({
  executablePath: EXEC,
  env: { ...process.env, LD_LIBRARY_PATH: '/workspace/.cache/chrome/root/usr/lib/x86_64-linux-gnu' },
  args: ['--no-sandbox', '--autoplay-policy=no-user-gesture-required', '--hide-scrollbars'],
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
    isMobile: vp.name === 'mobile',
    hasTouch: vp.name === 'mobile',
    reducedMotion: 'no-preference',
  })
  await context.grantPermissions(['clipboard-read', 'clipboard-write'], { origin: BASE }).catch(() => {})
  const page = await context.newPage()
  const errors = []
  page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()) })
  page.on('pageerror', (e) => errors.push('PAGEERROR ' + e.message))
  await page.goto(BASE, { waitUntil: 'load' })
  await page.waitForTimeout(2200)

  // flow positions, read while the page sits at the top so no sticky offset is applied
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }))
  await page.waitForTimeout(200)
  const pos = await page.evaluate(() => {
    const t = (el) => (el ? Math.round(el.getBoundingClientRect().top + window.scrollY) : null)
    const q = (sel) => document.querySelector(sel)
    return {
      ch0: t(q('#chapter-0')),
      ch1: t(q('#chapter-1')),
      leadership: t(q('#leadership')),
      support: t(q('#support')),
      contact: t(q('#contact')),
      poster: t(q('button[aria-label*="poster" i]')),
      doc: document.documentElement.scrollHeight,
    }
  })

  // 1. sections exist with content
  const sections = await page.evaluate((ids) => ids.map((id) => {
    const el = document.getElementById(id)
    return { id, ok: !!el, h: el ? Math.round(el.getBoundingClientRect().height) : 0, text: el ? el.innerText.trim().length : 0 }
  }), SECTIONS)
  check(`${vp.name}: all 9 sections render with copy`, sections.every((s) => s.ok && s.text > 40), sections.filter((s) => !s.ok || s.text <= 40).map((s) => s.id).join(',') || 'all')

  // 2. no shrunken panel: every panel spans the full viewport width
  const widths = await page.evaluate(() => [...document.querySelectorAll('main > div')].filter((el) => el.getBoundingClientRect().height > 100).map((el) => Math.round(el.getBoundingClientRect().width)))
  check(`${vp.name}: every panel is full-bleed (${vp.width}px)`, widths.every((w) => w === vp.width), `widths ${JSON.stringify([...new Set(widths)])}`)

  // 3. gap scan: no uncovered strip anywhere on the page
  const doc = await page.evaluate(() => document.documentElement.scrollHeight)
  const gaps = []
  for (let y = 0; y <= doc - vp.height; y += 90) {
    await page.evaluate((top) => window.scrollTo({ top, behavior: 'instant' }), y)
    const miss = await page.evaluate(() => {
      const vw = window.innerWidth
      const vh = window.innerHeight
      const out = []
      for (const py of [3, Math.round(vh / 2), vh - 3]) {
        let el = document.elementFromPoint(3, py)
        let covered = false
        while (el) {
          const bg = getComputedStyle(el).backgroundColor
          if (bg && bg !== 'rgba(0, 0, 0, 0)' && bg !== 'transparent') { covered = true; break }
          el = el.parentElement
        }
        if (!covered) out.push(py)
      }
      return out
    })
    if (miss.length) gaps.push({ y, miss })
  }
  check(`${vp.name}: zero gap / blank band over the whole page`, gaps.length === 0, gaps.length ? `first at y=${gaps[0].y} rows ${gaps[0].miss}` : `${Math.ceil(doc / 90)} frames`)

  // 4. chapters pin and the next chapter covers them
  await page.evaluate((y) => window.scrollTo({ top: y, behavior: 'instant' }), pos.ch0 + 520)
  await page.waitForTimeout(300)
  const pinState = await page.evaluate(() => {
    const ch0 = document.getElementById('chapter-0').getBoundingClientRect()
    const ch1 = document.getElementById('chapter-1').getBoundingClientRect()
    const cs = getComputedStyle(document.getElementById('chapter-0'))
    return { pos: cs.position, top: Math.round(ch0.top), bottom: Math.round(ch0.bottom), next: Math.round(ch1.top), vh: window.innerHeight, w: Math.round(ch0.width) }
  })
  check(
    `${vp.name}: chapter 1 pins full-screen while chapter 2 rises over it`,
    pinState.pos === 'sticky' && pinState.top === 0 && pinState.bottom === pinState.vh && pinState.next > 0 && pinState.next < pinState.vh,
    JSON.stringify(pinState),
  )
  await page.screenshot({ path: `${OUT}/${vp.name}-chapter-cover.png` })

  // 5. no scale transform left on a panel background
  const scaled = await page.evaluate(() => {
    return [...document.querySelectorAll('main > div')].filter((el) => {
      const t = getComputedStyle(el).transform
      return t !== 'none' && t.startsWith('matrix') && !t.startsWith('matrix3d(1, 0, 0, 0, 0, 1')
    }).length
  })
  check(`${vp.name}: no panel background is scaled`, scaled === 0, `${scaled} scaled panels`)

  // 6. support amount buttons are real pills, and the dead pay row is gone
  const support = await page.evaluate(() => {
    const pills = [...document.querySelectorAll('#support button[aria-pressed]')]
    const cs = pills[0] ? getComputedStyle(pills[0]) : null
    const txt = document.getElementById('support').innerText
    return {
      count: pills.length,
      labels: pills.map((b) => b.innerText.replace(/\s+/g, ' ').trim()),
      radius: cs ? parseInt(cs.borderRadius, 10) : 0,
      bg: cs ? cs.backgroundColor : '',
      kakao: /KAKAOPAY|TOSS/i.test(txt),
      copyBtn: !!document.querySelector('#support button[aria-live]'),
    }
  })
  check(`${vp.name}: six amount pills, rounded and filled`, support.count === 6 && support.radius >= 20 && support.bg !== 'rgba(0, 0, 0, 0)', JSON.stringify({ n: support.count, r: support.radius, bg: support.bg }))
  check(`${vp.name}: dead KakaoPay/Toss dots removed`, support.kakao === false && support.copyBtn, `kakao=${support.kakao} copy=${support.copyBtn}`)

  await page.evaluate((y) => window.scrollTo({ top: y, behavior: 'instant' }), pos.support)
  await page.waitForTimeout(300)
  const selected = await page.evaluate(() => {
    const pills = [...document.querySelectorAll('#support button[aria-pressed]')]
    pills[2].click()
    return null
  })
  await page.waitForTimeout(800)
  const after = await page.evaluate(() => {
    const pills = [...document.querySelectorAll('#support button[aria-pressed]')]
    const p = pills[2]
    return { pressed: p.getAttribute('aria-pressed'), bg: getComputedStyle(p).backgroundColor, color: getComputedStyle(p).color }
  })
  check(`${vp.name}: tapping an amount selects it (amber, ink type)`, after.pressed === 'true' && after.bg === 'rgb(201, 162, 75)' && after.color === 'rgb(10, 11, 12)', JSON.stringify(after))
  await page.screenshot({ path: `${OUT}/${vp.name}-support-selected.png` })

  // 7. leadership rows: 3D perspective pop-up, then settle flat and visible
  await page.evaluate((y) => window.scrollTo({ top: y, behavior: 'instant' }), pos.leadership - 700)
  await page.waitForTimeout(400)
  await page.evaluate((y) => window.scrollTo({ top: y, behavior: 'instant' }), pos.leadership + 320)
  await page.waitForTimeout(120)
  const entering = await page.evaluate(() => {
    const li = document.querySelector('#leadership ul li')
    const cs = getComputedStyle(li)
    return { tf: cs.transform, opacity: Number(cs.opacity) }
  })
  await page.waitForTimeout(1200)
  const settled = await page.evaluate(() => {
    const rows = [...document.querySelectorAll('#leadership ul li')]
    return {
      flat: rows.every((r) => getComputedStyle(r).transform === 'matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, -0.00111111, 0, 0, 0, 1)' || getComputedStyle(r).transform === 'none'),
      visible: rows.every((r) => Number(getComputedStyle(r).opacity) > 0.9),
      n: rows.length,
    }
  })
  const rotated = /matrix3d/.test(entering.tf) && entering.tf !== 'none'
  check(`${vp.name}: leadership rows pop up in 3D and settle`, rotated && settled.flat && settled.visible, `entry ${entering.tf.slice(0, 46)}… op ${entering.opacity}`)
  await page.screenshot({ path: `${OUT}/${vp.name}-leadership.png` })

  // 8. poster: new artwork, openable
  const poster = await page.evaluate(() => {
    const img = document.querySelector('img[src*="jaerim-2027-poster"]')
    return img ? { src: img.getAttribute('src'), w: img.getAttribute('width'), h: img.getAttribute('height'), natural: img.naturalWidth } : null
  })
  check(`${vp.name}: the new Fall 2027 poster is in the page`, !!poster && poster.natural > 0, JSON.stringify(poster))

  const posterBtn = page.locator('button[aria-label*="poster" i]').first()
  if (await posterBtn.count()) {
    await page.evaluate((y) => window.scrollTo({ top: y, behavior: 'instant' }), pos.poster - 420)
    await page.waitForTimeout(500)
    const box = await posterBtn.boundingBox()
    const hit = await page.evaluate(({ x, y }) => {
      const el = document.elementFromPoint(x, y)
      return el ? `${el.tagName}.${(el.className || '').toString().slice(0, 40)}` : 'none'
    }, { x: box.x + box.width / 2, y: box.y + box.height / 2 })
    console.log('   poster click point hit:', hit)
    await page.mouse.click(box.x + box.width / 2, box.y + box.height / 2)
    await page.waitForTimeout(700)
    const lb = await page.evaluate(() => !!document.querySelector('.fixed.z-\\[90\\]'))
    check(`${vp.name}: poster opens in the lightbox`, lb)
    await page.keyboard.press('Escape')
    await page.waitForTimeout(400)
  }

  // 9. dates: nothing claims October 8–11
  const body = await page.evaluate(() => document.body.innerText)
  check(`${vp.name}: no stale October dates`, !/October\s*8|10월\s*8/.test(body), /Fall 2027/.test(body) ? 'Fall 2027 present' : 'Fall 2027 missing')

  // 10. nav menu and 2026 drawer sit above the pinned deck
  const menuOk = await page.evaluate(() => {
    const btn = [...document.querySelectorAll('header button, nav button')].find((b) => /menu|메뉴/i.test(b.getAttribute('aria-label') || b.innerText))
    if (!btn) return 'no-menu-button'
    btn.click()
    return 'clicked'
  })
  await page.waitForTimeout(600)
  const drawerTop = await page.evaluate(() => {
    const fixed = [...document.querySelectorAll('div.fixed')].map((el) => ({ z: getComputedStyle(el).zIndex, h: Math.round(el.getBoundingClientRect().height) }))
    return fixed
  })
  check(`${vp.name}: menu opens above the deck`, menuOk === 'clicked' && drawerTop.some((f) => Number(f.z) >= 70), JSON.stringify(drawerTop.slice(0, 4)))
  await page.keyboard.press('Escape')
  await page.waitForTimeout(400)

  // 11. console + overflow, final
  const overflow = await page.evaluate(() => ({ sw: document.documentElement.scrollWidth, cw: document.documentElement.clientWidth }))
  check(`${vp.name}: no horizontal overflow`, overflow.sw <= overflow.cw, JSON.stringify(overflow))
  check(`${vp.name}: no console errors`, errors.length === 0, errors.slice(0, 3).join(' | '))

  await context.close()
}

// 12. Korean mode
{
  const context = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, reducedMotion: 'no-preference' })
  const page = await context.newPage()
  const errors = []
  page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()) })
  page.on('pageerror', (e) => errors.push('PAGEERROR ' + e.message))
  await page.goto(BASE, { waitUntil: 'load' })
  await page.waitForTimeout(1800)
  await page.getByRole('button', { name: /한국어/ }).first().click()
  await page.waitForTimeout(1500)
  const ko = await page.evaluate(() => ({
    lang: document.documentElement.lang,
    sw: document.documentElement.scrollWidth,
    cw: document.documentElement.clientWidth,
    body: document.body.innerText.slice(0, 400),
  }))
  check('ko: switches to Korean', ko.lang === 'ko', ko.lang)
  check('ko: no horizontal overflow', ko.sw <= ko.cw, `${ko.sw}/${ko.cw}`)
  check('ko: says 가을, not 10월 8–11일', /2027년 가을/.test(ko.body) && !/10월\s*8/.test(ko.body), ko.body.replace(/\n/g, ' ').slice(0, 90))
  await page.screenshot({ path: `${OUT}/ko-hero.png` })
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }))
  await page.waitForTimeout(150)
  await page.evaluate(() => {
    const el = document.getElementById('chapter-0')
    window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY + 300, behavior: 'instant' })
  })
  await page.waitForTimeout(500)
  await page.screenshot({ path: `${OUT}/ko-chapter.png` })
  check('ko: no console errors', errors.length === 0, errors.slice(0, 3).join(' | '))
  await context.close()
}

// 13. reduced motion: still covered, nothing clipped
{
  const context = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, reducedMotion: 'reduce' })
  const page = await context.newPage()
  const errors = []
  page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()) })
  page.on('pageerror', (e) => errors.push('PAGEERROR ' + e.message))
  await page.goto(BASE, { waitUntil: 'load' })
  await page.waitForTimeout(1800)
  const doc = await page.evaluate(() => document.documentElement.scrollHeight)
  const gaps = []
  for (let y = 0; y <= doc - 844; y += 200) {
    await page.evaluate((top) => window.scrollTo({ top, behavior: 'instant' }), y)
    const miss = await page.evaluate(() => {
      const out = []
      for (const py of [3, 422, 841]) {
        let el = document.elementFromPoint(3, py)
        let covered = false
        while (el) {
          const bg = getComputedStyle(el).backgroundColor
          if (bg && bg !== 'rgba(0, 0, 0, 0)' && bg !== 'transparent') { covered = true; break }
          el = el.parentElement
        }
        if (!covered) out.push(py)
      }
      return out
    })
    if (miss.length) gaps.push(y)
  }
  check('reduced motion: no gaps', gaps.length === 0, gaps.slice(0, 3).join(','))
  check('reduced motion: no console errors', errors.length === 0, errors.slice(0, 3).join(' | '))
  await context.close()
}

await browser.close()

const failed = results.filter((r) => !r.ok)
console.log(`\n${results.length - failed.length}/${results.length} passed`)
fs.writeFileSync(`${OUT}/results.json`, JSON.stringify(results, null, 1))
if (failed.length) process.exitCode = 1
