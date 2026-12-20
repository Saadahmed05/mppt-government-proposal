/**
 * Check the 6-slide proposal: PPTX and PDF have the same 6 slides with the same
 * words, and every figure shown matches the financial model (src/report/model.ts).
 */
import { execFileSync } from 'node:child_process'
import { A, ACCEL, STATES, STATE_KEYS, TOTAL_JOURNEYS_LAKH, accelConsolidated, consolidated, grossCr, yearThreeInYearOne } from '../../src/report/model'

const PPTX = 'exports/MPPT-Government-Proposal.pptx'
const PDF = 'exports/MPPT-Government-Proposal.pdf'
const { pptx, pdf } = JSON.parse(
  execFileSync('python', ['scripts/report/deck-text.py', PPTX, PDF], { encoding: 'utf-8', env: { ...process.env, PYTHONIOENCODING: 'utf-8' } }),
) as { pptx: string[]; pdf: string[] }

const problems: string[] = []
if (pptx.length !== 6) problems.push(`PPTX has ${pptx.length} slides, expected 6`)
if (pdf.length !== 6) problems.push(`PDF has ${pdf.length} pages, expected 6`)

// same text on each slide: compare the multiset of letters and digits, because PDF
// extraction splits letter-spaced headings and orders text differently
const chars = (t: string) => {
  const m = new Map<string, number>()
  for (const c of t.toLowerCase().replace(/[^\p{L}\p{N}₹%]/gu, '')) m.set(c, (m.get(c) ?? 0) + 1)
  return m
}
pptx.forEach((t, i) => {
  if (pdf[i] === undefined) return
  const a = chars(t), b = chars(pdf[i])
  const diff = [...new Set([...a.keys(), ...b.keys()])].filter((c) => a.get(c) !== b.get(c)).map((c) => `${c}:${a.get(c) ?? 0}/${b.get(c) ?? 0}`)
  if (diff.length) problems.push(`slide ${i + 1}: text differs (char pptx/pdf) ${diff.slice(0, 10).join(' ')}`)
})
const flat = (t: string) => t.toLowerCase().replace(/\s+/g, '')

const n = (v: number, d = 0) => v.toLocaleString('en-IN', { minimumFractionDigits: d, maximumFractionDigits: d })
const cr = (v: number) => `₹${n(v)} Cr`
const y3 = consolidated(3, 'base')
const a1 = accelConsolidated(1, 'base')
const f31 = yearThreeInYearOne()
const want: Record<number, string[]> = {
  1: [`${n(TOTAL_JOURNEYS_LAKH)} lakh journeys a day`, 'Visakhapatnam', 'Hyderabad', 'Andhra Pradesh', 'Telangana', 'Karnataka', 'Tamil Nadu', 'Proposed'],
  2: ['Design preview · demo data', 'no passenger app is live yet', 'Contactless payments', 'QR digital tickets', 'Less cash and paper', 'hassle-free journey', 'Children', 'Students', 'Women', 'Seniors', 'sponsored advert'],
  3: ['Proposed concept · demo data', 'nothing shown is live data', 'sample data'],
  4: [
    'Up to 40%', '60%', 'subject to agreement', 'not guaranteed',
    cr(y3.gross), cr(y3.net), cr(y3.gov), cr(y3.mpptRevenue), 'before its costs',
    ...STATE_KEYS.map((k) => `₹${Math.round(grossCr(STATES[k].journeysLakh, 3, 'base'))}`),
    ...[1, 2, 3].map((y) => cr(Math.round(consolidated(y, 'base').gross))),
    ...[1, 2, 3].map((y) => cr(Math.round(accelConsolidated(y, 'base').gross))),
    cr(a1.gross), `${Math.round(f31.shareOfTarget * 100)}%`, `₹${n(f31.yieldNeeded, 2)} per digital journey`, 'Not as a commitment', 'of net revenue',
    `${Math.round(ACCEL.adoption[0] * 100)}% by month ${ACCEL.rampMonths}`,
    `${Math.round(A.adoption[2] * 100)}% of journeys digital`, `₹${n(A.yieldPerJourney.base, 2)}`, 'not actual revenue', 'PROJECTION', 'PROPOSED', 'Student passes', 'Additional commercial partnerships', 'Local business promotions', 'Brand campaigns', 'Sponsored placements', 'In-app advertising', 'Educational institution partnerships',
  ],
  5: [
    ...STATE_KEYS.map((k) => n(STATES[k].journeysLakh, 2)),
    '10,363', '10,221', '26,125', '21,198', '129', '98', '317', 'depots not verified', 'not directly comparable',
    ...STATE_KEYS.map((k) => `${cr(grossCr(STATES[k].journeysLakh, 3, 'base'))} a year`),
  ],
  6: ['APSRTC IT Team has communicated approval for the project to move to the next stage', 'not final government, vendor, contract or pilot approval', '4.50 lakh', '25 lakh', 'subject to eligibility and approval', 'Pilot locations and timeline are proposed', '4–6 weeks', '8–10 weeks', '60–90 days'],
}
for (const [i, list] of Object.entries(want)) {
  for (const w of list) {
    for (const [name, doc] of [['PPTX', pptx], ['PDF', pdf]] as const) if (!flat(doc[+i - 1] ?? '').includes(flat(w))) problems.push(`slide ${i} ${name}: missing "${w}"`)
  }
}
for (const [name, doc] of [['PPTX', pptx], ['PDF', pdf]] as const) {
  const all = doc.join(' ')
  if (/Amaravati/i.test(all)) problems.push(`${name} mentions Amaravati`)
  if (/\bTransit\b/.test(all)) problems.push(`${name} still says "Transit"`)
  // every revenue figure carries ₹: a number followed by Cr/crore must have ₹ in front
  for (const m of all.matchAll(/(.)\s?(\d[\d,.]*)\s?(Cr\b|crore)/g)) if (m[1] !== '₹') problems.push(`${name}: revenue figure without ₹: "${m[0]}"`)
}

if (problems.length) {
  console.error(problems.join('\n'))
  process.exit(1)
}
console.log(`✓ PPTX and PDF: same 6 slides, same words; ${Object.values(want).flat().length} figures and statements match the model; every Cr figure has ₹; no "Transit" or "Amaravati"`)
