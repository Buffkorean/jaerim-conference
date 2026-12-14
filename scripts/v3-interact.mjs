#!/usr/bin/env node
/**
 * Interaction smoke test for the new pieces: the notify form (validation and
 * receipt), the quick-jump index, the floating pill, the marquee, and the
 * drawer's page links.
 */
import { chromium } from 'playwright'

const BASE = process.env.BASE ?? 'http://127.0.0.1:3010'
const OUT = '/workspace/downloads/jaerim-v3'
const results = []
const check = (name, ok, detail = '') => {
  results.push({ name, ok, detail })
  console.log(`${ok ? 'ok  ' : 'FAIL'} ${name}${detail ? ` — ${detail}` : ''}`)
}

const browser = await chromium.launch()

/* ------------------------------------------------------------- desktop --- */
{
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } })
  const errors = []
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text()))
  page.on('pageerror', (e) => errors.push(String(e)))

  await page.goto(`${BASE}/register`, { waitUntil: 'networkidle' })

  // consent is required
  await page.fill('input[type="email"]', 'builder@jaerim.test')
  await page.click('button[type="submit"]')
  await page.waitForTimeout(400)
  const consentError = await page.locator('#notify-problem').textContent().catch(() => null)
  check('notify: consent required', Boolean(consentError), consentError ?? 'no message')

  // tick consent and submit
  await page.check('input[type="checkbox"]')
  await page.click('button[type="submit"]')
  await page.waitForTimeout(1200)
  const receiptText = await page.locator('[role="status"]').textContent().catch(() => null)
  const receiptOk = Boolean(receiptText && receiptText.includes('JRM-') && receiptText.includes('builder@jaerim.test'))
  check('notify: receipt shown', receiptOk, receiptText?.replace(/\s+/g, ' ').slice(0, 140) ?? 'no receipt')
  await page.screenshot({ path: `${OUT}/register-desktop-en-receipt.png` })

  // invalid address
  await page.click('button:has-text("Use a different address")')
  await page.fill('input[type="email"]', 'not-an-email')
  await page.check('input[type="checkbox"]')
  await page.click('button[type="submit"]')
  await page.waitForTimeout(300)
  const emailError = await page.locator('#notify-problem').textContent().catch(() => null)
  check('notify: invalid address rejected', Boolean(emailError), emailError ?? 'no message')

  // desktop rail: hover reveals the section label
  await page.goto(`${BASE}/`, { waitUntil: 'networkidle' })
  const rail = page.locator('nav[aria-label="Jump to"]')
  check('quick-jump: desktop rail present', (await rail.count()) > 0)
  await page.locator('nav[aria-label="Jump to"] a').nth(2).hover()
  await page.waitForTimeout(400)
  const labelOpacity = await page.locator('nav[aria-label="Jump to"] a').nth(2).locator('span').first().evaluate((node) => getComputedStyle(node).opacity)
  check('quick-jump: hover label visible', Number(labelOpacity) > 0.5, `opacity ${labelOpacity}`)
  await page.screenshot({ path: `${OUT}/home-desktop-en-rail-hover.png` })

  // marquee moves
  const track = page.locator('.marquee-track')
  const x1 = await track.evaluate((node) => new DOMMatrixReadOnly(getComputedStyle(node).transform).m41)
  await page.waitForTimeout(1200)
  const x2 = await track.evaluate((node) => new DOMMatrixReadOnly(getComputedStyle(node).transform).m41)
  check('marquee: travelling', Math.abs(x2 - x1) > 0.5, `${x1.toFixed(1)} → ${x2.toFixed(1)}`)

  // floating pill appears after the hero, leaves near the footer
  await page.evaluate(() => window.scrollTo({ top: window.innerHeight * 2.2, behavior: 'instant' }))
  await page.waitForTimeout(900)
  const pillVisible = await page.locator('a[href="/register"] span:text("Notify me")').first().isVisible().catch(() => false)
  check('floating pill: appears on scroll', pillVisible)
  await page.screenshot({ path: `${OUT}/home-desktop-en-pill.png` })

  await page.evaluate(() => window.scrollTo({ top: document.documentElement.scrollHeight, behavior: 'instant' }))
  await page.waitForTimeout(900)
  const pillGone = await page.locator('a[href="/register"] span:text("Notify me")').first().isVisible().catch(() => false)
  check('floating pill: hidden at the footer', !pillGone)

  // drawer carries the pages
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }))
  await page.click('button[aria-controls="site-menu"]')
  await page.waitForTimeout(700)
  const drawerPages = await page.locator('#site-menu a[href="/privacy"]').count()
  check('drawer: page links present', drawerPages > 0)
  await page.screenshot({ path: `${OUT}/home-desktop-en-drawer.png` })
  await page.keyboard.press('Escape')

  check('desktop: no console errors', errors.length === 0, errors.join(' | '))
  await page.close()
}

/* -------------------------------------------------------------- mobile --- */
{
  const page = await browser.newPage({ viewport: { width: 390, height: 844 } })
  const errors = []
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text()))
  page.on('pageerror', (e) => errors.push(String(e)))
  await page.goto(`${BASE}/`, { waitUntil: 'networkidle' })

  await page.click('button[aria-controls="quick-jump-sheet"]')
  await page.waitForTimeout(700)
  const sheetVisible = await page.locator('#quick-jump-sheet').isVisible()
  const sheetPages = await page.locator('#quick-jump-sheet a[href="/give"]').count()
  check('quick-jump: mobile sheet opens', sheetVisible && sheetPages > 0)
  await page.screenshot({ path: `${OUT}/home-mobile-en-index-sheet.png` })
  await page.keyboard.press('Escape')
  await page.waitForTimeout(400)

  await page.goto(`${BASE}/privacy`, { waitUntil: 'networkidle' })
  await page.click('text=한국어').catch(() => {})
  await page.waitForTimeout(600)
  const lang = await page.evaluate(() => document.documentElement.lang)
  const koreanTitle = await page.locator('h1').first().textContent()
  check('ko toggle: html lang switches', lang === 'ko', lang)
  check('ko toggle: copy switches', Boolean(koreanTitle && /[가-힣]/.test(koreanTitle)), koreanTitle ?? '')
  await page.screenshot({ path: `${OUT}/privacy-mobile-ko-toggle.png` })

  check('mobile: no console errors', errors.length === 0, errors.join(' | '))
  await page.close()
}

await browser.close()
const failed = results.filter((r) => !r.ok)
console.log(`\n${results.length - failed.length}/${results.length} checks passed`)
process.exit(failed.length ? 1 : 0)
