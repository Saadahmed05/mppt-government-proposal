/**
 * Transit four-state financial model. Single source of every projected number in
 * the web report, PDF, Markdown report and Excel workbook (the workbook
 * rebuilds these formulas and scripts/report/verify-xlsx.py checks they match).
 *
 * Units: journeys in lakh per day; money in ₹ crore per year unless stated.
 * Nothing here is actual revenue. All projections are illustrative.
 */

export type ScenarioKey = 'conservative' | 'base' | 'optimistic'
export type StateKey = 'AP' | 'TG' | 'KA' | 'TN'

export const SCENARIOS: ScenarioKey[] = ['conservative', 'base', 'optimistic']
export const SCENARIO_LABEL: Record<ScenarioKey, string> = { conservative: 'Conservative', base: 'Base', optimistic: 'Optimistic' }
export const YEARS = [1, 2, 3] as const

export interface Assumption {
  id: string
  name: string
  value: number | Record<ScenarioKey, number> | number[]
  unit: string
  basis: string
  kind: 'Assumption' | 'Proposed commercial term'
}

// ── Observed inputs (see evidence.ts) ──
export const STATES: Record<StateKey, { name: string; corp: string; journeysLakh: number; evidence: string; period: string }> = {
  AP: { name: 'Andhra Pradesh', corp: 'APSRTC', journeysLakh: 44.66, evidence: 'AP-09', period: 'Apr–Sep 2026' },
  TG: { name: 'Telangana', corp: 'TGSRTC', journeysLakh: 61.14, evidence: 'TG-03', period: 'Apr–Oct 2026' },
  KA: { name: 'Karnataka', corp: 'KSRTC, BMTC, NWKRTC, KKRTC', journeysLakh: 124.79, evidence: 'KA-01', period: 'Nov 2026 (reported)' },
  TN: { name: 'Tamil Nadu', corp: 'MTC, SETC, six TNSTCs', journeysLakh: 211.58, evidence: 'TN-03', period: 'Apr–Jul 2026' },
}
export const STATE_KEYS: StateKey[] = ['AP', 'TG', 'KA', 'TN']

// ── Assumptions (editable in the workbook's Assumptions sheet) ──
export const A = {
  adoption: [0.1, 0.2, 0.3], // A-01 share of daily journeys made with an Transit digital ticket or pass screen, years 1–3
  yieldPerJourney: { conservative: 0.25, base: 0.5, optimistic: 1.0 } as Record<ScenarioKey, number>, // A-02 ₹ ad revenue per digital journey
  adSlotsPerJourney: 2.5, // A-03 ad slots shown per digital journey (booking, ride, inspection)
  daysPerYear: 365, // A-04
  agencyCommission: 0.15, // A-05 share of gross collections
  adTechCost: 0.03, // A-06
  refundsMakeGoods: 0.02, // A-07
  gstRate: 0.18, // A-08 charged on top, pass-through (TAX-01)
  govShare: 0.4, // P-01 proposed: up to 40% of net distributable revenue
  mpptShare: 0.6, // P-02 proposed
  tripsPerRider: 2, // A-09
  dauToMau: 0.45, // A-10
  cloudPerMauMonth: 1.9, // A-11 ₹ per monthly active user per month (cloud 1.5 + maps 0.3 + OTP 0.1)
  emailPerJourney: 0.0088, // A-12 ₹ per e-ticket email
  gatewayOnBillings: 0.01, // A-13 collection and payment-gateway charges on advertiser billings
  coreEngineeringCr: 3.0, // A-14 shared, ₹ Cr/yr
  sharedOpsCr: 1.5, // A-15 shared O&M, security, compliance, audits
  stateIntegrationCr: 0.6, // A-16 per state
  stateSupportCr: 0.3, // A-17 per state
  stateMarketingCr: 0.5, // A-18 per state
  stateSalesCr: 0.3, // A-19 per state (in-house advertiser sales)
  taxRate: 0.25168, // A-20 (TAX-02)
  upfrontCr: 2.5, // A-21 one-time platform build (₹1.5 Cr) + two pilots (₹0.5 Cr each)
  incrementalPaidPasses: 0, // A-22 per state per month: no verified baseline, so ₹0 in every scenario
  otherPassRevenueCr: 0, // A-23 moving existing pass sales online is not new revenue
  partnershipsCr: 0, // A-24 none secured; sponsored campaigns sit inside the ad yield
}

export const DEDUCTION_RATE = A.agencyCommission + A.adTechCost + A.refundsMakeGoods

export const ASSUMPTIONS: Assumption[] = [
  { id: 'A-01', name: 'Digital adoption: share of daily journeys made with an Transit digital ticket, pass or ticket screen (years 1, 2, 3 after statewide go-live)', value: A.adoption, unit: 'share', basis: 'No corporation app-usage data covers this. Year 3 = 30%, the target used in the AP and TG decks. Tamil Nadu already reports 10–31% digital transactions (TN-16).', kind: 'Assumption' },
  { id: 'A-02', name: 'Advertising revenue per digital journey (yield)', value: A.yieldPerJourney, unit: '₹ per digital journey', basis: 'The 25 paise / 50 paise / ₹1 tiers used in the AP and TG decks. Equivalent to ₹100 / ₹200 / ₹400 per 1,000 ad slots at 2.5 slots per journey (compare AP-74: ₹120–180 general mobile display, ₹200–400 premium). To be measured in the pilots.', kind: 'Assumption' },
  { id: 'A-03', name: 'Ad slots shown per digital journey', value: A.adSlotsPerJourney, unit: 'slots', basis: 'Booking, ride and inspection screens (AP deck).', kind: 'Assumption' },
  { id: 'A-04', name: 'Days per year', value: A.daysPerYear, unit: 'days', basis: 'Daily averages held for a full year.', kind: 'Assumption' },
  { id: 'A-05', name: 'Agency / sales commission', value: A.agencyCommission, unit: 'share of gross', basis: 'Customary agency commission.', kind: 'Assumption' },
  { id: 'A-06', name: 'Ad-serving technology, verification and fraud filtering', value: A.adTechCost, unit: 'share of gross', basis: 'Ad-server and verification fees.', kind: 'Assumption' },
  { id: 'A-07', name: 'Refunds, make-goods and bad debt', value: A.refundsMakeGoods, unit: 'share of gross', basis: 'Allowance for under-delivered campaigns.', kind: 'Assumption' },
  { id: 'A-08', name: 'GST on advertising (charged on top; pass-through)', value: A.gstRate, unit: 'rate', basis: 'TAX-01. Collected from advertisers and paid to government; never counted as revenue.', kind: 'Assumption' },
  { id: 'P-01', name: 'Government / corporation share of net distributable commercial revenue', value: A.govShare, unit: 'share (up to)', basis: 'Proposed commercial term; not agreed or signed.', kind: 'Proposed commercial term' },
  { id: 'P-02', name: 'Transit share of net distributable commercial revenue', value: A.mpptShare, unit: 'share', basis: 'Proposed commercial term; not agreed or signed.', kind: 'Proposed commercial term' },
  { id: 'A-09', name: 'Journeys per rider per day', value: A.tripsPerRider, unit: 'journeys', basis: 'Outbound and return (TG model A-03).', kind: 'Assumption' },
  { id: 'A-10', name: 'Daily ÷ monthly active users', value: A.dauToMau, unit: 'ratio', basis: 'Commuter apps are used on most working days (TG model A-13).', kind: 'Assumption' },
  { id: 'A-11', name: 'Cloud, maps and OTP cost per monthly active user', value: A.cloudPerMauMonth, unit: '₹ per MAU per month', basis: 'Cloud ₹1.50 + maps ₹0.30 + SMS OTP ₹0.10 (TG model A-28 to A-30).', kind: 'Assumption' },
  { id: 'A-12', name: 'Email e-ticket cost per digital journey', value: A.emailPerJourney, unit: '₹ per journey', basis: 'Market email pricing used in the AP deck (₹0.0088 per email).', kind: 'Assumption' },
  { id: 'A-13', name: 'Collection and payment-gateway charges on advertiser billings', value: A.gatewayOnBillings, unit: 'share of gross', basis: 'Most advertisers pay by bank transfer; cards ~1–2%.', kind: 'Assumption' },
  { id: 'A-14', name: 'Core platform engineering team (shared by all states)', value: A.coreEngineeringCr, unit: '₹ crore per year', basis: 'About 15 engineers, product and design staff.', kind: 'Assumption' },
  { id: 'A-15', name: 'Shared operations, maintenance, security, compliance and audits', value: A.sharedOpsCr, unit: '₹ crore per year', basis: 'Includes CERT-In / DPDP compliance work and third-party audits.', kind: 'Assumption' },
  { id: 'A-16', name: 'Per-state integration and account management team', value: A.stateIntegrationCr, unit: '₹ crore per state per year', basis: 'TG model A-32.', kind: 'Assumption' },
  { id: 'A-17', name: 'Per-state passenger customer support', value: A.stateSupportCr, unit: '₹ crore per state per year', basis: 'Helpdesk in the state language.', kind: 'Assumption' },
  { id: 'A-18', name: 'Per-state marketing and passenger onboarding', value: A.stateMarketingCr, unit: '₹ crore per state per year', basis: 'Digital, campus and depot activation (TG model A-53 to A-57).', kind: 'Assumption' },
  { id: 'A-19', name: 'Per-state advertiser sales team', value: A.stateSalesCr, unit: '₹ crore per state per year', basis: 'Local and national brand sales.', kind: 'Assumption' },
  { id: 'A-20', name: 'Corporate income tax on Transit profit', value: A.taxRate, unit: 'rate', basis: 'TAX-02 (s.115BAA). Applied only to positive profit.', kind: 'Assumption' },
  { id: 'A-21', name: 'One-time platform build and two pilots (year 0)', value: A.upfrontCr, unit: '₹ crore', basis: 'Platform ₹1.5 crore + ₹0.5 crore per pilot. Funded by Transit, partners or eligible CSR; not charged to the corporation.', kind: 'Assumption' },
  { id: 'A-22', name: 'Incremental new paid student passes', value: A.incrementalPaidPasses, unit: 'passes per month', basis: 'No verified baseline. Existing free and concession passes are not new revenue. Set to 0 until the corporation shares pass data.', kind: 'Assumption' },
  { id: 'A-23', name: 'Other eligible pass transactions (incremental)', value: A.otherPassRevenueCr, unit: '₹ crore per year', basis: 'Moving existing pass sales online changes the channel, not the revenue.', kind: 'Assumption' },
  { id: 'A-24', name: 'Commercial partnerships outside advertising', value: A.partnershipsCr, unit: '₹ crore per year', basis: 'None secured. Sponsored campaigns and offers are inside the A-02 yield, so they are not added again.', kind: 'Assumption' },
]

// ── Formulas ──
export const digitalJourneysLakh = (journeysLakh: number, year: number) => journeysLakh * A.adoption[year - 1]
/** Gross advertising collections, excluding GST (₹ crore / year). */
export const grossCr = (journeysLakh: number, year: number, s: ScenarioKey) =>
  (digitalJourneysLakh(journeysLakh, year) * 1e5 * A.yieldPerJourney[s] * A.daysPerYear) / 1e7

export interface Split {
  gross: number
  gst: number
  deductions: number
  net: number
  gov: number
  mppt: number
}
export const split = (gross: number): Split => {
  const deductions = gross * DEDUCTION_RATE
  const net = gross - deductions
  return { gross, gst: gross * A.gstRate, deductions, net, gov: net * A.govShare, mppt: net * A.mpptShare }
}
/** Alternative basis: the 40% is taken from gross, and Transit bears all deductions. */
export const splitOnGross = (gross: number) => {
  const gov = gross * A.govShare
  return { gov, mppt: gross - gov - gross * DEDUCTION_RATE }
}

export interface Opex {
  cloud: number
  email: number
  gateway: number
  stateFixed: number
  sharedAllocated: number
  total: number
}
/** Transit operating expenses for one state, given its average digital journeys a day (lakh) and gross collections (₹ crore). */
export const opexForDigital = (digitalLakh: number, gross: number): Opex => {
  const dj = digitalLakh * 1e5
  const mau = dj / A.tripsPerRider / A.dauToMau
  const cloud = (mau * A.cloudPerMauMonth * 12) / 1e7
  const email = (dj * A.emailPerJourney * A.daysPerYear) / 1e7
  const gateway = gross * A.gatewayOnBillings
  const stateFixed = A.stateIntegrationCr + A.stateSupportCr + A.stateMarketingCr + A.stateSalesCr
  const sharedAllocated = (A.coreEngineeringCr + A.sharedOpsCr) / STATE_KEYS.length
  return { cloud, email, gateway, stateFixed, sharedAllocated, total: cloud + email + gateway + stateFixed + sharedAllocated }
}
/** Transit operating expenses for one state in a year (shared costs split equally across the four states). */
export const opexCr = (journeysLakh: number, year: number, s: ScenarioKey): Opex =>
  opexForDigital(digitalJourneysLakh(journeysLakh, year), grossCr(journeysLakh, year, s))

export interface Pnl {
  gross: number
  net: number
  gov: number
  mpptRevenue: number
  opex: number
  operatingProfit: number
  tax: number
  profitAfterTax: number
}
export const pnl = (journeysLakh: number, year: number, s: ScenarioKey): Pnl => {
  const sp = split(grossCr(journeysLakh, year, s))
  const opex = opexCr(journeysLakh, year, s).total
  const operatingProfit = sp.mppt - opex
  const tax = Math.max(0, operatingProfit) * A.taxRate
  return { gross: sp.gross, net: sp.net, gov: sp.gov, mpptRevenue: sp.mppt, opex, operatingProfit, tax, profitAfterTax: operatingProfit - tax }
}

const sumPnl = (rows: Pnl[]): Pnl =>
  rows.reduce(
    (a, r) => ({
      gross: a.gross + r.gross,
      net: a.net + r.net,
      gov: a.gov + r.gov,
      mpptRevenue: a.mpptRevenue + r.mpptRevenue,
      opex: a.opex + r.opex,
      operatingProfit: a.operatingProfit + r.operatingProfit,
      tax: a.tax + r.tax,
      profitAfterTax: a.profitAfterTax + r.profitAfterTax,
    }),
    { gross: 0, net: 0, gov: 0, mpptRevenue: 0, opex: 0, operatingProfit: 0, tax: 0, profitAfterTax: 0 },
  )

/** Consolidated four-state P&L (tax is computed state by state, so losses in one state do not offset another). */
export const consolidated = (year: number, s: ScenarioKey) => sumPnl(STATE_KEYS.map((k) => pnl(STATES[k].journeysLakh, year, s)))

export const TOTAL_JOURNEYS_LAKH = STATE_KEYS.reduce((a, k) => a + STATES[k].journeysLakh, 0)

/** Yield per digital journey at which the consolidated Transit operating profit is zero in a given year. */
export const breakEvenYield = (year: number) => {
  const dj = TOTAL_JOURNEYS_LAKH * A.adoption[year - 1] * 1e5 * A.daysPerYear
  const fixedAndUsage = STATE_KEYS.reduce((acc, k) => {
    const o = opexCr(STATES[k].journeysLakh, year, 'base')
    return acc + o.total - o.gateway
  }, 0)
  const perRupeeOfGross = (1 - DEDUCTION_RATE) * A.mpptShare - A.gatewayOnBillings
  return (fixedAndUsage * 1e7) / (dj * perRupeeOfGross)
}

/** Cumulative Transit cash after the one-time investment, years 0–3 (after tax). */
export const cumulativeCash = (s: ScenarioKey) => {
  const out = [-A.upfrontCr]
  for (const y of YEARS) out.push(out[out.length - 1] + consolidated(y, s).profitAfterTax)
  return out
}

/** Sensitivity: consolidated year-3 Transit operating profit for adoption × yield. */
export const SENS_ADOPTION = [0.1, 0.2, 0.3, 0.4]
export const SENS_YIELD = [0.1, 0.25, 0.5, 1.0]
export const sensitivity = () =>
  SENS_ADOPTION.map((ad) =>
    SENS_YIELD.map((yv) => {
      const dj = TOTAL_JOURNEYS_LAKH * ad * 1e5
      const gross = (dj * yv * A.daysPerYear) / 1e7
      const mppt = gross * (1 - DEDUCTION_RATE) * A.mpptShare
      const mau = dj / A.tripsPerRider / A.dauToMau
      const opex =
        (mau * A.cloudPerMauMonth * 12) / 1e7 +
        (dj * A.emailPerJourney * A.daysPerYear) / 1e7 +
        gross * A.gatewayOnBillings +
        STATE_KEYS.length * (A.stateIntegrationCr + A.stateSupportCr + A.stateMarketingCr + A.stateSalesCr) +
        A.coreEngineeringCr +
        A.sharedOpsCr
      return mppt - opex
    }),
  )

// ── Cities ──
export interface City {
  state: StateKey
  name: string
  journeysLakh: number | null
  journeysBasis: string
  evidence: string[]
  population: string
  advertisers: string
}
export const CITIES: City[] = [
  { state: 'AP', name: 'Visakhapatnam', journeysLakh: 4.5, journeysBasis: 'District, 720 buses (reported Dec 2026)', evidence: ['AP-67', 'AP-75'], population: '17.28 lakh (City, 2011)', advertisers: 'Port and logistics firms, IT parks, hospitals, colleges, retail and malls, tourism (beaches, hill stations)' },
  { state: 'AP', name: 'Vijayawada', journeysLakh: null, journeysBasis: 'City ridership not publicly verified', evidence: ['AP-76'], population: '14.77 lakh (Aggl, 2011)', advertisers: 'Retail and textiles, education and coaching, hospitals, government services, temples and tourism' },
  { state: 'AP', name: 'Tirupati', journeysLakh: null, journeysBasis: 'City ridership not publicly verified', evidence: ['AP-77'], population: '4.62 lakh (Aggl, 2011)', advertisers: 'Pilgrim services, hotels, food, travel and transport, local retail' },
  { state: 'AP', name: 'Guntur', journeysLakh: null, journeysBasis: 'City ridership not publicly verified', evidence: ['AP-78'], population: '6.70 lakh (CityOG, 2011)', advertisers: 'Agri-inputs, education, hospitals, retail' },
  { state: 'AP', name: 'Kurnool', journeysLakh: null, journeysBasis: 'City ridership not publicly verified', evidence: ['AP-80'], population: '4.84 lakh (Aggl, 2011)', advertisers: 'Agri-inputs, education, hospitals, retail' },
  { state: 'TG', name: 'Hyderabad', journeysLakh: 25, journeysBasis: 'Greater Hyderabad (reported Oct 2026)', evidence: ['TG-04', 'TG-31'], population: '76.77 lakh (Aggl, 2011)', advertisers: 'National brands, IT and pharma employers, e-commerce, quick commerce, hospitals, education, real estate, entertainment' },
  { state: 'TG', name: 'Warangal', journeysLakh: null, journeysBasis: 'City ridership not publicly verified', evidence: ['TG-32'], population: '7.53 lakh (Aggl, 2011)', advertisers: 'Education, hospitals, retail, textiles' },
  { state: 'TG', name: 'Karimnagar', journeysLakh: null, journeysBasis: 'City ridership not publicly verified', evidence: ['TG-33'], population: '2.97 lakh (Aggl, 2011)', advertisers: 'Agri-inputs, education, retail' },
  { state: 'KA', name: 'Bengaluru', journeysLakh: 42, journeysBasis: 'BMTC daily ridership (2025, secondary source)', evidence: ['KA-15', 'KA-20'], population: '85.20 lakh (Aggl, 2011)', advertisers: 'National brands, technology employers, start-ups, e-commerce, quick commerce, fintech, education, healthcare' },
  { state: 'KA', name: 'Mysuru', journeysLakh: null, journeysBasis: 'City ridership not publicly verified (inside KSRTC total)', evidence: ['KA-21'], population: '9.91 lakh (Aggl, 2011)', advertisers: 'Tourism and heritage, hotels, education, silk and handicrafts, retail' },
  { state: 'KA', name: 'Mangaluru', journeysLakh: null, journeysBasis: 'City ridership not publicly verified', evidence: ['KA-22'], population: '6.24 lakh (Aggl, 2011)', advertisers: 'Banking, education, hospitals, port and logistics, retail' },
  { state: 'TN', name: 'Chennai (MTC)', journeysLakh: 4115.26 / 122, journeysBasis: 'MTC: 4,115.26 lakh passengers, 1 Apr–31 Jul 2026 (122 days)', evidence: ['TN-08', 'TN-20'], population: '86.54 lakh (Aggl, 2011)', advertisers: 'National brands, IT and automotive employers, e-commerce, healthcare, education, entertainment' },
  { state: 'TN', name: 'Coimbatore (TNSTC Coimbatore region)', journeysLakh: 3563.36 / 122, journeysBasis: 'Corporation-wide, several districts; 1 Apr–31 Jul 2026 (122 days)', evidence: ['TN-09', 'TN-21'], population: '21.37 lakh (Aggl, 2011)', advertisers: 'Textiles, engineering and pumps, education, hospitals, retail' },
  { state: 'TN', name: 'Madurai (TNSTC Madurai region)', journeysLakh: 3448.11 / 122, journeysBasis: 'Corporation-wide, several districts; 1 Apr–31 Jul 2026 (122 days)', evidence: ['TN-10', 'TN-22'], population: '14.66 lakh (Aggl, 2011)', advertisers: 'Temple tourism, hotels, textiles, education, hospitals, retail' },
]

/** Ready reckoner: gross annual collections per 1 lakh daily journeys at year-3 adoption. */
export const perLakhGross = (s: ScenarioKey) => grossCr(1, 3, s)


// ── Accelerated adoption: an ambitious target, NOT the planning case ──
// Same basis as the planning case: year 1 is the first 12 months after a state's statewide go-live.
// The planning case assumes adoption of 10% / 20% / 30% in years 1 / 2 / 3. The accelerated case asks what
// happens if adoption ramps linearly to a cap within the first six months (heavy onboarding at depots,
// campuses and ticket counters), then holds. Calendar-year revenue will be lower, because pilots come first.
export const ACCEL = {
  rampMonths: 0, // R-01 months from go-live to the adoption cap (0 = reached on day one: the year-3 planning level in year 1)
  adoption: [0.3, 0.35, 0.4], // R-02 adoption in year 1 (the planning-case year-3 level), year 2 and year 3
}
/** Average adoption over year 1: linear ramp to the cap, then flat. */
export const accelAdoptionY1 = () => {
  let sum = 0
  for (let m = 1; m <= 12; m++) sum += ACCEL.rampMonths > 0 ? Math.min(ACCEL.adoption[0], (ACCEL.adoption[0] * m) / ACCEL.rampMonths) : ACCEL.adoption[0]
  return sum / 12
}
export const accelAdoption = (year: number) => (year === 1 ? accelAdoptionY1() : ACCEL.adoption[year - 1])
/** Average digital journeys a day (lakh) in the accelerated case, for one state and year. */
export const accelDigitalLakh = (k: StateKey, year: number) => STATES[k].journeysLakh * accelAdoption(year)
export const accelGross = (k: StateKey, year: number, s: ScenarioKey) => (accelDigitalLakh(k, year) * 1e5 * A.yieldPerJourney[s] * A.daysPerYear) / 1e7
export const accelPnl = (k: StateKey, year: number, s: ScenarioKey): Pnl => {
  const sp = split(accelGross(k, year, s))
  const opex = opexForDigital(accelDigitalLakh(k, year), sp.gross).total
  const operatingProfit = sp.mppt - opex
  const tax = Math.max(0, operatingProfit) * A.taxRate
  return { gross: sp.gross, net: sp.net, gov: sp.gov, mpptRevenue: sp.mppt, opex, operatingProfit, tax, profitAfterTax: operatingProfit - tax }
}
export const accelConsolidated = (year: number, s: ScenarioKey) => sumPnl(STATE_KEYS.map((k) => accelPnl(k, year, s)))
export const accelDigitalTotal = (year: number) => STATE_KEYS.reduce((a, k) => a + accelDigitalLakh(k, year), 0)

/** Could the planning-case year-3 revenue be earned in year 1? */
export const yearThreeInYearOne = () => {
  const target = consolidated(3, 'base').gross
  const digitalNeededLakh = TOTAL_JOURNEYS_LAKH * A.adoption[2] // adoption needed from day 1 in all four states
  const accelY1 = accelConsolidated(1, 'base').gross
  return {
    target,
    digitalNeededLakh,
    accelAdoptionY1: accelAdoptionY1(),
    accelY1,
    accelDigitalLakh: accelDigitalTotal(1),
    shareOfTarget: accelY1 / target,
    yieldNeeded: (A.yieldPerJourney.base * target) / accelY1, // ₹ per digital journey needed at the accelerated year-1 volume
  }
}
