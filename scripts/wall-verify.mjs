/**
 * Archive print wall — verification.
 *
 *   1. every row advances on its own with the page standing still
 *   2. each row scrolls sideways (wheel / mouse drag / touch swipe)
 *   3. a click on a photo still opens the lightbox for that photo, a drag does not
 *   4. the strip picks the motion back up after the reader lets go
 *   5. a long drag folds back into the strip instead of running out of photos
 *   6. reduced motion: no drift, rows still scrollable
 *   7. no console or runtime errors
 *
 * usage: scripts/with-server.sh scripts/wall-verify.mjs [port]
 */
import { chromium } from 'playwright'
import fs from 'node:fs'

const EXEC =
  process.env.CHROME_BIN ||
  '/workspace/.cache/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-linux64/chrome-headless-shell'
const LIB_PATH =
  process.env.CHROME_LIBS ||
  '/workspace/.cache/chrome/root/usr/lib/x86_64-linux-gnu:/workspace/.cache/chrome/root/lib/x86_64-linux-gnu'
const OUT = '/workspace/downloads/archive-wall'
const BASE = process.env.BASE || 'http://127.0.0.1:3007'
fs.mkdirSync(OUT, { recursive: true })

const browser = await chromium.launch({
  executablePath: EXEC,
  env: { ...process.env, LD_LIBRARY_PATH: LIB_PATH },
  args: ['--no-sandbox', '--disable-dev-shm-usage', '--hide-scrollbars'],
})

const results = []
const record = (name, pass, detail) => {
  results.push({ name, pass, detail })
  console.log(`${pass ? 'PASS' : 'FAIL'}  ${name} — ${detail}`)
}

/** Shortest signed distance between two scroll positions, one copy apart. */
const wrapDelta = (delta, period) => {
  if (!period) return delta
  const d = ((delta + period / 2) % period + period) % period
  return Math.round((d - period / 2) * 100) / 100
}

const rowsOf = (page) =>
  page.evaluate(() => {
    const nodes = Array.from(document.querySelectorAll('[data-wall-row]'))
    return nodes.map((node) => ({
      dir: node.getAttribute('data-wall-row'),
      left: Math.round(node.scrollLeft * 100) / 100,
      max: node.scrollWidth - node.clientWidth,
      period: node.firstElementChild ? node.firstElementChild.offsetWidth : 0,
      box: (() => {
        const r = node.getBoundingClientRect()
        return { x: r.x, y: r.y, w: r.width, h: r.height }
      })(),
    }))
  })

const scrollToWall = (page, offset) =>
  page.evaluate((off) => {
    const wall = document.querySelector('[data-wall-row]')?.parentElement?.parentElement
    const top = wall.getBoundingClientRect().top + window.scrollY
    window.scrollTo({ top: Math.max(0, top - off), behavior: 'instant' })
  }, offset)

/** A point inside a row that is actually on screen. */
const pointIn = (row, viewportHeight) => {
  const y = Math.min(row.box.y + row.box.h / 2, viewportHeight - 30)
  return { x: row.box.x + row.box.w / 2, y }
}

async function drift(page, label) {
  const before = await rowsOf(page)
  const startY = await page.evaluate(() => window.scrollY)
  await page.waitForTimeout(1700)
  const after = await rowsOf(page)
  const endY = await page.evaluate(() => window.scrollY)
  const deltas = before.map((row, i) => wrapDelta(after[i].left - row.left, row.period))
  record(
    `${label}: three rows, each wider than the screen`,
    before.length === 3 && before.every((row) => row.max > 0),
    `${before.length} rows, extra width ${before.map((row) => row.max).join(' / ')}px`,
  )
  record(
    `${label}: rows advance on their own with zero vertical scrolling`,
    deltas[0] > 4 && deltas[1] < -4 && deltas[2] > 4 && endY === startY,
    `Δ in 1.7s → row1 ${deltas[0]}px, row2 ${deltas[1]}px, row3 ${deltas[2]}px (expected +, −, +), page scrolled ${endY - startY}px`,
  )
  return deltas
}

async function wheel(page, label) {
  const rows = await rowsOf(page)
  const row = rows[0]
  const point = pointIn(row, 900)
  await page.mouse.move(point.x, point.y)
  await page.waitForTimeout(250)
  const before = (await rowsOf(page))[0].left
  await page.mouse.wheel(-420, 0)
  await page.waitForTimeout(450)
  const after = (await rowsOf(page))[0].left
  record(
    `${label}: horizontal wheel / trackpad scrolls a row`,
    Math.abs(wrapDelta(after - before, row.period)) > 100,
    `scrollLeft moved ${Math.round(after - before)}px (${before} → ${after})`,
  )
}

async function drag(page, label, { rowIndex = 0, distance = -260, viewportHeight = 900 } = {}) {
  const row = (await rowsOf(page))[rowIndex]
  const point = pointIn(row, viewportHeight)
  const before = row.left
  const step = distance / 10
  await page.mouse.move(point.x, point.y)
  await page.mouse.down()
  for (let i = 1; i <= 10; i += 1) {
    await page.mouse.move(point.x + i * step, point.y, { steps: 1 })
    await page.waitForTimeout(16)
  }
  await page.mouse.up()
  await page.waitForTimeout(260)
  const after = (await rowsOf(page))[rowIndex].left
  const moved = Math.abs(wrapDelta(after - before, row.period))
  record(
    `${label}: mouse drag scrolls the row sideways`,
    moved > 80,
    `scrollLeft moved ${Math.round(moved)}px (${before} → ${after})`,
  )
  const dialog = await page.locator('[role="dialog"]').count()
  record(`${label}: a drag across a photo does not open the lightbox`, dialog === 0, `${dialog} dialogs open`)
  return after
}

async function touchSwipe(page, context, label, viewportHeight) {
  const rows = await rowsOf(page)
  const row = rows[2]
  const point = pointIn(row, viewportHeight)
  const before = row.left
  const client = await context.newCDPSession(page)
  await client.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: point.x + 60, y: point.y }] })
  for (let i = 1; i <= 12; i += 1) {
    await client.send('Input.dispatchTouchEvent', {
      type: 'touchMove',
      touchPoints: [{ x: point.x + 60 - i * 18, y: point.y }],
    })
    await page.waitForTimeout(16)
  }
  await client.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] })
  await page.waitForTimeout(700)
  const after = (await rowsOf(page))[2].left
  record(
    `${label}: touch swipe scrolls a row sideways`,
    Math.abs(wrapDelta(after - before, row.period)) > 60,
    `scrollLeft moved ${Math.round(after - before)}px (${before} → ${after})`,
  )
}

async function lightbox(page, label, viewportHeight) {
  const row = (await rowsOf(page))[0]
  const point = pointIn(row, viewportHeight)
  const caption = await page.evaluate(
    ({ x, y }) => {
      const node = document.elementFromPoint(x, y)
      const button = node?.closest('button')
      return button ? button.getAttribute('aria-label') : null
    },
    point,
  )
  await page.mouse.move(point.x, point.y)
  await page.waitForTimeout(150)
  await page.mouse.click(point.x, point.y)
  const dialog = page.locator('[role="dialog"]')
  const open = await dialog
    .waitFor({ state: 'visible', timeout: 3000 })
    .then(() => true)
    .catch(() => false)
  record(`${label}: clicking a wall photo opens the lightbox`, open, open ? 'dialog visible' : 'no dialog')
  if (open) {
    const opened = await dialog.getAttribute('aria-label')
    const clicked = caption ? caption.replace(/^[^:]*: /, '') : null
    record(
      `${label}: the lightbox opens the photo that was clicked`,
      Boolean(clicked) && opened === clicked,
      `clicked "${clicked}" → opened "${opened}"`,
    )
    await page.screenshot({ path: `${OUT}/archive-wall-${label}-lightbox.png` })
    await page.keyboard.press('Escape')
    await page.waitForTimeout(500)
    const closed = (await dialog.count()) === 0
    record(`${label}: lightbox closes on Escape`, closed, closed ? 'closed' : 'still open')
  }
}

async function resume(page, label, viewportHeight) {
  // step off the rows and let the strip pick up again
  await page.mouse.move(5, Math.max(20, (await rowsOf(page))[0].box.y - 40))
  await page.waitForTimeout(1300)
  const before = (await rowsOf(page))[0]
  await page.waitForTimeout(1500)
  const after = (await rowsOf(page))[0]
  const delta = wrapDelta(after.left - before.left, before.period)
  record(`${label}: drifting resumes after the reader lets go`, Math.abs(delta) > 4, `scrollLeft moved ${delta}px in 1.5s`)
}

async function fold(page, label, viewportHeight) {
  // drag the strip a long way and check it folds back instead of showing its end
  const row = (await rowsOf(page))[0]
  let point = pointIn(row, viewportHeight)
  for (let pass = 0; pass < 4; pass += 1) {
    await page.mouse.move(point.x + 150, point.y)
    await page.mouse.down()
    for (let i = 1; i <= 8; i += 1) {
      await page.mouse.move(point.x + 150 - i * 75, point.y, { steps: 1 })
      await page.waitForTimeout(12)
    }
    await page.mouse.up()
    await page.waitForTimeout(120)
  }
  await page.mouse.move(5, Math.max(20, row.box.y - 40))
  await page.waitForTimeout(1400)
  const after = (await rowsOf(page))[0]
  record(
    `${label}: a long drag folds back into the strip (no dead end)`,
    after.max > 0 && after.left < after.max - 150,
    `scrollLeft ${after.left} of ${after.max} max (${after.max - after.left}px of strip still ahead)`,
  )
}

async function shoot(page, file, offset) {
  // put the strips back at a natural position for the photograph
  await page.evaluate(() => {
    document.querySelectorAll('[data-wall-row]').forEach((node) => {
      node.scrollLeft = node.firstElementChild ? node.firstElementChild.offsetWidth : 0
    })
  })
  await scrollToWall(page, offset)
  await page.waitForTimeout(900)
  await page.screenshot({ path: `${OUT}/${file}` })
  console.log('   screenshot → ' + `${OUT}/${file}`)
}

/* ------------------------------------------------------------- desktop --- */
{
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 })
  const page = await context.newPage()
  const errors = []
  page.on('pageerror', (error) => errors.push('PAGEERROR ' + error.message))
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(message.text())
  })
  await page.goto(BASE, { waitUntil: 'networkidle' })
  await page.waitForTimeout(1200)

  await scrollToWall(page, 620)
  await page.mouse.move(5, 60)
  await page.waitForTimeout(900)
  await drift(page, 'desktop')
  await wheel(page, 'desktop')
  await drag(page, 'desktop')
  await lightbox(page, 'desktop', 900)
  await resume(page, 'desktop', 900)
  await fold(page, 'desktop', 900)
  await shoot(page, 'archive-wall-desktop.png', 110)

  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)
  record('desktop: no horizontal page overflow', overflow <= 1, `${overflow}px extra`)
  record('desktop: zero console/runtime errors', errors.length === 0, errors.slice(0, 4).join(' | ') || 'none')
  await context.close()
}

/* -------------------------------------------------------------- mobile --- */
{
  const context = await browser.newContext({
    viewport: { width: 390, height: 844 },
    deviceScaleFactor: 2,
    isMobile: true,
    hasTouch: true,
  })
  const page = await context.newPage()
  const errors = []
  page.on('pageerror', (error) => errors.push('PAGEERROR ' + error.message))
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(message.text())
  })
  await page.goto(BASE, { waitUntil: 'networkidle' })
  await page.waitForTimeout(1200)

  await scrollToWall(page, 320)
  await page.mouse.move(5, 40)
  await page.waitForTimeout(900)
  await drift(page, 'mobile')
  await touchSwipe(page, context, 'mobile', 844)
  await lightbox(page, 'mobile', 844)
  await resume(page, 'mobile', 844)
  await shoot(page, 'archive-wall-mobile.png', 150)

  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)
  record('mobile: no horizontal page overflow', overflow <= 1, `${overflow}px extra`)
  record('mobile: zero console/runtime errors', errors.length === 0, errors.slice(0, 4).join(' | ') || 'none')
  await context.close()
}

/* ------------------------------------------------------ reduced motion --- */
{
  const context = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    reducedMotion: 'reduce',
  })
  const page = await context.newPage()
  const errors = []
  page.on('pageerror', (error) => errors.push('PAGEERROR ' + error.message))
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(message.text())
  })
  await page.goto(BASE, { waitUntil: 'networkidle' })
  await page.waitForTimeout(1000)
  await scrollToWall(page, 500)
  await page.waitForTimeout(800)
  const before = await rowsOf(page)
  await page.waitForTimeout(1600)
  const after = await rowsOf(page)
  const still = before.every((row, i) => Math.abs(after[i].left - row.left) < 2)
  record('reduced motion: no automatic drift', still, `Δ ${after.map((row, i) => Math.round(row.left - before[i].left)).join('/')}px`)
  record(
    'reduced motion: rows still scrollable',
    before.every((row) => row.max > 0) && before.every((row) => row.left === 0),
    `extra width ${before.map((row) => row.max).join('/')}px, starts at ${before.map((row) => row.left).join('/')}`,
  )
  await drag(page, 'reduced motion', { viewportHeight: 900 })
  await scrollToWall(page, 150)
  await page.waitForTimeout(700)
  await page.screenshot({ path: `${OUT}/archive-wall-reduced.png` })
  record('reduced motion: zero console/runtime errors', errors.length === 0, errors.slice(0, 4).join(' | ') || 'none')
  await context.close()
}

await browser.close()

const failed = results.filter((item) => !item.pass)
console.log(`\n${results.length - failed.length}/${results.length} checks passed`)
if (failed.length) {
  console.log('FAILURES:')
  for (const item of failed) console.log(` - ${item.name}: ${item.detail}`)
  process.exitCode = 1
}
