/**
 * Transit Government Transport Business Proposal — the one content source.
 * The web report (/government-proposal), the PDF (printed from that page) and
 * the Markdown report (scripts/report/build-markdown.ts) all render these
 * sections. Every number comes from model.ts or evidence.ts.
 */
import { EVIDENCE, evidenceById } from './evidence'
import {
  A,
  ASSUMPTIONS,
  CITIES,
  DEDUCTION_RATE,
  SCENARIOS,
  SCENARIO_LABEL,
  SENS_ADOPTION,
  SENS_YIELD,
  STATES,
  STATE_KEYS,
  TOTAL_JOURNEYS_LAKH,
  accelConsolidated,
  accelDigitalTotal,
  breakEvenYield,
  consolidated,
  cumulativeCash,
  grossCr,
  opexCr,
  perLakhGross,
  pnl,
  sensitivity,
  split,
  yearThreeInYearOne,
  splitOnGross,
  type ScenarioKey,
  type StateKey,
} from './model'

export type Tone = 'info' | 'warn' | 'ok'
export type DiagramKind = 'flow' | 'architecture' | 'studentCard' | 'scale' | 'roadmap' | 'split' | 'crowd'
export type Block =
  | { t: 'p'; text: string }
  | { t: 'h3'; text: string }
  | { t: 'list'; items: string[]; ordered?: boolean }
  | { t: 'table'; caption?: string; head: string[]; rows: string[][]; note?: string; numeric?: number[] }
  | { t: 'callout'; tone: Tone; title: string; text: string }
  | { t: 'figure'; src: string; caption: string; label: string; alt: string }
  | { t: 'diagram'; kind: DiagramKind; caption: string }
  | { t: 'kpis'; items: { value: string; label: string; tag: string }[] }
  | { t: 'bars'; title: string; unit: string; series: string[]; items: { label: string; values: number[] }[] }
  | { t: 'details'; summary: string; blocks: Block[] }

export interface Section {
  id: string
  n: number
  title: string
  kicker: string
  blocks: Block[]
}

// ── Formatting ──
const inr = (n: number, d = 2) =>
  n.toLocaleString('en-IN', { minimumFractionDigits: d, maximumFractionDigits: d })
export const cr = (n: number, d = 2) => `${n < 0 ? '−' : ''}₹${inr(Math.abs(n), d)} Cr`
const pct = (n: number, d = 0) => `${(n * 100).toFixed(d)}%`
const ev = (id: string) => {
  const e = evidenceById[id]
  if (!e) throw new Error(`Unknown evidence ${id}`)
  return e
}
const val = (id: string) => `${ev(id).value} ${ev(id).unit} (${id})`

export const REPORT_META = {
  title: 'Transit Government Transport Business & Technology Proposal',
  subtitle: 'Digital passenger services and commercial revenue for state transport corporations in Andhra Pradesh, Telangana, Karnataka and Tamil Nadu',
  version: 'Version 1.0 · 15 December 2026',
  prepared: 'Prepared by Transit for the founder, APSRTC, TGSRTC, other state transport corporations, government departments, educational institutions and prospective CSR partners',
  status: 'Proposal for discussion. As communicated to us, the APSRTC IT team has approved the project to move to the next stage. No pilot, commercial term or partnership described here has been approved, signed or launched.',
  pdfHref: '/downloads/Transit-Government-Transport-Business-Proposal.pdf',
}

const y3 = (s: ScenarioKey) => consolidated(3, s)
const apY3 = (s: ScenarioKey) => grossCr(STATES.AP.journeysLakh, 3, s)

// ── Helpers that build tables from the model ──
const stateStreamTable = (k: StateKey): Block => {
  const j = STATES[k].journeysLakh
  const rows: string[][] = []
  for (const y of [1, 2, 3]) {
    for (const s of SCENARIOS) {
      const sp = split(grossCr(j, y, s))
      rows.push([`Year ${y}`, SCENARIO_LABEL[s], inr(j * A.adoption[y - 1]), cr(sp.gross), cr(sp.deductions), cr(sp.net), cr(sp.gov), cr(sp.mppt)])
    }
  }
  return {
    t: 'table',
    caption: `${STATES[k].name}: advertising revenue (Stream 1) by year and scenario`,
    head: ['Year', 'Scenario', 'Digital journeys/day (lakh)', 'Gross collections (excl. GST)', `Deductions (${pct(DEDUCTION_RATE)})`, 'Net distributable', 'Government (40%)', 'Transit (60%)'],
    rows,
    numeric: [2, 3, 4, 5, 6, 7],
    note: `Formula: ${inr(j)} lakh journeys/day (${STATES[k].evidence}) × adoption (A-01) × yield (A-02) × 365. Streams 2–6 (student passes, other passes, sponsored campaigns, partnerships, other) add ₹0 — see Section 21.`,
  }
}

const statePnlRows = (y: number, s: ScenarioKey) =>
  STATE_KEYS.map((k) => {
    const p = pnl(STATES[k].journeysLakh, y, s)
    return [STATES[k].name, cr(p.gross), cr(p.net), cr(p.gov), cr(p.mpptRevenue), cr(p.opex), cr(p.operatingProfit)]
  })

const cityRows = () =>
  CITIES.map((c) => {
    if (c.journeysLakh === null)
      return [STATES[c.state].name, c.name, c.population, 'Not publicly verified', '—', '—', '—', '—', c.evidence.join(', ')]
    const dj = c.journeysLakh * A.adoption[2]
    const g = SCENARIOS.map((s) => grossCr(c.journeysLakh as number, 3, s))
    const base = split(g[1])
    return [
      STATES[c.state].name,
      c.name,
      c.population,
      `${inr(c.journeysLakh)} lakh/day — ${c.journeysBasis}`,
      `${inr(dj)} lakh digital journeys/day; ${inr(dj * A.adSlotsPerJourney)} lakh ad slots/day`,
      g.map((v) => inr(v)).join(' / '),
      cr(base.gov),
      cr(base.mppt),
      c.evidence.join(', '),
    ]
  })

// ── Sections ──
export const SECTIONS: Section[] = [
  {
    id: 'executive-overview',
    n: 1,
    title: 'Executive overview',
    kicker: 'The proposal in one page',
    blocks: [
      {
        t: 'p',
        text: 'Transit is a digital passenger-service and commercial-revenue platform for state transport corporations. It gives passengers digital tickets, passes and student travel cards, gives corporations dashboards built on their own transaction data, and sells advertising on the ticket and pass screens that passengers already open on every journey. The corporation receives a proposed share of up to 40% of the net distributable advertising revenue, and the platform is proposed to be provided without a conventional upfront software licence fee, subject to final scope and agreement.',
      },
      {
        t: 'kpis',
        items: [
          { value: `${inr(TOTAL_JOURNEYS_LAKH)} lakh`, label: 'Passenger journeys a day across the four states’ corporations (AP-09, TG-03, KA-01, TN-03)', tag: 'Official / reported' },
          { value: `${cr(y3('conservative').gross)} – ${cr(y3('optimistic').gross)}`, label: 'Gross advertising collections a year, all four states, year 3 (excl. GST)', tag: 'Projection' },
          { value: `${cr(y3('conservative').gov)} – ${cr(y3('optimistic').gov)}`, label: 'Proposed corporation share (40% of net), year 3, four states', tag: 'Projection' },
          { value: cr(y3('base').operatingProfit), label: 'Transit operating profit, base case, year 3, four states', tag: 'Projection' },
        ],
      },
      {
        t: 'list',
        items: [
          'Status: as communicated to us, the APSRTC IT team has approved the project to move to the next stage. Nothing else is approved.',
          'Today Transit exists as two web presentations (Andhra Pradesh and Telangana). The passenger application, dashboards and integrations described in this report are proposed and will be built and configured for the pilots (Section 4).',
          'We request two proposed pilots: Visakhapatnam with APSRTC and Hyderabad with TGSRTC (Sections 25–27).',
          'Revenue modelled: advertising only. Student passes and other passes add ₹0 until the corporations share baseline data, because existing free and concession passes are not new revenue.',
          `Break-even: at the year-3 adoption assumption, Transit covers its four-state operating costs at about ₹${breakEvenYield(3).toFixed(2)} of advertising per digital journey, below the 25-paise conservative case. In year 1 it needs ₹${breakEvenYield(1).toFixed(2)}, so the conservative case makes a loss in year 1 (Section 22).`,
          'Every figure is labelled as official, reported, estimate, assumption or proposed commercial term. Projections are not guaranteed earnings.',
        ],
      },
      {
        t: 'callout',
        tone: 'warn',
        title: 'How to read the numbers',
        text: 'Gross collections are what advertisers pay, before GST. Net distributable revenue is gross minus agency commission, ad-technology costs and refunds. The 40% / 60% split is applied to net distributable revenue. Revenue is not profit: Transit’s profit is its 60% share minus its own operating costs and tax.',
      },
    ],
  },
  {
    id: 'who-we-are',
    n: 2,
    title: 'Who we are',
    kicker: 'Transit in four lines',
    blocks: [
      {
        t: 'p',
        text: 'Transit is a digital technology and revenue-enablement platform for public bus transport. We help passengers buy and show tickets and passes on their phones or a smart card instead of queues and paper; we help corporations see verified journey, pass and revenue data in one place; and we turn the screens passengers already use into advertising inventory that earns new, non-fare revenue shared with the corporation. One core platform is configured per corporation — its fares, pass rules, language and existing systems — so it can scale from one city to four states without forcing every corporation onto the same software.',
      },
      {
        t: 'table',
        caption: 'What Transit is and is not',
        head: ['Transit is', 'Transit is not'],
        rows: [
          ['A passenger-facing digital layer (app, web, smart card) and a corporation dashboard layer', 'A replacement for the corporation’s ticket machines, depots, fares or fleet operations'],
          ['A commercial partner that sells and manages advertising and shares the revenue', 'A buyer of buses, a fare-setter or an operator of services'],
          ['Built to integrate with existing corporation apps and systems where they exist', 'A promise that a new app is always better than the existing one'],
          ['At proposal stage: presentations exist; the platform will be configured for pilots', 'A product already in live use with passengers (Evidence PRD-01, PRD-02)'],
        ],
      },
      {
        t: 'p',
        text: 'The state presentations use the working product name “Transit”. This report uses Transit, the platform and company name.',
      },
    ],
  },
  {
    id: 'stakeholders',
    n: 3,
    title: 'Target audience and stakeholders',
    kicker: 'Who benefits and how',
    blocks: [
      {
        t: 'table',
        caption: 'Passengers',
        head: ['Group', 'What Transit offers', 'Benefit'],
        rows: [
          ['Daily commuters and office employees', 'Digital tickets and passes, trip history, service alerts', 'Less time at counters; one place for tickets and passes'],
          ['College students', 'Online concession-pass application and renewal, institution verification', 'No repeat visits to pass counters'],
          ['School students (up to Class 12)', 'Dedicated student travel card (QR or NFC), parent notifications', 'Faster verification at boarding; a lost card can be blocked and reissued'],
          ['Women passengers', 'Zero-fare digital tickets under Stree Shakti, Mahalakshmi, Shakti or the Tamil Nadu scheme where the corporation adopts them; safety and service alerts', 'Faster eligibility checks; better records for reimbursement'],
          ['Senior citizens', 'Large-text interface, concession pass on phone or card', 'Simpler renewals; fewer documents to carry'],
          ['Tourists and occasional passengers', 'Route and service information, day tickets where the corporation offers them', 'Easier first journey without knowing local routes'],
          ['Intercity and intracity travellers', 'Links to the corporation’s existing reservation system; digital ticket wallet', 'One wallet for city and intercity tickets'],
        ],
      },
      {
        t: 'table',
        caption: 'Educational institutions',
        head: ['Institution', 'Role', 'Benefit'],
        rows: [
          ['Schools (to Class 12)', 'Verify enrolment; distribute student travel cards', 'Less paperwork; a list of which students hold valid passes'],
          ['Junior and degree colleges, universities', 'Verify students online; bulk pass applications', 'Fewer queues at the start of term'],
          ['Coaching centres and educational organisations', 'Sponsored routes or passes where policy allows; advertisers', 'Reach students near their stops'],
        ],
      },
      {
        t: 'table',
        caption: 'Government and transport authorities',
        head: ['Stakeholder', 'What they get'],
        rows: [
          ['APSRTC, TGSRTC, KSRTC, BMTC, NWKRTC, KKRTC, MTC, SETC, TNSTCs', 'A proposed 40% share of net advertising revenue; dashboards; digital pass records; no upfront licence fee (proposed)'],
          ['IT departments', 'API-based integration with documented data flows; security and DPDP compliance documentation'],
          ['Transport departments', 'State-level reporting across corporations; verified free-travel journey data'],
          ['Depot and regional managers', 'Depot-level pass and ticket trends; crowded-stop indicators where ticket data allows'],
          ['Finance and revenue teams', 'Monthly advertising revenue statements and settlement reports'],
          ['Operations teams', 'Demand patterns by stop and hour from digital ticket data'],
        ],
      },
      {
        t: 'table',
        caption: 'Commercial partners',
        head: ['Partner', 'What they buy or contribute'],
        rows: [
          ['National brands and retail chains', 'City-wide and state-wide campaigns on ticket and pass screens'],
          ['Local businesses and merchants', 'Stop-level and route-level offers (clinic, pharmacy, supermarket near a stop)'],
          ['Educational organisations and advertisers', 'Student-focused campaigns, subject to the corporation’s content policy'],
          ['Travel booking platforms', 'Referral links for intercity or last-mile trips'],
          ['CSR organisations and corporate partners', 'Funding for eligible public-impact components such as student travel cards (Section 24)'],
        ],
      },
    ],
  },
  {
    id: 'how-it-works',
    n: 4,
    title: 'How the Transit system works',
    kicker: 'From the passenger to the dashboard',
    blocks: [
      { t: 'diagram', kind: 'flow', caption: 'System workflow: Passenger → Transit application → backend and APIs → corporation systems → dashboards → operational insights and commercial revenue' },
      {
        t: 'table',
        caption: 'Role of each component, and whether it exists today',
        head: ['Component', 'Role', 'Status today'],
        rows: [
          ['Passenger application (Android, iOS, web)', 'Registration, onboarding, route information, tickets, passes, student card, notifications, ad display', 'Proposed — designs shown in the AP deck; not yet built'],
          ['Student travel card (QR or NFC)', 'Identifies the student and the pass at boarding', 'Proposed'],
          ['Transit backend and APIs', 'Accounts, pass records, ticket records, ad serving, consent records, audit logs', 'Proposed'],
          ['Integration adapters', 'Connect to the corporation’s ticketing, pass, reservation and payment systems', 'Proposed — depends on each corporation’s APIs'],
          ['Corporation systems', 'Ticket Issuing Machines / ETMs, pass systems, OPRS, payment gateways, GPS where available', 'Existing, owned by the corporation (AP-59, AP-60, TN-16, TN-17, KA-14)'],
          ['Dashboards', 'Corporation, government, depot, advertising and institution views', 'Proposed (Section 7)'],
          ['Ad platform', 'Campaign booking, targeting by city/route/stop, frequency caps, reporting and revenue settlement', 'Proposed'],
          ['Analytics', 'Aggregated, anonymised demand and adoption reports', 'Proposed'],
        ],
      },
      {
        t: 'list',
        ordered: true,
        items: [
          'Registration: the passenger signs up with a mobile number (one-time SMS OTP) and consents to data use under the Digital Personal Data Protection Act, 2023.',
          'Onboarding: language choice, home stop, optional concession category with proof uploaded for verification by the corporation or institution.',
          'Route and service discovery: from the corporation’s published timetables and, where GPS feeds exist, live positions.',
          'Ticketing and passes: tickets and passes are issued by, or reconciled with, the corporation’s system; Transit never sets fares.',
          'QR-based verification: the conductor’s machine or a validator scans the ticket or pass QR, where the hardware supports it.',
          'Contactless payment: UPI or card through the corporation’s payment gateway; NFC cards where readers exist.',
          'Student travel cards: issued through the institution, verified by the corporation (Section 11).',
          'Advertising delivery: sponsored slots on booking, ticket and inspection screens, capped per journey.',
          'Notifications: service changes, pass expiry and renewal reminders by app or email; SMS only for one-time passwords.',
          'Transaction recording, revenue tracking and monitoring feed the dashboards and the monthly revenue-share statement.',
        ],
      },
      {
        t: 'callout',
        tone: 'warn',
        title: 'Existing versus future',
        text: 'Nothing in the list above is live today. The AP and Telangana deployments are presentations (PRD-01, PRD-02). Real-time features need live data feeds from the corporation (ticket transactions, GPS); until those are connected, dashboards show batch data only.',
      },
    ],
  },
  {
    id: 'passenger-app',
    n: 5,
    title: 'Passenger application explanation',
    kicker: 'The passenger journey, step by step',
    blocks: [
      {
        t: 'table',
        caption: 'Passenger journey (all steps are proposed features)',
        head: ['Step', 'What the passenger does', 'What the system does', 'Depends on'],
        rows: [
          ['1. Open the application', 'Opens the app or web app; chooses Telugu, Kannada, Tamil, Hindi or English', 'Loads the city configuration', '—'],
          ['2. Register and onboard', 'Enters a mobile number, OTP, name; accepts the privacy notice', 'Creates an account; records consent', 'SMS gateway (OTP)'],
          ['3. Transport information', 'Searches a stop or route', 'Shows timetable data', 'Corporation timetable data'],
          ['4. Discover services and routes', 'Plans a trip; sees live arrivals where available', 'Combines timetable and GPS', 'Corporation GPS feed (where it exists)'],
          ['5. Tickets or passes', 'Buys a ticket or renews a pass', 'Issues or reconciles with the corporation system; emails an e-ticket', 'Ticketing and pass APIs; payment gateway'],
          ['6. QR verification', 'Shows the QR to the conductor', 'Validates the QR and records the scan', 'QR-capable ETM or validator'],
          ['7. Contactless payment', 'Pays by UPI or card; or taps an NFC card', 'Records payment against the ticket', 'Gateway; NFC readers'],
          ['8. Student travel card', 'Student shows the card or taps it', 'Checks eligibility, validity and route', 'Institution verification; reader hardware'],
          ['9. Notifications', 'Receives alerts', 'Sends service and expiry alerts', 'App push; email'],
          ['10. Sponsored offers', 'Sees a sponsored slot; may redeem an offer', 'Serves the ad within frequency caps; counts impressions', 'Ad platform; consent for location-based ads'],
        ],
      },
      {
        t: 'callout',
        tone: 'info',
        title: 'Design principles',
        text: 'No fare increase for passengers; advertising never blocks the ticket QR; no ads on screens used by children under the student card; location-based ads only with consent; a minimal-data mode for passengers who do not consent.',
      },
    ],
  },
  {
    id: 'screenshots',
    n: 6,
    title: 'Actual application screenshots',
    kicker: 'What exists today, captured from the live deployments on 15 December 2026',
    blocks: [
      {
        t: 'callout',
        tone: 'warn',
        title: 'What these screenshots are',
        text: 'They are genuine screenshots of our two live deployments, which are web presentations, not a passenger app. The phone ticket shown inside the Andhra Pradesh deck is a design mock-up (“Conceptual Ticket”) and is labelled Proposed Interface. No screenshot below shows a working passenger feature.',
      },
      { t: 'figure', src: '/report/screens/ap-01-cover.jpg', label: 'Genuine screenshot · transit-andhra-pradesh.vercel.app', caption: 'Andhra Pradesh deployment, slide 1: the proposal presented to the Government of Andhra Pradesh and APSRTC.', alt: 'Cover slide of the Andhra Pradesh web presentation' },
      { t: 'figure', src: '/report/screens/ap-03-citizen-benefits.jpg', label: 'Genuine screenshot · features shown are proposed', caption: 'Slide 3: the four passenger groups and their proposed features, including contactless ticketing for health emergencies.', alt: 'Citizen benefits slide with four passenger groups' },
      { t: 'figure', src: '/report/screens/ap-05-ticket-monetization.jpg', label: 'Genuine screenshot · phone ticket = Proposed Interface', caption: 'Slide 5: the advertising inventory funnel (44.66 lakh journeys, 30% digital, 2.5 ad slots per ticket) and the conceptual phone ticket with a sponsored slot below the QR.', alt: 'Ticket monetisation slide with a mock-up phone ticket' },
      { t: 'figure', src: '/report/screens/ap-06-revenue-projections.jpg', label: 'Genuine screenshot', caption: 'Slide 6: the 25 paise / 50 paise / ₹1 yield scenarios that this report extends to four states.', alt: 'Revenue projections slide' },
      { t: 'figure', src: '/report/screens/ap-12-cost-reduction.jpg', label: 'Genuine screenshot', caption: 'Slide 12: cost-reduction levers and the messaging decision (email e-tickets, SMS for OTP only).', alt: 'Cost reduction slide' },
      { t: 'figure', src: '/report/screens/ap-13-passenger-insights.jpg', label: 'Genuine screenshot · insights are proposed', caption: 'Slide 13: proposed passenger insights by group, with DPDP safeguards.', alt: 'Passenger insights slide' },
      { t: 'figure', src: '/report/screens/tg-01-cover.jpg', label: 'Genuine screenshot · mppt-six.vercel.app', caption: 'Telangana deployment, slide 1: the TGSRTC proposal (12 slides). The bus image on that slide is marked “Illustrative visual” in the deck.', alt: 'Cover slide of the Telangana web presentation' },
    ],
  },
  {
    id: 'dashboards',
    n: 7,
    title: 'Dashboard explanations',
    kicker: 'All five dashboards are proposed; none is live today',
    blocks: [
      {
        t: 'table',
        caption: 'Proposed dashboards',
        head: ['Dashboard', 'Who uses it', 'What it shows', 'Decisions it supports', 'Data refresh'],
        rows: [
          ['1. Transport corporation', 'MD, IT, finance, commercial', 'Passenger activity, digital transactions, pass usage, revenue performance, advertising revenue, adoption, regional performance, trends', 'Where to push digital adoption; which regions lag; monthly settlement', 'Daily batch; near real time only after live ticket APIs are connected'],
          ['2. Government', 'Transport department, finance department', 'State overview, corporation comparison, adoption, revenue contribution, commercial performance, regional KPIs', 'Scheme monitoring; budgeting; policy decisions', 'Monthly'],
          ['3. Depot / regional', 'Depot and regional managers', 'Depot-level ticket and pass trends, route data where available, busiest stops, peak-hour indicators, ad opportunities', 'Extra trips at peak; staff at busy stops', 'Daily batch'],
          ['4. Advertising', 'Transit ad operations; corporation commercial team (read-only)', 'Advertisers, campaigns, impressions, clicks and engagement, revenue, government share, Transit share', 'Campaign approvals; content policy; settlement checks', 'Daily'],
          ['5. Educational institution', 'Principals, administrators', 'Student registrations, pass applications, active passes, expiry and renewals, verification status', 'Which students need renewal; verification backlog', 'Daily'],
        ],
      },
      {
        t: 'p',
        text: 'Transparency: every dashboard figure links to the underlying transaction or campaign record; the advertising dashboard shows the same gross, deductions, net and share figures used for the monthly payment to the corporation, so both sides reconcile from one statement.',
      },
      {
        t: 'callout',
        tone: 'warn',
        title: 'No real-time claim',
        text: 'Real-time reporting needs live ticket transaction feeds and GPS feeds from the corporation. Until the integration in Phase 2 of the roadmap proves these feeds, dashboards are described as daily batch.',
      },
    ],
  },
  {
    id: 'advertising-model',
    n: 8,
    title: 'Advertising revenue model',
    kicker: 'Why ticket screens are valuable inventory, and how they are priced',
    blocks: [
      {
        t: 'table',
        caption: 'Advertising formats',
        head: ['Format', 'Where it appears', 'Typical buyer'],
        rows: [
          ['In-app banner', 'Below the ticket QR; booking screen', 'National and local brands'],
          ['Sponsored placement', 'Top slot in route search or pass renewal', 'Retail chains, travel platforms'],
          ['Brand campaign', 'All screens in a city or state for a period', 'National brands, festivals'],
          ['Location-based (with consent)', 'Ads for businesses near the passenger’s stop', 'Clinics, pharmacies, shops, restaurants'],
          ['City-specific and route-specific', 'Only in a chosen city or on chosen routes', 'Real estate, colleges, events'],
          ['Local business and merchant promotions', 'Offer with a QR code redeemable at the shop', 'Local merchants'],
          ['Retail and educational advertising', 'Student-facing screens follow a content policy', 'Coaching, colleges, stationery'],
          ['Festival and seasonal campaigns', 'Sankranti, Dasara, Pongal, Ugadi, Diwali', 'Retail, FMCG, apparel'],
          ['Sponsored passenger offers', 'Discount coupons for app users', 'Food, retail, telecom'],
          ['National brand partnerships', 'Annual inventory packages', 'FMCG, banking, telecom'],
        ],
      },
      {
        t: 'list',
        items: [
          'Repeated engagement: commuters open their ticket or pass at least twice a day.',
          'City-specific reach: every journey belongs to a known city, route and stop.',
          'Location relevance: a stop is a physical place where a nearby business can be reached.',
          `Scale: ${inr(TOTAL_JOURNEYS_LAKH)} lakh journeys a day across the four states (Section 21).`,
          'Local discovery: small businesses can buy one stop for one week.',
          'Targeting subject to consent under the DPDP Act, 2023; contextual ads (no personal data) for everyone else.',
        ],
      },
      {
        t: 'h3',
        text: 'Pricing method',
      },
      {
        t: 'p',
        text: `The model prices advertising as revenue per digital journey (“yield”): ₹${A.yieldPerJourney.conservative.toFixed(2)} conservative, ₹${A.yieldPerJourney.base.toFixed(2)} base and ₹${A.yieldPerJourney.optimistic.toFixed(2)} optimistic (A-02), the same tiers as the AP and Telangana decks. With ${A.adSlotsPerJourney} ad slots per journey (A-03), these equal ₹100, ₹200 and ₹400 per 1,000 slots, counting every slot whether sold or not. The table shows what fill rate and price per 1,000 sold impressions (CPM) each yield requires, against the indicative Indian mobile display CPM of ₹120–180 and premium ₹200–400 (AP-74).`,
      },
      {
        t: 'table',
        caption: 'What must be true for each yield',
        head: ['Scenario', 'Yield per digital journey', '= revenue per 1,000 slots', 'Needs, for example', 'Compared with AP-74'],
        rows: [
          ['Conservative', '₹0.25', '₹100', '67% fill at ₹150 CPM', 'Within the general mobile display range'],
          ['Base', '₹0.50', '₹200', '80% fill at ₹250 CPM', 'Premium pricing for location and city targeting'],
          ['Optimistic', '₹1.00', '₹400', '100% fill at ₹400 CPM', 'Top of the premium range at full fill — demanding'],
        ],
        note: 'Fill rate and CPM are illustrations of the yield, not separate inputs. The pilots measure the real yield.',
      },
      {
        t: 'h3',
        text: 'Calculation formulas',
      },
      {
        t: 'list',
        ordered: true,
        items: [
          'Digital journeys per day = daily passenger journeys × digital adoption (A-01).',
          'Gross advertising collections (excl. GST) = digital journeys per day × yield (A-02) × 365.',
          `GST = gross × ${pct(A.gstRate)} — charged to advertisers on top and paid to government; not revenue (A-08).`,
          `Deductions = gross × ${pct(DEDUCTION_RATE)} (agency commission ${pct(A.agencyCommission)} + ad technology ${pct(A.adTechCost)} + refunds and make-goods ${pct(A.refundsMakeGoods)}; A-05 to A-07).`,
          'Net distributable revenue = gross − deductions.',
          `Government / corporation share = net × ${pct(A.govShare)} (P-01, proposed, “up to”).`,
          `Transit share = net × ${pct(A.mpptShare)} (P-02, proposed).`,
        ],
      },
      {
        t: 'callout',
        tone: 'info',
        title: 'No double counting',
        text: 'Impressions are counted once per digital journey. Sponsored offers, festival campaigns and local promotions are sold from the same slots, so they are part of the yield, not added on top. City figures (Section 20) are subsets of state figures and are never added to them.',
      },
    ],
  },
  {
    id: 'revenue-share',
    n: 9,
    title: 'Proposed 40% government / 60% Transit revenue-sharing model',
    kicker: 'A proposed commercial term — not agreed or signed',
    blocks: [
      { t: 'diagram', kind: 'split', caption: 'From advertiser payment to the two shares (illustration on ₹100 of gross collections)' },
      {
        t: 'list',
        items: [
          'The corporation may receive up to 40% of eligible net distributable commercial revenue.',
          'Transit receives the proposed 60% share, from which it pays all its own platform, cloud, support, sales and marketing costs.',
          'The platform is proposed to be provided without a conventional upfront software licence fee, subject to final scope and agreement.',
          'Final commercial terms will be negotiated with each corporation.',
        ],
      },
      {
        t: 'table',
        caption: 'Illustration: if eligible net distributable revenue is ₹100',
        head: ['Party', 'Amount'],
        rows: [
          ['Government / transport corporation (up to 40%)', '₹40'],
          ['Transit (60%)', '₹60'],
        ],
      },
      {
        t: 'table',
        caption: 'Gross versus net basis — the same ₹100 of gross advertising collections',
        head: ['Line', 'Option A: share of net (proposed)', 'Option B: share of gross (alternative)'],
        rows: [
          ['Advertiser pays (excl. GST)', '₹100.00', '₹100.00'],
          ['GST at 18% (pass-through to government)', '₹18.00 — not shared', '₹18.00 — not shared'],
          [`Agency, ad-tech, refunds (${pct(DEDUCTION_RATE)})`, `₹${(100 * DEDUCTION_RATE).toFixed(2)} deducted first`, `₹${(100 * DEDUCTION_RATE).toFixed(2)} borne by Transit`],
          ['Net distributable', `₹${(100 * (1 - DEDUCTION_RATE)).toFixed(2)}`, '—'],
          ['Corporation receives', `₹${split(100).gov.toFixed(2)}`, `₹${splitOnGross(100).gov.toFixed(2)}`],
          ['Transit keeps (before its own costs)', `₹${split(100).mppt.toFixed(2)}`, `₹${splitOnGross(100).mppt.toFixed(2)}`],
        ],
        note: 'All figures in this report use Option A. Option B gives the corporation more and Transit less; it is shown because the basis has not been agreed. Taxes on income (each party’s own income tax) are paid by each party separately.',
      },
      {
        t: 'table',
        caption: 'Four-state year 3 shares by scenario (Option A)',
        head: ['Scenario', 'Gross', 'Net distributable', 'Government (40%)', 'Transit (60%)', 'Government under Option B'],
        rows: SCENARIOS.map((s) => {
          const c = y3(s)
          return [SCENARIO_LABEL[s], cr(c.gross), cr(c.net), cr(c.gov), cr(c.mpptRevenue), cr(splitOnGross(c.gross).gov)]
        }),
        numeric: [1, 2, 3, 4, 5],
      },
      {
        t: 'callout',
        tone: 'warn',
        title: 'Illustrative, not actual',
        text: 'None of these amounts has been earned. They depend on adoption and yield, which the pilots will measure. The earlier AP deck showed the corporation share as 30–40% of gross; this report proposes up to 40% of net and shows the gross basis as an alternative.',
      },
    ],
  },
  {
    id: 'institutions',
    n: 10,
    title: 'Educational institution partnerships',
    kicker: 'Simplifying student mobility with schools and colleges',
    blocks: [
      {
        t: 'p',
        text: 'Institutions already sit between the student and the corporation: they certify enrolment for concession passes. Transit gives them a portal to do this online, in bulk, with a record of every verification. The corporation keeps full control of eligibility rules and fares.',
      },
      {
        t: 'table',
        caption: 'How the partnership works',
        head: ['Step', 'Institution', 'Corporation', 'Transit'],
        rows: [
          ['1. Onboarding', 'Signs a data-sharing agreement; names an administrator', 'Approves the institution', 'Creates the institution account'],
          ['2. Applications', 'Uploads the student list or approves online applications', 'Sets the pass rules and fares', 'Validates documents and duplicates'],
          ['3. Verification', 'Confirms enrolment', 'Approves eligibility', 'Records who verified what and when'],
          ['4. Issue', 'Distributes cards or app passes', 'Issues the pass in its system', 'Delivers the QR or NFC credential'],
          ['5. Renewal', 'Confirms continued enrolment', 'Renews the pass', 'Sends expiry reminders'],
          ['6. Reporting', 'Sees its students’ pass status', 'Sees institution-wise reports', 'Produces the reports'],
        ],
      },
      {
        t: 'list',
        items: [
          'Existing practice: Tamil Nadu already issues school bus passes digitally through the EMIS portal — 60.08 lakh passes in 2025-26 (TN-13). Transit should integrate with such systems, not replace them.',
          'Andhra Pradesh gives free route passes to all students under 12 and to girl students up to Class X (AP-57); other students pay concession tariffs such as ₹120–270 a month for city route passes (AP-53).',
          'Telangana’s student general monthly pass is reported at ₹600 (TG-36).',
        ],
      },
    ],
  },
  {
    id: 'student-cards',
    n: 11,
    title: 'Student travel cards — QR and NFC / tap-and-pay',
    kicker: 'A dedicated card for students up to Class 12, subject to government and corporation policy',
    blocks: [
      { t: 'diagram', kind: 'studentCard', caption: 'Student travel card workflow: application → institution verification → corporation approval → card issue → boarding scan or tap → record → renewal' },
      {
        t: 'table',
        caption: 'Option A (QR) versus Option B (NFC)',
        head: ['', 'Option A: QR-based card', 'Option B: NFC / tap-and-pay card'],
        rows: [
          ['What the student carries', 'A printed or digital card with a unique, signed QR code', 'A physical contactless smart card (NCMC-compatible where possible)'],
          ['At boarding', 'Conductor or staff scans the QR', 'Student taps the card on a reader'],
          ['Verification', 'System checks eligibility, validity and route; works offline with a signed QR and syncs later', 'Reader checks the card’s entitlement; syncs with the back office'],
          ['Hardware on the bus', 'A QR-capable ticket machine or phone app for conductors', 'An NFC reader on the ticket machine or a validator at the door'],
          ['Software', 'Transit pass service, QR signing keys, conductor scan app or ETM firmware update', 'Card management system, key management, reader integration'],
          ['Integrations', 'Corporation pass system; institution portal', 'Same, plus card issuer / bank (for NCMC) and reader vendor'],
          ['Card cost', 'Low (print or phone)', 'Higher (chip card); a candidate for CSR funding'],
          ['Speed and accessibility', 'Needs a readable code; fine for most students', 'Fastest; works for students without phones'],
          ['Best fit', 'Pilot start; corporations whose machines already read QR', 'Where NFC/NCMC readers exist or are being deployed'],
        ],
      },
      {
        t: 'callout',
        tone: 'warn',
        title: 'Hardware is not assumed',
        text: 'We have not verified that APSRTC’s 15,847 Ticket Issuing Machines (AP-59) or TGSRTC’s machines can read QR codes or NFC cards. Tamil Nadu’s AFCS already accepts QR, UPI and NCMC through SBI-provided ETMs (TN-16, TN-17), and NWKRTC already sells RFID-card tickets and passes through upgraded ETMs (KA-14). Where readers are missing, a validator costs roughly ₹10,000 per bus (TG model assumption A-40) and is outside every total in this report.',
      },
      {
        t: 'table',
        caption: 'Student management features',
        head: ['Feature', 'Description'],
        rows: [
          ['Online applications', 'Students or institutions apply online with documents'],
          ['Student verification', 'Institution confirms enrolment; corporation approves'],
          ['Institution-wise registration', 'Each institution sees only its own students'],
          ['Pass renewals', 'One-step renewal for the next term'],
          ['Expiry notifications', 'App or email to the student or parent'],
          ['Digital records and verification history', 'Every approval and boarding scan is logged'],
          ['Payment tracking', 'For paid concession passes, through the corporation’s gateway'],
          ['Administrative reporting', 'Institution-wise and depot-wise reports'],
        ],
      },
      {
        t: 'list',
        items: ['Reduced queues at pass counters', 'Less paperwork for students, schools and depots', 'Easier pass management and renewals', 'Better verification and fewer duplicate passes', 'More convenient student travel', 'Better coordination between institutions and depots'],
      },
      {
        t: 'h3',
        text: 'Revenue considerations',
      },
      {
        t: 'table',
        caption: 'What counts as new revenue',
        head: ['Pass type', 'Example', 'Counted as new revenue?'],
        rows: [
          ['Existing government-funded free student passes', 'AP: students under 12, girls to Class X (AP-57); TN: all school students I–XII (TN-12)', 'No — already reimbursed by government'],
          ['Existing concession passes', 'AP city route pass ₹120–270 (AP-53); TG ₹600 (TG-36)', 'No — moving them online changes the channel, not the revenue'],
          ['New eligible paid passes', 'Students who previously paid cash fares or did not travel by bus', 'Only if verified as genuinely new'],
          ['Incremental pass revenue in this model', 'A-22', 'Set to ₹0 in all scenarios until the corporation shares a pass baseline'],
        ],
      },
    ],
  },
  {
    id: 'integration-vs-new',
    n: 12,
    title: 'Existing application integration versus building a new application',
    kicker: 'Recommendation: hybrid, decided per corporation after a technical assessment',
    blocks: [
      {
        t: 'table',
        caption: 'Existing corporation digital services found in this research',
        head: ['State', 'Corporation', 'Existing digital services', 'Evidence'],
        rows: [
          ['Andhra Pradesh', 'APSRTC', 'OPRS online reservation (111 bus stations, 3,585 services, 2,051 agents); online passes since 2015; 15,847 Ticket Issuing Machines; Unified Ticketing Solution agreement with ixigo-AbhiBus (2022)', 'AP-58, AP-59, AP-60, AP-62'],
          ['Telangana', 'TGSRTC', 'Gamyam tracking app (App Store rating 2.1); MeeSeva MeTicket for passes; UPI collections of ₹505.95 crore in 11 months', 'TG-27, TG-21, TG-19'],
          ['Karnataka', 'KSRTC, BMTC, NWKRTC, KKRTC', 'KSRTC online reservation; Namma BMTC app; BMTC UPI share 46% (Jun 2025); NWKRTC RFID-card tickets and passes', 'KA-17, KA-14'],
          ['Tamil Nadu', 'MTC, SETC, TNSTCs', 'AFCS with cards, QR, UPI, NCMC; SBI ETMs in all 8 STUs; Chennai One app with QR validation; EMIS student passes; OTRS reservations', 'TN-16, TN-17, TN-18, TN-13'],
        ],
      },
      {
        t: 'table',
        caption: 'Option A versus Option B',
        head: ['Factor', 'Option A: integrate with the existing corporation app', 'Option B: build a new dedicated Transit app'],
        rows: [
          ['User base', 'Existing users from day one', 'Starts at zero; must be built'],
          ['Reuse', 'Reuses ticketing, pass and payment systems', 'Connects to the same systems through APIs'],
          ['API integrations', 'Needs the app vendor’s cooperation (SDK or web view for ads, passes)', 'Needs corporation APIs only'],
          ['Ticketing and pass integration', 'Already inside the app', 'Must be integrated'],
          ['Payment integration', 'Existing gateway', 'Corporation gateway or a new merchant account'],
          ['Passenger migration', 'None', 'Passengers must download and register'],
          ['Duplication', 'None', 'Risk of two official apps'],
          ['Custom experience', 'Limited by the existing app', 'Full control (student card, insights, ad formats)'],
          ['Onboarding and marketing', 'Low', 'High (A-18 budgets ₹0.5 crore per state per year)'],
          ['Infrastructure and maintenance', 'Shared with the app vendor', 'Transit maintains it'],
          ['Technical dependencies', 'Vendor contracts; release cycles', 'Corporation API availability'],
        ],
      },
      {
        t: 'callout',
        tone: 'ok',
        title: 'Recommendation',
        text: 'Use a hybrid: integrate Transit’s ad, pass and student-card modules into an existing corporation app where its owner agrees and its APIs allow (likely in Tamil Nadu, given Chennai One and AFCS); offer the Transit app where no suitable app exists or the existing app cannot host the modules. Decide per corporation after the Phase 1 technical assessment — we have not yet reviewed any corporation app’s code or APIs.',
      },
    ],
  },
  {
    id: 'andhra-pradesh',
    n: 13,
    title: 'Andhra Pradesh transport statistics',
    kicker: 'APSRTC',
    blocks: [
      {
        t: 'table',
        caption: 'APSRTC key statistics',
        head: ['Metric', 'Value', 'Period', 'Source ID', 'Status'],
        rows: ['AP-01', 'AP-05', 'AP-06', 'AP-09', 'AP-18', 'AP-13', 'AP-20', 'AP-21', 'AP-23', 'AP-26', 'AP-34', 'AP-38', 'AP-42', 'AP-61', 'AP-59'].map((id) => [ev(id).claim, `${ev(id).value} ${ev(id).unit}`, ev(id).period, id, ev(id).type]),
      },
      {
        t: 'list',
        items: [
          'Financial position: cost per km (₹62.07) exceeds gross earnings per km (₹58.20) for Apr–Jun 2026, and the corporation reported a provisional loss of ₹134.89 crore for those three months (AP-20, AP-21, AP-23).',
          'Bus passes: free route passes for students under 12 and girl students up to Class X; city student passes ₹120–270 a month; 135 pass centres (AP-57, AP-53, AP-58).',
          'Commercial revenue: APSRTC already tenders advertising rights on bus stations, hoardings, ticket reverses and screens; revenue from them is not published (AP-65).',
          'Annual revenue: not published as an audited figure in the sources read. Average daily earnings of ₹1,944.83 lakh (Apr–Sep 2026) would be about ₹7,099 crore a year if held — a derived figure, not an official one.',
        ],
      },
    ],
  },
  {
    id: 'telangana',
    n: 14,
    title: 'Telangana transport statistics',
    kicker: 'TGSRTC',
    blocks: [
      {
        t: 'table',
        caption: 'TGSRTC key statistics',
        head: ['Metric', 'Value', 'Period', 'Source ID', 'Status'],
        rows: ['TG-01', 'TG-28', 'TG-03', 'TG-04', 'TG-05', 'TG-07', 'TG-08', 'TG-09', 'TG-12', 'TG-15', 'TG-19', 'TG-21', 'TG-36', 'TG-27'].map((id) => [ev(id).claim, `${ev(id).value} ${ev(id).unit}`, ev(id).period, id, ev(id).type]),
      },
      {
        t: 'list',
        items: [
          'Financial position: cost per km (₹67.86) exceeds gross earnings per km (₹60.29) for Apr–Oct 2026, with a provisional cumulative loss of ₹575.30 crore (TG-07, TG-08, TG-09).',
          'Daily km operated and bus stations: not publicly verified in the sources read.',
          'Commercial revenue: TGSRTC tenders bus-station advertising and commercial spaces; amounts are not published.',
        ],
      },
    ],
  },
  {
    id: 'karnataka',
    n: 15,
    title: 'Karnataka transport statistics',
    kicker: 'Four corporations: KSRTC, BMTC, NWKRTC, KKRTC',
    blocks: [
      {
        t: 'table',
        caption: 'Corporation by corporation',
        head: ['Corporation', 'Fleet', 'Passengers/day', 'Km/day', 'Depots / stations', 'Daily revenue', 'Period', 'Source IDs'],
        rows: [
          ['KSRTC', '8,891 vehicles', '35.56 lakh', '30.73 lakh', '85 depots / 181 stations (Nov 2024)', '₹1,515.61 lakh', 'Oct 2026', 'KA-05 to KA-10'],
          ['BMTC (Bengaluru)', '6,889 buses (2025)', '42 lakh (2025)', '12.5 lakh', 'Not publicly verified', 'Not publicly verified', '2025, secondary', 'KA-15, KA-16'],
          ['NWKRTC', '5,398 operating daily', '25.93 lakh', '16.99 lakh', '9 divisions, 56 units / 176 stations', 'Not publicly verified', 'Mar 2026', 'KA-11 to KA-13'],
          ['KKRTC', 'Not publicly verified', 'Not publicly verified', 'Not publicly verified', 'Not publicly verified', 'Not publicly verified', '—', 'KA-18'],
          ['All four (reported)', '26,125 buses', '124.79 lakh', '—', '—', '—', 'Nov 2026', 'KA-01, KA-03'],
        ],
        note: 'The model uses the reported four-corporation total (KA-01) and does not add the corporation rows, which come from different periods. KKRTC is not published separately on any page we could open.',
      },
      {
        t: 'list',
        items: [
          'Shakti scheme: about 74.40 lakh women travel free each day across the four corporations (KA-02).',
          'Financial position: the four corporations together report losses of about ₹10,200 crore (period not stated; KA-04).',
          'Digital services: Namma BMTC app; BMTC UPI share rose to 46% by June 2025 (KA-17); NWKRTC RFID-card tickets and passes (KA-14); KSRTC online reservation.',
        ],
      },
    ],
  },
  {
    id: 'tamil-nadu',
    n: 16,
    title: 'Tamil Nadu transport statistics',
    kicker: 'Eight State Transport Undertakings',
    blocks: [
      {
        t: 'table',
        caption: 'Statewide key statistics (Policy Note 2026-27)',
        head: ['Metric', 'Value', 'Period', 'Source ID', 'Status'],
        rows: ['TN-01', 'TN-02', 'TN-03', 'TN-04', 'TN-05', 'TN-06', 'TN-07', 'TN-11', 'TN-13', 'TN-14', 'TN-15', 'TN-16'].map((id) => [ev(id).claim, `${ev(id).value} ${ev(id).unit}`, ev(id).period, id, ev(id).type]),
      },
      {
        t: 'table',
        caption: 'Undertaking by undertaking (Policy Note 2026-27, Section 2.2, p. 26)',
        head: ['Undertaking', 'Buses', 'Depots', 'Passengers 1 Apr–31 Jul 2026 (lakh)', 'Derived per day (lakh, ÷122)'],
        rows: [
          ['MTC (Chennai)', '4,109', '33', '4,115.26', inr(4115.26 / 122)],
          ['SETC (long distance)', '1,080', '21', '83.78', inr(83.78 / 122)],
          ['TNSTC Villupuram', '3,443', '58', '3,884.78', inr(3884.78 / 122)],
          ['TNSTC Salem', '2,105', '32', '2,660.12', inr(2660.12 / 122)],
          ['TNSTC Coimbatore', '2,787', '44', '3,563.36', inr(3563.36 / 122)],
          ['TNSTC Kumbakonam', '3,551', '59', '5,203.73', inr(5203.73 / 122)],
          ['TNSTC Madurai', '2,381', '40', '3,448.11', inr(3448.11 / 122)],
          ['TNSTC Tirunelveli', '1,742', '30', '2,854.22', inr(2854.22 / 122)],
          ['Total', '21,198', '317', '25,813.36', inr(25813.36 / 122)],
        ],
        numeric: [1, 2, 3, 4],
        note: 'The per-day column is our derivation. The Policy Note’s own per-day figure for 2026-27 to July is 211.58 lakh (TN-03), which the model uses.',
      },
      {
        t: 'list',
        items: [
          'Financial position: daily revenue ₹47.89 crore against daily expenditure ₹70.15 crore — a daily deficit of ₹22.26 crore (TN-06).',
          'Two in three passengers travel on a concession (66:34; TN-05). Advertising on zero-fare tickets is therefore an important part of the inventory.',
          'Tamil Nadu already lists bus-body, in-bus and next-stop advertising as non-fare revenue avenues (TN-19).',
        ],
      },
    ],
  },
  {
    id: 'cost-reduction',
    n: 17,
    title: 'Operational cost reduction',
    kicker: 'Measurable efficiency, not promised savings',
    blocks: [
      {
        t: 'callout',
        tone: 'info',
        title: 'Approach',
        text: 'This section names no rupee saving. Each improvement is measured in the pilot against a baseline the corporation provides. Technology does not by itself remove posts or reduce operating expenditure; any staff time freed can be redeployed by the corporation.',
      },
      {
        t: 'table',
        caption: 'Improvements, KPIs and baselines',
        head: ['Area', 'Current process', 'Transit-enabled process', 'Expected improvement', 'KPI', 'Baseline needed'],
        rows: [
          ['Pass processing', 'Paper forms at pass counters (AP: 135 centres, AP-58)', 'Online application, institution verification', 'Fewer counter visits', 'Share of passes issued online; minutes per pass', 'Monthly passes issued by channel'],
          ['Paperwork', 'Photocopies and registers', 'Digital records', 'Less storage and handling', 'Documents per pass', 'Current document checklist'],
          ['Verification', 'Visual check of paper passes', 'QR or NFC check', 'Faster, auditable checks', 'Seconds per check; invalid passes caught', 'Sample timing study'],
          ['Counter dependence', 'Counters for renewals', 'Renewal in the app', 'Shorter queues', 'Counter transactions per day', 'Counter footfall'],
          ['Revenue reconciliation', 'Manual matching of collections', 'Transaction-level records', 'Faster month-end close', 'Days to reconcile', 'Current close timeline'],
          ['Passenger communication', 'Notices at bus stations', 'App and email alerts', 'Wider reach', 'Alerts delivered; complaint volume', 'Complaint log'],
          ['Demand visibility', 'Periodic surveys', 'Digital ticket data by stop and hour', 'Better schedule decisions', 'Trips added or moved using data', 'Current planning process'],
          ['Manual reporting', 'Spreadsheets compiled by depots', 'Dashboards', 'Less depot clerical time', 'Hours on reporting per month', 'Time study'],
          ['Advertising management', 'Separate tenders and contracts', 'Digital campaign booking and settlement', 'Transparent ad revenue', 'Monthly statement accuracy', 'Current ad income records'],
          ['Transaction records', 'Ticket machine data held by depot', 'Central digital records', 'Single source of truth', 'Share of journeys with digital records', 'ETM data availability'],
          ['Invalid or duplicate passes', 'Hard to detect', 'One pass per verified student, scan logs', 'Fewer duplicates where supported', 'Duplicates detected', 'Current audit findings'],
        ],
      },
    ],
  },
  {
    id: 'passenger-benefits',
    n: 18,
    title: 'Passenger benefits',
    kicker: 'Convenience first',
    blocks: [
      {
        t: 'callout',
        tone: 'info',
        title: 'A hassle-free journey',
        text: 'The process is designed to be simple and contact-free for the passenger: sign up with a mobile number, plan the trip, buy a ticket or pass and pay by UPI or card, then board by showing a QR code or tapping a card. No queue, no change to count, no paper to hand over, wherever the corporation’s machines and payment partners support it. Cash and counter sales remain available for passengers who prefer them.',
      },
      {
        t: 'table',
        caption: 'Benefits',
        head: ['Benefit', 'How'],
        rows: [
          ['Contactless payment', 'UPI and card payment through the corporation’s gateway; NFC cards where readers exist'],
          ['QR-based verification', 'Show a QR instead of a paper ticket or pass'],
          ['Travel information', 'Timetables and, where GPS exists, live arrivals'],
          ['Reduced queues', 'Buy and renew online'],
          ['Digital pass access', 'Pass on the phone or a card'],
          ['Easier renewals', 'One-step renewal with reminders'],
          ['Student travel cards', 'Section 11'],
          ['Notifications', 'Service changes, pass expiry'],
          ['Less handling of cash and documents', 'Where digital tickets and passes are supported'],
          ['Better information access', 'In Telugu, Kannada, Tamil, Hindi and English'],
        ],
      },
      {
        t: 'p',
        text: 'Less physical contact: digital tickets and QR or tap checks mean less handling of cash, paper tickets and documents between passengers and staff — useful during outbreaks such as COVID-19 or Nipah. Better information and demand data can help corporations plan extra trips at crowded times. Transit does not guarantee physical distancing and does not eliminate overcrowding; capacity remains a fleet and scheduling decision.',
      },
    ],
  },
  {
    id: 'crowd-management',
    n: 19,
    title: 'Crowd management',
    kicker: 'What the data can and cannot show',
    blocks: [
      { t: 'diagram', kind: 'crowd', caption: 'Crowd insight levels: each level needs more data and integration' },
      {
        t: 'table',
        caption: 'Capabilities and what each requires',
        head: ['Capability', 'Example', 'Requires'],
        rows: [
          ['Identify high-demand locations', 'The busiest boarding stops in a city', 'Ticket integration (stop on each ticket)'],
          ['Analyse peak hours', 'Demand at 8–10 am vs midday', 'Ticket integration'],
          ['Understand passenger patterns', 'Weekday vs weekend, student vs commuter', 'Ticket and pass integration; consent'],
          ['Identify crowded stations', 'Bus stations with long waits', 'Ticket integration + GPS'],
          ['Support route planning', 'Add a trip on a route full every morning', 'Existing corporation data + ticket data'],
          ['Passenger communication', 'Alert: next bus is full, another in 10 minutes', 'Real-time feeds + GPS + load data'],
          ['Resource allocation', 'More conductors at a terminus during a festival', 'Existing corporation data'],
          ['Live bus occupancy', 'How full is this bus now', 'Additional hardware (counters or validators on every door) + real-time feeds'],
        ],
      },
      {
        t: 'callout',
        tone: 'warn',
        title: 'Limits',
        text: 'The application does not independently know the live occupancy of any bus. Passengers paying cash, and free journeys not recorded digitally, are invisible to the app. Estimates improve as the digital share grows.',
      },
    ],
  },
  {
    id: 'city-projections',
    n: 20,
    title: 'City-wise advertising revenue projections',
    kicker: 'Year 3 (30% digital adoption), three yield scenarios',
    blocks: [
      {
        t: 'p',
        text: `Only cities with a published ridership figure get a projection. For the others we show Census 2011 population for context and no revenue number. Ready reckoner for any city once its ridership is confirmed: each 1 lakh daily journeys at 30% adoption yields gross collections of ${cr(perLakhGross('conservative'))} / ${cr(perLakhGross('base'))} / ${cr(perLakhGross('optimistic'))} a year (conservative / base / optimistic).`,
      },
      {
        t: 'table',
        caption: 'City projections (gross in ₹ crore a year; shares at base case)',
        head: ['State', 'City', 'Population (Census 2011)', 'Ridership used', 'Addressable inventory (year 3)', 'Gross: cons. / base / opt.', 'Govt share (base)', 'Transit share (base)', 'Evidence'],
        rows: cityRows(),
        note: 'Formula: ridership × 30% (A-01, year 3) × yield (A-02) × 365. Net = gross × 80%; government 40% and Transit 60% of net. Coimbatore and Madurai figures cover the whole corporation region, not the city alone. City figures are part of their state totals and must not be added to them.',
      },
      {
        t: 'table',
        caption: 'Advertiser categories and inventory notes',
        head: ['City', 'Likely advertiser categories'],
        rows: CITIES.map((c) => [c.name, c.advertisers]),
      },
      {
        t: 'p',
        text: 'Assumed fill rate and pricing are embedded in the yield (Section 8): conservative ≈ 67% fill at ₹150 CPM; base ≈ 80% at ₹250; optimistic ≈ 100% at ₹400.',
      },
    ],
  },
  {
    id: 'four-state-projections',
    n: 21,
    title: 'Overall four-state revenue projections',
    kicker: 'Years 1–3 after statewide go-live, all revenue streams',
    blocks: [
      {
        t: 'callout',
        tone: 'warn',
        title: 'Projections, not actual revenue',
        text: 'Years are counted from each state’s statewide go-live after a successful pilot, not calendar years. The consolidated figure assumes all four states proceed — an opportunity size, not a timeline.',
      },
      {
        t: 'table',
        caption: 'Revenue streams and how each is treated',
        head: ['Stream', 'Market assumption', 'Formula', 'Conservative / Base / Optimistic'],
        rows: [
          ['1. Advertising', 'A-01, A-02', 'Journeys × adoption × yield × 365', 'Modelled (tables below)'],
          ['2. Student passes', 'A-22: no verified baseline of new paid passes', 'New paid passes × pass price × 12', '₹0 / ₹0 / ₹0'],
          ['3. Other eligible pass transactions', 'A-23: online sales of existing passes are not new revenue', '—', '₹0 / ₹0 / ₹0'],
          ['4. Sponsored campaigns', 'Sold from the same ad slots', 'Inside stream 1', 'Included in stream 1 — not added'],
          ['5. Commercial partnerships', 'A-24: none secured', '—', '₹0 / ₹0 / ₹0'],
          ['6. Other verifiable opportunities', 'None verified (e.g. travel referrals)', '—', '₹0 / ₹0 / ₹0'],
        ],
      },
      stateStreamTable('AP'),
      stateStreamTable('TG'),
      stateStreamTable('KA'),
      stateStreamTable('TN'),
      {
        t: 'table',
        caption: 'Consolidated four-state opportunity',
        head: ['Year', 'Scenario', 'Gross collections', 'GST collected (pass-through)', 'Net distributable', 'Government (40%)', 'Transit (60%)'],
        rows: [1, 2, 3].flatMap((y) =>
          SCENARIOS.map((s) => {
            const c = consolidated(y, s)
            return [`Year ${y}`, SCENARIO_LABEL[s], cr(c.gross), cr(c.gross * A.gstRate), cr(c.net), cr(c.gov), cr(c.mpptRevenue)]
          }),
        ),
        numeric: [2, 3, 4, 5, 6],
      },
      {
        t: 'bars',
        title: 'Year 3 gross collections by state (₹ crore a year)',
        unit: '₹ Cr',
        series: ['Conservative', 'Base', 'Optimistic'],
        items: STATE_KEYS.map((k) => ({ label: STATES[k].name, values: SCENARIOS.map((s) => grossCr(STATES[k].journeysLakh, 3, s)) })),
      },
      {
        t: 'callout',
        tone: 'warn',
        title: 'Year-1 target: the year-3 revenue level',
        text: `As requested, the revenue-scale target for year 1 is ${cr(yearThreeInYearOne().target)}, the planning-case year-3 gross (30% of ${TOTAL_JOURNEYS_LAKH.toFixed(2)} lakh daily journeys digital, at ₹${A.yieldPerJourney.base.toFixed(2)} each). It is an ambitious target, not guaranteed revenue. It needs about ${yearThreeInYearOne().digitalNeededLakh.toFixed(0)} lakh digital journeys a day from the first day in all four states, with no ramp-up period, and a yield that is still unproven. The planning case, which ramps adoption 10% / 20% / 30%, is the prudent view and gives ${cr(consolidated(1, 'base').gross)} in year 1. Pilots must run first, so calendar-year revenue will be lower.`,
      },
      {
        t: 'table',
        caption: 'Revised trajectory: planning case versus year-1 target (base yield, gross collections excl. GST)',
        head: ['Year', 'Planning case: adoption', 'Planning case: gross', 'Year-1 target: adoption', 'Year-1 target: gross', 'Year-1 target: government (40% of net)', 'Year-1 target: Transit (60% of net)'],
        rows: [1, 2, 3].map((y) => {
          const a = accelConsolidated(y, 'base')
          return [`Year ${y}`, pct(A.adoption[y - 1]), cr(consolidated(y, 'base').gross), pct(accelDigitalTotal(y) / TOTAL_JOURNEYS_LAKH, 1), cr(a.gross), cr(a.gov), cr(a.mpptRevenue)]
        }),
        numeric: [1, 2, 3, 4, 5, 6],
        note: 'Same basis as the planning case: year 1 is the first 12 months after statewide go-live. The year-1 target holds 30% adoption from go-live, then 35% and 40%. Yield, deductions, shares and costs are unchanged. Workbook sheet: Accelerated Rollout',
      },
      {
        t: 'p',
        text: `Check against the AP deck: Andhra Pradesh year 3 gross is ${cr(apY3('conservative'))} / ${cr(apY3('base'))} / ${cr(apY3('optimistic'))}, the same figures as the AP presentation (slide 6).`,
      },
    ],
  },
  {
    id: 'profitability',
    n: 22,
    title: 'Transit profitability and operating expenses',
    kicker: 'Revenue is not profit',
    blocks: [
      {
        t: 'table',
        caption: 'Transit operating expense assumptions',
        head: ['Cost', 'Assumption', 'Basis'],
        rows: [
          ['Engineering (core platform, shared)', cr(A.coreEngineeringCr), 'A-14'],
          ['Operations, maintenance, security, compliance (shared)', cr(A.sharedOpsCr), 'A-15'],
          ['Integration and account team', `${cr(A.stateIntegrationCr)} per state`, 'A-16'],
          ['Customer support', `${cr(A.stateSupportCr)} per state`, 'A-17'],
          ['Marketing', `${cr(A.stateMarketingCr)} per state`, 'A-18'],
          ['Sales (advertiser)', `${cr(A.stateSalesCr)} per state`, 'A-19'],
          ['Cloud infrastructure, maps, OTP', `₹${A.cloudPerMauMonth.toFixed(2)} per monthly active user per month`, 'A-09 to A-11'],
          ['Email e-tickets', `₹${A.emailPerJourney} per digital journey`, 'A-12'],
          ['Payment gateway / collection charges', `${pct(A.gatewayOnBillings)} of gross billings`, 'A-13'],
          ['Taxes', `${pct(A.taxRate, 2)} of positive operating profit`, 'A-20'],
          ['One-time platform build and two pilots', cr(A.upfrontCr), 'A-21 (year 0)'],
        ],
      },
      {
        t: 'table',
        caption: 'Consolidated Transit P&L (four states)',
        head: ['Year', 'Scenario', 'Transit revenue (60%)', 'Operating expenses', 'Operating profit / loss', 'Tax', 'Profit after tax'],
        rows: [1, 2, 3].flatMap((y) =>
          SCENARIOS.map((s) => {
            const c = consolidated(y, s)
            return [`Year ${y}`, SCENARIO_LABEL[s], cr(c.mpptRevenue), cr(c.opex), cr(c.operatingProfit), cr(c.tax), cr(c.profitAfterTax)]
          }),
        ),
        numeric: [2, 3, 4, 5, 6],
        note: 'Tax is computed state by state on positive profit only; a loss in one state is not offset against another, so consolidated tax can be positive even when the total is a loss.',
      },
      {
        t: 'table',
        caption: 'State-level P&L, year 3, base case',
        head: ['State', 'Gross', 'Net', 'Government', 'Transit revenue', 'Transit opex', 'Transit operating profit'],
        rows: statePnlRows(3, 'base'),
        numeric: [1, 2, 3, 4, 5, 6],
      },
      {
        t: 'table',
        caption: 'State-level P&L, year 1, conservative case',
        head: ['State', 'Gross', 'Net', 'Government', 'Transit revenue', 'Transit opex', 'Transit operating profit'],
        rows: statePnlRows(1, 'conservative'),
        numeric: [1, 2, 3, 4, 5, 6],
      },
      {
        t: 'table',
        caption: 'Break-even and payback',
        head: ['Measure', 'Value'],
        rows: [
          ['Break-even yield per digital journey, year 1 (10% adoption)', `₹${breakEvenYield(1).toFixed(3)}`],
          ['Break-even yield, year 2 (20% adoption)', `₹${breakEvenYield(2).toFixed(3)}`],
          ['Break-even yield, year 3 (30% adoption)', `₹${breakEvenYield(3).toFixed(3)}`],
          ...SCENARIOS.map((s) => [`Cumulative cash after year 3 incl. ₹${A.upfrontCr.toFixed(2)} Cr upfront — ${SCENARIO_LABEL[s]}`, cr(cumulativeCash(s)[3])]),
        ],
        note: 'The conservative case does not recover the upfront investment within three years; the base case does so in year 1.',
      },
      {
        t: 'table',
        caption: 'Sensitivity: consolidated year-3 Transit operating profit (₹ crore) by adoption and yield',
        head: ['Adoption \\ Yield', ...SENS_YIELD.map((y) => `₹${y.toFixed(2)}`)],
        rows: sensitivity().map((r, i) => [pct(SENS_ADOPTION[i]), ...r.map((v) => inr(v))]),
        numeric: [1, 2, 3, 4],
        note: 'Negative values are losses. At ₹0.10 per journey Transit loses money at every adoption level.',
      },
      {
        t: 'details',
        summary: 'Operating expense breakdown, Andhra Pradesh, year 3, base case',
        blocks: [
          {
            t: 'table',
            head: ['Line', '₹ crore / year'],
            rows: (() => {
              const o = opexCr(STATES.AP.journeysLakh, 3, 'base')
              return [
                ['Cloud, maps, OTP', inr(o.cloud)],
                ['Email e-tickets', inr(o.email)],
                ['Gateway / collection', inr(o.gateway)],
                ['State team (integration, support, marketing, sales)', inr(o.stateFixed)],
                ['Share of shared costs (¼ of engineering and operations)', inr(o.sharedAllocated)],
                ['Total', inr(o.total)],
              ]
            })(),
            numeric: [1],
          },
        ],
      },
    ],
  },
  {
    id: 'scalability',
    n: 23,
    title: 'Scalability',
    kicker: 'One platform, many corporations',
    blocks: [
      { t: 'diagram', kind: 'scale', caption: 'Scalability architecture: one shared core with per-corporation configuration and integration adapters' },
      {
        t: 'table',
        caption: 'What is configured per corporation',
        head: ['Dimension', 'How Transit handles it'],
        rows: [
          ['State-specific configuration', 'Each corporation is a separate tenant with its own data, branding and settings'],
          ['Corporation policies', 'Concession rules (Stree Shakti, Mahalakshmi, Shakti, Tamil Nadu free travel) as configurable rule sets'],
          ['Languages', 'Telugu, Kannada, Tamil, Hindi, English'],
          ['Fare structures', 'Read from the corporation’s system; Transit never computes fares independently'],
          ['Student pass policies', 'Free, concession and paid pass types per corporation'],
          ['Existing app integration', 'SDK or API modules for corporation apps (Section 12)'],
          ['Dashboards', 'Per depot, region, corporation and state'],
          ['City-wise advertising', 'Inventory sold per city, route and stop'],
          ['Institution partnerships', 'Per-institution accounts within the corporation’s tenant'],
          ['Shared architecture', 'Common identity, ticket wallet, ad engine and analytics'],
          ['State-level reporting', 'Aggregates across corporations for the transport department'],
          ['Centralised management', 'One operations team, security monitoring and release process'],
        ],
      },
      {
        t: 'p',
        text: 'Corporations differ: Tamil Nadu runs eight undertakings with an AFCS and NCMC already in place, Karnataka four corporations with different apps, while APSRTC and TGSRTC are single corporations. Integration adapters absorb these differences; we do not assume any two corporations’ systems are identical.',
      },
    ],
  },
  {
    id: 'csr',
    n: 24,
    title: 'CSR funding opportunities',
    kicker: 'An opportunity, not guaranteed funding',
    blocks: [
      {
        t: 'list',
        items: [
          'Who must spend: companies with net worth of ₹500 crore or more, turnover of ₹1,000 crore or more, or net profit of ₹5 crore or more must spend at least 2% of their average net profit of the three preceding years on CSR (Companies Act 2013, s.135; CSR-01, CSR-02).',
          'What counts: Schedule VII areas include promoting education, gender equality and empowering women, environmental sustainability, technology incubators, rural development and slum area development (CSR-03).',
          'What does not count: activities in the company’s normal course of business and activities that benefit only its employees (CSR-04).',
        ],
      },
      {
        t: 'table',
        caption: 'Components that could be proposed for CSR support',
        head: ['Component', 'Possible Schedule VII area', 'Measurable outcome'],
        rows: [
          ['Student travel cards for eligible students (cards, readers)', 'Promoting education', 'Students with active cards; attendance-linked travel'],
          ['Women’s mobility and safety features', 'Gender equality and empowering women', 'Verified journeys by women; safety alerts used'],
          ['Digital literacy drives for passengers', 'Promoting education', 'People trained; digital adoption at pilot depots'],
          ['Accessibility features (large text, voice, Telugu/Tamil/Kannada audio)', 'Promoting education / reducing inequality', 'Users of accessibility features'],
          ['Pilot digital infrastructure in rural depots', 'Rural development', 'Rural digital ticket share'],
          ['Electric or low-emission transport data tools', 'Environmental sustainability', 'Trips shifted to public transport (survey)'],
        ],
      },
      {
        t: 'callout',
        tone: 'warn',
        title: 'Eligibility is not automatic',
        text: 'Transit is a commercial company. Advertising, platform licences and anything earning Transit revenue cannot be CSR. A CSR-funded component must be implemented by an eligible implementing agency (for example a registered trust, society or Section 8 company, as the CSR Rules require) or by the donor company itself, under a project design agreed with the donor and the corporation. The 2021 amendments to the CSR Rules (agency registration, impact assessment, unspent amounts) were not verified from the primary text for this report. Legal counsel must confirm eligibility before any approach to a donor.',
      },
      {
        t: 'list',
        items: [
          'Why companies may support it: visible public-good outcomes in education and women’s mobility, measurable reporting, and alignment with state priorities.',
          'Pilot funding: CSR could fund the student-card component of the Visakhapatnam and Hyderabad pilots; Transit funds the platform (A-21).',
          'Transparency: a separate project account, quarterly outcome reports, independent verification of card distribution, and public reporting to the corporation.',
        ],
      },
    ],
  },
  {
    id: 'pilot-visakhapatnam',
    n: 25,
    title: 'Visakhapatnam pilot proposal (APSRTC)',
    kicker: 'Proposed pilot — not approved or operational',
    blocks: [
      {
        t: 'list',
        items: [
          'Why Visakhapatnam: the largest city in Andhra Pradesh by Census 2011 city population (17.28 lakh, AP-75), with a reported 4.50 lakh APSRTC passengers a day in the district on 720 buses (AP-67), a dense city network, large colleges and a strong local advertiser base. The same report describes overcrowding, which makes demand data valuable.',
          'Passenger application rollout on selected city routes from one or two depots chosen with APSRTC.',
          'QR verification where APSRTC’s machines can scan QR (to be tested in Phase 2); conductor phone app as fallback.',
          'Student travel cards with two or three partner schools and colleges, starting with QR cards.',
          'Contactless payment through APSRTC’s existing gateway and UPI.',
          'Advertising trials with local businesses near pilot stops and one or two city-wide campaigns.',
          'Depot dashboard for the pilot depots; weekly review with APSRTC.',
        ],
      },
      {
        t: 'table',
        caption: 'Proposed pilot KPIs (targets are proposed assumptions, to be agreed with APSRTC)',
        head: ['KPI', 'Measure', 'Proposed target'],
        rows: [
          ['Passenger adoption', 'Share of pilot-route journeys with an Transit digital ticket or pass', '≥ 10% by the end of the launch period'],
          ['Student cards', 'Cards issued and used at least weekly', 'To be set with partner institutions'],
          ['Advertising yield', 'Ad revenue per digital journey (A-02 test)', 'Measure; ≥ ₹0.25 supports the conservative case'],
          ['Reliability', 'App and API availability', '≥ 99.5%'],
          ['Verification speed', 'Seconds per QR check', 'Measure against today’s baseline'],
          ['Feedback', 'Passenger and conductor survey score', 'Measure'],
        ],
      },
      {
        t: 'p',
        text: 'Number of buses, routes and depots: to be fixed with APSRTC in Phase 1. We do not assume any figure.',
      },
    ],
  },
  {
    id: 'pilot-hyderabad',
    n: 26,
    title: 'Hyderabad pilot proposal (TGSRTC)',
    kicker: 'Proposed pilot — not approved or operational',
    blocks: [
      {
        t: 'list',
        items: [
          'Why Hyderabad: about 25 lakh TGSRTC passengers a day in Greater Hyderabad (reported, TG-04), the largest single-city base in this report after Bengaluru and Chennai, a national-brand advertiser market, and existing digital habits (₹505.95 crore of UPI collections in 11 months, TG-19).',
          'Passenger adoption: integrate with TGSRTC’s existing channels (Gamyam, MeeSeva MeTicket) where possible, rather than a competing app (Section 12).',
          'Advertising opportunities: city-wide campaigns plus stop-level offers on selected corridors.',
          'Pass integration: digital renewal of existing city passes (e.g. City Ordinary ₹1,400 a month, TG-21) without changing fares.',
          'Student partnerships with colleges on pilot corridors.',
          'Dashboards for the pilot depots and TGSRTC head office.',
          'Operational insights: busiest stops and peak hours on pilot corridors from digital ticket data.',
          'Revenue monitoring: monthly statement of gross, deductions, net and the 40% / 60% shares.',
        ],
      },
      {
        t: 'table',
        caption: 'Proposed pilot KPIs (targets are proposed assumptions, to be agreed with TGSRTC)',
        head: ['KPI', 'Measure', 'Proposed target'],
        rows: [
          ['Passenger adoption', 'Share of pilot-corridor journeys with an Transit digital ticket or pass screen', '≥ 10% by the end of the launch period'],
          ['Pass renewals online', 'Share of pilot-depot pass renewals done digitally', 'Measure against baseline'],
          ['Advertising yield', 'Ad revenue per digital journey', 'Measure; ≥ ₹0.25 supports the conservative case'],
          ['Reliability', 'App and API availability', '≥ 99.5%'],
          ['Settlement accuracy', 'Monthly statement reconciled without disputes', '100%'],
        ],
      },
      {
        t: 'p',
        text: 'Corridors, depots and bus numbers: to be fixed with TGSRTC in Phase 1. We do not assume any figure.',
      },
    ],
  },
  {
    id: 'roadmap',
    n: 27,
    title: 'Implementation roadmap',
    kicker: 'Five phases; durations are proposed assumptions',
    blocks: [
      { t: 'diagram', kind: 'roadmap', caption: 'Pilot implementation roadmap' },
      {
        t: 'table',
        caption: 'Phases, activities and exit criteria',
        head: ['Phase', 'Proposed duration', 'Activities', 'Exit criteria / KPIs'],
        rows: [
          ['1. Discovery', '4–6 weeks', 'Corporation requirements; technical assessment; existing app assessment; data availability; integration feasibility; pilot scope (depots, routes, institutions)', 'Signed pilot scope; data-sharing agreement; API access confirmed'],
          ['2. Development and integration', '8–10 weeks', 'Platform configuration; API integration; dashboards; QR/NFC validation feasibility; payment integration; security audit', 'Integration tests pass; security audit cleared; validation method chosen'],
          ['3. Controlled launch', '60–90 days', 'Limited deployment; passenger onboarding; institution onboarding; advertising trials; monitoring', 'Adoption, yield and reliability KPIs tracked weekly'],
          ['4. Evaluation', '4 weeks', 'Adoption; transactions; pass usage; ad performance; operational efficiency; reliability; user feedback', 'Evaluation report with measured yield and adoption'],
          ['5. Expansion', 'From month 7–9', 'Results presentation; corporation feedback; expansion plan', 'Corporation decision to scale or stop'],
        ],
        note: 'Durations, targets and scope are proposals to be agreed with each corporation.',
      },
    ],
  },
  {
    id: 'government-support',
    n: 28,
    title: 'Government support requested',
    kicker: 'What we ask for — none of it is granted yet',
    blocks: [
      {
        t: 'list',
        ordered: true,
        items: [
          'Permission to conduct a structured pilot in Visakhapatnam (APSRTC) and Hyderabad (TGSRTC).',
          'Coordination with each corporation’s IT department.',
          'Access to relevant non-sensitive operational data (timetables, stop lists, aggregated ticket and pass data).',
          'Technical integration discussions with ticketing, pass and payment system owners.',
          'Identification of pilot depots or locations.',
          'Cooperation with educational institutions for student cards.',
          'Permission for controlled advertising trials under an agreed content policy.',
          'Payment and validation integration support (QR / NFC testing on existing machines).',
          'A nominated point of contact in each corporation.',
          'Permission to evaluate the pilot and present measurable results.',
        ],
      },
      {
        t: 'callout',
        tone: 'info',
        title: 'Scope',
        text: 'The final scope of each pilot will be decided with the transport corporation. We do not imply that any of these permissions has been granted.',
      },
    ],
  },
  {
    id: 'proposition',
    n: 29,
    title: 'Final business proposition',
    kicker: 'Our request',
    blocks: [
      {
        t: 'list',
        items: [
          'Transit is a digital passenger and commercial revenue-enablement platform for state transport corporations.',
          'It can improve passenger convenience through digital tickets, passes and student travel cards.',
          `It can create additional advertising and commercial revenue: ${cr(y3('conservative').gross)} to ${cr(y3('optimistic').gross)} gross a year across four states in year 3 (projection).`,
          'It can simplify student pass management with institutions.',
          'It can provide management dashboards and better reporting.',
          `The proposed government share is up to 40% of eligible net distributable commercial revenue — ${cr(y3('conservative').gov)} to ${cr(y3('optimistic').gov)} a year across four states in year 3 (projection).`,
          'Transit’s proposed share is 60%, from which Transit bears all platform costs; no upfront licence fee is proposed.',
          'We will integrate with existing applications or build a new one, depending on each corporation’s technical requirements.',
          'CSR funding may support eligible public-impact components such as student travel cards, subject to legal confirmation.',
          'We request pilot opportunities in Visakhapatnam and Hyderabad.',
        ],
      },
      {
        t: 'callout',
        tone: 'ok',
        title: 'Formal request',
        text: 'We respectfully request the opportunity to demonstrate measurable results through controlled pilot projects with APSRTC in Visakhapatnam and TGSRTC in Hyderabad, on the scope, safeguards and evaluation criteria set out in this report and as finally agreed with each corporation.',
      },
    ],
  },
  {
    id: 'sources',
    n: 30,
    title: 'Sources, references, assumptions and methodology',
    kicker: 'Everything a reviewer needs to check the numbers',
    blocks: [
      {
        t: 'h3',
        text: 'Methodology',
      },
      {
        t: 'list',
        items: [
          'Research: primary government sources first (APSRTC At a Glance, TGSRTC website, KSRTC and NWKRTC websites, Tamil Nadu Policy Note 2026-27, PRS budget analysis), then attributed news reports. Original documents were opened and read; the APSRTC At a Glance PDF is a scan read visually.',
          'Classification: Official and verified · Audited (none available) · Provisional · Secondary source · Estimate · Assumption · Proposed commercial term.',
          'Reporting periods differ by state (Apr–Sep 2026 to Nov 2026); each figure carries its own period and none is rescaled to another period.',
          'Model: one TypeScript model (src/report/model.ts) produces every projection; the Excel workbook rebuilds the same formulas and a script checks both give the same results.',
          'Gaps are stated as “Not publicly verified” and never filled with estimates.',
        ],
      },
      {
        t: 'table',
        caption: 'Assumptions and proposed commercial terms',
        head: ['ID', 'Assumption', 'Value', 'Unit', 'Basis'],
        rows: ASSUMPTIONS.map((a) => [
          a.id,
          a.name,
          Array.isArray(a.value) ? a.value.map((v) => pct(v)).join(' / ') : typeof a.value === 'object' ? SCENARIOS.map((s) => `₹${(a.value as Record<ScenarioKey, number>)[s].toFixed(2)}`).join(' / ') : String(a.value),
          a.unit,
          a.basis,
        ]),
      },
      {
        t: 'table',
        caption: 'Evidence register (sources with links)',
        head: ['ID', 'Claim', 'Value', 'Period', 'Source', 'Type'],
        rows: EVIDENCE.map((e) => [e.id, e.claim, `${e.value} ${e.unit}`.trim(), e.period, `${e.source} — ${e.url}`, e.type]),
      },
    ],
  },
]

/** Used by the table of contents and the consistency audit. */
export const SECTION_TITLES = SECTIONS.map((s) => `${s.n}. ${s.title}`)
export { val }
