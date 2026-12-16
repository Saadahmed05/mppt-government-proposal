/**
 * MPPT executive proposal — 11 A4 pages. The same component renders the web
 * report (/government-proposal) and, with ?print, the PDF. Every number comes
 * from ../model.ts or ../evidence.ts.
 */
import { useEffect, useState, type ReactNode } from 'react'
import { A, CITIES, DEDUCTION_RATE, SCENARIOS, SCENARIO_LABEL, STATES, STATE_KEYS, TOTAL_JOURNEYS_LAKH, breakEvenYield, consolidated, cumulativeCash, grossCr, type ScenarioKey } from '../model'
import { evidenceById } from '../evidence'
import { C, Donut, GroupedBars, HBars, Lines, SCEN_COLORS, Stacked, Waterfall } from './Charts'

export const PRINT = typeof window !== 'undefined' && new URLSearchParams(window.location.search).has('print')
export const META = {
  title: 'Government Transport Digitisation & Revenue Opportunity',
  subtitle: 'A Technology and Commercial Partnership Proposal',
  version: 'Version 2.0 · 16 December 2026',
  pdfHref: '/downloads/MPPT-Government-Transport-Business-Proposal.pdf',
}

// ── formatting ──
const n = (v: number, d = 2) => v.toLocaleString('en-IN', { minimumFractionDigits: d, maximumFractionDigits: d })
const cr = (v: number, d = 2) => `${v < 0 ? '−' : ''}₹${n(Math.abs(v), d)} Cr`
const pct = (v: number) => `${Math.round(v * 100)}%`
const ev = (id: string) => evidenceById[id]

// ── derived figures (all from the model) ──
const Y3 = Object.fromEntries(SCENARIOS.map((s) => [s, consolidated(3, s)])) as Record<ScenarioKey, ReturnType<typeof consolidated>>
const Y1C = consolidated(1, 'conservative')
const CASH = Object.fromEntries(SCENARIOS.map((s) => [s, cumulativeCash(s)[3]])) as Record<ScenarioKey, number>
const STATE_SHORT = { AP: 'AP', TG: 'Telangana', KA: 'Karnataka', TN: 'Tamil Nadu' } as const
const PILOT_CITIES = ['Visakhapatnam', 'Hyderabad', 'Bengaluru', 'Chennai (MTC)']

// ── page shell ──
const PAGES = [
  { id: 'cover', title: 'Cover' },
  { id: 'overview', title: 'Executive overview' },
  { id: 'product', title: 'Product and how it works' },
  { id: 'dashboards', title: 'Dashboards and operational benefits' },
  { id: 'advertising', title: 'Advertising and commercial revenue' },
  { id: 'students', title: 'Student mobility and travel cards' },
  { id: 'market', title: 'Four-state market opportunity' },
  { id: 'revenue', title: 'Revenue and profitability' },
  { id: 'scale', title: 'Scalability and CSR' },
  { id: 'pilots', title: 'Proposed pilot projects' },
  { id: 'request', title: 'Partnership request and references' },
]
export const PAGE_COUNT = PAGES.length

type Src = { ids: string; label: string; url: string }
function Page({ i, kicker, children, sources }: { i: number; kicker: string; children: ReactNode; sources?: Src[] }) {
  const p = PAGES[i]
  return (
    <section className="page" id={p.id} data-page={i + 1}>
      <div className="page-head only-print">
        <span>MPPT · {META.title}</span>
        <span>Proposal for discussion · projections are not guaranteed</span>
      </div>
      <div className="page-body">
        <div className="kicker">
          <span className="kicker-n">{String(i + 1).padStart(2, '0')}</span> Page {i + 1} · {kicker}
        </div>
        <h2>{p.title}</h2>
        {children}
      </div>
      <div className="page-foot">
        {sources && (
          <div className="sources">
            <b>Sources</b>{' '}
            {sources.map((s, k) => (
              <span key={s.ids}>
                {k > 0 && ' · '}
                <a href={s.url}>{s.label}</a> ({s.ids})
              </span>
            ))}
          </div>
        )}
        <div className="foot-line only-print">
          <span>{META.version}</span>
          <span>
            Page {i + 1} of {PAGE_COUNT}
          </span>
        </div>
      </div>
    </section>
  )
}

const Tag = ({ k }: { k: 'off' | 'sec' | 'proj' | 'asm' | 'prop' | 'exists' }) => {
  const label = { off: 'Official', sec: 'Reported', proj: 'Projection', asm: 'Assumption', prop: 'Proposed', exists: 'Exists today' }[k]
  return <span className={`tag tag-${k}`}>{label}</span>
}

function Stat({ value, label, tag, foot }: { value: string; label: string; tag: Parameters<typeof Tag>[0]['k']; foot?: string }) {
  return (
    <div className="stat">
      <Tag k={tag} />
      <div className="stat-v">{value}</div>
      <div className="stat-l">{label}</div>
      {foot && <div className="stat-f">{foot}</div>}
    </div>
  )
}

function Flow({ steps, accent }: { steps: { t: string; d: string }[]; accent?: number }) {
  return (
    <div className="flow">
      {steps.map((s, i) => (
        <div key={s.t} className={`flow-box${i === accent ? ' is-accent' : ''}`}>
          <b>{s.t}</b>
          <span>{s.d}</span>
        </div>
      ))}
    </div>
  )
}

function Table({ head, rows, num = [], cls }: { head: string[]; rows: ReactNode[][]; num?: number[]; cls?: string }) {
  return (
    <div className="tbl-wrap">
      <table className={cls}>
        <thead>
          <tr>
            {head.map((h, i) => (
              <th key={h} className={num.includes(i) ? 'num' : undefined}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, ri) => (
            <tr key={ri}>
              {r.map((c, ci) => (
                <td key={ci} className={num.includes(ci) ? 'num' : undefined} data-label={head[ci]}>{c}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

function Shot({ src, label, caption }: { src: string; label: string; caption: string }) {
  return (
    <figure className="shot">
      <div className="shot-bar">{label}</div>
      <img src={src} alt={caption} width={1600} height={900} loading={PRINT ? 'eager' : 'lazy'} />
      <figcaption>{caption}</figcaption>
    </figure>
  )
}

const src = (ids: string, label: string, id: string): Src => ({ ids, label, url: ev(id).url })
const S_AP = src('AP-01, 05, 09, 13', "APSRTC 'At a Glance' 01.10.2026", 'AP-01')
const S_TG = src('TG-01, 03, 05, 28', "TGSRTC 'The Corporation' Oct 2026", 'TG-01')
const S_KA = src('KA-01, 03', 'The Bengaluru Live, 4 Nov 2026 (corporations’ press note)', 'KA-01')
const S_KSRTC = src('KA-05 to 08', 'KSRTC official website, Oct 2026', 'KA-05')
const S_TN = src('TN-01, 03, 06, 07, 16', 'Tamil Nadu Transport Policy Note 2026-27', 'TN-01')
const S_PRD = src('PRD-01', 'transit-andhra-pradesh.vercel.app (inspected 15 Dec 2026)', 'PRD-01')
const S_CPM = src('AP-74', 'exchange4media 2026, mobile CPMs', 'AP-74')
const S_CSR = src('CSR-01 to 04', 'Indian Economic Service, Arthapedia: CSR', 'CSR-01')

export function ExecReport() {
  const [active, setActive] = useState('cover')
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (PRINT) {
      document.documentElement.classList.add('is-print')
      Promise.all([document.fonts.ready, ...[...document.images].map((im) => (im.complete ? null : new Promise((r) => (im.onload = im.onerror = r))))]).then(() => {
        const over = [...document.querySelectorAll<HTMLElement>('.page')].filter((p) => {
          const b = p.querySelector<HTMLElement>('.page-body')!
          return b.scrollHeight > b.clientHeight + 1
        })
        document.body.setAttribute('data-overflow', over.map((p) => p.dataset.page).join(','))
        document.body.setAttribute('data-ready', '1')
      })
      return
    }
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)), { rootMargin: '-30% 0px -60% 0px' })
    document.querySelectorAll('.page').forEach((s) => io.observe(s))
    return () => io.disconnect()
  }, [])

  const go = (id: string) => {
    setOpen(false)
    history.replaceState(null, '', `#${id}`)
    requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }))
  }
  const Toc = () => (
    <ol className="toc">
      {PAGES.map((p, i) => (
        <li key={p.id}>
          <a href={`#${p.id}`} className={active === p.id ? 'active' : undefined} onClick={(e) => (e.preventDefault(), go(p.id))}>
            <span>{i + 1}</span> {p.title}
          </a>
        </li>
      ))}
    </ol>
  )

  const base3 = Y3.base
  const sp = { gross: 100, ded: 100 * DEDUCTION_RATE, net: 100 * (1 - DEDUCTION_RATE) }

  return (
    <div className="xr">
      <header className="topbar no-print">
        <a href="#cover" className="brand" onClick={(e) => (e.preventDefault(), go('cover'))}>
          <span className="brand-mark">M</span> MPPT <span className="brand-sub">Government Proposal</span>
        </a>
        <div className="topbar-actions">
          <a className="btn btn-primary" href={META.pdfHref} download>
            Download PDF
          </a>
          <button className="btn btn-ghost toc-toggle" onClick={() => setOpen((o) => !o)} aria-expanded={open}>
            Contents
          </button>
        </div>
      </header>
      {open && (
        <div className="drawer no-print" onClick={() => setOpen(false)}>
          <nav className="drawer-panel" onClick={(e) => e.stopPropagation()} aria-label="Contents">
            <div className="toc-head">Contents</div>
            <Toc />
          </nav>
        </div>
      )}

      <div className="xr-layout">
        <aside className="xr-side no-print">
          <nav aria-label="Contents">
            <div className="toc-head">Contents · 11 pages</div>
            <Toc />
            <a className="btn btn-primary side-dl" href={META.pdfHref} download>
              Download the PDF
            </a>
          </nav>
        </aside>

        <main className="xr-pages">
          {/* 1 COVER */}
          <section className="page cover" id="cover" data-page={1}>
            <div className="page-body cover-body">
              <div className="cover-brand">
                <span className="brand-mark big">M</span>
                <span>MPPT</span>
              </div>
              <div className="cover-main">
                <div className="cover-eyebrow">Proposal for discussion · {META.version}</div>
                <h1>{META.title}</h1>
                <p className="cover-sub">{META.subtitle}</p>
              </div>
              <div className="cover-grid">
                <div>
                  <div className="cover-k">States</div>
                  <div className="cover-states">
                    {STATE_KEYS.map((k) => (
                      <span key={k}>
                        {STATES[k].name} <em>{k === 'KA' ? 'KSRTC · BMTC · NWKRTC · KKRTC' : k === 'TN' ? 'MTC · SETC · TNSTCs' : STATES[k].corp}</em>
                      </span>
                    ))}
                  </div>
                </div>
                <div>
                  <div className="cover-k">Proposed pilot locations</div>
                  <div className="cover-pilots">
                    <span>Visakhapatnam <em>with APSRTC</em></span>
                    <span>Hyderabad <em>with TGSRTC</em></span>
                  </div>
                  <div className="cover-k" style={{ marginTop: 18 }}>Status</div>
                  <p className="cover-status">
                    As communicated to us, APSRTC’s IT Team has approved the project to move to the next stage. No pilot, commercial term or partnership in this document has been approved,
                    signed or launched.
                  </p>
                </div>
              </div>
              <div className="cover-legend">
                <Tag k="off" /> verified official figure <Tag k="sec" /> reported / secondary <Tag k="proj" /> model projection <Tag k="asm" /> assumption <Tag k="prop" /> proposed, not agreed
              </div>
            </div>
          </section>

          {/* 2 EXECUTIVE OVERVIEW */}
          <Page i={1} kicker="MPPT in one page" sources={[S_AP, S_TG, S_KA, S_TN, S_PRD]}>
            <p className="lead">
              MPPT is a digital passenger-services and commercial-revenue platform for state transport corporations. We give passengers digital tickets, passes and student travel
              cards; give corporations dashboards built on their own transaction data; and sell advertising on the ticket and pass screens passengers already open on every
              journey — so the corporation gains a new, non-fare revenue line without raising fares.
            </p>
            <div className="grid-2 tight">
              <div className="panel">
                <h3>The problem</h3>
                <ul>
                  <li>Paper passes, counter queues and manual verification.</li>
                  <li>Revenue and ridership data arrive late, in depot spreadsheets.</li>
                  <li>Fare revenue is under pressure from free-travel schemes; ticket screens earn nothing.</li>
                </ul>
              </div>
              <div className="panel">
                <h3>Our solution</h3>
                <ul>
                  <li>One configurable platform: app, student cards, dashboards, ad engine.</li>
                  <li>Integrates with each corporation’s ticketing, pass and payment systems.</li>
                  <li>No upfront licence fee proposed; MPPT funds the build and is paid from a share of new commercial revenue.</li>
                </ul>
              </div>
            </div>
            <div className="stats-4">
              <Stat tag="off" value={`${n(TOTAL_JOURNEYS_LAKH)} lakh`} label="passenger journeys a day across the four states’ corporations" foot="AP-09 · TG-03 · KA-01 · TN-03" />
              <Stat tag="proj" value={`₹${n(Y3.conservative.gross, 0)}–${n(Y3.optimistic.gross, 0)} Cr`} label="gross advertising a year, year 3, four states (excl. GST)" />
              <Stat tag="proj" value={`₹${n(Y3.conservative.gov, 0)}–${n(Y3.optimistic.gov, 0)} Cr`} label="proposed corporation share a year (40% of net), year 3" />
              <Stat tag="proj" value={cr(base3.operatingProfit, 0)} label="MPPT operating profit, base case, year 3" foot={`Year 1 conservative: ${cr(Y1C.operatingProfit)}`} />
            </div>
            <div className="highlights">
              {[
                ['Passenger digitisation', 'Digital tickets, passes and alerts in Telugu, Kannada, Tamil, Hindi and English.'],
                ['Commercial revenue', 'Advertising on ticket and pass screens; proposed 40% to government.'],
                ['Student mobility', 'QR or NFC travel cards issued through schools and colleges.'],
                ['Operational visibility', 'Depot, corporation and government dashboards from transaction data.'],
                ['Four-state scalability', 'One shared core, configured per corporation and language.'],
              ].map(([t, d]) => (
                <div key={t} className="hl">
                  <b>{t}</b>
                  <span>{d}</span>
                </div>
              ))}
            </div>
            <div className="callout">
              <b>Where we are.</b> As communicated to us, APSRTC’s IT Team has approved the project to move to the next stage. Today MPPT exists as two web presentations (Andhra
              Pradesh and Telangana); the passenger app, dashboards and integrations in this document are <b>proposed</b> and would be built for the pilots (PRD-01, PRD-02).
            </div>
          </Page>

          {/* 3 PRODUCT */}
          <Page i={2} kicker="From passenger to dashboard" sources={[S_PRD]}>
            <h3>System architecture</h3>
            <Flow
              accent={1}
              steps={[
                { t: 'Passenger', d: 'Phone, web or student card' },
                { t: 'MPPT application', d: 'Tickets · passes · cards · ads' },
                { t: 'Backend & APIs', d: 'Accounts · records · ad engine · consent' },
                { t: 'Corporation systems', d: 'ETMs · passes · OPRS · gateway · GPS' },
                { t: 'Dashboards', d: 'Government · corporation · depot · ads · institutions' },
                { t: 'Revenue & insights', d: '40% / 60% ad revenue · demand data' },
              ]}
            />
            <div className="grid-2">
              <div>
                <h3>Passenger journey <Tag k="prop" /></h3>
                <ol className="steps">
                  <li><b>Register</b> with mobile OTP; consent under the DPDP Act, 2023.</li>
                  <li><b>Transport information</b>: routes and timetables; live arrivals only where GPS feeds exist.</li>
                  <li><b>Ticket or pass</b> issued by, or reconciled with, the corporation’s own system — MPPT never sets fares.</li>
                  <li><b>QR verification</b> by conductor machine or validator, where the hardware supports it.</li>
                  <li><b>Contactless payment</b> via UPI or card through the corporation’s gateway.</li>
                  <li><b>Student card</b> issued through the institution (page 6).</li>
                  <li><b>Notifications</b>: service changes, pass expiry, renewals.</li>
                  <li><b>Sponsored ads</b> on booking and ticket screens — never blocking the QR, never on student-card screens.</li>
                </ol>
              </div>
              <div className="shots">
                <Shot src="/report/screens/ap-03-citizen-benefits.jpg" label="Genuine screenshot · AP deployment, slide 3" caption="Passenger groups and their proposed features, from our live AP presentation." />
                <Shot src="/report/screens/ap-05-ticket-monetization.jpg" label="Genuine screenshot · phone ticket = Proposed Interface" caption="Ad-inventory funnel; the phone ticket is a design mock-up, not a working app." />
              </div>
            </div>
            <div className="exists">
              <div><Tag k="exists" /> Two web presentations (AP: 15 slides; Telangana: 12 slides). Corporation systems: ETMs, pass systems, OPRS, payment gateways.</div>
              <div><Tag k="prop" /> Passenger app, MPPT backend, integrations, dashboards, ad platform, student cards. Real-time features need live corporation feeds.</div>
            </div>
          </Page>

          {/* 4 DASHBOARDS */}
          <Page i={3} kicker="All dashboards are proposed; none is live today" sources={[S_PRD, src('AP-58, 59', "APSRTC 'IT Initiatives' (undated)", 'AP-59')]}>
            <Table
              cls="t-dash"
              head={['Dashboard', 'Who uses it', 'What it shows', 'Decisions it supports']}
              rows={[
                [<b>Government</b>, 'Transport department, finance', 'State overview, corporation comparison, scheme and revenue KPIs', 'Scheme monitoring, budgeting, policy'],
                [<b>Corporation</b>, 'MD, IT, finance, commercial', 'Digital tickets and passes, adoption, ad revenue, settlements', 'Where to push digital, monthly settlement'],
                [<b>Depot / regional</b>, 'Depot and regional managers', 'Ticket and pass trends by stop and hour; busy-stop indicators', 'Extra trips at peaks, staff at busy stops'],
                [<b>Advertising</b>, 'MPPT ad ops; corporation (read-only)', 'Campaigns, impressions, clicks, revenue, government share', 'Campaign approval, settlement checks'],
                [<b>Educational institution</b>, 'Principals, administrators', 'Student registrations, applications, expiry, verification status', 'Renewals, verification backlog'],
              ]}
            />
            <h3>How MPPT could improve operations</h3>
            <div className="cmp">
              <div className="cmp-head">
                <span>Current process</span>
                <span>MPPT-enabled process</span>
                <span>Expected benefit</span>
              </div>
              {[
                ['Pass processing', 'Paper forms at pass counters', 'Online application, institution verification', 'Fewer counter visits'],
                ['Digital verification', 'Visual check of paper passes', 'QR or NFC check', 'Faster, auditable checks'],
                ['Revenue reconciliation', 'Manual matching of collections', 'Transaction-level records', 'Faster month-end close'],
                ['Passenger communication', 'Notices at bus stations', 'App and email alerts', 'Wider, faster reach'],
                ['Reporting', 'Spreadsheets compiled by depots', 'Dashboards from source data', 'Less clerical time'],
                ['Demand visibility', 'Periodic surveys', 'Ticket data by stop and hour', 'Better schedule decisions'],
                ['Advertising management', 'Separate tenders and contracts', 'Digital booking and settlement', 'Transparent ad revenue'],
              ].map(([area, a, b, c]) => (
                <div key={area} className="cmp-row">
                  <span className="cmp-area">{area}</span>
                  <span>{a}</span>
                  <span className="arrow">→</span>
                  <span>{b}</span>
                  <span className="arrow">→</span>
                  <span className="cmp-ben">{c}</span>
                </div>
              ))}
            </div>
            <div className="grid-2 tight">
              <div className="callout soft">
                <b>No savings are claimed.</b> Each improvement is measured in the pilot against a baseline the corporation provides. Technology does not by itself remove posts or
                reduce expenditure.
              </div>
              <div className="callout soft">
                <b>No real-time claim.</b> Live reporting needs live ticket and GPS feeds from the corporation. Until the pilot integration proves them, dashboards are daily batch.
                No dashboard screenshots exist yet because none has been built.
              </div>
            </div>
          </Page>

          {/* 5 ADVERTISING */}
          <Page i={4} kicker="Ticket screens as advertising inventory" sources={[S_CPM, src('TAX-01', 'GST on online advertising (secondary)', 'TAX-01')]}>
            <div className="formats">
              {[
                ['In-app banners', 'Below the ticket QR'],
                ['Sponsored placements', 'Top slot in search or renewal'],
                ['Brand campaigns', 'All screens, city or state'],
                ['Location-based', 'Near the boarding stop (consent)'],
                ['City promotions', 'Chosen cities or routes'],
                ['Local businesses', 'Clinics, shops, restaurants'],
                ['Education', 'Colleges and coaching (policy-led)'],
                ['Festival & seasonal', 'Sankranti, Dasara, Pongal, Ugadi'],
                ['Partnerships', 'Bundled annual packages'],
              ].map(([t, d]) => (
                <div key={t} className="fmt">
                  <b>{t}</b>
                  <span>{d}</span>
                </div>
              ))}
            </div>
            <div className="grid-2">
              <div>
                <h3>How engagement is monetised</h3>
                <ul>
                  <li><b>Repeated use:</b> commuters open a ticket or pass at least twice a day.</li>
                  <li><b>Known context:</b> every journey has a city, route and stop.</li>
                  <li>
                    <b>Priced per journey:</b> {SCENARIOS.map((s) => `₹${n(A.yieldPerJourney[s])}`).join(' / ')} per digital journey (conservative / base / optimistic). At {A.adSlotsPerJourney}{' '}
                    slots per journey that is ₹{SCENARIOS.map((s) => n((A.yieldPerJourney[s] / A.adSlotsPerJourney) * 1000, 0)).join(' / ₹')} per 1,000 slots — against a reported ₹120–180
                    general and ₹200–400 premium mobile CPM in India (AP-74). <Tag k="asm" />
                  </li>
                  <li><b>Safeguards:</b> no ads on student-card screens; contextual ads without personal data for those who do not consent.</li>
                </ul>
                <div className="defs">
                  <div><b>Gross collections</b> — what advertisers pay, excluding 18% GST (collected and paid to government, never shared).</div>
                  <div><b>Net distributable revenue</b> — gross minus agency commission (15%), ad-tech (3%) and refunds (2%).</div>
                  <div><b>Revenue is not profit</b> — MPPT pays all platform, cloud, support and sales costs from its 60%.</div>
                </div>
              </div>
              <div>
                <Waterfall
                  title="Every ₹100 of gross advertising (illustration)"
                  prefix="₹"
                  w={330}
                  h={196}
                  steps={[
                    { label: 'Gross collections', value: sp.gross, kind: 'total' },
                    { label: 'Agency, ad-tech, refunds', value: sp.ded, kind: 'minus' },
                    { label: 'Net distributable', value: sp.net, kind: 'total' },
                    { label: 'Government 40%', value: sp.net * A.govShare, kind: 'part' },
                    { label: 'MPPT 60%', value: sp.net * A.mpptShare, kind: 'part' },
                  ]}
                />
                <div className="split-row">
                  <Donut
                    title="Proposed split of net revenue"
                    size={132}
                    center="₹80"
                    sub="net of ₹100"
                    segments={[
                      { name: 'Government', value: A.govShare, color: C.amber },
                      { name: 'MPPT', value: A.mpptShare, color: C.teal },
                    ]}
                  />
                  <div className="callout prop">
                    <Tag k="prop" />
                    <b> Proposed revenue share.</b> Government / transport corporation: <b>up to 40%</b> of net distributable commercial revenue; MPPT: <b>60%</b>. Subject to
                    negotiation and a signed agreement with each corporation.
                  </div>
                </div>
              </div>
            </div>
          </Page>

          {/* 6 STUDENTS */}
          <Page i={5} kicker="Simplifying student mobility with institutions" sources={[src('AP-57', "APSRTC 'Bus Passes Eligibility Criteria' Oct 2024", 'AP-57'), src('TN-13, 16, 17', 'Tamil Nadu Policy Note 2026-27', 'TN-13'), src('KA-14', 'NWKRTC website', 'KA-14')]}>
            <div className="targets">
              {['Schools (to Class 12)', 'Junior colleges', 'Colleges', 'Universities', 'Coaching institutions'].map((t) => (
                <span key={t}>{t}</span>
              ))}
            </div>
            <h3>Student journey <Tag k="prop" /></h3>
            <Flow
              accent={4}
              steps={[
                { t: '1 Apply', d: 'Student or school applies online' },
                { t: '2 Verify', d: 'Institution confirms enrolment' },
                { t: '3 Approve', d: 'Corporation applies its pass rules' },
                { t: '4 Issue', d: 'QR card / app pass, or NFC card' },
                { t: '5 Board', d: 'Conductor scans QR or student taps' },
                { t: '6 Record & renew', d: 'Usage logged; expiry reminder' },
              ]}
            />
            <h3>Dedicated student travel card up to Class 12</h3>
            <div className="grid-2 cards">
              <div className="card-opt">
                <div className="card-head">Option A · QR-based card</div>
                <ul>
                  <li>Digital or printed card with a unique, signed student ID.</li>
                  <li>Conductor scans the QR; validity checked, works offline and syncs later.</li>
                  <li>Digital usage record for the corporation and the institution.</li>
                </ul>
                <div className="needs"><b>Needs:</b> a QR-capable ETM or a conductor phone app. Low card cost; best for pilot start.</div>
              </div>
              <div className="card-opt">
                <div className="card-head">Option B · NFC / tap-and-pay card</div>
                <ul>
                  <li>Physical contactless card (NCMC-compatible where possible).</li>
                  <li>Student taps a reader; eligibility verified, usage recorded.</li>
                  <li>Fastest boarding; no phone needed.</li>
                </ul>
                <div className="needs"><b>Needs additional hardware:</b> NFC readers or validators and a card issuer. Higher card cost — a candidate for CSR support.</div>
              </div>
            </div>
            <div className="grid-3">
              <div className="panel">
                <h3>Features for institutions</h3>
                <ul>
                  <li>Online applications and bulk upload</li>
                  <li>Student verification by the institution</li>
                  <li>Digital renewals and expiry notifications</li>
                  <li>Institution dashboard and reports</li>
                </ul>
              </div>
              <div className="panel">
                <h3>Already in place</h3>
                <ul>
                  <li>AP: free route passes to Class 12 / girls to Class X (AP-57).</li>
                  <li>TN: 60.08 lakh EMIS school passes; AFCS accepts QR and NCMC (TN-13, TN-16).</li>
                  <li>NWKRTC: RFID-card tickets and passes (KA-14).</li>
                </ul>
              </div>
              <div className="panel warn">
                <h3>Not new revenue</h3>
                <p>
                  Existing free and concession passes are already reimbursed or paid. Moving them online changes the channel, not the revenue, so the model counts student passes at{' '}
                  <b>₹0</b> until a corporation shares a baseline of genuinely new paid passes.
                </p>
              </div>
            </div>
          </Page>

          {/* 7 MARKET */}
          <Page i={6} kicker="Verified statistics, with their reporting periods" sources={[S_AP, S_TG, S_KA, S_KSRTC, S_TN]}>
            <div className="stats-4">
              {STATE_KEYS.map((k) => (
                <div key={k} className="stat state">
                  <div className="state-name">{STATES[k].name}</div>
                  <div className="stat-v">{n(STATES[k].journeysLakh)} lakh</div>
                  <div className="stat-l">passengers a day · {STATES[k].period}</div>
                  <div className="stat-f">{k === 'KA' ? 'Four corporations' : k === 'TN' ? 'Eight undertakings' : STATES[k].corp}</div>
                </div>
              ))}
            </div>
            <Table
              cls="t-market"
              num={[2, 3, 4, 5]}
              head={['State', 'Corporation(s)', 'Fleet', 'Passengers / day', 'Depots', 'Revenue / day']}
              rows={[
                ['Andhra Pradesh', 'APSRTC', <>10,363 held<small>30 Sep 2026 · AP-01</small></>, <>44.66 lakh<small>Apr–Sep 2026 · AP-09</small></>, <>129<small>Sep 2026 · AP-05</small></>, <>₹19.45 Cr earnings<small>Apr–Sep 2026 · AP-13</small></>],
                ['Telangana', 'TGSRTC', <>10,221<small>31 Oct 2026 · TG-01</small></>, <>61.14 lakh<small>FY to Oct 2026 · TG-03</small></>, <>98<small>Oct 2026 · TG-28</small></>, <>₹20.89 Cr earnings<small>to Oct 2026 · TG-05</small></>],
                ['Karnataka', 'KSRTC, BMTC, NWKRTC, KKRTC', <>26,125 operated/day<small>Nov 2026 · KA-03 (reported)</small></>, <>124.79 lakh<small>Nov 2026 · KA-01 (reported)</small></>, <>Not publicly verified<small>KSRTC alone: 85 · KA-08</small></>, <>Not publicly verified<small>KSRTC alone: ₹15.16 Cr · KA-07</small></>],
                ['Tamil Nadu', 'MTC, SETC, six TNSTCs', <>21,198<small>1 Aug 2026 · TN-01</small></>, <>211.58 lakh<small>Apr–Jul 2026, unaudited · TN-03</small></>, <>317<small>2026-27 · TN-07</small></>, <>₹47.89 Cr revenue<small>unaudited · TN-06</small></>],
              ]}
            />
            <div className="grid-2">
              <HBars
                title="Bus fleet by state (buses)"
                w={330}
                items={STATE_KEYS.map((k) => ({
                  label: STATE_SHORT[k] === 'AP' ? 'Andhra Pradesh' : STATE_SHORT[k],
                  value: { AP: 10363, TG: 10221, KA: 26125, TN: 21198 }[k],
                  display: { AP: '10,363', TG: '10,221', KA: '26,125*', TN: '21,198' }[k],
                  muted: k === 'KA',
                }))}
                note="* Karnataka: buses operated a day across four corporations (reported), not fleet held — not strictly comparable."
              />
              <HBars
                title="Passengers a day (lakh)"
                w={330}
                items={STATE_KEYS.map((k) => ({ label: k === 'AP' ? 'Andhra Pradesh' : STATE_SHORT[k], value: STATES[k].journeysLakh, display: n(STATES[k].journeysLakh), color: C.teal }))}
                note="Passenger journeys (not unique people), including free and concession travel. Periods differ by state, as shown above."
              />
            </div>
            <div className="callout soft">
              <b>Method.</b> Each state uses its own latest official or reported period; figures are not rescaled to a common month. Revenue per day is not charted because definitions differ
              (AP and TG “earnings” include scheme reimbursements; TN reports revenue). Digital readiness is already visible: TGSRTC collected ₹505.95 Cr through UPI in 11 months (TG-19),
              BMTC’s UPI share reached 46% (KA-17), and Tamil Nadu’s AFCS accepts QR, UPI and NCMC (TN-16).
            </div>
          </Page>

          {/* 8 REVENUE */}
          <Page i={7} kicker="Model projections — not actual or guaranteed" sources={[src('AP-67', 'Deccan Chronicle, 5 Dec 2026', 'AP-67'), src('TG-04', 'The Hans India, 2 Oct 2026', 'TG-04'), src('KA-15', 'Motor India, BMTC interview 2025', 'KA-15'), src('TN-08', 'Tamil Nadu Policy Note 2026-27', 'TN-08'), { ids: 'A-01 to A-24', label: 'four-state financial model (workbook)', url: '#request' }]}>
            <div className="grid-2">
              <GroupedBars
                title="Year-3 gross advertising by state (₹ Cr a year, excl. GST)"
                categories={STATE_KEYS.map((k) => STATES[k].name)}
                series={SCENARIOS.map((s, i) => ({ name: SCENARIO_LABEL[s], color: SCEN_COLORS[i], values: STATE_KEYS.map((k) => grossCr(STATES[k].journeysLakh, 3, s)) }))}
                w={330}
                h={178}
              />
              <Lines
                title="Four-state gross advertising, years 1–3 (₹ Cr a year)"
                xs={['Year 1', 'Year 2', 'Year 3']}
                series={SCENARIOS.map((s, i) => ({ name: SCENARIO_LABEL[s], color: SCEN_COLORS[i], values: [1, 2, 3].map((y) => consolidated(y, s).gross) }))}
                w={330}
                h={178}
              />
            </div>
            <Table
              cls="t-pnl"
              num={[2, 3, 4, 5, 6, 7]}
              head={['Year', 'Scenario', 'Gross', 'Net', 'Govt 40%', 'MPPT 60%', 'MPPT opex', 'MPPT op. profit']}
              rows={[1, 2, 3].flatMap((y) =>
                SCENARIOS.map((s) => {
                  const c = consolidated(y, s)
                  return [`Year ${y}`, SCENARIO_LABEL[s], cr(c.gross), cr(c.net), cr(c.gov), cr(c.mpptRevenue), cr(c.opex), <b className={c.operatingProfit < 0 ? 'neg' : undefined}>{cr(c.operatingProfit)}</b>]
                }),
              )}
            />
            <div className="grid-2">
              <Stacked
                title="Where year-3 gross goes, four states (₹ Cr)"
                rows={SCENARIOS.map((s) => SCENARIO_LABEL[s])}
                segments={[
                  { name: 'Deductions 20%', color: C.grey, values: SCENARIOS.map((s) => Y3[s].gross - Y3[s].net) },
                  { name: 'Government 40%', color: C.amber, values: SCENARIOS.map((s) => Y3[s].gov) },
                  { name: 'MPPT opex', color: C.sky, values: SCENARIOS.map((s) => Math.min(Y3[s].opex, Y3[s].mpptRevenue)) },
                  { name: 'MPPT operating profit', color: C.teal, values: SCENARIOS.map((s) => Math.max(0, Y3[s].operatingProfit)) },
                ]}
                w={330}
              />
              <div>
              <div className="chart-title">City-wise year-3 gross advertising (₹ Cr a year)</div>
              <Table
                cls="t-city"
                num={[1, 2, 3]}
                head={['City (passengers a day)', 'Cons.', 'Base', 'Opt.']}
                rows={PILOT_CITIES.map((name) => {
                  const c = CITIES.find((x) => x.name === name)!
                  return [<>{name}{name === 'Visakhapatnam' || name === 'Hyderabad' ? ' · pilot' : ''}<small>{n(c.journeysLakh!)} lakh a day</small></>, ...SCENARIOS.map((s) => n(grossCr(c.journeysLakh!, 3, s)))]
                })}
              />
              </div>
            </div>
            <div className="notes notes-row">
                <div><b>Break-even:</b> MPPT covers four-state costs at ₹{n(breakEvenYield(3))} per digital journey in year 3 (₹{n(breakEvenYield(1))} in year 1).</div>
                <div><b>After 3 years</b> incl. ₹{n(A.upfrontCr, 1)} Cr upfront, after tax: {SCENARIOS.map((s) => cr(CASH[s])).join(' / ')}.</div>
                <div><b>Assumptions:</b> adoption {A.adoption.map(pct).join(' / ')} in years 1–3 after go-live; student passes, other passes and partnerships = ₹0; tax {n(A.taxRate * 100)}% on profit by state.</div>
                <div className="muted">City figures are subsets of state totals. Visakhapatnam: district, reported (AP-67); Hyderabad: reported (TG-04); Bengaluru: BMTC 2025 (KA-15); Chennai: MTC (TN-08).</div>
              </div>
          </Page>

          {/* 9 SCALE & CSR */}
          <Page i={8} kicker="One platform, many corporations" sources={[S_CSR, S_TN]}>
            <div className="grid-2">
              <div className="scale">
                <div className="tenants">
                  {['APSRTC', 'TGSRTC', 'Karnataka', 'Tamil Nadu'].map((t) => (
                    <span key={t}>{t}</span>
                  ))}
                </div>
                <div className="layer l1">Integration adapters — ticketing · passes · payments · GPS</div>
                <div className="layer l2">Shared core — identity · cards · ad engine · dashboards</div>
                <div className="layer l3">Security — DPDP consent · audit logs · encryption</div>
              </div>
              <div>
                <h3>Configured per corporation, not rebuilt</h3>
                <div className="chips">
                  {['State-specific configuration', 'Corporation policies as rule sets', 'Telugu · Kannada · Tamil · Hindi · English', 'Each corporation’s own fares', 'Existing-app integration', 'Multiple dashboards', 'City-wise advertising', 'Institution partnerships', 'Shared technology infrastructure'].map((t) => (
                    <span key={t}>{t}</span>
                  ))}
                </div>
              </div>
            </div>
            <h3>Existing app integration versus a new application</h3>
            <Table
              cls="t-opt"
              head={['', 'Integrate with existing app', 'Dedicated MPPT app', 'Hybrid']}
              rows={[
                ['User base', 'Existing users from day one', 'Starts at zero; must be built', 'Existing users where possible'],
                ['Control and experience', 'Limited by the host app and its vendor', 'Full: cards, ads, insights', 'Full where needed'],
                ['Dependencies', 'Vendor contracts and release cycles', 'Corporation APIs only', 'Both, scoped per module'],
              ]}
            />
            <div className="callout soft">
              <b>Recommendation, after technical assessment.</b> Likely a hybrid: MPPT modules inside an existing corporation app where its owner allows (e.g. Tamil Nadu’s Chennai One and
              AFCS), the MPPT app where none fits. We have not yet reviewed any corporation app’s code or APIs; the choice is made per corporation in Phase 1.
            </div>
            <h3>CSR opportunity <Tag k="sec" /></h3>
            <div className="grid-2">
              <Table
                cls="t-csr"
                head={['Possible CSR-supported initiative', 'Schedule VII area (to confirm)']}
                rows={[
                  ['Student mobility: travel cards and readers', 'Promoting education'],
                  ['Women’s mobility and safety features', 'Gender equality, empowering women'],
                  ['Digital inclusion and literacy at depots', 'Promoting education'],
                  ['Accessibility: large text, voice, local languages', 'Reducing inequality'],
                  ['Sustainable transport: shift to public buses', 'Environmental sustainability'],
                ]}
              />
              <div className="csr-notes">
                <ul>
                  <li><b>Who spends:</b> companies with net worth ≥ ₹500 Cr, turnover ≥ ₹1,000 Cr or net profit ≥ ₹5 Cr — at least 2% of average net profit (Companies Act 2013, s.135).</li>
                  <li><b>Not CSR:</b> activities in the normal course of business — MPPT advertising or licences.</li>
                  <li><b>How:</b> via an eligible implementing agency, with a separate account and public outcome reports.</li>
                </ul>
                <div className="callout warn">
                  <b>No guaranteed eligibility or funding.</b> Sources are a government explainer, not the statute; the 2021 CSR Rules amendments were not verified. Counsel must confirm.
                </div>
              </div>
            </div>
          </Page>

          {/* 10 PILOTS */}
          <Page i={9} kicker="Proposed pilots — not approved or operational" sources={[src('AP-67', 'Deccan Chronicle, 5 Dec 2026', 'AP-67'), src('TG-04', 'The Hans India, 2 Oct 2026', 'TG-04'), src('TG-19', 'Telangana Today, 3 Jul 2026', 'TG-19')]}>
            <div className="grid-2 pilots">
              <div className="pilot">
                <div className="pilot-head">
                  <span className="pin">AP</span>
                  <div>
                    <b>Visakhapatnam</b>
                    <span>with APSRTC · proposed</span>
                  </div>
                </div>
                <div className="pilot-fact">
                  {n(4.5)} lakh passengers a day on 720 buses in the district <Tag k="sec" /> <small>AP-67</small>
                </div>
                <ul>
                  <li>Passenger application on selected city routes, 1–2 depots</li>
                  <li>Student travel cards with 2–3 partner schools and colleges</li>
                  <li>QR verification where APSRTC machines can scan (tested in Phase 2)</li>
                  <li>Advertising trials with local businesses</li>
                  <li>Educational partnerships; depot and corporation dashboards</li>
                  <li>Operational monitoring: weekly review with APSRTC</li>
                </ul>
              </div>
              <div className="pilot">
                <div className="pilot-head">
                  <span className="pin tg">TG</span>
                  <div>
                    <b>Hyderabad</b>
                    <span>with TGSRTC · proposed</span>
                  </div>
                </div>
                <div className="pilot-fact">
                  About 25 lakh TGSRTC passengers a day in Greater Hyderabad <Tag k="sec" /> <small>TG-04</small>
                </div>
                <ul>
                  <li>Passenger adoption through TGSRTC’s existing channels where possible</li>
                  <li>Digital passes: online renewal of existing city passes, fares unchanged</li>
                  <li>City-wide advertising plus stop-level local offers</li>
                  <li>Institutional partnerships with colleges on pilot corridors</li>
                  <li>Dashboards for pilot depots and TGSRTC head office</li>
                  <li>Operational insights: busiest stops and peak hours</li>
                </ul>
              </div>
            </div>
            <h3>Pilot KPIs <Tag k="prop" /> <span className="h-note">targets to be agreed with each corporation</span></h3>
            <div className="kpis">
              {[
                ['≥ 10%', 'of pilot-route journeys on an MPPT ticket or pass by end of launch'],
                [`≥ ₹${n(A.yieldPerJourney.conservative)}`, 'ad revenue per digital journey — the conservative case'],
                ['≥ 99.5%', 'app and API availability'],
                ['100%', 'monthly statements reconciled without dispute'],
              ].map(([v, l]) => (
                <div key={l} className="kpi">
                  <b>{v}</b>
                  <span>{l}</span>
                </div>
              ))}
            </div>
            <h3>Five-stage implementation roadmap <Tag k="prop" /></h3>
            <div className="road">
              {[
                ['1', 'Discovery', '4–6 weeks', 'Requirements, technical assessment, data-sharing agreement, pilot scope'],
                ['2', 'Development & integration', '8–10 weeks', 'Configuration, API and payment integration, QR/NFC validation, security audit'],
                ['3', 'Controlled launch', '60–90 days', 'Passenger, institution and advertiser onboarding; weekly monitoring'],
                ['4', 'Evaluation', '4 weeks', 'Adoption, yield, reliability and efficiency report'],
                ['5', 'Expansion', 'From month 7–9', 'Corporation decision to scale or stop'],
              ].map(([k, t, d, a]) => (
                <div key={k} className={`road-step s${k}`}>
                  <div className="road-n">{k}</div>
                  <b>{t}</b>
                  <em>{d}</em>
                  <span>{a}</span>
                </div>
              ))}
            </div>
            <div className="callout soft">
              Neither pilot is approved. As communicated to us, APSRTC’s IT Team has approved the project to move to the next stage. Buses, routes and depots are fixed with each
              corporation in Phase 1; durations are proposals.
            </div>
          </Page>

          {/* 11 REQUEST & CLOSING */}
          <Page i={10} kicker="What we ask for, and why it is worth it">
            <div className="grid-2">
              <div>
                <h3>Government support requested</h3>
                <ol className="steps compact">
                  <li>Permission for a structured pilot in Visakhapatnam (APSRTC) and Hyderabad (TGSRTC)</li>
                  <li>Coordination with each corporation’s IT department</li>
                  <li>Technical integration discussions with ticketing, pass and payment owners</li>
                  <li>Access to relevant non-sensitive data: timetables, stops, aggregated ticket and pass data</li>
                  <li>Identification of pilot depots</li>
                  <li>Coordination with educational institutions</li>
                  <li>Permission for advertising trials under an agreed content policy</li>
                  <li>Payment and validation integration support (QR / NFC)</li>
                  <li>A nominated point of contact in each corporation</li>
                </ol>
              </div>
              <div>
                <div className="callout prop big">
                  <Tag k="prop" />
                  <h3>Proposed commercial model</h3>
                  <div className="share">
                    <div><b>up to 40%</b><span>Government / transport corporation — of eligible net distributable commercial revenue</span></div>
                    <div><b>60%</b><span>MPPT — from which MPPT bears all platform and operating costs</span></div>
                  </div>
                  <p>No upfront software licence fee is proposed. A proposal subject to negotiation and agreement; nothing has been agreed or signed.</p>
                </div>
                <div className="proposition">
                  <h3>The proposition</h3>
                  <p>
                    MPPT gives passengers a simpler digital journey, gives corporations visibility over their own data, and turns ticket screens into a new revenue line: on the model,{' '}
                    <b>₹{n(Y3.conservative.gov, 0)}–{n(Y3.optimistic.gov, 0)} Cr a year</b> to the four states’ corporations by year 3, with MPPT carrying the build cost and the risk.
                    We ask for two controlled pilots to measure it.
                  </p>
                </div>
              </div>
            </div>
            <div className="grid-2 refs-grid">
              <div>
                <h3>Essential assumptions and disclaimers</h3>
                <ul className="small-list">
                  <li>All revenue and profit figures are model projections, not actual or guaranteed earnings. Years count from each state’s statewide go-live.</li>
                  <li>Adoption {A.adoption.map(pct).join(' / ')}; yield ₹{n(A.yieldPerJourney.conservative)} / ₹{n(A.yieldPerJourney.base)} / ₹{n(A.yieldPerJourney.optimistic)} per digital journey; deductions {pct(DEDUCTION_RATE)} of gross; GST is a pass-through.</li>
                  <li>MPPT opex: ₹{n(A.coreEngineeringCr + A.sharedOpsCr, 1)} Cr shared + ₹{n(A.stateIntegrationCr + A.stateSupportCr + A.stateMarketingCr + A.stateSalesCr, 1)} Cr per state a year, plus cloud, email and gateway costs; upfront ₹{n(A.upfrontCr, 1)} Cr.</li>
                  <li>Existing free and concession passes are never counted as new revenue; sponsored campaigns sit inside the yield and are not added twice.</li>
                  <li>Not publicly verified: KKRTC figures; Karnataka depot and revenue totals; city ridership outside the cities shown; CSR Rules 2021 amendments.</li>
                </ul>
              </div>
              <div>
                <h3>Key references</h3>
                <ul className="small-list refs">
                  {[
                    ['AP-01', "APSRTC, 'At a Glance' 01.10.2026"],
                    ['TG-01', "TGSRTC, 'The Corporation', Oct 2026"],
                    ['KA-01', 'The Bengaluru Live, 4 Nov 2026 (press note of four corporations)'],
                    ['KA-05', 'KSRTC official website, Oct 2026'],
                    ['TN-01', 'Govt of Tamil Nadu, Transport Policy Note 2026-27'],
                    ['AP-74', 'exchange4media 2026, India mobile ad rates'],
                    ['CSR-01', 'Indian Economic Service, Arthapedia: CSR'],
                    ['PRD-01', 'MPPT AP deployment, inspected 15 Dec 2026'],
                  ].map(([id, label]) => (
                    <li key={id}>
                      <a href={ev(id).url}>{label}</a> <span className="muted">({id})</span>
                    </li>
                  ))}
                  <li className="muted">Full evidence register (97 sourced items) and formula-linked workbook: docs/government-transport-evidence-register.md and docs/government-transport-financial-model.xlsx.</li>
                </ul>
              </div>
            </div>
          </Page>
        </main>
      </div>
    </div>
  )
}
