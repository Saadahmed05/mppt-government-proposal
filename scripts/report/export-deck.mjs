/**
 * Build the 6-slide Transit proposal as an editable PowerPoint file, then have
 * PowerPoint itself export the PDF (so the two always match).
 *
 * 1. Opens /government-proposal/?pptx (1280 × 720 canvas, Office fonts).
 * 2. Measures every slide element: text (with styled runs), filled or bordered
 *    shapes, images, icons (rasterised to PNG) and charts (data-chart → native
 *    PowerPoint charts).
 * 3. Writes exports/Transit-Government-Proposal.pptx with speaker notes.
 * 4. Runs scripts/report/pptx-export.ps1 → exports/Transit-Government-Proposal.pdf
 *    and exports/deck-png/NN.png, then copies the PPTX and PDF to public/downloads/.
 */
import { execFileSync } from 'node:child_process'
import { copyFileSync, mkdirSync, rmSync } from 'node:fs'
import { resolve } from 'node:path'
import { chromium } from 'playwright-core'
import pptxgen from 'pptxgenjs'
import { build, preview } from 'vite'

const NAME = 'Transit-Government-Proposal'
const PX = 96 // 1280 px canvas = 13.333 in
const OUT = resolve('exports', `${NAME}.pptx`)
const PDF = resolve('exports', `${NAME}.pdf`)
const PNG_DIR = resolve('exports', 'deck-png')

const NOTES = [
  'Introducing Transit. Explain in one breath: a digital platform for state bus corporations; passengers buy tickets and passes and pay on the phone, and corporations gain visibility and commercial income without raising fares. 442 lakh journeys a day is the sum of the latest official or reported daily passenger figures for APSRTC (AP-09), TGSRTC (TG-03), the four Karnataka corporations (KA-01, reported) and the Tamil Nadu STUs (TN-03, unaudited); reporting periods differ. The screenshot is our live proposal website; the passenger app and payments are proposed and not yet built. Visakhapatnam and Hyderabad are proposed pilots only.',
  'Passenger experience. Transit is for everyone who rides: children, students, women and senior citizens. Contactless tap or QR payments mean no physical contact and less cash, fewer paper tickets and no change, but only where the corporation’s machines and payment partners support them. The two phone screens are a design preview filled with demo data (sample routes, fares and adverts); no passenger app is live. The adverts are sample placements: the QR is never covered by an advert. The people illustration is for explanation; the bus photo is a stock-style image used in the AP deck.',
  'Benefits to the corporation. These are expected benefits to be measured in the pilot, not results. Real-time information needs the corporation’s ticketing and GPS feeds. The dashboard picture is a proposed concept filled with sample data: it is not built, and nothing on it is real corporation data.',
  'Revenue model. All figures are projections from Transit’s four-state financial model (docs/government-transport-financial-model.xlsx), not actual revenue and not guaranteed. Gross = what advertisers pay, excluding GST. Net = gross less 20% for agency commission, ad technology and refunds. The proposed split is up to 40% of NET to the corporation and 60% to Transit; the basis is subject to agreement. Transit’s 60% is revenue before its own costs, not profit. Years count from statewide go-live. Planning case: 10%, 20%, 30% of journeys digital at ₹0.50 each: ₹81 Cr, ₹161 Cr and ₹242 Cr gross. Year-1 target, as requested: earn the year-3 planning level of ₹242 Cr in year 1, then about ₹282 Cr and ₹323 Cr. It is ambitious and not guaranteed: it needs 30% of journeys digital from go-live (about 133 lakh a day across four states), no ramp-up, and the same ₹0.50 yield. Do not present it as committed revenue; the planning case is the prudent view. The model includes ₹0 from student passes and partnerships until the corporations share a baseline or sign deals.',
  'Four-state opportunity. Passenger figures: AP-09 (Apr–Sep 2026), TG-03 (FY to Oct 2026), KA-01 (Nov 2026, reported), TN-03 (Apr–Jul 2026, unaudited). Fleet: AP-01 buses held, TG-01, TN-01; Karnataka KA-03 is buses operated a day by four corporations, not buses held, so it is not directly comparable. Depots: AP-05, TG-28, TN-07; Karnataka not publicly verified across all four corporations. Revenue opportunity is the year-3 planning-case gross projection.',
  'Proposed pilots and next steps. The only approval to mention: the APSRTC IT Team has communicated approval for the project to move to the next stage. This is not final government approval, vendor approval, a contract or pilot approval. Visakhapatnam: about 4.50 lakh passengers a day in the district, 720 buses (Deccan Chronicle, 5 Dec 2026, AP-67). Hyderabad: about 25 lakh TGSRTC passengers a day in Greater Hyderabad (The Hans India, 2 Oct 2026, TG-04). The timeline is proposed. CSR support is subject to eligibility and approval. Ask: a pilot discussion with APSRTC and TGSRTC.',
]

if (!process.argv.includes('--no-build')) await build({ logLevel: 'warn' })
const server = await preview({ preview: { port: 4318 }, logLevel: 'warn' })
const base = server.resolvedUrls?.local[0] ?? 'http://localhost:4318/'
const browser = await chromium.launch({ channel: 'chrome' })
const page = await browser.newPage({ viewport: { width: 1280, height: 720 } })
await page.goto(`${base}government-proposal/?pptx`)
await page.waitForSelector('body[data-ready="1"]', { timeout: 30000 })

const slides = await page.evaluate(() => {
  const INLINE = new Set(['SPAN', 'B', 'EM', 'STRONG', 'I', 'A', 'BR', 'SMALL'])
  const col = (s) => {
    const m = s && s.match(/rgba?\(([^)]+)\)/)
    if (!m) return null
    const [r, g, b, a = 1] = m[1].split(/[ ,/]+/).filter(Boolean).map(Number)
    if (a === 0) return null
    return { hex: [r, g, b].map((x) => Math.round(x).toString(16).padStart(2, '0')).join('').toUpperCase(), a }
  }
  const isTextBlock = (el) => {
    let has = false
    for (const c of el.childNodes) {
      if (c.nodeType === 3) has ||= !!c.textContent.trim()
      else if (c.nodeType === 1) {
        if (!INLINE.has(c.tagName) || c.querySelector('svg,img')) return false
        if (c.tagName !== 'BR' && getComputedStyle(c).display !== 'inline') return false
        has ||= !!c.textContent.trim()
      }
    }
    return has
  }
  const runStyle = (el) => {
    const cs = getComputedStyle(el)
    const c = col(cs.color)
    return {
      font: cs.fontFamily.split(',')[0].replace(/["']/g, '').trim(),
      size: parseFloat(cs.fontSize),
      bold: +cs.fontWeight >= 600,
      italic: cs.fontStyle === 'italic',
      color: c?.hex ?? '000000',
      upper: cs.textTransform === 'uppercase',
      spacing: parseFloat(cs.letterSpacing) || 0,
    }
  }
  const lineCount = (node) => {
    const r = document.createRange()
    r.selectNodeContents(node)
    const tops = new Set([...r.getClientRects()].filter((q) => q.width > 0.5).map((q) => Math.round(q.top / 4)))
    return Math.max(1, tops.size)
  }
  const out = []
  for (const slide of document.querySelectorAll('.slide')) {
    const S = slide.getBoundingClientRect()
    const items = []
    const box = (r) => ({ x: r.left - S.left, y: r.top - S.top, w: r.width, h: r.height })
    const text = (el, runs, rect, lines) => {
      const cs = getComputedStyle(el)
      const size = parseFloat(cs.fontSize)
      const lh = cs.lineHeight === 'normal' ? size * 1.2 : parseFloat(cs.lineHeight)
      items.push({ kind: 'text', ...box(rect), runs, align: cs.textAlign === 'center' ? 'center' : cs.textAlign === 'right' || cs.textAlign === 'end' ? 'right' : 'left', lh, lines })
    }
    const collect = (node, runs) => {
      for (const c of node.childNodes) {
        if (c.nodeType === 3) {
          if (c.textContent) runs.push({ t: c.textContent, ...runStyle(c.parentElement) })
        } else if (c.tagName === 'BR') runs.push({ br: true })
        else collect(c, runs)
      }
      return runs
    }
    const walk = (el) => {
      const cs = getComputedStyle(el)
      if (cs.display === 'none' || cs.visibility === 'hidden') return
      const r = el.getBoundingClientRect()
      if (el.dataset.chart) return items.push({ kind: 'chart', ...box(r), spec: JSON.parse(el.dataset.chart) })
      if (el.tagName.toLowerCase() === 'svg') return items.push({ kind: 'icon', ...box(r), svg: el.outerHTML, color: col(cs.color)?.hex ?? '000000' })
      if (el.tagName === 'IMG') return items.push({ kind: 'img', ...box(r), src: new URL(el.src).pathname })
      const fill = col(cs.backgroundColor)
      const bw = parseFloat(cs.borderTopWidth)
      const allSides = ['Right', 'Bottom', 'Left'].every((s) => parseFloat(cs[`border${s}Width`]) === bw)
      const border = bw > 0 && allSides ? col(cs.borderTopColor) : null
      if (fill || border) items.push({ kind: 'shape', ...box(r), fill, border, bw, radius: parseFloat(cs.borderTopLeftRadius) || 0 })
      if (bw > 0 && !allSides) items.push({ kind: 'line', x: r.left - S.left, y: r.top - S.top, w: r.width, color: col(cs.borderTopColor)?.hex, bw })
      if (isTextBlock(el)) {
        const pad = (s) => parseFloat(cs[`padding${s}`]) + parseFloat(cs[`border${s}Width`])
        const inner = new DOMRect(r.left + pad('Left'), r.top + pad('Top'), r.width - pad('Left') - pad('Right'), r.height - pad('Top') - pad('Bottom'))
        const lines = lineCount(el)
        if (lines === 1) {
          // single line: use the text's own extent (handles flex/grid-centred labels)
          const rg = document.createRange()
          rg.selectNodeContents(el)
          const t = rg.getBoundingClientRect()
          return text(el, collect(el, []), new DOMRect(t.left, t.top, t.width, t.height), 1)
        }
        return text(el, collect(el, []), inner, lines)
      }
      for (const c of el.childNodes) {
        if (c.nodeType === 1) walk(c)
        else if (c.nodeType === 3 && c.textContent.trim()) {
          const rg = document.createRange()
          rg.selectNodeContents(c)
          text(c.parentElement, [{ t: c.textContent, ...runStyle(c.parentElement) }], rg.getBoundingClientRect(), lineCount(c))
        }
      }
    }
    for (const c of slide.children) walk(c)
    out.push(items)
  }
  return out
})

// Rasterise icons at 4× on a transparent background.
const iconPage = await browser.newPage({ viewport: { width: 200, height: 200 }, deviceScaleFactor: 4 })
const iconCache = new Map()
for (const it of slides.flat().filter((i) => i.kind === 'icon')) {
  const key = `${it.color}|${it.w}|${it.svg}`
  if (!iconCache.has(key)) {
    const svg = it.svg.replace(/currentColor/g, `#${it.color}`)
    await iconPage.setContent(`<html><body style="margin:0;background:transparent"><div id="i" style="width:${it.w}px;height:${it.h}px">${svg}</div></body></html>`)
    const buf = await iconPage.locator('#i').screenshot({ omitBackground: true })
    iconCache.set(key, 'image/png;base64,' + buf.toString('base64'))
  }
  it.data = iconCache.get(key)
}
await browser.close()
server.httpServer.close()

// ── PowerPoint ──
const pres = new pptxgen()
pres.layout = 'LAYOUT_WIDE'
pres.title = 'Transit — Digital Public Transport Proposal'
pres.author = 'Transit'
pres.company = 'Transit'
pres.theme = { headFontFace: 'Georgia', bodyFontFace: 'Calibri' }
const inch = (v) => +(v / PX).toFixed(4)
const pt = (v) => +(v * 0.75).toFixed(2)

slides.forEach((items, si) => {
  const s = pres.addSlide()
  s.background = { color: 'FFFFFF' }
  for (const it of items) {
    const pos = { x: inch(it.x), y: inch(it.y), w: inch(it.w), h: inch(it.h) }
    if (it.kind === 'shape') {
      const round = it.radius > 0
      const circle = round && Math.abs(it.w - it.h) < 1 && it.radius >= it.w / 2 - 1
      const opts = { ...pos, fill: it.fill ? { color: it.fill.hex, transparency: Math.round((1 - it.fill.a) * 100) } : { type: 'none' }, line: it.border ? { color: it.border.hex, width: pt(it.bw) } : { type: 'none' } }
      if (circle) s.addShape(pres.shapes.OVAL, opts)
      else if (round) s.addShape(pres.shapes.ROUNDED_RECTANGLE, { ...opts, rectRadius: inch(Math.min(it.radius, Math.min(it.w, it.h) / 2)) })
      else s.addShape(pres.shapes.RECTANGLE, opts)
    } else if (it.kind === 'line') {
      s.addShape(pres.shapes.LINE, { x: inch(it.x), y: inch(it.y), w: inch(it.w), h: 0, line: { color: it.color, width: pt(it.bw) } })
    } else if (it.kind === 'img') {
      s.addImage({ path: resolve('public', '.' + it.src), ...pos, altText: 'Transit visual' })
    } else if (it.kind === 'icon') {
      s.addImage({ data: it.data, ...pos })
    } else if (it.kind === 'text') {
      // collapse whitespace across runs like the browser does
      let prevSpace = true
      const runs = []
      for (const r of it.runs) {
        if (r.br) { runs.push({ text: '', options: { breakLine: true } }); prevSpace = true; continue }
        let t = r.t.replace(/\s+/g, ' ')
        if (prevSpace) t = t.replace(/^ /, '')
        if (!t) continue
        prevSpace = t.endsWith(' ')
        if (r.upper) t = t.toUpperCase()
        runs.push({ text: t, options: { fontFace: r.font, fontSize: pt(r.size), bold: r.bold, italic: r.italic, color: r.color, ...(r.spacing ? { charSpacing: pt(r.spacing) } : {}) } })
      }
      if (runs.length && runs[runs.length - 1].text) runs[runs.length - 1].text = runs[runs.length - 1].text.replace(/ $/, '')
      if (!runs.length) continue
      const wrap = it.lines > 1
      const slack = wrap ? 4 : 16
      const x = it.align === 'center' ? it.x - slack / 2 : it.align === 'right' ? it.x - slack : it.x
      s.addText(runs, { x: inch(x), y: inch(it.y), w: inch(it.w + slack), h: inch(Math.max(it.h, it.lh)), margin: 0, valign: 'top', align: it.align, wrap, fit: 'none', lineSpacing: pt(it.lh), isTextBox: true })
    } else if (it.kind === 'chart') {
      const sp = it.spec
      const font = { catAxisLabelFontFace: 'Calibri', valAxisLabelFontFace: 'Calibri', dataLabelFontFace: 'Calibri', legendFontFace: 'Calibri' }
      const quiet = { valAxisHidden: true, valGridLine: { style: 'none' }, catGridLine: { style: 'none' }, catAxisLineColor: 'DCE3EC', catAxisLabelColor: '5B6B80', ...font }
      const data = sp.series.map((se) => ({ name: se.name, labels: sp.categories, values: se.values }))
      if (sp.type === 'bar') {
        s.addChart(pres.charts.BAR, data, { ...pos, ...quiet, barDir: 'col', barGapWidthPct: 70, chartColors: sp.series.map((se) => se.color.slice(1)), showValue: true, dataLabelPosition: 'outEnd', dataLabelFontSize: 13, dataLabelFontBold: true, dataLabelColor: '0F1B2D', dataLabelFormatCode: sp.fmt, catAxisLabelFontSize: 11, showLegend: false })
      } else if (sp.type === 'line') {
        s.addChart(pres.charts.LINE, data, { ...pos, ...quiet, chartColors: sp.series.map((se) => se.color.slice(1)), lineSize: 3, lineDataSymbol: 'circle', lineDataSymbolSize: 9, showValue: sp.labels !== false, dataLabelPosition: 'b', dataLabelFontSize: 13, dataLabelFontBold: true, dataLabelColor: '0F1B2D', dataLabelFormatCode: sp.fmt, catAxisLabelFontSize: 11, showLegend: false })
      } else if (sp.type === 'doughnut') {
        s.addChart(pres.charts.DOUGHNUT, data, { ...pos, chartColors: sp.series[0].colors.map((c) => c.slice(1)), holeSize: 66, showLegend: false, showValue: false, showPercent: false, showLabel: false, firstSliceAng: 0, dataBorder: { pt: 1, color: 'FFFFFF' } })
      }
    }
  }
  s.addNotes(NOTES[si])
})
mkdirSync('exports', { recursive: true })
await pres.writeFile({ fileName: OUT })
// drop ZIP folder entries (cloud viewers can fail to open packages that have them)
execFileSync('python', ['-c', "import sys,zipfile,shutil;p=sys.argv[1];t=p+'.tmp';z=zipfile.ZipFile(p);o=zipfile.ZipFile(t,'w',zipfile.ZIP_DEFLATED);[o.writestr(i,z.read(i.filename)) for i in z.infolist() if not i.filename.endswith('/')];z.close();o.close();shutil.move(t,p)", OUT])

rmSync(PNG_DIR, { recursive: true, force: true })
mkdirSync(PNG_DIR, { recursive: true })
execFileSync('powershell.exe', ['-NoProfile', '-ExecutionPolicy', 'Bypass', '-File', resolve('scripts/report/pptx-export.ps1'), OUT, PDF, PNG_DIR], { stdio: 'inherit' })
mkdirSync('public/downloads', { recursive: true })
copyFileSync(OUT, resolve('public/downloads', `${NAME}.pptx`))
copyFileSync(PDF, resolve('public/downloads', `${NAME}.pdf`))
console.log(`✓ ${slides.length} slides → ${OUT}\n✓ PDF (exported by PowerPoint) → ${PDF}`)
