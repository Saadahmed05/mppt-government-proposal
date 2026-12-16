/**
 * Check the 6-slide proposal: PPTX and PDF have the same 6 slides with the same
 * words, and every figure shown matches the financial model (src/report/model.ts).
 */
import { execFileSync } from 'node:child_process'
import { A, STATES, STATE_KEYS, TOTAL_JOURNEYS_LAKH, consolidated, grossCr } from '../../src/report/model'

const PPTX = 'exports/Transit-Government-Proposal.pptx'
const PDF = 'exports/Transit-Government-Proposal.pdf'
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
const want: Record<number, string[]> = {
  1: [`${n(TOTAL_JOURNEYS_LAKH)} lakh journeys a day`, 'Visakhapatnam', 'Hyderabad', 'Andhra Pradesh', 'Telangana', 'Karnataka', 'Tamil Nadu', 'Proposed'],
  2: ['Design preview · demo data', 'demo data', 'will be built for the pilots'],
  3: ['Design preview · demo data', 'nothing shown is live data', 'sample data'],
  4: [
    'Up to 40%', '60%', 'subject to contract', 'net advertising revenue',
    cr(y3.gross), cr(y3.net), cr(y3.gov), cr(y3.mpptRevenue), 'before its costs',
    ...STATE_KEYS.map((k) => String(Math.round(grossCr(STATES[k].journeysLakh, 3, 'base')))),
    ...[1, 2, 3].map((y) => String(Math.round(consolidated(y, 'base').gross))),
    cr(consolidated(3, 'conservative').gross), cr(consolidated(3, 'optimistic').gross),
    `${Math.round(A.adoption[2] * 100)}% of journeys digital`, `₹${n(A.yieldPerJourney.base, 2)}`, 'not actual revenue', 'PROJECTION', 'PROPOSED',
  ],
  5: [
    ...STATE_KEYS.map((k) => n(STATES[k].journeysLakh, 2)),
    '10,363', '10,221', '26,125', '21,198', '129', '98', '317', 'depots not verified', 'not directly comparable',
    ...STATE_KEYS.map((k) => `${cr(grossCr(STATES[k].journeysLakh, 3, 'base'))} a year`),
  ],
  6: ['APSRTC’s IT Team has approved the project to move to the next stage, as communicated to us', 'Neither pilot is approved yet', '4.50 lakh', '25 lakh', 'subject to eligibility and approval', 'Pilot locations are proposed'],
}
for (const [i, list] of Object.entries(want)) {
  for (const w of list) {
    for (const [name, doc] of [['PPTX', pptx], ['PDF', pdf]] as const) if (!flat(doc[+i - 1] ?? '').includes(flat(w))) problems.push(`slide ${i} ${name}: missing "${w}"`)
  }
}
for (const [name, doc] of [['PPTX', pptx], ['PDF', pdf]] as const) if (doc.join(' ').match(/MPPT|Amaravati/i)) problems.push(`${name} mentions MPPT or Amaravati`)

if (problems.length) {
  console.error(problems.join('\n'))
  process.exit(1)
}
console.log(`✓ PPTX and PDF: same 6 slides, same words; ${Object.values(want).flat().length} figures and statements match the model; no "MPPT" or "Amaravati"`)
