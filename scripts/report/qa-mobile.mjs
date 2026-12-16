import { chromium } from 'playwright-core'
const [url, out, w] = process.argv.slice(2)
const b = await chromium.launch({ channel: 'chrome' })
const p = await b.newPage({ viewport: { width: +w, height: 844 }, deviceScaleFactor: 1, isMobile: true, hasTouch: true })
await p.goto(url, { waitUntil: 'networkidle' })
await p.waitForTimeout(800)
const issues = await p.evaluate(() => {
  const r = []
  const name = (el) => `${el.tagName.toLowerCase()}.${String(el.className?.baseVal ?? el.className).split(' ')[0]}`
  for (const el of document.querySelectorAll('.slide *')) {
    const cs = getComputedStyle(el)
    if (cs.display === 'none') continue
    const bb = el.getBoundingClientRect()
    if (!bb.width) continue
    if (bb.right > innerWidth + 0.5 || bb.left < -0.5) r.push(`offscreen ${name(el)} ${Math.round(bb.left)}..${Math.round(bb.right)}`)
    if (el.scrollWidth > el.clientWidth + 1 && el.clientWidth && cs.overflowX !== 'visible') r.push(`clipped-x ${name(el)} ${el.scrollWidth}>${el.clientWidth}`)
    if (el.scrollHeight > el.clientHeight + 1 && el.clientHeight && cs.overflowY !== 'visible') r.push(`clipped-y ${name(el)} ${el.scrollHeight}>${el.clientHeight}`)
    const par = el.parentElement
    const pb = par.getBoundingClientRect()
    if (pb.width && (bb.right > pb.right + 1 || bb.left < pb.left - 1)) r.push(`wider-than-parent ${name(el)} in ${name(par)} ${Math.round(bb.width)}>${Math.round(pb.width)}`)
  }
  return [...new Set(r)].slice(0, 50)
})
console.log(w, JSON.stringify(issues, null, 1))
let i = 0
for (const s of await p.$$('.slide')) await s.screenshot({ path: `${out}/${w}-${++i}.png` })
await b.close()
