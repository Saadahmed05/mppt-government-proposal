import type { IconName } from '../components/Icon'

export type Accent = 'marigold' | 'emerald' | 'teal' | 'sky' | 'rose' | 'orange'

export type SpeakerNotes = {
  explain: string
  numbers: string
  matters: string
  transition: string
}

export type AgendaEntry = {
  num: string
  title: string
  description: string
}

export type AudienceCard = {
  icon: IconName
  name: string
  tagline: string
  accent: Accent
  features: string[]
  benefit: string
}

export type RevenueChannel = {
  num: string
  title: string
  icon: IconName
  accent: Accent
  description: string
  highlight?: string
  visualTag: string
}

export type ScenarioCard = {
  key: 'conservative' | 'moderate' | 'aggressive'
  label: string
  yieldTag: string
  annualCr: string
  annualNumeric: number
  dailyText: string
  monthlyText: string
  accent: Accent
  featured?: boolean
}

export type TimelineStage = {
  days: string
  title: string
  accent: Accent
  items: string[]
}

export type SlideSpec =
  | {
      kind: 'tg-cover'
      id: string
      sectionTitle: string
      title: string
      subtitle: string
      supportingTitle: string
      description: string
      image: string
      meta: { label: string; lines: string[] }[]
      notes: SpeakerNotes
    }
  | {
      kind: 'tg-agenda'
      id: string
      sectionTitle: string
      headline: string
      support: string
      items: AgendaEntry[]
      notes: SpeakerNotes
    }
  | {
      kind: 'tg-audiences'
      id: string
      sectionTitle: string
      headline: string
      image: string
      audiences: AudienceCard[]
      /** Optional band under the cards: contactless travel during health emergencies. */
      healthReady?: { title: string; text: string; points: string[] }
      footnote: string
      notes: SpeakerNotes
    }
  | {
      kind: 'tg-financial-position'
      id: string
      sectionTitle: string
      headline: string
      leftSection: {
        title: string
        subtitle: string
        bars: { label: string; value: string; numeric: number; accent: Accent; note: string }[]
        surplusNote: string
      }
      rightSection: {
        title: string
        items: { value: string; label: string; sub: string; accent: Accent }[]
        combinedTotal: {
          value: string
          label: string
          disclaimer: string
        }
      }
      footnote: string
      notes: SpeakerNotes
    }
  | {
      kind: 'tg-ad-funnel'
      id: string
      sectionTitle: string
      headline: string
      prominentStatement: string
      funnelSteps: { value: string; exactNote?: string; label: string; sub: string; accent: Accent; widthPct: number }[]
      footnote: string
      notes: SpeakerNotes
    }
  | {
      kind: 'tg-revenue-projections'
      id: string
      sectionTitle: string
      headline: string
      supportingHeadline: string
      baselineSummary: string
      formula: string
      scenarios: ScenarioCard[]
      disclaimers: string[]
      footnote: string
      notes: SpeakerNotes
    }
  | {
      kind: 'tg-revenue-channels'
      id: string
      sectionTitle: string
      headline: string
      channels: RevenueChannel[]
      complianceNote: string
      footnote: string
      notes: SpeakerNotes
    }
  | {
      kind: 'tg-gov-benefits'
      id: string
      sectionTitle: string
      headline: string
      subsidySection: {
        title: string
        allocation: string
        allocationLabel: string
        budgetFacts: { value: string; label: string }[]
        highlight: string
        explain: string
        bars: { pctLabel: string; savingsCr: number; highlighted?: boolean }[]
      }
      paperSection: {
        title: string
        value: string
        formulaText: string
      }
      fareSection: {
        title: string
        value: string
        explain: string
      }
      commercialSection: {
        title: string
        highlight: string
        rows: { label: string; gross: string; share: string; accent: Accent }[]
        note: string
      }
      footnote: string
      notes: SpeakerNotes
    }
  | {
      kind: 'tg-csr-investment'
      id: string
      sectionTitle: string
      headline: string
      heroZero: { value: string; label: string; sub: string }
      phase1: {
        title: string
        total: string
        fundingBullets: string[]
        breakdown: { label: string; range: string; maxLakh: number; accent: Accent }[]
      }
      csrFlow: string[]
      socialOutcomes: string[]
      phase2: {
        title: string
        total: string
        items: { label: string; range: string }[]
        note: string
      }
      governanceNote: string
      footnote: string
      notes: SpeakerNotes
    }
  | {
      kind: 'tg-pilot-60'
      id: string
      sectionTitle: string
      headline: string
      indicators: { value: string; label: string; sub: string; accent: Accent }[]
      stages: TimelineStage[]
      locationsNote: string
      successIndicators: string[]
      footnote: string
      notes: SpeakerNotes
    }
  | {
      kind: 'tg-scale-monitoring'
      id: string
      sectionTitle: string
      headline: string
      phases: string[]
      cities: { name: string; x: number; y: number; primary?: boolean; side?: "left" | "right" }[]
      mapCaption: string
      mapFooter: string
      statewideStats: { value: string; label: string; accent: Accent }[]
      dashboardMetrics: { label: string; value: string; accent: Accent }[]
      approvalStatement: string
      footnote: string
      notes: SpeakerNotes
    }
  | {
      kind: 'tg-benefits-all'
      id: string
      sectionTitle: string
      headline: string
      glance: { value: string; label: string; accent: Accent }[]
      groups: { icon: IconName; title: string; accent: Accent; points: string[] }[]
      footnote: string
      notes: SpeakerNotes
    }
  | {
      kind: 'tg-cost-reduction'
      id: string
      sectionTitle: string
      headline: string
      gap: { items: { value: string; label: string; accent: Accent }[]; text: string }
      levers: { icon: IconName; title: string; value: string; who: string; text: string; accent: Accent }[]
      messaging: { title: string; rows: { channel: string; use: string; cost: string; accent: Accent; muted?: boolean }[]; saving: string }
      plus: string
      footnote: string
      notes: SpeakerNotes
    }
  | {
      kind: 'tg-data-insights'
      id: string
      sectionTitle: string
      headline: string
      learn: { title: string; items: string[] }
      segments: { icon: IconName; title: string; accent: Accent; points: string[] }[]
      government: { title: string; items: string[] }
      safeguards: { title: string; items: string[] }
      footnote: string
      notes: SpeakerNotes
    }
  | {
      kind: 'tg-closing'
      id: string
      sectionTitle: string
      headline: string
      highlights: { value: string; label: string; accent: Accent }[]
      zeroCapexNote: string
      approvalTitle: string
      approvalRequest: string
      brand: { name: string; tagline: string; preparedFor: string }
      image: string
      notes: SpeakerNotes
    }

export type SlideKind = SlideSpec['kind']
export type DeckSlide = SlideSpec & { sectionNum: string }
