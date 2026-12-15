/**
 * Print the /government-proposal web report to the complete A4 PDF.
 * Pass 1 finds the page of every section; pass 2 writes those page numbers into
 * the table of contents. Output: exports/ and public/downloads/.
 */
import { execFileSync } from 'node:child_process'
import { copyFileSync, mkdirSync } from 'node:fs'
import { resolve } from 'node:path'
import { chromium } from 'playwright-core'
import { build, preview } from 'vite'

const NAME = 'MPPT-Government-Transport-Business-Proposal.pdf'
const out = resolve('exports', NAME)
const tmp = resolve('exports', 'report-pass1.pdf')
mkdirSync('exports', { recursive: true })

if (!process.argv.includes('--no-build')) await build({ logLevel: 'warn' })
const server = await preview({ preview: { port: 4318 }, logLevel: 'warn' })
const base = server.resolvedUrls?.local[0] ?? 'http://localhost:4318/'
const browser = await chromium.launch({ channel: 'chrome' })

const pdfOptions = (path) => ({
  path,
  format: 'A4',
  printBackground: true,
  displayHeaderFooter: true,
  margin: { top: '18mm', bottom: '16mm', left: '14mm', right: '14mm' },
  headerTemplate:
    '<div style="width:100%;font:7.5px Arial,sans-serif;color:#5d6b80;padding:0 14mm;display:flex;justify-content:space-between"><span>MPPT · Government Transport Business &amp; Technology Proposal</span><span>Proposal for discussion · Projections are not guaranteed</span></div>',
  footerTemplate:
    '<div style="width:100%;font:7.5px Arial,sans-serif;color:#5d6b80;padding:0 14mm;display:flex;justify-content:space-between"><span>Version 1.0 · 15 December 2026</span><span>Page <span class="pageNumber"></span> of <span class="totalPages"></span></span></div>',
})

try {
  const page = await browser.newPage({ viewport: { width: 1280, height: 1800 } })
  await page.goto(`${base}government-proposal/?print`, { waitUntil: 'networkidle' })
  await page.waitForSelector('body[data-ready="1"]', { timeout: 60_000 })
  await page.emulateMedia({ media: 'print' })
  await page.pdf(pdfOptions(tmp))
  const info = JSON.parse(execFileSync('python', ['scripts/report/toc-pages.py', tmp], { encoding: 'utf8' }))
  await page.evaluate((sections) => {
    document.querySelectorAll('[data-toc-page]').forEach((el) => {
      const sec = document.getElementById(el.getAttribute('data-toc-page'))
      const n = sec?.getAttribute('data-section')
      el.textContent = sections[n] ?? ''
    })
  }, info.sections)
  await page.pdf(pdfOptions(out))
  const check = JSON.parse(execFileSync('python', ['scripts/report/toc-pages.py', out], { encoding: 'utf8' }))
  const missing = Array.from({ length: 30 }, (_, i) => String(i + 1)).filter((n) => !check.sections[n])
  if (missing.length) throw new Error(`Sections missing from PDF: ${missing.join(', ')}`)
  if (JSON.stringify(check.sections) !== JSON.stringify(info.sections)) throw new Error('Page numbers moved between passes')
  mkdirSync('public/downloads', { recursive: true })
  copyFileSync(out, resolve('public/downloads', NAME))
  console.log(`✓ PDF written: ${out} (${check.pages} pages; all 30 sections found)`)
  console.log(JSON.stringify(check.sections))
} finally {
  await browser.close()
  server.httpServer.close()
}
