/** Screenshot every slide of /government-proposal (desktop 1280 canvas) to exports/slides/NN.png. Usage: node shoot-slides.mjs [--no-build] [--mobile] */
import { mkdirSync } from 'node:fs'
import { chromium } from 'playwright-core'
import { build, preview } from 'vite'
if (!process.argv.includes('--no-build')) await build({ logLevel: 'warn' })
const server = await preview({ preview: { port: 4319 }, logLevel: 'warn' })
const base = server.resolvedUrls?.local[0] ?? 'http://localhost:4319/'
const mobile = process.argv.includes('--mobile')
const b = await chromium.launch({ channel: 'chrome' })
const p = await b.newPage(mobile ? { viewport: { width: 390, height: 844 }, isMobile: true, deviceScaleFactor: 1 } : { viewport: { width: 1400, height: 900 } })
await p.goto(`${base}government-proposal/?${mobile ? '' : 'pptx'}`, { waitUntil: 'networkidle' })
await p.waitForTimeout(800)
const dir = mobile ? 'exports/slides-mobile' : 'exports/slides'
mkdirSync(dir, { recursive: true })
const els = await p.$$('section.slide')
for (let i = 0; i < els.length; i++) await els[i].screenshot({ path: `${dir}/${String(i + 1).padStart(2, '0')}.png` })
const over = await p.evaluate(() => [...document.querySelectorAll('.slide')].map((s, i) => ({ i: i + 1, overflow: s.scrollHeight - s.clientHeight, w: s.scrollWidth - s.clientWidth })))
console.log(JSON.stringify(over))
await b.close()
server.httpServer.close()
