/**
 * Render the report and evidence register to Markdown from the same content
 * the web page and PDF use. Image links point to REPORT_BASE (the deployed site).
 */
import { mkdirSync, writeFileSync } from 'node:fs'
import { REPORT_META, SECTIONS, type Block } from '../../src/report/content'
import { EVIDENCE } from '../../src/report/evidence'
import { ASSUMPTIONS } from '../../src/report/model'

const BASE = process.env.REPORT_BASE ?? 'https://transit-andhra-pradesh.vercel.app'
const esc = (s: string) => s.replace(/\|/g, '\\|').replace(/\n/g, ' ')
const DIAGRAM_TEXT: Record<string, string> = {
  flow: 'Passenger → Transit application → Backend & APIs → Corporation systems → Dashboards → Insights & revenue',
  architecture: 'Passenger → Transit application → Backend & APIs → Corporation systems → Dashboards → Insights & revenue',
  studentCard: 'Apply → Verify (institution) → Approve (corporation) → Issue (QR / NFC) → Board (scan or tap) → Record → Renew',
  scale: 'Corporation tenants (APSRTC · TGSRTC · Karnataka corporations · Tamil Nadu STUs) → integration adapters → shared Transit core → security & compliance',
  roadmap: '1 Discovery (4–6 weeks) → 2 Development & integration (8–10 weeks) → 3 Controlled launch (60–90 days) → 4 Evaluation (4 weeks) → 5 Expansion (from month 7–9) — all proposed',
  split: '₹100 gross (+ ₹18 GST pass-through) → ₹20 deductions → ₹80 net → ₹32 government (40%) + ₹48 Transit (60%)',
  crowd: 'Level 1 corporation data → Level 2 ticket integration → Level 3 GPS → Level 4 real-time feeds → Level 5 door counters (live occupancy)',
}

function block(b: Block): string {
  switch (b.t) {
    case 'p':
      return b.text
    case 'h3':
      return `### ${b.text}`
    case 'list':
      return b.items.map((i, n) => (b.ordered ? `${n + 1}. ${i}` : `- ${i}`)).join('\n')
    case 'table':
      return [
        b.caption ? `**${b.caption}**\n` : '',
        `| ${b.head.map(esc).join(' | ')} |`,
        `| ${b.head.map((_, i) => (b.numeric?.includes(i) ? '---:' : '---')).join(' | ')} |`,
        ...b.rows.map((r) => `| ${r.map(esc).join(' | ')} |`),
        b.note ? `\n_${b.note}_` : '',
      ].join('\n')
    case 'callout':
      return `> **${b.title}.** ${b.text}`
    case 'figure':
      return `![${b.alt}](${BASE}${b.src})\n\n*${b.label}.* ${b.caption}`
    case 'diagram':
      return `**Diagram — ${b.caption}**\n\n\`${DIAGRAM_TEXT[b.kind]}\``
    case 'kpis':
      return b.items.map((k) => `- **${k.value}** — ${k.label} _(${k.tag})_`).join('\n')
    case 'bars':
      return [`**${b.title}**\n`, `| | ${b.series.join(' | ')} |`, `| --- | ${b.series.map(() => '---:').join(' | ')} |`, ...b.items.map((i) => `| ${i.label} | ${i.values.map((v) => `₹${v.toFixed(2)} Cr`).join(' | ')} |`)].join('\n')
    case 'details':
      return `**${b.summary}**\n\n${b.blocks.map(block).join('\n\n')}`
  }
}

const report = [
  `# ${REPORT_META.title}`,
  `_${REPORT_META.subtitle}_`,
  `**${REPORT_META.version}** · ${REPORT_META.prepared}`,
  `> **Status.** ${REPORT_META.status}`,
  `> **Supporting document.** This is the detailed research report behind the 6-slide proposal (web: ${BASE}/government-proposal · PDF: ${BASE}${REPORT_META.pdfHref}). Both use the same model (src/report/model.ts) and evidence register (src/report/evidence.ts).`,
  '## Contents',
  SECTIONS.map((s) => `${s.n}. [${s.title}](#${s.n}-${s.title.toLowerCase().replace(/[^a-z0-9 -]/g, '').replace(/ /g, '-')})`).join('\n'),
  ...SECTIONS.map((s) => [`## ${s.n}. ${s.title}`, `_${s.kicker}_`, ...s.blocks.map(block)].join('\n\n')),
].join('\n\n')

const register = [
  '# Government transport evidence register',
  `Generated from \`src/report/evidence.ts\` and \`src/report/model.ts\` — the same data as the web report, the PDF and the financial workbook. ${REPORT_META.version}.`,
  '**Classification:** Official and verified · Audited · Provisional · Secondary source · Estimate · Assumption · Proposed commercial term. No audited accounts were available for any corporation.',
  '**Verification status:** Verified = read on the original page or document · Partially verified = secondary page, undated page, scanned document or conflicting figures · Not publicly verified = no reliable public source could be opened.',
  '## 1. Statistics and factual claims',
  '| ID | Claim | State | Corporation | Value | Unit | Reporting period | Source title | Original source URL | Page / section | Source type | Verification status | Limitations |',
  '| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |',
  ...EVIDENCE.map((e) => `| ${[e.id, e.claim, e.state, e.corporation, e.value, e.unit, e.period, e.source, e.url, e.location, e.type, e.status, e.limitations || '—'].map(esc).join(' | ')} |`),
  '## 2. Assumptions and proposed commercial terms',
  '| ID | Item | Value | Unit | Basis | Classification |',
  '| --- | --- | --- | --- | --- | --- |',
  ...ASSUMPTIONS.map((a) => `| ${[a.id, a.name, JSON.stringify(a.value).replace(/"/g, ''), a.unit, a.basis, a.kind].map(esc).join(' | ')} |`),
  '## 3. Known gaps',
  '- KKRTC (Karnataka) fleet, ridership and revenue: not publicly verified (official site could not be opened).',
  '- BMTC official statistics: the official site could not be opened; 2025 figures come from an interview with the Managing Director (secondary source).',
  '- City-level ridership for Vijayawada, Tirupati, Guntur, Kurnool, Warangal, Karimnagar, Mysuru and Mangaluru: not publicly verified; no projection is made for them.',
  '- CSR Rules as amended in 2021 (implementing-agency registration, impact assessment, unspent amounts): not verified from the primary text; legal counsel to confirm.',
  '- GST rate on digital advertising (18%) and the s.115BAA tax rate: from secondary summaries; a tax adviser should confirm.',
  '- No corporation has published advertising revenue from its existing tenders.',
].join('\n\n')

mkdirSync('docs', { recursive: true })
writeFileSync('docs/government-transport-business-report.md', report + '\n')
writeFileSync('docs/government-transport-evidence-register.md', register + '\n')
console.log(`✓ docs/government-transport-business-report.md (${SECTIONS.length} sections) and docs/government-transport-evidence-register.md (${EVIDENCE.length} rows)`)
