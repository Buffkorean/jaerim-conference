#!/usr/bin/env node
/**
 * v3 verification — every page, both viewports, both languages.
 *
 * Checks per page/run:
 *   · console errors and uncaught page errors            (must be 0)
 *   · failed network requests (status >= 400)            (must be 0)
 *   · horizontal overflow                                (must be 0 px)
 *   · the head: og:title/og:image/og:url, twitter:image, icon links
 *   · the OG image and every icon respond 200 on this host
 *
 * Screenshots land in /workspace/downloads/jaerim-v3.
 */
import { chromium } from 'playwright'
import { mkdirSync } from 'node:fs'

const BASE = process.env.BASE ?? 'http://127.0.0.1:3010'
const OUT = '/workspace/downloads/jaerim-v3'
const PAGES = [
  { path: '/', name: 'home' },
  { path: '/register', name: 'register' },
  { path: '/give', name: 'give' },
  { path: '/about', name: 'about' },
  { path: '/archives', name: 'archives' },
  { path: '/faq', name: 'faq' },
  { path: '/privacy', name: 'privacy' },
]
const VIEWPORTS = [
  { name: 'desktop', width: 1440, height: 900 },
  { name: 'mobile', width: 390, height: 844 },
]

mkdirSync(OUT, { recursive: true })

const report = []
let failures = 0

const browser = await chromium.launch()

for (const viewport of VIEWPORTS) {
  for (const lang of ['en', 'ko']) {
    for (const page of PAGES) {
      const context = await browser.newContext({
        viewport: { width: viewport.width, height: viewport.height },
        deviceScaleFactor: 1,
        reducedMotion: 'no-preference',
        locale: lang === 'ko' ? 'ko-KR' : 'en-US',
      })
      await context.addInitScript((value) => {
        try {
          window.localStorage.setItem('jaerim-lang', value)
        } catch {
          /* ignore */
        }
      }, lang)

      const tab = await context.newPage()
      const consoleErrors = []
      const pageErrors = []
      const failed = []
      tab.on('console', (message) => {
        if (message.type() === 'error') consoleErrors.push(message.text())
      })
      tab.on('pageerror', (error) => pageErrors.push(String(error)))
      tab.on('requestfailed', (request) => {
        const reason = request.failure()?.errorText ?? ''
        if (!reason.includes('ERR_ABORTED')) failed.push(`${request.url()} ${reason}`)
      })
      tab.on('response', (response) => {
        if (response.status() >= 400) failed.push(`${response.status()} ${response.url()}`)
      })

      const url = `${BASE}${page.path}`
      await tab.goto(url, { waitUntil: 'networkidle', timeout: 45000 })
      await tab.waitForTimeout(900)

      const head = await tab.evaluate(() => {
        const meta = (selector) => document.querySelector(selector)?.getAttribute('content') ?? null
        const icons = [...document.querySelectorAll('link[rel*="icon"]')].map((node) => ({
          rel: node.getAttribute('rel'),
          href: node.getAttribute('href'),
          sizes: node.getAttribute('sizes'),
        }))
        return {
          title: document.title,
          description: meta('meta[name="description"]'),
          ogTitle: meta('meta[property="og:title"]'),
          ogImage: meta('meta[property="og:image"]'),
          ogUrl: meta('meta[property="og:url"]'),
          ogType: meta('meta[property="og:type"]'),
          twitterImage: meta('meta[name="twitter:image"]'),
          twitterCard: meta('meta[name="twitter:card"]'),
          canonical: document.querySelector('link[rel="canonical"]')?.getAttribute('href') ?? null,
          robots: meta('meta[name="robots"]'),
          icons,
          lang: document.documentElement.lang,
        }
      })

      // icon + share image must answer 200 on this host
      const imageUrls = [
        ...head.icons.map((icon) => icon.href).filter(Boolean),
        head.ogImage,
        head.twitterImage,
      ].filter(Boolean)
      const assetChecks = []
      for (const asset of [...new Set(imageUrls)]) {
        const absolute = new URL(asset, url).toString()
        const response = await tab.request.get(absolute)
        assetChecks.push({ url: absolute, status: response.status() })
        if (response.status() !== 200) failures += 1
      }

      await tab.waitForTimeout(200)

      const overflow = await tab.evaluate(() => ({
        scrollWidth: document.documentElement.scrollWidth,
        innerWidth: window.innerWidth,
        over: Math.max(0, document.documentElement.scrollWidth - window.innerWidth),
      }))

      const slug = `${page.name}-${viewport.name}-${lang}`
      await tab.screenshot({ path: `${OUT}/${slug}-top.png` })
      if (page.path !== '/') {
        await tab.screenshot({ path: `${OUT}/${slug}-full.png`, fullPage: true })
      } else {
        // the sticky deck needs its own frames
        for (const [id, label] of [
          ['call', 'call'],
          ['manifesto', 'manifesto'],
          ['discipleship', 'discipleship'],
          ['archive', 'archive'],
        ]) {
          await tab.evaluate((target) => {
            const node = document.getElementById(target)
            if (node) window.scrollTo({ top: node.getBoundingClientRect().top + window.scrollY, behavior: 'instant' })
          }, id)
          await tab.waitForTimeout(700)
          await tab.screenshot({ path: `${OUT}/${slug}-${label}.png` })
        }
        await tab.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }))
        await tab.waitForTimeout(400)
      }

      const problems = [
        ...consoleErrors.map((error) => `console: ${error}`),
        ...pageErrors.map((error) => `pageerror: ${error}`),
        ...failed.map((error) => `request: ${error}`),
      ]
      if (overflow.over > 1) problems.push(`overflow: ${overflow.over}px`)
      if (!head.ogImage) problems.push('missing og:image')
      if (!head.ogUrl) problems.push('missing og:url')
      if (!head.twitterImage) problems.push('missing twitter:image')
      if (!head.icons.length) problems.push('missing icon links')
      if (head.lang !== lang) problems.push(`html lang is ${head.lang}, expected ${lang}`)

      if (problems.length) failures += problems.length
      report.push({ page: page.path, viewport: viewport.name, lang, head, overflow, assets: assetChecks, problems })
      console.log(`${problems.length ? 'FAIL' : 'ok  '} ${page.path} ${viewport.name}/${lang}${problems.length ? ` — ${problems.join(' | ')}` : ''}`)

      await context.close()
    }
  }
}

await browser.close()

console.log('\n--- summary ---')
console.log(`runs: ${report.length}, problems: ${failures}`)
const first = report[0]
console.log('head (home/desktop/en):', JSON.stringify(first.head, null, 2))
process.exit(failures ? 1 : 0)
