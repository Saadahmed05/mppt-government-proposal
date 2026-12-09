import type { DeckSlide } from '../content'
import {
  TgAdFunnel,
  TgFinancialPosition,
  TgGovBenefits,
  TgRevenueChannels,
  TgRevenueProjections,
} from '../slides/Financials'
import { TgCsrInvestment, TgPilot60 } from '../slides/Implementation'
import { TgAgenda, TgAudiences, TgBenefitsAll, TgClosing, TgCover } from '../slides/Opening'
import { TgCostReduction, TgDataInsights } from '../slides/Insights'
import { TgScaleMonitoring } from '../slides/Operations'
import { SlideMetaContext } from './slideMeta'

function Layout({ s }: { s: DeckSlide }) {
  switch (s.kind) {
    case 'tg-cover':
      return <TgCover s={s} />
    case 'tg-agenda':
      return <TgAgenda s={s} />
    case 'tg-audiences':
      return <TgAudiences s={s} />
    case 'tg-financial-position':
      return <TgFinancialPosition s={s} />
    case 'tg-ad-funnel':
      return <TgAdFunnel s={s} />
    case 'tg-revenue-projections':
      return <TgRevenueProjections s={s} />
    case 'tg-revenue-channels':
      return <TgRevenueChannels s={s} />
    case 'tg-gov-benefits':
      return <TgGovBenefits s={s} />
    case 'tg-csr-investment':
      return <TgCsrInvestment s={s} />
    case 'tg-pilot-60':
      return <TgPilot60 s={s} />
    case 'tg-scale-monitoring':
      return <TgScaleMonitoring s={s} />
    case 'tg-closing':
      return <TgClosing s={s} />
    case 'tg-cost-reduction':
      return <TgCostReduction s={s} />
    case 'tg-data-insights':
      return <TgDataInsights s={s} />
    case 'tg-benefits-all':
      return <TgBenefitsAll s={s} />
  }
}

/** Renders one slide on the 1920x1080 canvas with its section/page meta. */
export function SlideRenderer({ slide, page, total }: { slide: DeckSlide; page: number; total: number }) {
  return (
    <SlideMetaContext.Provider
      value={{
        sectionNum: slide.sectionNum,
        sectionTitle: slide.sectionTitle,
        page,
        total,
      }}
    >
      <Layout s={slide} />
    </SlideMetaContext.Provider>
  )
}
