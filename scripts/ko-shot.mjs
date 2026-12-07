import { chromium } from 'playwright'
const EXEC = '/workspace/.cache/chrome/chrome-headless-shell-linux64/chrome-headless-shell'
const browser = await chromium.launch({ executablePath: EXEC, env: { ...process.env, LD_LIBRARY_PATH: '/workspace/.cache/chrome/root/usr/lib/x86_64-linux-gnu' }, args: ['--no-sandbox','--disable-dev-shm-usage','--hide-scrollbars'] })
for (const [name, w, h, mob] of [['desktop',1280,900,false],['mobile',390,844,true]]) {
  const ctx = await browser.newContext({ viewport: { width: w, height: h }, isMobile: mob, hasTouch: mob })
  const page = await ctx.newPage()
  await page.goto('http://127.0.0.1:3111', { waitUntil: 'networkidle' })
  await page.waitForTimeout(1200)
  await page.getByRole('button', { name: '한국어' }).first().click()
  await page.waitForTimeout(1400)
  await page.screenshot({ path: `/workspace/work/jaerim-2027/qa/${name}-ko-hero-latest.png` })
  await ctx.close()
}
await browser.close()
