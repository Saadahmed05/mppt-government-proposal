/**
 * MPPT government proposal — 5 A4 pages. The same component renders the web
 * report (/government-proposal) and, with ?print, the PDF. Every number comes
 * from ../model.ts or ../evidence.ts. The detailed research stays in the
 * evidence register and the Excel model (docs/).
 */
import { useEffect, useState, type ReactNode } from 'react'
import { A, SCENARIOS, SCENARIO_LABEL, STATES, STATE_KEYS, TOTAL_JOURNEYS_LAKH, consolidated, grossCr, type ScenarioKey } from '../model'
import { evidenceById } from '../evidence'
import { C, Donut, GroupedBars, HBars, Lines, SCEN_COLORS } from './Charts'
import { Icon, type IconName } from './Icons'

export const PRINT = typeof window !== 'undefined' && new URLSearchParams(window.location.search).has('print')
export const META = {
  title: 'MPPT — Digitising Public Transportation',
  subtitle: 'A business proposal for state transport corporations',
  version: 'Version 3.0 · 16 December 2026',
  pdfHref: '/downloads/MPPT-Government-Transport-Business-Proposal.pdf',
}

const n = (v: number, d = 2) => v.toLocaleString('en-IN', { minimumFractionDigits: d, maximumFractionDigits: d })
const cr0 = (v: number) => `${v < 0 ? '−' : ''}₹${n(Math.abs(v), 0)} Cr`
const ev = (id: string) => evidenceById[id]

const Y = (y: number, s: ScenarioKey) => consolidated(y, s)
const Y3 = Object.fromEntries(SCENARIOS.map((s) => [s, Y(3, s)])) as Record<ScenarioKey, ReturnType<typeof consolidated>>
const Y1C = Y(1, 'conservative')

// Verified state statistics (evidence IDs in brackets)
const STATE_FACTS = {
  AP: { fleet: '10,363', fleetNote: 'buses held · Sep 2026 (AP-01)', depots: '129', depotNote: 'AP-05' },
  TG: { fleet: '10,221', fleetNote: 'buses · Oct 2026 (TG-01)', depots: '98', depotNote: 'TG-28' },
  KA: { fleet: '26,125', fleetNote: 'buses operated a day, four corporations · Nov 2026, reported (KA-03)', depots: 'Not publicly verified', depotNote: 'all four corporations' },
  TN: { fleet: '21,198', fleetNote: 'buses · Aug 2026 (TN-01)', depots: '317', depotNote: 'TN-07' },
} as const

const PAGES = [
  { id: 'introduction', title: 'Introduction' },
  { id: 'application', title: 'Our application and how it works' },
  { id: 'revenue', title: 'How we generate revenue' },
  { id: 'opportunity', title: 'Four-state opportunity and benefits' },
  { id: 'pilots', title: 'Pilot proposal and next steps' },
]
export const PAGE_COUNT = PAGES.length

type Src = { ids: string; label: string; url: string }
const src = (ids: string, label: string, id: string): Src => ({ ids, label, url: ev(id).url })

function Page({ i, kicker, title, children, sources, cls }: { i: number; kicker: string; title?: string; children: ReactNode; sources?: Src[]; cls?: string }) {
  const p = PAGES[i]
  return (
    <section className={`page${cls ? ` ${cls}` : ''}`} id={p.id} data-page={i + 1}>
      <div className="page-head only-print">
        <span>MPPT · Business proposal</span>
        <span>Proposal for discussion · projections are not guaranteed</span>
      </div>
      <div className="page-body">
        <div className="kicker">
          <span className="kicker-n">{i + 1}</span> {kicker}
        </div>
        {title !== '' && <h2>{title ?? p.title}</h2>}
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

const Tag = ({ k }: { k: 'off' | 'sec' | 'proj' | 'prop' | 'exists' }) => (
  <span className={`tag tag-${k}`}>{{ off: 'Official', sec: 'Reported', proj: 'Projection', prop: 'Proposed', exists: 'Exists today' }[k]}</span>
)

function Shot({ src: s, label, caption }: { src: string; label: string; caption: string }) {
  return (
    <figure className="shot">
      <div className="shot-bar">{label}</div>
      <img src={s} alt={caption} width={1600} height={900} loading={PRINT ? 'eager' : 'lazy'} />
      <figcaption>{caption}</figcaption>
    </figure>
  )
}

function Feature({ icon, title, text }: { icon: IconName; title: string; text: string }) {
  return (
    <div className="feat">
      <span className="feat-ic">
        <Icon name={icon} />
      </span>
      <div>
        <b>{title}</b>
        <span>{text}</span>
      </div>
    </div>
  )
}

function Big({ value, label, tag }: { value: string; label: string; tag: Parameters<typeof Tag>[0]['k'] }) {
  return (
    <div className="big">
      <Tag k={tag} />
      <b>{value}</b>
      <span>{label}</span>
    </div>
  )
}

export function ExecReport() {
  const [active, setActive] = useState(PAGES[0].id)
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

  return (
    <div className="xr">
      <header className="topbar no-print">
        <a href="#introduction" className="brand" onClick={(e) => (e.preventDefault(), go('introduction'))}>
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
            <div className="toc-head">Contents · 5 pages</div>
            <Toc />
            <a className="btn btn-primary side-dl" href={META.pdfHref} download>
              Download the PDF
            </a>
          </nav>
        </aside>

        <main className="xr-pages">
          {/* 1 INTRODUCTION */}
          <section className="page intro" id="introduction" data-page={1}>
            <div className="page-body">
              <div className="hero">
                <div className="cover-brand">
                  <span className="brand-mark big">M</span>
                  <span>MPPT</span>
                </div>
                <div className="cover-eyebrow">Business proposal · {META.version}</div>
                <h1>
                  Digitising Public
                  <br />
                  Transportation
                </h1>
                <p className="hero-sub">
                  MPPT is a digital platform for state bus corporations. Passengers get digital tickets, passes and student travel cards on their phone. Corporations get dashboards and a
                  new source of income from advertising on those screens — without raising fares.
                </p>
              </div>
              <div className="intro-grid">
                <Shot src="/report/screens/ap-01-cover.jpg" label="Genuine screenshot · transit-andhra-pradesh.vercel.app" caption="Our Andhra Pradesh presentation, live today. The passenger app itself is proposed and will be built for the pilots." />
                <div className="intro-side">
                  <div className="mini-h">The problem we solve</div>
                  <ul className="ticks">
                    <li>Paper passes and long counter queues</li>
                    <li>Slow, manual reporting from depots</li>
                    <li>Ticket screens that earn nothing</li>
                  </ul>
                  <div className="mini-h">Four target states</div>
                  <div className="chips states">
                    {STATE_KEYS.map((k) => (
                      <span key={k}>{STATES[k].name}</span>
                    ))}
                  </div>
                  <div className="mini-h">Proposed pilots</div>
                  <div className="pilot-pills">
                    <span>
                      <Icon name="pin" /> Visakhapatnam <em>APSRTC</em>
                    </span>
                    <span>
                      <Icon name="pin" /> Hyderabad <em>TGSRTC</em>
                    </span>
                  </div>
                </div>
              </div>
              <div className="bigs">
                <Big tag="off" value={`${n(TOTAL_JOURNEYS_LAKH, 0)} lakh`} label="bus journeys a day across the four states" />
                <Big tag="prop" value="Up to 40%" label="of net advertising revenue to the government" />
                <Big tag="prop" value="₹0" label="upfront licence fee — MPPT funds the build" />
              </div>
              <div className="status-line">
                <Icon name="check" /> As communicated to us, APSRTC’s IT Team has approved the project to move to the next stage.
              </div>
            </div>
            <div className="page-foot">
              <div className="sources">
                <b>Note</b> Journeys: AP-09, TG-03, KA-01, TN-03 (official and reported figures). Pilots, revenue share and fee terms are proposals, not agreements.
              </div>
              <div className="foot-line only-print">
                <span>{META.version}</span>
                <span>Page 1 of {PAGE_COUNT}</span>
              </div>
            </div>
          </section>

          {/* 2 APPLICATION */}
          <Page i={1} kicker="Simple for passengers, useful for corporations">
            <div className="journey">
              {[
                ['phone', 'Sign up', 'Mobile number and OTP'],
                ['map', 'Plan the trip', 'Routes and timetables'],
                ['ticket', 'Ticket or pass', 'From the corporation’s system'],
                ['qr', 'Show and board', 'QR scan or card tap'],
                ['bell', 'Stay informed', 'Alerts, renewals, offers'],
              ].map(([ic, t, d], k) => (
                <div key={t} className="j-step">
                  <span className="j-ic">
                    <Icon name={ic as IconName} />
                  </span>
                  <b>
                    {k + 1}. {t}
                  </b>
                  <span>{d}</span>
                </div>
              ))}
            </div>
            <div className="feats">
              <Feature icon="phone" title="Passenger app" text="Android, iPhone and web, in local languages." />
              <Feature icon="map" title="Travel information and passes" text="Timetables, digital passes and online renewals." />
              <Feature icon="qr" title="QR verification" text="Conductors scan the QR, where machines support it." />
              <Feature icon="card" title="Contactless payment" text="UPI or card through the corporation’s gateway." />
              <Feature icon="student" title="Student travel cards" text="QR or tap cards issued through schools and colleges." />
              <Feature icon="megaphone" title="Advertising" text="Ads on ticket screens; never blocking the QR." />
            </div>
            <div className="shots-3">
              <Shot src="/report/screens/ap-03-citizen-benefits.jpg" label="Genuine screenshot · passenger features" caption="Features for children, students, adults and women (proposed)." />
              <Shot src="/report/screens/ap-05-ticket-monetization.jpg" label="Genuine screenshot · digital ticket" caption="The phone ticket is a design mock-up (Proposed Interface)." />
              <Shot src="/report/screens/ap-13-passenger-insights.jpg" label="Genuine screenshot · insights view" caption="Proposed dashboard insights. No dashboard is built yet." />
            </div>
            <div className="dash-strip">
              <span className="feat-ic">
                <Icon name="chart" />
              </span>
              <div>
                <b>Dashboards for government and corporations</b>
                <span>
                  One view of digital tickets, passes, student cards and advertising income — by state, corporation and depot. Each monthly revenue statement can be checked against
                  the same records. Live figures need the corporation’s ticket and GPS feeds; until those are connected, reports update daily.
                </span>
              </div>
            </div>
            <div className="exists">
              <div>
                <Tag k="exists" /> Two live web presentations (Andhra Pradesh and Telangana).
              </div>
              <div>
                <Tag k="prop" /> Passenger app, dashboards, student cards and integrations — built for the pilots.
              </div>
            </div>
          </Page>

          {/* 3 REVENUE */}
          <Page i={2} kicker="Projected figures from our financial model — not actual revenue" sources={[src('AP-74', 'exchange4media 2026, India mobile ad rates (benchmark for the yield assumption)', 'AP-74')]}>
            <div className="streams">
              {(
                [
                  ['megaphone', 'In-app ads'],
                  ['star', 'Sponsored campaigns'],
                  ['shop', 'Local business offers'],
                  ['handshake', 'Brand partnerships'],
                  ['school', 'Education partners'],
                  ['student', 'New student passes*'],
                ] as [IconName, string][]
              ).map(([ic, t]) => (
                <div key={t} className="stream">
                  <Icon name={ic} />
                  <span>{t}</span>
                </div>
              ))}
            </div>
            <div className="grid-2 split-grid">
              <div className="split-box">
                <Donut
                  title="Proposed revenue share"
                  size={150}
                  center="40 : 60"
                  sub="of net ad revenue"
                  segments={[
                    { name: 'Government / corporation', value: A.govShare, color: C.amber },
                    { name: 'MPPT', value: A.mpptShare, color: C.teal },
                  ]}
                />
              </div>
              <div className="split-text">
                <div className="share-row">
                  <b className="amber">Up to 40%</b>
                  <span>to the government / transport corporation</span>
                </div>
                <div className="share-row">
                  <b className="teal">60%</b>
                  <span>to MPPT, which pays for the platform, cloud, support and sales</span>
                </div>
                <p className="small">
                  <Tag k="prop" /> A proposed arrangement, subject to agreement. Shares apply to net revenue: what advertisers pay, minus GST, agency and ad-tech costs.
                </p>
              </div>
            </div>
            <div className="grid-2">
              <GroupedBars
                title="Year-3 advertising revenue by state (₹ Cr a year)"
                categories={STATE_KEYS.map((k) => STATES[k].name)}
                series={SCENARIOS.map((s, i) => ({ name: SCENARIO_LABEL[s], color: SCEN_COLORS[i], values: STATE_KEYS.map((k) => grossCr(STATES[k].journeysLakh, 3, s)) }))}
                w={330}
                h={180}
              />
              <Lines
                title="Four-state advertising revenue, years 1–3 (₹ Cr a year)"
                xs={['Year 1', 'Year 2', 'Year 3']}
                series={SCENARIOS.map((s, i) => ({ name: SCENARIO_LABEL[s], color: SCEN_COLORS[i], values: [1, 2, 3].map((y) => Y(y, s).gross) }))}
                w={330}
                h={180}
              />
            </div>
            <div className="bigs four">
              <Big tag="proj" value={cr0(Y3.base.gross)} label="advertising revenue a year, year 3, base case" />
              <Big tag="proj" value={cr0(Y3.base.gov)} label="government share a year (40%), base case" />
              <Big tag="proj" value={cr0(Y3.base.mpptRevenue)} label="MPPT revenue (60%) — before costs" />
              <Big tag="proj" value={cr0(Y3.base.operatingProfit)} label="MPPT profit after operating costs, before tax" />
            </div>
            <p className="small muted">
              Revenue is not profit. Range in year 3: {cr0(Y3.conservative.gross)} to {cr0(Y3.optimistic.gross)} (conservative to optimistic). In the conservative case MPPT makes a loss of{' '}
              {cr0(Y1C.operatingProfit).replace('−', '')} in year 1. Assumes {Math.round(A.adoption[2] * 100)}% of journeys are digital by year 3 and ₹{n(A.yieldPerJourney.conservative)}–₹
              {n(A.yieldPerJourney.optimistic)} of ads per digital journey. *Student passes count only when they are genuinely new and permitted; existing free and concession passes are
              never counted, so the model includes ₹0 from passes.
            </p>
          </Page>

          {/* 4 OPPORTUNITY */}
          <Page
            i={3}
            kicker="A large, already-digitising market"
            sources={[
              src('AP-01, 05, 09', "APSRTC 'At a Glance' Oct 2026", 'AP-01'),
              src('TG-01, 03, 28', 'TGSRTC website Oct 2026', 'TG-01'),
              src('KA-01, 03', 'The Bengaluru Live, 4 Nov 2026', 'KA-01'),
              src('TN-01, 03, 07', 'Tamil Nadu Policy Note 2026-27', 'TN-01'),
            ]}
          >
            <div className="state-cards">
              {STATE_KEYS.map((k) => (
                <div key={k} className="sc">
                  <div className="sc-name">{STATES[k].name}</div>
                  <div className="sc-corp">{k === 'KA' ? 'KSRTC · BMTC · NWKRTC · KKRTC' : k === 'TN' ? 'MTC · SETC · TNSTCs' : STATES[k].corp}</div>
                  <div className="sc-row">
                    <b>{n(STATES[k].journeysLakh)} lakh</b>
                    <span>passengers a day</span>
                  </div>
                  <div className="sc-row">
                    <b>{STATE_FACTS[k].fleet}</b>
                    <span>{k === 'KA' ? 'buses operated a day*' : 'buses'}</span>
                  </div>
                  <div className="sc-row">
                    <b className={k === 'KA' ? 'nv' : undefined}>{STATE_FACTS[k].depots}</b>
                    <span>depots</span>
                  </div>
                </div>
              ))}
            </div>
            <HBars
              title="Passengers a day (lakh)"
              w={680}
              items={STATE_KEYS.map((k) => ({ label: STATES[k].name, value: STATES[k].journeysLakh, display: `${n(STATES[k].journeysLakh)} lakh`, color: C.teal }))}
              note="Latest official or reported figure for each state; reporting periods differ (Apr–Sep 2026 to Nov 2026). *Karnataka: reported total for four corporations, buses operated a day."
            />
            <div className="benefits">
              <div className="bcol">
                <div className="bhead gov">
                  <Icon name="building" /> Government and corporations
                </div>
                <ul className="ticks">
                  <li>New commercial revenue</li>
                  <li>Up to 40% proposed revenue share</li>
                  <li>Better reporting and visibility</li>
                  <li>Digital pass management</li>
                  <li>Possible operational efficiencies, measured in the pilot</li>
                </ul>
              </div>
              <div className="bcol">
                <div className="bhead pax">
                  <Icon name="users" /> Passengers
                </div>
                <ul className="ticks">
                  <li>Convenient digital services</li>
                  <li>QR verification, where supported</li>
                  <li>Contactless payment options</li>
                  <li>Student travel cards</li>
                  <li>Fewer queues and less paperwork</li>
                </ul>
              </div>
              <div className="bcol">
                <div className="bhead edu">
                  <Icon name="school" /> Schools and colleges
                </div>
                <ul className="ticks">
                  <li>Online student registration</li>
                  <li>Digital pass management</li>
                  <li>Student cards up to Class 12, subject to policy</li>
                  <li>Easier verification and renewals</li>
                </ul>
              </div>
            </div>
            <div className="duo">
              <div>
                <Icon name="layers" />
                <span>
                  <b>Built to scale.</b> One shared platform, configured for each corporation’s rules, fares and languages.
                </span>
              </div>
              <div>
                <Icon name="heart" />
                <span>
                  <b>CSR opportunity.</b> Student cards, women’s mobility and digital inclusion may suit CSR support — eligibility to be confirmed by legal counsel.
                </span>
              </div>
            </div>
          </Page>

          {/* 5 PILOTS */}
          <Page i={4} kicker="Two proposed pilots — not yet approved" sources={[src('AP-67', 'Deccan Chronicle, 5 Dec 2026', 'AP-67'), src('TG-04', 'The Hans India, 2 Oct 2026', 'TG-04')]}>
            <div className="grid-2 pilots">
              <div className="pilot">
                <div className="pilot-head">
                  <span className="pin">AP</span>
                  <div>
                    <b>Visakhapatnam</b>
                    <span>with APSRTC · proposed</span>
                  </div>
                </div>
                <div className="pilot-fact">About 4.50 lakh passengers a day in the district (reported)</div>
                <ul className="ticks">
                  <li>Passenger application</li>
                  <li>Advertising</li>
                  <li>Student travel cards</li>
                  <li>Dashboard and reporting</li>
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
                <div className="pilot-fact">About 25 lakh TGSRTC passengers a day in Greater Hyderabad (reported)</div>
                <ul className="ticks">
                  <li>Passenger adoption</li>
                  <li>Digital passes</li>
                  <li>Advertising</li>
                  <li>Institution partnerships</li>
                </ul>
              </div>
            </div>
            <h3>Roadmap</h3>
            <div className="road four">
              {[
                ['1', 'Technical assessment', 'Systems, data and scope'],
                ['2', 'Integration and setup', 'Connect ticketing, passes, payments'],
                ['3', 'Controlled pilot', 'Selected routes, schools and advertisers'],
                ['4', 'Evaluate and expand', 'Measure results; decide to scale'],
              ].map(([k, t, d]) => (
                <div key={k} className={`road-step s${k}`}>
                  <div className="road-n">{k}</div>
                  <b>{t}</b>
                  <span>{d}</span>
                </div>
              ))}
            </div>
            <div className="points">
              <div>
                <Icon name="check" />
                <span>APSRTC’s IT Team has approved the project to move to the next stage, as communicated to us.</span>
              </div>
              <div>
                <Icon name="handshake" />
                <span>We are seeking permission and coordination for structured pilot discussions.</span>
              </div>
              <div>
                <Icon name="phone" />
                <span>We can integrate with existing corporation apps or build a dedicated app — whichever is technically feasible.</span>
              </div>
              <div>
                <Icon name="heart" />
                <span>We are exploring CSR funding for eligible public-impact components, such as student cards.</span>
              </div>
            </div>
            <div className="ask">
              <div className="ask-k">Our request</div>
              <p>
                A pilot opportunity in <b>Visakhapatnam with APSRTC</b> and <b>Hyderabad with TGSRTC</b> — to show, with real data, better passenger service and new revenue for the
                corporation, with MPPT funding the platform.
              </p>
            </div>
          </Page>
        </main>
      </div>
    </div>
  )
}
