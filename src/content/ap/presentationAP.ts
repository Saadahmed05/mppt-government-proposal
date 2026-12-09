import type { SlideSpec } from '../types'
import {
  APSRTC_FINANCE,
  COMMERCIAL_SCENARIOS,
  DERIVED_OPERATIONS,
  INVESTMENT_TOTALS,
  MESSAGING,
  PILOT,
  SCENARIO_LIST,
  SOURCE_INPUTS,
  fmtInrGrouped,
  fmtNum,
} from './apModel'

const S = SOURCE_INPUTS
const F = APSRTC_FINANCE
const cons = COMMERCIAL_SCENARIOS.conservative
const mod = COMMERCIAL_SCENARIOS.moderate
const agg = COMMERCIAL_SCENARIOS.aggressive
const b = S.pilotBreakdownLakh
const sw = S.statewideYear1BreakdownCr

const lakh = (n: number, d = 2) => `${fmtNum(n / 1e5, d)} Lakh`
const network = `${fmtInrGrouped(S.buses)} buses · ${fmtInrGrouped(S.routes)} routes · ${S.depots} depots`

export const apPresentation15: SlideSpec[] = [
  /* ── SLIDE 01 · COVER ─────────────────────────────────────────────────────── */
  {
    kind: 'tg-cover',
    id: 'slide-01-cover',
    sectionTitle: 'Cover',
    title: 'Transit',
    subtitle: 'Integrated Public Transport Platform',
    supportingTitle: 'APSRTC Digital Transformation & Non-Fare Revenue Blueprint',
    description:
      'Digital public transport infrastructure for Andhra Pradesh: verified Stree Shakti journeys, new non-fare revenue, and easier daily travel.',
    image: '/images/cover-bus.jpg',
    meta: [
      { label: 'PREPARED FOR', lines: ['Government of Andhra Pradesh & APSRTC'] },
      { label: 'STATEWIDE NETWORK', lines: [network] },
      { label: 'FUNDING MODEL', lines: ['CSR-supported pilot & commercial partners'] },
      { label: 'PILOT HORIZON', lines: [`${S.pilotDurationDays}-day Amaravati pilot only`] },
    ],
    notes: {
      explain:
        'Open by presenting Transit as a proposed digital layer for APSRTC: it protects public spending, earns new non-fare revenue, and makes daily travel easier. It works alongside APSRTC’s existing ticketing, not in place of it.',
      numbers: `APSRTC runs ${network} (At a Glance, 01.10.2026). We are asking only for a pilot: ${S.pilotDurationDays} days in Amaravati, funded through CSR and external partners.`,
      matters:
        'Sets a calm, responsible tone for Transport and Finance officials: pilot first, no guaranteed claims, and APSRTC keeps full control.',
      transition: 'Let us walk through the ten questions every senior official asks before approving a pilot.',
    },
  },

  /* ── SLIDE 02 · AGENDA ────────────────────────────────────────────────────── */
  {
    kind: 'tg-agenda',
    id: 'slide-02-agenda',
    sectionTitle: 'Presentation Agenda',
    headline: 'Ten questions.\n*Clear answers.*',
    support:
      'Built for Andhra Pradesh leadership: Stree Shakti accountability, non-fare revenue, CSR financing, and a 60-day pilot in Amaravati only.',
    items: [
      { num: '01', title: 'Who benefits from Transit?', description: 'Four tailored journeys, contactless even in a health emergency.' },
      { num: '02', title: "What is APSRTC's financial position?", description: 'Earnings, cost per km, and the current operating gap.' },
      { num: '03', title: 'How much can Transit help save?', description: 'Stree Shakti reimbursement accuracy and paper savings.' },
      { num: '04', title: 'How do digital tickets earn revenue?', description: 'Sponsored ad slots with ₹0 extra cost to passengers.' },
      {
        num: '05',
        title: 'What is the annual revenue potential?',
        description: `25p to ₹1 per ticket models projecting ₹${fmtNum(cons.annualCrExact)}–₹${fmtNum(agg.annualCrExact)} Cr/yr.`,
      },
      { num: '06', title: 'What are the commercial channels?', description: 'Six revenue verticals across tickets, offers, SHGs, and e-tickets.' },
      { num: '07', title: 'How does the government benefit?', description: 'Public expenditure protection plus a 30%–40% commercial share.' },
      { num: '08', title: 'How can CSR fund the pilot?', description: 'Eligible Schedule VII CSR separated from commercial ad operations.' },
      { num: '09', title: 'How will the 60-day pilot work?', description: 'Four-stage Amaravati pilot across 200 buses and 1–2 depots.' },
      { num: '10', title: 'How does Transit scale statewide?', description: `Pilot-gated rollout across ${S.depots} depots with live audit dashboards.` },
    ],
    notes: {
      explain:
        'Give a short roadmap of the 15 slides so officials see how passenger service, savings, commercial revenue, and the CSR pilot fit together.',
      numbers: 'APSRTC’s financial baseline comes first on Slide 04, then the 25 paise to ₹1 revenue scenarios on Slide 06.',
      matters: 'Respects senior officials’ time by putting money and execution up front.',
      transition: 'First, let us see how Transit serves four groups of passengers across Andhra Pradesh.',
    },
  },

  /* ── SLIDE 03 · CITIZEN BENEFITS ──────────────────────────────────────────── */
  {
    kind: 'tg-audiences',
    id: 'slide-03-audiences',
    sectionTitle: 'Citizen Benefits',
    headline: 'One platform, *four tailored journeys.*',
    image: '/images/commuters-boarding.jpg',
    audiences: [
      {
        icon: 'backpack',
        name: 'Children',
        tagline: 'Safe school & city travel',
        accent: 'sky',
        features: ['Digital travel cards', 'Parent boarding alerts', 'Live bus tracking'],
        benefit: 'Peace of mind for parents.',
      },
      {
        icon: 'graduation',
        name: 'Students',
        tagline: 'Instant digital concessions',
        accent: 'teal',
        features: ['Digital concession pass', 'One-tap online renewal', 'Campus route lookup'],
        benefit: 'No depot queue delays.',
      },
      {
        icon: 'briefcase',
        name: 'Adults',
        tagline: 'Fast cashless commutes',
        accent: 'marigold',
        features: ['QR & UPI digital tickets', 'Seat booking on express', 'Digital trip history'],
        benefit: 'Seamless daily boarding.',
      },
      {
        icon: 'shield',
        name: 'Women',
        tagline: 'Verified Stree Shakti rides',
        accent: 'rose',
        features: ['Zero-fare QR & smart card', 'Fast eligibility check', 'Safety alerts & live tracking'],
        benefit: 'Free travel with full audit.',
      },
    ],
    healthReady: {
      title: 'Ready for health emergencies',
      text: 'Fully contactless ticketing. In outbreaks like COVID-19 or Nipah, people keep travelling safely: buy on the phone, then scan a QR or tap a smart card at the door.',
      points: ['No cash or paper changes hands', 'Ticketing runs without a conductor', 'Staff freed for safety & crowding'],
    },
    footnote: 'Proposed features subject to 60-day pilot evaluation and government approval.',
    notes: {
      explain:
        'Walk across the four passenger groups. These are proposed features to be tested in the pilot, not features that exist today. Then point to the band at the bottom: the whole ticket journey can run without contact, which keeps buses moving during an outbreak such as COVID-19 or Nipah.',
      numbers: `Stree Shakti carries about ${lakh(S.womenFreeTravelPerDay, 0)} women a day (reported, Oct 2026). Passengers without smartphones keep a smart card option.`,
      matters:
        'Visible convenience for citizens, while Stree Shakti free travel stays exactly as it is, with a clean audit trail. In a health emergency, ticketing is automated end to end: no cash, no paper and no hand-to-hand contact, so services can continue and conductors can focus on passenger safety and crowding instead of selling tickets.',
      transition: 'Now let us look at APSRTC’s earnings, costs, and where Transit can help.',
    },
  },

  /* ── SLIDE 04 · FINANCIAL POSITION ────────────────────────────────────────── */
  {
    kind: 'tg-financial-position',
    id: 'slide-04-financial-position',
    sectionTitle: 'APSRTC Financial Position',
    headline: "Understanding APSRTC's *financial opportunity.*",
    leftSection: {
      title: 'Annual Position (Apr–Jun 2026 rate)',
      subtitle: 'APSRTC At a Glance, annualised per km',
      bars: [
        {
          label: 'Annual gross earnings',
          value: `₹${fmtNum(F.annualGrossEarningsCr)} Cr`,
          numeric: F.annualGrossEarningsCr,
          accent: 'emerald',
          note: `₹${fmtNum(S.grossEarningsPerKmInr)} per km × ${fmtNum(S.dailyKmLakh)} lakh km/day`,
        },
        {
          label: 'Annual operating cost',
          value: `₹${fmtNum(F.annualCostCr)} Cr`,
          numeric: F.annualCostCr,
          accent: 'orange',
          note: `₹${fmtNum(S.costPerKmInr)} per km · ${fmtNum(F.costToEarningsPct, 1)}% of earnings`,
        },
        {
          label: 'Implied operating gap',
          value: `₹${fmtNum(F.impliedOperatingGapCr)} Cr`,
          numeric: F.impliedOperatingGapCr,
          accent: 'marigold',
          note: `₹${fmtNum(F.gapPerKmInr)} per km shortfall`,
        },
      ],
      surplusNote: `Cross-check: reported loss of ₹${fmtNum(S.quarterLossCr)} Cr for Apr–Jun 2026 (provisional), about ₹${fmtNum(F.quarterLossAnnualisedCr)} Cr a year.`,
    },
    rightSection: {
      title: 'Illustrative Impact Through Transit',
      items: [
        {
          value: `₹${fmtInrGrouped(S.streeShaktiBudgetCr)} Cr`,
          label: 'Stree Shakti budget 2026-27',
          sub: 'State reimbursement baseline (BE)',
          accent: 'sky',
        },
        {
          value: `₹${fmtNum(F.minAccuracyCr)}–${fmtNum(F.maxAccuracyCr)} Cr`,
          label: 'Reimbursement accuracy (5%–8%)',
          sub: 'Verified journeys · benefit unchanged',
          accent: 'teal',
        },
        {
          value: `₹${fmtNum(F.minPaperSavingCr)}–${fmtNum(F.maxPaperSavingCr)} Cr`,
          label: 'Thermal paper ticket savings',
          sub: '30%–50% digital shift · ₹0.08–₹0.12/ticket',
          accent: 'sky',
        },
        {
          value: 'Pilot',
          label: 'Paid fare collection gain',
          sub: `Measured in pilot · ${S.cashShareOfTicketRevenuePct}% of fares still cash`,
          accent: 'orange',
        },
      ],
      combinedTotal: {
        value: `₹${fmtNum(F.minCombinedCr)}–${fmtNum(F.maxCombinedCr)} Cr`,
        label: 'Combined illustrative improvement',
        disclaimer: 'Accuracy + paper only · Excludes fare gains & ad revenue · Subject to pilot audit.',
      },
    },
    footnote:
      'Source: APSRTC At a Glance (01.10.2026); PRS AP Budget 2026-27. Savings are illustrative and subject to verification and pilot audit.',
    notes: {
      explain:
        'Left: APSRTC’s scale and its operating gap. Right: where Transit can help. Commercial ad revenue is kept completely separate.',
      numbers: `Apr–Jun 2026: gross earnings ₹${fmtNum(S.grossEarningsPerKmInr)} per km against cost ₹${fmtNum(S.costPerKmInr)} per km. At ${fmtNum(S.dailyKmLakh)} lakh km a day that is ₹${fmtNum(F.annualGrossEarningsCr)} Cr earnings vs ₹${fmtNum(F.annualCostCr)} Cr cost, a gap of ₹${fmtNum(F.impliedOperatingGapCr)} Cr a year. That matches the reported Apr–Jun loss of ₹${fmtNum(S.quarterLossCr)} Cr × 4. On the right: 5%–8% of the ₹${fmtInrGrouped(S.streeShaktiBudgetCr)} Cr Stree Shakti budget = ₹${fmtNum(F.minAccuracyCr)}–${fmtNum(F.maxAccuracyCr)} Cr, plus ₹${fmtNum(F.minPaperSavingCr)}–${fmtNum(F.maxPaperSavingCr)} Cr paper savings = ₹${fmtNum(F.minCombinedCr)}–${fmtNum(F.maxCombinedCr)} Cr. Reported reimbursement runs at about ₹${fmtInrGrouped(S.streeShaktiMonthlyReimbursementCr)} Cr a month, above the budget figure.`,
      matters:
        'Accuracy here means paying for journeys that really happened: free travel for women does not change. It is not a loss to APSRTC and not a cut.',
      transition: 'Next, let us see how digital tickets create a new commercial revenue engine.',
    },
  },

  /* ── SLIDE 05 · AD FUNNEL ─────────────────────────────────────────────────── */
  {
    kind: 'tg-ad-funnel',
    id: 'slide-05-ad-funnel',
    sectionTitle: 'Ticket Monetization',
    headline: 'Every digital ticket *creates a new revenue opportunity.*',
    prominentStatement: 'New non-fare revenue with ₹0 increase in bus fares.',
    funnelSteps: [
      { value: lakh(S.dailyPassengerJourneys), label: 'Daily passenger journeys', sub: 'APSRTC, Apr–Sep 2026', accent: 'sky', widthPct: 100 },
      { value: `${Math.round(S.digitalAdoption * 100)}%`, label: 'Target digital adoption', sub: 'App QR & email e-tickets', accent: 'teal', widthPct: 78 },
      {
        value: lakh(DERIVED_OPERATIONS.dailyDigitalSessions),
        label: 'Daily digital ticket sessions',
        sub: `${fmtInrGrouped(DERIVED_OPERATIONS.dailyDigitalSessions)} tickets/day`,
        accent: 'marigold',
        widthPct: 62,
      },
      { value: `${S.impressionsPerTicket.toFixed(1)}×`, label: 'Ad views per digital ticket', sub: 'Booking · Ride · Check', accent: 'rose', widthPct: 50 },
      {
        value: lakh(DERIVED_OPERATIONS.dailyImpressions),
        label: 'Daily ad impression capacity',
        sub: `Exact ${DERIVED_OPERATIONS.dailyImpressionsLakh.toFixed(3)} Lakh/day`,
        accent: 'emerald',
        widthPct: 76,
      },
      {
        value: `${fmtNum(DERIVED_OPERATIONS.monthlyImpressionsCr)} Crore`,
        label: 'Monthly impression capacity',
        sub: `${DERIVED_OPERATIONS.monthlyImpressionsCr.toFixed(4)} Cr / 30 days`,
        accent: 'emerald',
        widthPct: 92,
      },
    ],
    footnote: 'Ad impressions reflect inventory capacity, not monetized impressions; journeys are not unique users.',
    notes: {
      explain:
        'Show on the phone how an approved local ad (a supermarket, clinic, or coaching centre) appears below the QR ticket without affecting scanning or fares.',
      numbers: `${fmtNum(S.dailyPassengerJourneys / 1e5)} lakh daily journeys × 30% = ${DERIVED_OPERATIONS.dailyDigitalSessionsLakh.toFixed(3)} lakh sessions × 2.5 = ${DERIVED_OPERATIONS.dailyImpressionsLakh.toFixed(3)} lakh daily impressions × 30 days = ${DERIVED_OPERATIONS.monthlyImpressionsCr.toFixed(4)} crore monthly impressions.`,
      matters: 'Advertisers pay for reach. Passengers never pay extra.',
      transition: 'Let us look at the annual revenue at 25 paise to ₹1 per digital ticket.',
    },
  },

  /* ── SLIDE 06 · REVENUE PROJECTIONS ───────────────────────────────────────── */
  {
    kind: 'tg-revenue-projections',
    id: 'slide-06-revenue-projections',
    sectionTitle: 'Commercial Revenue Projections',
    headline: 'From 25 paise to ₹1 *per digital ticket.*',
    supportingHeadline: `₹${fmtNum(cons.annualCrExact)}–₹${fmtNum(agg.annualCrExact)} Crore in potential annual commercial revenue.`,
    baselineSummary: `${fmtNum(S.dailyPassengerJourneys / 1e5)}L/day · 30% digital · ${fmtInrGrouped(DERIVED_OPERATIONS.dailyDigitalSessions)} sessions/day`,
    formula: 'Sessions/day × Rate/ticket × 365 days',
    scenarios: SCENARIO_LIST.map((sc) => ({
      key: sc.key,
      label: sc.label,
      yieldTag: sc.yieldLabel,
      annualCr: `₹${fmtNum(sc.annualCrExact)} Cr`,
      annualNumeric: sc.annualCrExact,
      dailyText: `₹${fmtNum(sc.dailyLakhExact)} Lakh`,
      monthlyText: `₹${fmtNum(sc.monthlyCrExact)} Cr`,
      accent: sc.accent,
      featured: sc.key === 'moderate',
    })),
    disclaimers: ['Gross commercial projections (not guaranteed profit)', '₹0 extra fare charged to passengers', 'Subject to advertiser demand & fill rates'],
    footnote: `Yield assumptions (25p / 50p / ₹1) across ${fmtInrGrouped(DERIVED_OPERATIONS.annualDigitalSessions)} annual sessions (365 days).`,
    notes: {
      explain: 'Three yield scenarios: Conservative (25 paise), Moderate (50 paise), Aggressive (₹1). Each doubles the one before.',
      numbers: SCENARIO_LIST.map(
        (sc) =>
          `${sc.label} (${sc.yieldLabel}) = ₹${fmtNum(sc.dailyLakhExact)} lakh/day, ₹${fmtNum(sc.monthlyCrExact)} Cr/month, ₹${fmtNum(sc.annualCrExact)} Cr/year`,
      ).join('. ') + `. Based on ${fmtInrGrouped(DERIVED_OPERATIONS.dailyDigitalSessions)} digital sessions a day.`,
      matters:
        'Passengers are never charged 25p, 50p or ₹1: these are what advertisers pay. Statewide figures are not what the pilot fleet would earn.',
      transition: 'Now let us look at the six channels that earn this per-ticket revenue.',
    },
  },

  /* ── SLIDE 07 · REVENUE CHANNELS ──────────────────────────────────────────── */
  {
    kind: 'tg-revenue-channels',
    id: 'slide-07-revenue-channels',
    sectionTitle: 'Commercial Revenue Verticals',
    headline: 'How Transit generates *commercial revenue.*',
    channels: [
      {
        num: '01',
        title: 'Hyperlocal Advertising',
        icon: 'store',
        accent: 'emerald',
        description: 'Nearby clinics, supermarkets, and colleges reach destination-bound riders.',
        highlight: 'Sponsored ticket placement',
        visualTag: 'Ticket Slot',
      },
      {
        num: '02',
        title: 'Sponsored Offers & Affiliates',
        icon: 'sparkles',
        accent: 'sky',
        description: 'Opt-in commuter coupons earn partner commissions on verified redemptions.',
        highlight: 'Commission per redemption',
        visualTag: 'Opt-In Coupons',
      },
      {
        num: '03',
        title: "Women's & SHG Marketplace",
        icon: 'shoppingBag',
        accent: 'rose',
        description: 'Visibility for Andhra Pradesh women enterprises and Self-Help Group products.',
        highlight: 'Supports local SHG livelihoods',
        visualTag: 'SHG Focus',
      },
      {
        num: '04',
        title: 'Last-Mile & Intercity Links',
        icon: 'route',
        accent: 'teal',
        description: 'Approved feeder connections and links to APSRTC intercity booking.',
        highlight: 'Referral fee per trip',
        visualTag: 'Mobility Links',
      },
      {
        num: '05',
        title: 'Corporate & Campus Passes',
        icon: 'building',
        accent: 'marigold',
        description: 'Bulk digital commuter passes for offices, industrial parks, and universities.',
        highlight: 'Recurring institutional volume',
        visualTag: 'Bulk Passes',
      },
      {
        num: '06',
        title: 'E-tickets & Telugu Audio',
        icon: 'message',
        accent: 'emerald',
        description: 'Sponsored slots on email e-tickets and receipts, plus policy-approved Telugu voice spots.',
        highlight: 'Consent & APSRTC policy gated',
        visualTag: 'E-ticket + Audio',
      },
    ],
    complianceNote:
      'Email offers only with user consent; Telugu audio spots need APSRTC sign-off and never interrupt bus announcements.',
    footnote:
      'Channels explain how per-ticket yield is achieved, not separate revenue on top of Slide 06. No tobacco, alcohol, or gambling ads.',
    notes: {
      explain: 'Six ways the per-ticket yield is earned. Each one fits APSRTC’s passengers, and none adds a separate total on top of Slide 06.',
      numbers: 'No per-channel totals are claimed. Rates are agreed with partners during the pilot and sit inside the 25 paise to ₹1 per ticket model.',
      matters: 'APSRTC approves every channel, especially email consent and Telugu audio. Tobacco, alcohol and gambling ads are excluded.',
      transition: 'Now let us bring together the financial benefits for the Government of Andhra Pradesh and APSRTC.',
    },
  },

  /* ── SLIDE 08 · GOVERNMENT BENEFITS ───────────────────────────────────────── */
  {
    kind: 'tg-gov-benefits',
    id: 'slide-08-gov-benefits',
    sectionTitle: 'Government Savings & Share',
    headline: 'Generate additional revenue. *Protect public expenditure.*',
    subsidySection: {
      title: '01 · Stree Shakti Accountability',
      allocation: `₹${fmtInrGrouped(S.streeShaktiBudgetCr)} Cr`,
      allocationLabel: 'Budget 2026-27',
      budgetFacts: [
        { value: `~₹${S.streeShaktiMonthlyReimbursementCr} Cr`, label: 'Paid to APSRTC a month (reported)' },
        { value: `₹${fmtInrGrouped(F.streeShaktiRunRateCr)} Cr`, label: 'Yearly at that pace' },
        { value: `${fmtNum(S.womenFreeTravelPerDay / 1e5, 0)} lakh`, label: 'Women travel free daily' },
      ],
      highlight: `₹${fmtNum(F.minAccuracyCr)}–${fmtNum(F.maxAccuracyCr)} Cr`,
      explain: 'Verified digital journeys make reimbursement precise.',
      bars: F.accuracySensitivity.map((x) => ({ pctLabel: x.pctLabel, savingsCr: x.savingsCr, highlighted: x.rate >= 0.05 })),
    },
    paperSection: {
      title: '02 · Paper Ticket Savings',
      value: `₹${fmtNum(F.minPaperSavingCr)}–${fmtNum(F.maxPaperSavingCr)} Cr`,
      formulaText: `~${fmtNum(DERIVED_OPERATIONS.annualPassengerJourneysCr)} Cr tickets × 30%–50% digital`,
    },
    fareSection: {
      title: '03 · Paid Fare Recovery',
      value: 'In pilot',
      explain: `${S.cashShareOfTicketRevenuePct}% of ticket revenue is cash; UPI & QR audit measured in pilot`,
    },
    commercialSection: {
      title: '04 · APSRTC Commercial Share',
      highlight: `₹${fmtNum(cons.apsrtcMinCrExact)}–₹${fmtNum(agg.apsrtcMaxCrExact)} Cr`,
      rows: SCENARIO_LIST.map((sc) => ({
        label: `${sc.label} (${sc.yieldLabel})`,
        gross: `₹${fmtNum(sc.annualCrExact)} Cr`,
        share: `₹${fmtNum(sc.apsrtcMinCrExact)}–₹${fmtNum(sc.apsrtcMaxCrExact)} Cr`,
        accent: sc.accent,
      })),
      note: 'Proposed 30%–40% of gross commercial revenue (contractual; separate from expenditure savings).',
    },
    footnote: 'Savings, fare gains & commercial share are separate categories, never combined into one guaranteed profit.',
    notes: {
      explain:
        'Four separate benefits on one slide: Stree Shakti accuracy for the State, paper savings and fare recovery for APSRTC, and APSRTC’s 30%–40% commercial share.',
      numbers: `Stree Shakti budget 2026-27: ₹${fmtInrGrouped(S.streeShaktiBudgetCr)} Cr; reported payments of about ₹${S.streeShaktiMonthlyReimbursementCr} Cr a month run at ₹${fmtInrGrouped(F.streeShaktiRunRateCr)} Cr a year, so the saving below is conservative. Accuracy on the ₹${fmtInrGrouped(S.streeShaktiBudgetCr)} Cr budget: ${F.accuracySensitivity.map((x) => `${x.pctLabel} = ₹${fmtNum(x.savingsCr)} Cr`).join(', ')}. Paper: ₹${fmtNum(F.minPaperSavingCr)}–${fmtNum(F.maxPaperSavingCr)} Cr. Fare recovery: no published APSRTC estimate, so it is measured in the pilot. APSRTC 30%–40% share: ${SCENARIO_LIST.map((sc) => `${sc.label} ₹${fmtNum(sc.apsrtcMinCrExact)}–₹${fmtNum(sc.apsrtcMaxCrExact)} Cr`).join(', ')}.`,
      matters: 'Nothing is double-counted, and State reimbursement is never mixed with APSRTC’s commercial income.',
      transition: 'Now let us see how the 60-day Amaravati pilot can be funded through CSR and external support.',
    },
  },

  /* ── SLIDE 09 · CSR & INVESTMENT ──────────────────────────────────────────── */
  {
    kind: 'tg-csr-investment',
    id: 'slide-09-csr-investment',
    sectionTitle: 'CSR Funding & Investment',
    headline: 'Public benefit through *CSR-supported innovation.*',
    heroZero: { value: '₹0', label: 'Target upfront government capex', sub: 'Subject to CSR & external funding confirmation' },
    phase1: {
      title: `Phase 1 · ${S.pilotDurationDays}-Day Pilot Breakdown`,
      total: `₹${INVESTMENT_TOTALS.pilotMinLakh}–₹${INVESTMENT_TOTALS.pilotMaxLakh} Lakh`,
      fundingBullets: ['Eligible CSR funding', 'Public-benefit partners', 'Private commercial ad budget'],
      breakdown: [
        { label: 'Mobile app, QR, email & offline ticket engine', range: `₹${b.appQrEmail[0]}–${b.appQrEmail[1]} Lakh`, maxLakh: b.appQrEmail[1], accent: 'emerald' },
        { label: 'Ticket machine integration & government dashboard', range: `₹${b.timDashboard[0]}–${b.timDashboard[1]} Lakh`, maxLakh: b.timDashboard[1], accent: 'sky' },
        { label: 'Ad server, cloud hosting & security audit', range: `₹${b.adServerCloudSecurity[0]}–${b.adServerCloudSecurity[1]} Lakh`, maxLakh: b.adServerCloudSecurity[1], accent: 'orange' },
        { label: 'Passenger onboarding & field support', range: `₹${b.onboardingFieldSupport[0]}–${b.onboardingFieldSupport[1]} Lakh`, maxLakh: b.onboardingFieldSupport[1], accent: 'teal' },
      ],
    },
    csrFlow: ['CSR Partners', 'Eligible Public Scope', '60-Day Pilot', 'Social Impact'],
    socialOutcomes: ['Student Access', "Women's Safety", 'Digital Inclusion', 'Smart-Card Access'],
    phase2: {
      title: 'Phase 2 · Statewide Year 1',
      total: `₹${fmtNum(INVESTMENT_TOTALS.statewideMinCr)}–₹${fmtNum(INVESTMENT_TOTALS.statewideMaxCr)} Cr`,
      items: [
        { label: 'Enterprise cloud, email & SMS OTP', range: `₹${fmtNum(sw.cloudEmailSms[0])}–${fmtNum(sw.cloudEmailSms[1])} Cr` },
        { label: 'Regional ad sales operations', range: `₹${fmtNum(sw.regionalAdSales[0])}–${fmtNum(sw.regionalAdSales[1])} Cr` },
        { label: `Promotion & ${S.depots}-depot rollout`, range: `₹${fmtNum(sw.promotionDepotSupport[0])}–${fmtNum(sw.promotionDepotSupport[1])} Cr` },
      ],
      note: 'Mixed financing: commercial revenue, private capital & eligible CSR.',
    },
    governanceNote: 'Ad servers & sales funded privately. CSR unconfirmed; Schedule VII legal compliance with zero ad rights promised.',
    footnote: 'Indicative budgets, to be confirmed with APSRTC and funding partners before the pilot starts. No per-bus fees.',
    notes: {
      explain:
        'The pilot is funded through CSR and external partners. Public-benefit parts (access, inclusion) are kept separate from the commercial ad system.',
      numbers: `Phase 1 (₹${INVESTMENT_TOTALS.pilotMinLakh}–${INVESTMENT_TOTALS.pilotMaxLakh} lakh): app, QR, email & offline ticket engine ₹${b.appQrEmail[0]}–${b.appQrEmail[1]}L; ticket machine integration & dashboard ₹${b.timDashboard[0]}–${b.timDashboard[1]}L; ad server, cloud & security ₹${b.adServerCloudSecurity[0]}–${b.adServerCloudSecurity[1]}L; onboarding & field support ₹${b.onboardingFieldSupport[0]}–${b.onboardingFieldSupport[1]}L. Phase 2 Year 1 (₹${fmtNum(INVESTMENT_TOTALS.statewideMinCr)}–${fmtNum(INVESTMENT_TOTALS.statewideMaxCr)} Cr): cloud & APIs, ad sales, promotion across ${S.depots} depots.`,
      matters: 'CSR money never buys ad rights, which keeps donors and government clear of Companies Act risk. No CSR sponsor is committed yet.',
      transition: 'Once approvals and funding are in place, here is the 60-day plan.',
    },
  },

  /* ── SLIDE 10 · 60-DAY PILOT ──────────────────────────────────────────────── */
  {
    kind: 'tg-pilot-60',
    id: 'slide-10-pilot-60',
    sectionTitle: '60-Day Pilot Plan',
    headline: 'From approval to *measurable outcomes in 60 days.*',
    indicators: [
      { value: `${S.pilotDurationDays} Days`, label: 'Pilot duration', sub: 'Post-approval kickoff', accent: 'marigold' },
      { value: `${S.pilotTargetBuses} Buses`, label: 'Pilot fleet', sub: 'Amaravati capital region', accent: 'sky' },
      { value: '1–2 Depots', label: 'Target sites', sub: 'Chosen with APSRTC', accent: 'teal' },
      { value: `${fmtNum(PILOT.dailyJourneys / 1e5)} Lakh`, label: 'Daily journeys', sub: 'Pilot scope (estimate)', accent: 'rose' },
      { value: `₹${INVESTMENT_TOTALS.pilotMinLakh}–${INVESTMENT_TOTALS.pilotMaxLakh} Lakh`, label: 'Pilot budget', sub: 'CSR & external target', accent: 'emerald' },
    ],
    stages: [
      { days: 'Days 01–10', title: 'Approvals & Readiness', accent: 'sky', items: ['Govt approval & pilot MoU', 'CSR funding confirmation', 'Depot & ticket machine check', 'Baseline financial capture'] },
      { days: 'Days 11–25', title: 'Build & Integration', accent: 'teal', items: ['App QR & email e-tickets', 'Ticket machine sync', 'Govt audit dashboard', 'Security & privacy QA'] },
      { days: 'Days 26–45', title: 'Controlled Live Pilot', accent: 'marigold', items: ['Conductor & staff training', 'Commuter QR onboarding', 'Sponsored ticket ad go-live', 'Daily depot monitoring'] },
      { days: 'Days 46–60', title: 'Audit & State Decision', accent: 'emerald', items: ['Ad revenue verification', 'Reimbursement & paper audit', 'Passenger feedback report', 'Statewide rollout review'] },
    ],
    locationsNote: 'Pilot only: Amaravati capital-region routes, selected with APSRTC',
    successIndicators: [
      'Digital adoption',
      'QR validation reliability',
      'Actual advertising revenue',
      'Reimbursement accuracy',
      'Paper ticket reduction',
      'Passenger satisfaction',
      'Accessibility & safety outcomes',
    ],
    footnote: '60-day schedule begins only after government approvals, CSR/external funding, depot access & ticket system readiness.',
    notes: {
      explain: 'Four phases over 60 days. Days 01–10 confirm funding and ticket system compatibility before any passenger sees anything.',
      numbers: `Pilot only, in Amaravati: 60 days · 200 buses · 1–2 depots · about ${fmtNum(PILOT.dailyJourneys / 1e5)} lakh daily journeys (APSRTC network average of ${fmtInrGrouped(S.dailyPassengerJourneys / S.buses)} journeys per bus a day × 200; to be replaced with Amaravati route data from APSRTC) · ₹${INVESTMENT_TOTALS.pilotMinLakh}–${INVESTMENT_TOTALS.pilotMaxLakh} lakh budget · 7 success indicators at Day 60.`,
      matters: 'We are asking only for this Amaravati pilot. The government sees audited results before deciding anything further.',
      transition: 'If the pilot succeeds and the government approves, here is how Transit scales across the state.',
    },
  },

  /* ── SLIDE 11 · STATEWIDE EXPANSION ───────────────────────────────────────── */
  {
    kind: 'tg-scale-monitoring',
    id: 'slide-11-scale-monitoring',
    sectionTitle: 'Statewide Expansion & Monitoring',
    headline: 'Succeed in Amaravati. *Then scale statewide.*',
    phases: ['Amaravati pilot', 'Verified results', 'Government decision'],
    cities: [{ name: 'Amaravati', x: 285, y: 199, primary: true }],
    mapCaption: 'Pilot zone: Amaravati only',
    mapFooter: `${S.depots} Depots · ${fmtInrGrouped(S.routes)} Routes`,
    statewideStats: [
      { value: `${fmtInrGrouped(S.buses)} Buses`, label: 'Statewide fleet coverage', accent: 'marigold' },
      { value: `${fmtInrGrouped(S.routes)} Routes`, label: 'Urban & district corridors', accent: 'teal' },
      { value: `${S.depots} Depots`, label: 'Full APSRTC depot network', accent: 'sky' },
      { value: lakh(S.dailyPassengerJourneys), label: 'Daily passenger journeys', accent: 'emerald' },
    ],
    dashboardMetrics: [
      { label: 'Digital adoption', value: `30% (${fmtNum(DERIVED_OPERATIONS.dailyDigitalSessionsLakh)}L)`, accent: 'sky' },
      { label: 'Commercial revenue', value: `₹${fmtNum(mod.annualCrExact)} Cr/yr`, accent: 'marigold' },
      { label: 'APSRTC share (30–40%)', value: `₹${fmtNum(mod.apsrtcMinCrExact)}–${fmtNum(mod.apsrtcMaxCrExact)} Cr`, accent: 'emerald' },
      { label: 'Stree Shakti scans', value: `${fmtNum(PILOT.womenDigitalScansPerDay / 1e5)}L/day`, accent: 'rose' },
      { label: 'Reimbursement audit', value: 'Audited Logs', accent: 'teal' },
      { label: 'Route occupancy', value: `${S.occupancyPct.toFixed(2)}%`, accent: 'marigold' },
      { label: 'Network scope', value: `${fmtInrGrouped(S.routes)} routes`, accent: 'sky' },
    ],
    approvalStatement: 'Today we ask only for the Amaravati pilot. Any wider rollout is a separate decision after verified results and formal approval.',
    footnote: 'Dashboard figures are illustrative; statewide expansion requires pilot evaluation and government approval.',
    notes: {
      explain:
        'Make clear the request today is only the Amaravati pilot; the map marks Amaravati and nowhere else. The dashboard shows what the government would monitor, live, if the pilot later grows with its approval.',
      numbers: `Statewide footprint: ${network} and ${fmtNum(S.dailyPassengerJourneys / 1e5)} lakh daily journeys (APSRTC, Apr–Sep 2026). Stree Shakti scans assume 30% of the reported ${lakh(S.womenFreeTravelPerDay, 0)} daily women passengers use a digital pass. Dashboard values are illustrative.`,
      matters: 'Live audit visibility for Transport and Finance, with every statewide step gated on pilot results.',
      transition: 'Before the request, two points officials always ask: how this cuts costs, and how the data helps.',
    },
  },

  /* ── SLIDE 12 · COST REDUCTION ────────────────────────────────────────────── */
  {
    kind: 'tg-cost-reduction',
    id: 'slide-12-cost-reduction',
    sectionTitle: 'Cost Reduction',
    headline: 'Cut today’s costs. *Not just add revenue.*',
    gap: {
      items: [
        { value: `₹${fmtNum(S.costPerKmInr)}`, label: 'Cost per km', accent: 'rose' },
        { value: `₹${fmtNum(S.grossEarningsPerKmInr)}`, label: 'Earnings per km', accent: 'teal' },
        { value: `₹${fmtNum(F.impliedOperatingGapCr)} Cr`, label: 'Yearly gap today', accent: 'marigold' },
      ],
      text: 'APSRTC spends more per km than it earns. Transit attacks the cost side as well as adding income.',
    },
    levers: [
      { icon: 'shield', title: 'Stree Shakti paid on verified trips', value: `₹${fmtNum(F.minAccuracyCr)}–${fmtNum(F.maxAccuracyCr)} Cr`, who: 'State, a year', text: `Pay for real, scanned journeys on the ₹${fmtInrGrouped(S.streeShaktiBudgetCr)} Cr budget`, accent: 'rose' },
      { icon: 'ticket', title: 'Fewer paper tickets', value: `₹${fmtNum(F.minPaperSavingCr)}–${fmtNum(F.maxPaperSavingCr)} Cr`, who: 'APSRTC, a year', text: '30%–50% of tickets move to app QR', accent: 'teal' },
      { icon: 'coins', title: 'Less cash handling', value: 'In pilot', who: 'APSRTC', text: `${S.cashShareOfTicketRevenuePct}% of ticket revenue is cash: less counting, deposits & leakage`, accent: 'marigold' },
      { icon: 'route', title: 'Buses where demand is', value: 'In pilot', who: 'APSRTC', text: 'Trip data trims empty km and right-sizes route frequency', accent: 'sky' },
      { icon: 'landmark', title: 'No upfront spend', value: '₹0', who: 'Target govt capex', text: 'Pilot funded by CSR & external partners', accent: 'emerald' },
    ],
    messaging: {
      title: 'Low-cost messaging · WhatsApp removed statewide',
      rows: [
        { channel: 'App QR ticket', use: 'Every ticket', cost: '₹0', accent: 'emerald' },
        { channel: 'Email', use: 'E-tickets & receipts', cost: '~₹0.01', accent: 'teal' },
        { channel: 'SMS', use: 'One-time OTP only', cost: `₹${fmtNum(S.smsCostPerMessageInr[0])}–${fmtNum(S.smsCostPerMessageInr[1])}`, accent: 'sky' },
        { channel: 'WhatsApp', use: 'Optional, Amaravati pilot only', cost: `₹${fmtNum(S.whatsappUtilityCostInr, 3)}`, accent: 'orange', muted: true },
      ],
      saving: `Email for every ticket statewide: about ₹${fmtNum(MESSAGING.emailAnnualCr)} Cr a year, against ₹${fmtNum(MESSAGING.whatsappAnnualCr)} Cr on WhatsApp or ₹${fmtNum(MESSAGING.smsMinAnnualCr)}–${fmtNum(MESSAGING.smsMaxAnnualCr)} Cr on SMS.`,
    },
    plus: `Plus point for APSRTC: ₹${fmtNum(F.minPaperSavingCr + cons.apsrtcMinCrExact)}–${fmtNum(F.maxPaperSavingCr + agg.apsrtcMaxCrExact)} Cr a year from paper savings and its commercial share, before cash and fleet savings.`,
    footnote: 'Per-message rates are published India rates before GST (Dec 2026), to be confirmed with providers. Savings categories are separate.',
    notes: {
      explain: 'This slide answers how Transit lowers costs, not only how it earns. Start with today’s per-km gap, then walk through the five cost levers, then the cheaper messaging choice.',
      numbers: `Cost ₹${fmtNum(S.costPerKmInr)}/km against earnings ₹${fmtNum(S.grossEarningsPerKmInr)}/km, a ₹${fmtNum(F.impliedOperatingGapCr)} Cr yearly gap. Stree Shakti accuracy ₹${fmtNum(F.minAccuracyCr)}–${fmtNum(F.maxAccuracyCr)} Cr for the State; paper ₹${fmtNum(F.minPaperSavingCr)}–${fmtNum(F.maxPaperSavingCr)} Cr for APSRTC; cash handling and fleet savings are measured in the pilot. Messaging for ${fmtNum(MESSAGING.annualTickets / 1e7)} Cr digital tickets a year: email about ₹${fmtNum(MESSAGING.emailAnnualCr)} Cr, WhatsApp ₹${fmtNum(MESSAGING.whatsappAnnualCr)} Cr, SMS ₹${fmtNum(MESSAGING.smsMinAnnualCr)}–${fmtNum(MESSAGING.smsMaxAnnualCr)} Cr. SMS is kept only for one-time OTPs; WhatsApp may be tested in the Amaravati pilot only.`,
      matters: 'Moving tickets from WhatsApp to email keeps messaging to about ₹43 lakh a year instead of ₹5–12 Cr, so delivery costs do not eat the ad income per ticket.',
      transition: 'The second question: what does all this data do for passengers and for the government?',
    },
  },

  /* ── SLIDE 13 · PASSENGER INSIGHTS ────────────────────────────────────────── */
  {
    kind: 'tg-data-insights',
    id: 'slide-13-insights',
    sectionTitle: 'Passenger Insights',
    headline: 'Every journey teaches the system. *Better service for every group.*',
    learn: {
      title: 'What the platform learns',
      items: ['Trips by route, stop & hour', 'Age group & gender (self-declared)', 'Daily, weekly & seasonal peaks', 'Concession & Stree Shakti use', 'Cash, UPI & QR payment mix', 'Feedback & complaints by route'],
    },
    segments: [
      { icon: 'shield', title: 'Women', accent: 'rose', points: ['Safer, busier departure times', 'Late-night bus alerts', 'Stree Shakti status at a glance'] },
      { icon: 'users', title: 'Senior citizens', accent: 'marigold', points: ['Seat & low-floor bus alerts', 'Large text, Telugu voice', 'Senior concession reminders'] },
      { icon: 'graduation', title: 'Students & youth', accent: 'teal', points: ['Concession renewal reminders', 'Exam & campus route alerts', 'Student pass at a tap'] },
      { icon: 'briefcase', title: 'Daily commuters', accent: 'sky', points: ['Best departure suggestions', 'Delay alerts on usual route', 'Monthly pass that saves money'] },
    ],
    government: {
      title: 'How the government benefits',
      items: [
        'Plan routes & frequency from real demand',
        'Target schemes with evidence, by age & gender',
        'Add buses on late-night routes women use',
        'Verified numbers for budgets & audits',
        'Spot crowding early and add trips',
        'Anonymised reports for city planners',
      ],
    },
    safeguards: {
      title: 'Consent first · DPDP Act 2023',
      items: ['Opt-in, user can withdraw', 'Reports anonymised & aggregated', 'Data never sold', 'No targeted ads to under-18s'],
    },
    footnote: 'Proposed safeguards; data handling to be agreed with APSRTC and the Government before the pilot.',
    notes: {
      explain: 'Because many passengers use one platform, we see travel patterns no paper ticket shows. With consent, that lets us tailor suggestions by age group and gender, and gives the government anonymised evidence for planning.',
      numbers: `At 30% adoption that is about ${fmtNum(DERIVED_OPERATIONS.dailyDigitalSessionsLakh)} lakh digital journeys a day statewide, each with route, stop and time. Age group and gender come only from what passengers choose to declare.`,
      matters: 'This is the strongest long-term benefit for the State: planning, schemes and women’s safety decided on verified data. Under the DPDP Act, consent comes first, reports are anonymised, data is never sold, and children are never targeted with ads.',
      transition: 'We close with the summary and our pilot request.',
    },
  },

  /* ── SLIDE 14 · FINAL PROPOSAL ────────────────────────────────────────────── */
  {
    kind: 'tg-closing',
    id: 'slide-14-closing',
    sectionTitle: 'Final Proposal',
    headline: 'A smarter transport system.\n*A stronger financial future for Andhra Pradesh.*',
    highlights: [
      { value: `₹${fmtNum(cons.annualCrExact)}–₹${fmtNum(agg.annualCrExact)} Cr`, label: 'Potential annual commercial revenue', accent: 'emerald' },
      { value: `₹${fmtNum(F.minCombinedCr)}–₹${fmtNum(F.maxCombinedCr)} Cr`, label: 'Illustrative accuracy & paper savings', accent: 'teal' },
      { value: `₹${INVESTMENT_TOTALS.pilotMinLakh}–₹${INVESTMENT_TOTALS.pilotMaxLakh} Lakh`, label: 'CSR & externally funded pilot budget', accent: 'marigold' },
      { value: `${S.pilotDurationDays} Days`, label: 'Amaravati pilot only', accent: 'sky' },
    ],
    zeroCapexNote: 'Target ₹0 upfront government capex (subject to funding confirmation)',
    approvalTitle: 'Our Only Request · Government of Andhra Pradesh & APSRTC',
    approvalRequest:
      'We are seeking only a pilot: a non-exclusive 60-day pilot in Amaravati on ~200 APSRTC buses, subject to CSR funding readiness and technical sign-off.',
    brand: {
      name: 'Transit',
      tagline: 'Digital Mobility. Transparent Governance. Sustainable Revenue.',
      preparedFor: 'Prepared for Government of Andhra Pradesh & APSRTC',
    },
    image: '/images/cover-bus.jpg',
    notes: {
      explain: 'Close with the four highlights, the conditional ₹0 capex statement, and the one request: a non-exclusive 60-day pilot in Amaravati, nothing statewide.',
      numbers: `₹${fmtNum(cons.annualCrExact)}–₹${fmtNum(agg.annualCrExact)} Cr potential gross commercial revenue (25p–₹1 per ticket); ₹${fmtNum(F.minCombinedCr)}–₹${fmtNum(F.maxCombinedCr)} Cr illustrative accuracy and paper savings; ₹${INVESTMENT_TOTALS.pilotMinLakh}–₹${INVESTMENT_TOTALS.pilotMaxLakh} lakh pilot budget; 60 days on about 200 buses, in Amaravati only.`,
      matters: 'A low-risk decision: prove the numbers on 200 buses before any statewide commitment.',
      transition: 'Before questions, one last slide: what everyone gains.',
    },
  },

  /* ── SLIDE 15 · BENEFITS FOR EVERYONE ─────────────────────────────────────── */
  {
    kind: 'tg-benefits-all',
    id: 'slide-15-benefits',
    sectionTitle: 'Benefits for Everyone',
    headline: 'One platform. *Benefits for everyone.*',
    glance: [
      { value: `₹${fmtNum(cons.annualCrExact)}–₹${fmtNum(agg.annualCrExact)} Cr`, label: 'Potential commercial revenue a year', accent: 'emerald' },
      { value: `₹${fmtNum(cons.apsrtcMinCrExact)}–₹${fmtNum(agg.apsrtcMaxCrExact)} Cr`, label: 'APSRTC’s 30%–40% share a year', accent: 'teal' },
      { value: `₹${fmtNum(F.minCombinedCr)}–₹${fmtNum(F.maxCombinedCr)} Cr`, label: 'Illustrative accuracy & paper savings', accent: 'sky' },
      { value: '₹0', label: 'Extra cost to passengers', accent: 'marigold' },
    ],
    groups: [
      {
        icon: 'landmark',
        title: 'Government of AP',
        accent: 'marigold',
        points: [
          'Stree Shakti paid on verified journeys',
          `₹${fmtNum(F.minAccuracyCr)}–${fmtNum(F.maxAccuracyCr)} Cr accuracy on ₹${fmtInrGrouped(S.streeShaktiBudgetCr)} Cr`,
          'Live audit dashboard, any time',
          'Target ₹0 upfront capex',
        ],
      },
      {
        icon: 'bus',
        title: 'APSRTC',
        accent: 'teal',
        points: [
          'New non-fare income stream',
          `₹${fmtNum(F.minPaperSavingCr)}–${fmtNum(F.maxPaperSavingCr)} Cr paper savings a year`,
          `Less cash handling (${S.cashShareOfTicketRevenuePct}% today)`,
          'Route data for better planning',
        ],
      },
      {
        icon: 'users',
        title: 'Passengers',
        accent: 'sky',
        points: [
          'App tickets, email receipts',
          'No change or queue hassles',
          'Live bus tracking & alerts',
          'Contactless in health emergencies',
        ],
      },
      {
        icon: 'shield',
        title: 'Women & Students',
        accent: 'rose',
        points: [
          'Stree Shakti free travel unchanged',
          'Fast, dignified verification',
          'Instant digital concessions',
          'Safety alerts for families',
        ],
      },
      {
        icon: 'store',
        title: 'Local Economy',
        accent: 'emerald',
        points: [
          'Affordable hyperlocal ads',
          'Visibility for SHG products',
          'Offers that bring footfall',
          'Campus & office passes',
        ],
      },
    ],
    footnote: 'Revenue and savings are separate, illustrative estimates, to be verified in the 60-day Amaravati pilot.',
    notes: {
      explain: 'End on who gains: the Government, APSRTC, passengers, women and students, and local businesses. Start with the revenue strip, then move across the five groups.',
      numbers: `₹${fmtNum(cons.annualCrExact)}–₹${fmtNum(agg.annualCrExact)} Cr potential gross commercial revenue a year; APSRTC 30%–40% share ₹${fmtNum(cons.apsrtcMinCrExact)}–₹${fmtNum(agg.apsrtcMaxCrExact)} Cr; illustrative savings ₹${fmtNum(F.minCombinedCr)}–₹${fmtNum(F.maxCombinedCr)} Cr (Stree Shakti accuracy ₹${fmtNum(F.minAccuracyCr)}–${fmtNum(F.maxAccuracyCr)} Cr plus paper ₹${fmtNum(F.minPaperSavingCr)}–${fmtNum(F.maxPaperSavingCr)} Cr); ₹0 extra cost to passengers because sponsors pay for ad slots.`,
      matters: 'Everyone gains and nobody pays more: the State protects its spending, APSRTC earns new income, people travel more easily, and local businesses grow.',
      transition: 'Thank you. We welcome your questions and guidance on the Amaravati pilot.',
    },
  },
]
