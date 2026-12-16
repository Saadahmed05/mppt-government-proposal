/**
 * Check that the executive PDF (printed from the same page as the web report)
 * shows exactly the model's numbers. The workbook is checked against the same
 * model by verify-xlsx.py.
 */
import { execFileSync } from 'node:child_process'
import { A, SCENARIOS, STATES, STATE_KEYS, TOTAL_JOURNEYS_LAKH, consolidated, grossCr } from '../../src/report/model'

const pdf = process.argv[2] ?? 'exports/MPPT-Government-Transport-Business-Proposal.pdf'
const text = execFileSync('python', ['-c', 'import sys;from pypdf import PdfReader;print("\\n".join(p.extract_text() for p in PdfReader(sys.argv[1]).pages))', pdf], { encoding: 'utf8', env: { ...process.env, PYTHONIOENCODING: 'utf-8' } }).replace(/\s+/g, ' ').replace(/₹ /g, '₹').replace(/− /g, '−').replace(/– /g, '–')
const n = (v: number, d = 2) => v.toLocaleString('en-IN', { minimumFractionDigits: d, maximumFractionDigits: d })
const cr0 = (v: number) => `₹${n(Math.abs(v), 0)} Cr`
const y3 = (s: (typeof SCENARIOS)[number]) => consolidated(3, s)
const want: string[] = [`${n(TOTAL_JOURNEYS_LAKH, 0)} lakh`]
want.push(cr0(y3('base').gross), cr0(y3('base').gov), cr0(y3('base').mpptRevenue), cr0(y3('base').operatingProfit))
want.push(cr0(y3('conservative').gross), cr0(y3('optimistic').gross), `loss of ${cr0(consolidated(1, 'conservative').operatingProfit)}`)
for (const s of SCENARIOS) want.push(n(y3(s).gross, 0))
for (const k of STATE_KEYS) want.push(`${n(STATES[k].journeysLakh)} lakh`)
for (const k of STATE_KEYS) for (const s of SCENARIOS) want.push(n(grossCr(STATES[k].journeysLakh, 3, s), 0))
want.push(`${Math.round(A.adoption[2] * 100)}% of journeys`, `₹${n(A.yieldPerJourney.conservative)}–₹${n(A.yieldPerJourney.optimistic)}`)
want.push('Up to 40%', '60%', "APSRTC’s IT Team has approved the project to move to the next stage", 'Visakhapatnam', 'Hyderabad')
const missing = [...new Set(want)].filter((w) => !text.includes(w))
if (missing.length) {
  console.error('Missing from PDF:', missing)
  process.exit(1)
}
console.log(`✓ PDF shows all ${new Set(want).size} model figures and required statements`)
