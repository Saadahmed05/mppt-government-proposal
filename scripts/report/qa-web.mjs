/** Web QA for /government-proposal on desktop and mobile. Usage: node qa-web.mjs <base> <outPrefix> <path> */
import { chromium } from 'playwright-core'
const [, , base, prefix, path] = process.argv
const b = await chromium.launch({ channel: 'chrome' })
const res = {}
for (const [name, vp, mobile] of [['desktop', { width: 1440, height: 900 }, false], ['mobile', { width: 390, height: 844 }, true]]) {
  const p = await b.newPage({ viewport: vp, isMobile: mobile, hasTouch: mobile, deviceScaleFactor: mobile ? 2 : 1 })
  const errors = []
  p.on('pageerror', (e) => errors.push(e.message))
  p.on('console', (m) => m.type() === 'error' && errors.push(m.text()))
  const r = await p.goto(base + path, { waitUntil: 'networkidle' })
  await p.waitForTimeout(800)
  const info = await p.evaluate(async () => {
    const dl = async (sel) => { const a = document.querySelector(sel); const x = await fetch(a.getAttribute('href')); const buf = await x.arrayBuffer(); return `${a.getAttribute('href')} → ${x.status} ${x.headers.get('content-type')} ${buf.byteLength} bytes` }
    return {
      slides: document.querySelectorAll('section.slide').length,
      charts: document.querySelectorAll('.chart svg').length,
      horizontalOverflowPx: document.documentElement.scrollWidth - window.innerWidth,
      brokenImages: [...document.images].filter((i) => !i.complete || i.naturalWidth === 0).map((i) => i.src),
      pdf: await dl('a[href$=".pdf"]'),
      pptx: await dl('a[href$=".pptx"]'),
      zoom: getComputedStyle(document.querySelector('.slides')).zoom,
      mentionsTransit: /\bTransit\b/.test(document.body.innerText + document.title),
      title: document.title,
    }
  })
  if (!mobile) {
    await p.click('.dots a:nth-child(4)')
    await p.waitForTimeout(900)
    info.dotJump = await p.evaluate(() => [Math.round(document.getElementById('revenue').getBoundingClientRect().top), location.hash].join(' | '))
    await p.screenshot({ path: `${prefix}-desktop-revenue.png` })
  } else {
    await p.screenshot({ path: `${prefix}-mobile-top.png` })
    await p.locator('#revenue').scrollIntoViewIfNeeded()
    await p.evaluate(() => document.getElementById('revenue').scrollIntoView())
    await p.waitForTimeout(400)
    await p.screenshot({ path: `${prefix}-mobile-revenue.png` })
    await p.evaluate(() => document.getElementById('opportunity').scrollIntoView())
    await p.waitForTimeout(400)
    await p.screenshot({ path: `${prefix}-mobile-opportunity.png` })
  }
  res[name] = { status: r.status(), ...info, errors }
  await p.close()
}
const h = await b.newPage()
const r = await h.goto(base + '/', { waitUntil: 'networkidle' })
res.apHomepage = { status: r.status(), title: await h.title() }
console.log(JSON.stringify(res, null, 1))
await b.close()
