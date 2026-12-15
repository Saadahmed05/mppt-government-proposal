// Desktop and mobile check of /government-proposal against a running server (default: vite preview).
import { chromium } from 'playwright-core'
const base = process.argv[2] ?? "http://localhost:4318"
const path = process.argv[4] ?? "/government-proposal"
const out = process.argv[3] ?? 'exports/qa-web'
const browser = await chromium.launch({ channel: 'chrome' })
const res = {}
for (const [name, vp] of [['desktop', { width: 1440, height: 900 }], ['mobile', { width: 390, height: 844 }]]) {
  const page = await browser.newPage({ viewport: vp, isMobile: name === 'mobile', hasTouch: name === 'mobile' })
  const errors = []
  page.on('pageerror', (e) => errors.push(String(e)))
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text()))
  const r = await page.goto(`${base}${path}`, { waitUntil: 'networkidle' })
  const sections = await page.locator('section[id]').count()
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)
  const broken = await page.evaluate(() => [...document.images].filter((i) => i.complete && i.naturalWidth === 0).map((i) => i.src))
  const href = await page.locator('a[download]').first().getAttribute('href')
  const pdf = await page.request.get(new URL(href, base).toString())
  let drawer = 'n/a'
  if (name === 'mobile') {
    await page.getByRole('button', { name: /contents/i }).click()
    await page.waitForTimeout(400)
    await page.screenshot({ path: `${out}-mobile-drawer.png` })
    await page.locator('.drawer-panel').getByRole('link', { name: /Overall four-state revenue/ }).click()
    await page.waitForTimeout(3500)
    drawer = await page.evaluate(() => [Math.round(document.getElementById('four-state-projections')?.getBoundingClientRect().top ?? -999), Math.round(scrollY), location.hash, document.querySelector('.drawer') ? 'open' : 'closed'].join(' | '))
  }
  await page.goto(`${base}${path}`, { waitUntil: 'networkidle' })
  await page.screenshot({ path: `${out}-${name}.png` })
  await page.locator('#revenue-share').scrollIntoViewIfNeeded()
  await page.screenshot({ path: `${out}-${name}-split.png` })
  res[name] = { status: r.status(), sections, horizontalOverflowPx: overflow, brokenImages: broken, pdf: `${href} → ${pdf.status()} ${pdf.headers()['content-type']} ${(await pdf.body()).length} bytes`, drawerJumpTop: drawer, errors }
}
const home = await browser.newPage()
const h = await home.goto(`${base}/`, { waitUntil: 'networkidle' })
res.apHomepage = { status: h.status(), title: await home.title(), slides: await home.locator('section').count() }
await browser.close()
console.log(JSON.stringify(res, null, 1))
