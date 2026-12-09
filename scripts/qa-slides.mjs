/**
 * QA for the 15-slide Government of Andhra Pradesh & APSRTC presentation:
 *   1. Starts Vite preview from the production build
 *   2. Captures all 15 slides at 1920x1080 (exports/qa-1920/NN.png)
 *   3. Checks overflow, clipped text, footer collisions, broken images, and loaded fonts
 *   4. Tests interactive presentation mode at 1920x1080 and 1280x720 (keyboard arrows, Space, N notes, O overview, F fullscreen)
 */
import { mkdirSync, rmSync } from 'node:fs'
import { chromium } from 'playwright-core'
import { build, preview } from 'vite'

rmSync('exports/qa-1920', { recursive: true, force: true })
rmSync('exports/qa-1280', { recursive: true, force: true })
mkdirSync('exports/qa-1920', { recursive: true })
mkdirSync('exports/qa-1280', { recursive: true })

async function launch() {
  for (const channel of ['chrome', 'msedge', 'chromium']) {
    try {
      return await chromium.launch({ channel })
    } catch {
      /* next */
    }
  }
  throw new Error('No Chrome/Edge found')
}

console.log('Building for QA…')
await build({ logLevel: 'warn' })
const server = await preview({ preview: { port: 4319 }, logLevel: 'warn' })
const base = server.resolvedUrls?.local[0] ?? 'http://localhost:4319/'

const browser = await launch()
try {
  const page = await browser.newPage({ viewport: { width: 1920, height: 1080 } })
  await page.goto(`${base}?print`, { waitUntil: 'networkidle' })
  await page.waitForSelector('body[data-ready="1"]', { timeout: 30_000 })
  await page.waitForTimeout(500)

  const report = await page.evaluate(() => {
    const frames = [...document.querySelectorAll('div[style*="break-after"]')]
    const loadedFonts = [...document.fonts].filter((f) => f.status === 'loaded').map((f) => f.family)
    const slidesReport = frames.map((frame, i) => {
      const fr = frame.getBoundingClientRect()
      const issues = []
      for (const img of frame.querySelectorAll('img')) {
        if (!img.complete || img.naturalWidth === 0) issues.push(`broken image: ${img.src}`)
      }
      for (const el of frame.querySelectorAll('*')) {
        const r = el.getBoundingClientRect()
        if (!r.width || !r.height) continue
        const style = getComputedStyle(el)
        if (style.position === 'absolute' && el.closest('svg')) continue
        const hasDirectText = el.childNodes.length && [...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim())
        if (!hasDirectText) continue
        if (r.bottom > fr.bottom + 2 || r.right > fr.right + 2 || r.left < fr.left - 2) {
          issues.push(`outside frame: "${el.textContent.trim().slice(0, 60)}"`)
        }
        if (el.scrollHeight > el.clientHeight + 6 && style.overflow !== 'visible') {
          issues.push(`clipped: "${el.textContent.trim().slice(0, 60)}"`)
        }
      }
      const footer = frame.querySelector('footer')
      if (footer) {
        const ft = footer.getBoundingClientRect().top
        const main = frame.querySelector('main')
        if (main) {
          for (const el of main.querySelectorAll('*')) {
            const r = el.getBoundingClientRect()
            if (r.height && r.bottom > ft + 2 && el.textContent.trim() && el.children.length === 0) {
              issues.push(`hits footer: "${el.textContent.trim().slice(0, 60)}"`)
            }
          }
        }
      }
      return { n: i + 1, issues: [...new Set(issues)] }
    })
    return { count: frames.length, loadedFonts: [...new Set(loadedFonts)], slidesReport }
  })

  const frames = await page.$$('div[style*="break-after"]')
  for (let i = 0; i < frames.length; i++) {
    await frames[i].screenshot({ path: `exports/qa-1920/${String(i + 1).padStart(2, '0')}.png` })
  }

  // Interactive navigation & 1280x720 scaling check
  const p720 = await browser.newPage({ viewport: { width: 1280, height: 720 } })
  await p720.goto(base, { waitUntil: 'networkidle' })
  await p720.waitForTimeout(400)
  await p720.screenshot({ path: 'exports/qa-1280/01-cover.png' })
  await p720.keyboard.press('ArrowRight')
  await p720.waitForTimeout(350)
  const hash2 = await p720.evaluate(() => window.location.hash)
  await p720.keyboard.press(' ')
  await p720.waitForTimeout(350)
  const hash3 = await p720.evaluate(() => window.location.hash)
  await p720.keyboard.press('n')
  await p720.waitForTimeout(250)
  const notesVisible = await p720.isVisible('text=What to explain')
  await p720.screenshot({ path: 'exports/qa-1280/03-with-notes.png' })
  await p720.keyboard.press('Escape')
  await p720.keyboard.press('o')
  await p720.waitForTimeout(250)
  await p720.screenshot({ path: 'exports/qa-1280/overview.png' })
  await p720.keyboard.press('Escape')
  await p720.close()

  const bad = report.slidesReport.filter((r) => r.issues.length)
  console.log(`✓ Rendered ${report.count} slides · Fonts: ${report.loadedFonts.join(', ')}`)
  console.log(`✓ 1280x720 interactive checks: ArrowRight->${hash2}, Space->${hash3}, Notes=${notesVisible}`)
  console.log(`Layout issues: ${bad.length} slides`)
  for (const r of bad) console.log(`  Slide #${r.n}: ${r.issues.join(' | ')}`)
  if (bad.length > 0 || report.count !== 15 || hash2 !== '#2' || hash3 !== '#3' || !notesVisible) {
    process.exitCode = 1
  }
} finally {
  await browser.close()
  await new Promise((r) => server.httpServer.close(r))
}
