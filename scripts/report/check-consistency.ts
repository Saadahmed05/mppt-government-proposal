/**
 * Check that the executive PDF (printed from the same page as the web report)
 * shows exactly the model's numbers. The workbook is checked against the same
 * model by verify-xlsx.py.
 */
import { execFileSync } from 'node:child_process'
import { A, SCENARIOS, STATES, STATE_KEYS, TOTAL_JOURNEYS_LAKH, breakEvenYield, consolidated, cumulativeCash, grossCr } from '../../src/report/model'

const pdf = process.argv[2] ?? 'exports/MPPT-Government-Transport-Business-Proposal.pdf'
const text = execFileSync('python', ['-c', 'import sys;from pypdf import PdfReader;print("\\n".join(p.extract_text() for p in PdfReader(sys.argv[1]).pages))', pdf], { encoding: 'utf8', env: { ...process.env, PYTHONIOENCODING: 'utf-8' } }).replace(/\s+/g, ' ').replace(/₹ /g, '₹').replace(/− /g, '−')
const n = (v: number, d = 2) => v.toLocaleString('en-IN', { minimumFractionDigits: d, maximumFractionDigits: d })
const cr = (v: number) => `${v < 0 ? '−' : ''}₹${n(Math.abs(v))} Cr`
const want: string[] = [n(TOTAL_JOURNEYS_LAKH)]
for (const y of [1, 2, 3])
  for (const s of SCENARIOS) {
    const c = consolidated(y, s)
    want.push(cr(c.gross), cr(c.net), cr(c.gov), cr(c.mpptRevenue), cr(c.opex), cr(c.operatingProfit))
  }
for (const k of STATE_KEYS) want.push(n(STATES[k].journeysLakh))
for (const k of STATE_KEYS) for (const s of SCENARIOS) want.push(n(grossCr(STATES[k].journeysLakh, 3, s), 0))
want.push(`₹${n(breakEvenYield(3))}`, `₹${n(breakEvenYield(1))}`, ...SCENARIOS.map((s) => cr(cumulativeCash(s)[3])))
want.push('up to 40%', '60%', `₹${n(A.upfrontCr, 1)} Cr`, "APSRTC’s IT Team has approved the project to move to the next stage")
const missing = [...new Set(want)].filter((w) => !text.includes(w))
if (missing.length) {
  console.error('Missing from PDF:', missing)
  process.exit(1)
}
console.log(`✓ PDF shows all ${new Set(want).size} model figures and required statements`)
