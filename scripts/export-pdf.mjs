/**
 * Export the 13-slide Andhra Pradesh presentation to a 16:9 PDF (one slide per page).
 *
 *   npm run export:pdf  → exports/transit-andhra-pradesh-13-slides.pdf
 */
import { mkdirSync } from 'node:fs'
import { resolve } from 'node:path'
import { chromium } from 'playwright-core'
import { build, preview } from 'vite'

const out = resolve('exports', 'transit-andhra-pradesh-13-slides.pdf')

async function launch() {
  if (process.env.CHROME_PATH) return chromium.launch({ executablePath: process.env.CHROME_PATH })
  for (const channel of ['chrome', 'msedge', 'chromium']) {
    try {
      return await chromium.launch({ channel })
    } catch {
      /* try next */
    }
  }
  throw new Error('No Chrome/Edge found. Install Chrome or set CHROME_PATH.')
}

console.log('Building production bundle…')
await build({ logLevel: 'warn' })
const server = await preview({ preview: { port: 4317 }, logLevel: 'warn' })
const base = server.resolvedUrls?.local[0] ?? 'http://localhost:4317/'

const browser = await launch()
try {
  const page = await browser.newPage({ viewport: { width: 1920, height: 1080 } })
  await page.goto(`${base}?print`, { waitUntil: 'networkidle' })
  await page.waitForSelector('body[data-ready="1"]', { timeout: 30_000 })
  await page.waitForTimeout(500)
  mkdirSync('exports', { recursive: true })
  await page.pdf({ path: out, width: '1920px', height: '1080px', printBackground: true, preferCSSPageSize: true })
  console.log(`✓ PDF written: ${out}`)
} finally {
  await browser.close()
  await new Promise((r) => server.httpServer.close(r))
}
