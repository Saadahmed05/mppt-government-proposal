import type { DiagramKind } from './content'
import { A, split } from './model'

const Box = ({ title, sub, tone = 'navy' }: { title: string; sub?: string; tone?: 'navy' | 'teal' | 'amber' | 'plain' }) => (
  <div className={`dg-box dg-${tone}`}>
    <div className="dg-title">{title}</div>
    {sub && <div className="dg-sub">{sub}</div>}
  </div>
)
const Arrow = () => <div className="dg-arrow" aria-hidden="true">→</div>

function Flow() {
  return (
    <div className="dg-row dg-wrap">
      <Box title="Passenger" sub="Phone, web or smart card" tone="plain" />
      <Arrow />
      <Box title="MPPT application" sub="Tickets · passes · student card · ads" tone="teal" />
      <Arrow />
      <Box title="Backend & APIs" sub="Accounts · records · ad engine · consent" tone="navy" />
      <Arrow />
      <Box title="Corporation systems" sub="ETMs · passes · OPRS · gateway · GPS" tone="plain" />
      <Arrow />
      <Box title="Dashboards" sub="Corporation · government · depot · ads · institutions" tone="navy" />
      <Arrow />
      <Box title="Insights & revenue" sub="Demand data · 40% / 60% ad revenue" tone="amber" />
    </div>
  )
}

function Architecture() {
  return <Flow />
}

function StudentCard() {
  const steps = [
    ['Apply', 'Student or school applies online'],
    ['Verify', 'Institution confirms enrolment'],
    ['Approve', 'Corporation applies pass rules'],
    ['Issue', 'QR card / app pass, or NFC card'],
    ['Board', 'Conductor scans QR or student taps'],
    ['Record', 'Scan logged; validity checked'],
    ['Renew', 'Expiry reminder; one-step renewal'],
  ]
  return (
    <div className="dg-row dg-wrap">
      {steps.map(([t, s], i) => (
        <div key={t} className="dg-step">
          <div className="dg-num">{i + 1}</div>
          <Box title={t} sub={s} tone={i === 4 ? 'teal' : 'plain'} />
        </div>
      ))}
    </div>
  )
}

function Scale() {
  return (
    <div className="dg-stack">
      <div className="dg-row dg-wrap dg-center">
        {['APSRTC', 'TGSRTC', 'KSRTC · BMTC · NWKRTC · KKRTC', 'MTC · SETC · TNSTCs'].map((c) => (
          <Box key={c} title={c} sub="Tenant: fares, passes, language, branding" tone="plain" />
        ))}
      </div>
      <div className="dg-band dg-teal">Integration adapters — ticketing · passes · payments · GPS · existing corporation apps</div>
      <div className="dg-band dg-navy">Shared MPPT core — identity · ticket & pass wallet · student cards · ad engine · analytics · dashboards</div>
      <div className="dg-band dg-plain">Security & compliance — DPDP consent · audit logs · encryption · monitoring</div>
    </div>
  )
}

function Roadmap() {
  const phases = [
    ['1 Discovery', '4–6 weeks'],
    ['2 Development & integration', '8–10 weeks'],
    ['3 Controlled launch', '60–90 days'],
    ['4 Evaluation', '4 weeks'],
    ['5 Expansion', 'From month 7–9'],
  ]
  return (
    <div className="dg-roadmap">
      {phases.map(([t, d], i) => (
        <div key={t} className={`dg-phase dg-p${i}`}>
          <div className="dg-title">{t}</div>
          <div className="dg-sub">{d} (proposed)</div>
        </div>
      ))}
    </div>
  )
}

function SplitDiagram() {
  const s = split(100)
  const gst = 100 * A.gstRate
  const parts = [
    { label: 'Deductions (agency, ad-tech, refunds)', v: s.deductions, cls: 'sp-ded' },
    { label: 'Government / corporation (40% of net)', v: s.gov, cls: 'sp-gov' },
    { label: 'MPPT (60% of net)', v: s.mppt, cls: 'sp-mppt' },
  ]
  return (
    <div className="dg-stack">
      <div className="sp-note">Advertiser pays ₹100 + ₹{gst.toFixed(0)} GST. GST goes to government as tax and is never shared as revenue.</div>
      <div className="sp-bar" role="img" aria-label="Split of ₹100 gross collections">
        {parts.map((p) => (
          <div key={p.label} className={`sp-seg ${p.cls}`} style={{ flexGrow: p.v }}>
            ₹{p.v.toFixed(0)}
          </div>
        ))}
      </div>
      <div className="sp-legend">
        {parts.map((p) => (
          <span key={p.label}>
            <i className={p.cls} /> {p.label}: ₹{p.v.toFixed(2)}
          </span>
        ))}
      </div>
    </div>
  )
}

function Crowd() {
  const levels = [
    ['Level 1', 'Existing corporation data', 'Route planning, resource allocation'],
    ['Level 2', 'Ticket integration', 'Busiest stops, peak hours, patterns'],
    ['Level 3', '+ GPS feeds', 'Crowded stations, waiting times'],
    ['Level 4', '+ Real-time feeds & load data', 'Passenger alerts about full buses'],
    ['Level 5', '+ Door counters / validators', 'Live occupancy per bus'],
  ]
  return (
    <div className="dg-ladder">
      {levels.map(([l, need, gives], i) => (
        <div key={l} className="dg-rung" style={{ marginLeft: `${i * 4}%` }}>
          <b>{l}</b> · needs <b>{need}</b> → {gives}
        </div>
      ))}
    </div>
  )
}

export function Diagram({ kind }: { kind: DiagramKind }) {
  switch (kind) {
    case 'flow':
      return <Flow />
    case 'architecture':
      return <Architecture />
    case 'studentCard':
      return <StudentCard />
    case 'scale':
      return <Scale />
    case 'roadmap':
      return <Roadmap />
    case 'split':
      return <SplitDiagram />
    case 'crowd':
      return <Crowd />
  }
}
