#!/usr/bin/env node
/** Quick look at the parts the brief says must survive: the pendulum stage,
 *  the archive wall, and the page under reduced motion. */
import { chromium } from 'playwright'

const BASE = process.env.BASE ?? 'http://127.0.0.1:3010'
const OUT = '/workspace/downloads/jaerim-v3'
const browser = await chromium.launch()
const problems = []

// pendulum + wall, normal motion
{
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } })
  page.on('console', (m) => m.type() === 'error' && problems.push(m.text()))
  page.on('pageerror', (e) => problems.push(String(e)))
  await page.goto(`${BASE}/`, { waitUntil: 'networkidle' })

  await page.evaluate(() => {
    const node = document.getElementById('questions')
    if (node) window.scrollTo({ top: node.getBoundingClientRect().top + window.scrollY - 120, behavior: 'instant' })
  })
  await page.waitForTimeout(1200)
  await page.screenshot({ path: `${OUT}/home-desktop-en-pendulum.png` })

  const pendulumCopy = await page.locator('#questions').first().textContent()
  console.log('pendulum present:', Boolean(pendulumCopy && pendulumCopy.length > 20), pendulumCopy?.replace(/\s+/g, ' ').slice(0, 90))

  await page.evaluate(() => {
    const node = document.getElementById('archive')
    if (node) window.scrollTo({ top: node.getBoundingClientRect().top + window.scrollY + window.innerHeight * 2.2, behavior: 'instant' })
  })
  await page.waitForTimeout(1600)
  const wall = await page.evaluate(() => {
    const row = document.querySelector('[data-archive-row], .archive-row')
    return { found: Boolean(row), transform: row ? getComputedStyle(row.firstElementChild ?? row).transform : null }
  })
  await page.screenshot({ path: `${OUT}/home-desktop-en-wall.png` })
  console.log('wall:', JSON.stringify(wall))
  await page.close()
}

// reduced motion: the whole site must still paint and stay quiet
{
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' })
  const errors = []
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text()))
  page.on('pageerror', (e) => errors.push(String(e)))
  for (const path of ['/', '/register', '/about']) {
    await page.goto(`${BASE}${path}`, { waitUntil: 'networkidle' })
    await page.waitForTimeout(500)
  }
  await page.goto(`${BASE}/register`, { waitUntil: 'networkidle' })
  await page.screenshot({ path: `${OUT}/register-desktop-en-reduced-motion.png` })
  console.log('reduced motion errors:', errors.length, errors.join(' | '))
  if (errors.length) problems.push(...errors)
  await page.close()
}

await browser.close()
console.log(problems.length ? `PROBLEMS: ${problems.join(' | ')}` : 'no problems')
process.exit(problems.length ? 1 : 0)
