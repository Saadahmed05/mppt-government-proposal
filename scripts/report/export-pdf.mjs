/**
 * Print /government-proposal (the 11-page executive report) to A4 PDF.
 * Each report page is one fixed A4 sheet; the export fails if any page's
 * content overflows, the page count is wrong, or a page number is out of place.
 * Output: exports/ and public/downloads/.
 */
import { execFileSync } from 'node:child_process'
import { copyFileSync, mkdirSync } from 'node:fs'
import { resolve } from 'node:path'
import { chromium } from 'playwright-core'
import { build, preview } from 'vite'

const NAME = 'MPPT-Government-Transport-Business-Proposal.pdf'
const EXPECTED_PAGES = 11
const out = resolve('exports', NAME)
mkdirSync('exports', { recursive: true })

if (!process.argv.includes('--no-build')) await build({ logLevel: 'warn' })
const server = await preview({ preview: { port: 4318 }, logLevel: 'warn' })
const base = server.resolvedUrls?.local[0] ?? 'http://localhost:4318/'
const browser = await chromium.launch({ channel: 'chrome' })

try {
  const page = await browser.newPage({ viewport: { width: 794, height: 1123 } })
  await page.emulateMedia({ media: 'print' })
  await page.goto(`${base}government-proposal/?print`, { waitUntil: 'networkidle' })
  await page.waitForSelector('body[data-ready="1"]', { timeout: 60_000 })
  const overflow = await page.getAttribute('body', 'data-overflow')
  await page.pdf({ path: out, format: 'A4', printBackground: true, preferCSSPageSize: true, margin: { top: 0, right: 0, bottom: 0, left: 0 } })
  if (overflow) throw new Error(`Content overflows on page(s): ${overflow} (draft written to ${out} for inspection)`)
  const check = JSON.parse(execFileSync('python', ['scripts/report/check-pdf.py', out, String(EXPECTED_PAGES)], { encoding: 'utf8' }))
  if (!check.ok) throw new Error(`PDF check failed: ${JSON.stringify(check)}`)
  mkdirSync('public/downloads', { recursive: true })
  copyFileSync(out, resolve('public/downloads', NAME))
  console.log(`✓ PDF written: ${out} (${check.pages} pages; every page numbered in order; ${check.links} clickable links)`)
} finally {
  await browser.close()
  server.httpServer.close()
}
