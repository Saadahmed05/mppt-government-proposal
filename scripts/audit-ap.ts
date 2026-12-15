/**
 * Audit for the 15-slide Andhra Pradesh deck: slide count and order, no Telangana terms or any city other than Amaravati
 * anywhere in the app, and headline figures that match the model. Run: npm run audit:ap
 */
import { readdirSync, readFileSync, statSync } from 'node:fs'
import { join } from 'node:path'
import { slides } from '../src/content'
import { APSRTC_FINANCE, COMMERCIAL_SCENARIOS, DERIVED_OPERATIONS, MESSAGING, SOURCE_INPUTS } from '../src/content/ap/apModel'

const fails: string[] = []
const check = (ok: boolean, msg: string) => { if (!ok) fails.push(msg) }

const ORDER = [
  'Cover', 'Presentation Agenda', 'Citizen Benefits', 'APSRTC Financial Position', 'Ticket Monetization',
  'Commercial Revenue Projections', 'Commercial Revenue Verticals', 'Government Savings & Share',
  'CSR Funding & Investment', '60-Day Pilot Plan', 'Statewide Expansion & Monitoring', 'Cost Reduction', 'Passenger Insights', 'Final Proposal', 'Benefits for Everyone',
]
check(slides.length === 15, `expected 15 slides, found ${slides.length}`)
slides.forEach((s, i) => check(s.sectionTitle === ORDER[i], `slide ${i + 1} is "${s.sectionTitle}", expected "${ORDER[i]}"`))
slides.forEach((s, i) => check(Object.values(s.notes).every((n) => n.length > 40), `slide ${i + 1} notes incomplete`))

const FORBIDDEN = /Telangana|TGSRTC|Hyderabad|Mahalakshmi|Visakhapatnam|Vizag|Vijayawada|Tirupati|Tirupathi|Kurnool|Rajahmundry|Nellore|Srikakulam|Anantapur|Guntur|Kakinada|Secunderabad|KPHB|Dilsukhnagar|Mehdipatnam|Kukatpally|Warangal|Karimnagar|Nizamabad|Khammam|iTIMS/
const walk = (d: string): string[] => readdirSync(d).flatMap((f) => (statSync(join(d, f)).isDirectory() ? walk(join(d, f)) : [join(d, f)]))
for (const f of [...walk('src').filter((p) => !p.replace(/\\/g, '/').startsWith('src/report')), 'index.html']) {
  const m = readFileSync(f, 'utf8').match(FORBIDDEN)
  check(!m, `${f} contains "${m?.[0]}"`)
}

const near = (a: number, b: number) => Math.abs(a - b) < 0.01
check(near(DERIVED_OPERATIONS.dailyDigitalSessions, 1_339_800), 'digital sessions')
check(near(COMMERCIAL_SCENARIOS.conservative.annualCrExact, 12.225), 'conservative annual')
check(near(COMMERCIAL_SCENARIOS.aggressive.annualCrExact, 48.9027), 'aggressive annual')
check(near(APSRTC_FINANCE.minAccuracyCr, 71) && near(APSRTC_FINANCE.maxAccuracyCr, 113.6), 'Stree Shakti accuracy range')
check(Math.abs(APSRTC_FINANCE.impliedOperatingGapCr - APSRTC_FINANCE.quarterLossAnnualisedCr) < 10, 'per-km gap should match the reported quarterly loss')
check(near(MESSAGING.emailAnnualCr, 0.4303) && near(MESSAGING.whatsappAnnualCr, 5.6238) && near(MESSAGING.smsMaxAnnualCr, 12.2257), 'messaging costs')
check(SOURCE_INPUTS.buses === 10_363 && SOURCE_INPUTS.depots === 129 && SOURCE_INPUTS.routes === 3_433, 'network baseline')

if (fails.length) {
  console.error(`✗ ${fails.length} audit failure(s):\n  ` + fails.join('\n  '))
  process.exit(1)
}
console.log('✓ AP audit passed: 15 slides in order, no out-of-scope terms, figures match the model')
