/**
 * Every number in the Andhra Pradesh and APSRTC presentation. Slides import from here; nothing is typed by hand.
 * Full precision in the math, rounding only for display.
 *
 * Sources (verification as of December 2026):
 *   [GLANCE] APSRTC "At a Glance" as on 01.10.2026, https://apsrtc.ap.gov.in/images/AT%20a%20GLANCE%20011026.pdf
 *            (scanned image, read cell by cell; official, profit and loss provisional)
 *   [IT]     APSRTC IT initiatives page, https://apsrtc.ap.gov.in/itinitiatives.php (official, undated)
 *   [PRS]    PRS Legislative Research, Andhra Pradesh Budget Analysis 2026-2027 (official budget figures)
 *   [DC]     Deccan Chronicle reports on Stree Shakti (Oct 2026) (reported)
 *   [MKT]    published India messaging rates, Dec 2026, before 18% GST: Meta WhatsApp rate card via resellers,
 *            DLT SMS bulk rate cards, Amazon SES ($0.10 per 1,000). Indicative; to be confirmed in writing
 *   [ASSUMPTION] proposal assumption, to be validated in the pilot
 */

export const SOURCE_INPUTS = {
  // Network and ridership baseline [GLANCE]
  dailyPassengerJourneys: 4_466_000, // passengers per day, Apr to Sep 2026
  buses: 10_363, // buses held, RTC 7,705 + hired 2,658, as on 30.09.2026
  routes: 3_433,
  depots: 129,
  occupancyPct: 84.83, // Apr to Sep 2026
  dailyKmLakh: 37.79, // average daily operation, Apr to Sep 2026

  // Cost and earnings per km, Apr to Jun 2026 [GLANCE]
  grossEarningsPerKmInr: 58.2, // 5,820 paise per km
  costPerKmInr: 62.07, // 6,207 paise per km
  quarterLossCr: 134.89, // profit and loss Apr to Jun 2026, provisional

  // Ticketing [IT]
  cashShareOfTicketRevenuePct: 85, // share of ticket revenue in cash (UTS project text, about 2022)

  // Stree Shakti free travel for women
  streeShaktiBudgetCr: 1420, // [PRS] budget estimate 2026-2027
  streeShaktiMonthlyReimbursementCr: 160, // [DC] reported, Oct 2026
  womenFreeTravelPerDay: 2_400_000, // [DC] reported, Oct 2026
  minReimbursementAccuracy: 0.05, // [ASSUMPTION] illustrative sensitivity
  maxReimbursementAccuracy: 0.08,
  accuracySensitivityRates: [0.01, 0.03, 0.05, 0.08] as const,


  // Messaging cost per message, India, before GST [MKT]
  emailCostPerMessageInr: 0.0088, // Amazon SES $0.10 per 1,000 emails at about ₹88 per US$ [ASSUMPTION fx]
  smsCostPerMessageInr: [0.1, 0.25] as const, // DLT transactional SMS, bulk slabs
  whatsappUtilityCostInr: 0.115, // Meta utility template message, India

  // Adoption and time horizon [ASSUMPTION]
  digitalAdoption: 0.3,
  monthlyDays: 30,
  annualDays: 365,
  impressionsPerTicket: 2.5,

  // Commercial yield per digital ticket, paid by advertisers, never by passengers [ASSUMPTION]
  conservativeYieldInr: 0.25,
  moderateYieldInr: 0.5,
  aggressiveYieldInr: 1.0,

  // Paper ticket savings [ASSUMPTION]
  minPaperReplacement: 0.3,
  maxPaperReplacement: 0.5,
  minPaperUnitCostInr: 0.08,
  maxPaperUnitCostInr: 0.12,

  // Proposed APSRTC share of gross commercial revenue [ASSUMPTION, contractual]
  minApsrtcRevenueShare: 0.3,
  maxApsrtcRevenueShare: 0.4,

  // Pilot and statewide budget [ASSUMPTION, indicative]
  pilotDurationDays: 60,
  pilotTargetBuses: 200,
  pilotBreakdownLakh: {
    appQrEmail: [15, 22] as const,
    timDashboard: [6, 10] as const,
    adServerCloudSecurity: [9, 14] as const,
    onboardingFieldSupport: [5, 9] as const,
  },
  statewideYear1BreakdownCr: {
    cloudEmailSms: [1.55, 2.2] as const,
    regionalAdSales: [0.85, 1.3] as const,
    promotionDepotSupport: [0.8, 1.3] as const,
  },
} as const

/** Standard round-half-up helper for display formatting (never used in intermediate math). */
export function roundDisplay(n: number, decimals = 2): number {
  const factor = 10 ** decimals
  return Math.round((n + Number.EPSILON) * factor) / factor
}

export function fmtNum(n: number, decimals = 2): string {
  return roundDisplay(n, decimals).toLocaleString('en-IN', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  })
}

export function fmtInrGrouped(n: number): string {
  return Math.round(n).toLocaleString('en-IN')
}

const S = SOURCE_INPUTS

// ── Operations and ad funnel ─────────────────────────────────────────────────
export const DERIVED_OPERATIONS = {
  annualPassengerJourneys: S.dailyPassengerJourneys * S.annualDays, // 1,63,00,90,000 (163.01 Cr)
  get annualPassengerJourneysCr() {
    return this.annualPassengerJourneys / 1e7
  },
  dailyDigitalSessions: S.dailyPassengerJourneys * S.digitalAdoption, // 13,39,800
  get dailyDigitalSessionsLakh() {
    return this.dailyDigitalSessions / 1e5
  },
  get annualDigitalSessions() {
    return this.dailyDigitalSessions * S.annualDays // 48,90,27,000
  },
  get dailyImpressions() {
    return this.dailyDigitalSessions * S.impressionsPerTicket // 33,49,500
  },
  get dailyImpressionsLakh() {
    return this.dailyImpressions / 1e5
  },
  get monthlyImpressions() {
    return this.dailyImpressions * S.monthlyDays // 10,04,85,000
  },
  get monthlyImpressionsCr() {
    return this.monthlyImpressions / 1e7
  },
} as const

// ── APSRTC financial position (annualised from per-km figures) and savings ──
const annualKm = S.dailyKmLakh * 1e5 * S.annualDays

export const APSRTC_FINANCE = {
  annualGrossEarningsCr: (S.grossEarningsPerKmInr * annualKm) / 1e7, // 8,027.69
  annualCostCr: (S.costPerKmInr * annualKm) / 1e7, // 8,561.50
  get impliedOperatingGapCr() {
    return this.annualCostCr - this.annualGrossEarningsCr // 533.81
  },
  get costToEarningsPct() {
    return (this.annualCostCr / this.annualGrossEarningsCr) * 100 // 106.65
  },
  gapPerKmInr: S.costPerKmInr - S.grossEarningsPerKmInr, // 3.87
  quarterLossAnnualisedCr: S.quarterLossCr * 4, // 539.56, cross-check

  streeShaktiRunRateCr: S.streeShaktiMonthlyReimbursementCr * 12, // 1,920 reported

  accuracySensitivity: S.accuracySensitivityRates.map((rate) => ({
    rate,
    pctLabel: `${Math.round(rate * 100)}%`,
    savingsCr: S.streeShaktiBudgetCr * rate,
  })),
  minAccuracyCr: S.streeShaktiBudgetCr * S.minReimbursementAccuracy, // 71.00
  maxAccuracyCr: S.streeShaktiBudgetCr * S.maxReimbursementAccuracy, // 113.60

  minPaperSavingCr:
    (S.dailyPassengerJourneys * S.annualDays * S.minPaperReplacement * S.minPaperUnitCostInr) / 1e7, // 3.91
  maxPaperSavingCr:
    (S.dailyPassengerJourneys * S.annualDays * S.maxPaperReplacement * S.maxPaperUnitCostInr) / 1e7, // 9.78

  get minCombinedCr() {
    return this.minAccuracyCr + this.minPaperSavingCr // 74.91
  },
  get maxCombinedCr() {
    return this.maxAccuracyCr + this.maxPaperSavingCr // 123.38
  },
} as const

// ── Commercial revenue scenarios ─────────────────────────────────────────────
export type ScenarioKey = 'conservative' | 'moderate' | 'aggressive'

export function computeScenario(key: ScenarioKey, label: string, yieldInr: number, accent: 'sky' | 'marigold' | 'emerald') {
  const dailyInr = DERIVED_OPERATIONS.dailyDigitalSessions * yieldInr
  const monthlyInr = dailyInr * S.monthlyDays
  const annualInr = dailyInr * S.annualDays
  const annualCrExact = annualInr / 1e7
  return {
    key,
    label,
    accent,
    yieldInr,
    yieldLabel: yieldInr >= 1 ? `₹${yieldInr.toFixed(2)}` : `${Math.round(yieldInr * 100)} Paise`,
    dailyLakhExact: dailyInr / 1e5,
    monthlyCrExact: monthlyInr / 1e7,
    annualCrExact,
    apsrtcMinCrExact: annualCrExact * S.minApsrtcRevenueShare,
    apsrtcMaxCrExact: annualCrExact * S.maxApsrtcRevenueShare,
  }
}

export const COMMERCIAL_SCENARIOS = {
  conservative: computeScenario('conservative', 'Conservative', S.conservativeYieldInr, 'sky'),
  moderate: computeScenario('moderate', 'Moderate', S.moderateYieldInr, 'marigold'),
  aggressive: computeScenario('aggressive', 'Aggressive', S.aggressiveYieldInr, 'emerald'),
} as const

export const SCENARIO_LIST = [
  COMMERCIAL_SCENARIOS.conservative,
  COMMERCIAL_SCENARIOS.moderate,
  COMMERCIAL_SCENARIOS.aggressive,
] as const

// ── Messaging: one message per digital ticket for a year, statewide ─────────
export const MESSAGING = {
  annualTickets: DERIVED_OPERATIONS.dailyDigitalSessions * S.annualDays, // 48,90,27,000
  get emailAnnualCr() {
    return (this.annualTickets * S.emailCostPerMessageInr) / 1e7 // 0.43
  },
  get smsMinAnnualCr() {
    return (this.annualTickets * S.smsCostPerMessageInr[0]) / 1e7 // 4.89
  },
  get smsMaxAnnualCr() {
    return (this.annualTickets * S.smsCostPerMessageInr[1]) / 1e7 // 12.23
  },
  get whatsappAnnualCr() {
    return (this.annualTickets * S.whatsappUtilityCostInr) / 1e7 // 5.62
  },
}

// ── Pilot ────────────────────────────────────────────────────────────────────
export const PILOT = {
  /** APSRTC network average journeys per bus per day × pilot buses (estimate; Amaravati route data to come from APSRTC). */
  dailyJourneys: (S.dailyPassengerJourneys / S.buses) * S.pilotTargetBuses, // 86,191
  /** Stree Shakti scans if 30% of women's free journeys move to digital passes (illustrative). */
  womenDigitalScansPerDay: S.womenFreeTravelPerDay * S.digitalAdoption, // 7,20,000
}

const b = S.pilotBreakdownLakh
const sw = S.statewideYear1BreakdownCr
export const INVESTMENT_TOTALS = {
  pilotMinLakh: b.appQrEmail[0] + b.timDashboard[0] + b.adServerCloudSecurity[0] + b.onboardingFieldSupport[0], // 35
  pilotMaxLakh: b.appQrEmail[1] + b.timDashboard[1] + b.adServerCloudSecurity[1] + b.onboardingFieldSupport[1], // 55
  statewideMinCr: sw.cloudEmailSms[0] + sw.regionalAdSales[0] + sw.promotionDepotSupport[0], // 3.20
  statewideMaxCr: sw.cloudEmailSms[1] + sw.regionalAdSales[1] + sw.promotionDepotSupport[1], // 4.80
} as const
