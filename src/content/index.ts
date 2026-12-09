import type { DeckSlide } from './types'
import { apPresentation15 } from './ap/presentationAP'

export type { DeckSlide } from './types'

/**
 * The 15-slide presentation for the Government of Andhra Pradesh and APSRTC.
 */
export const slides: DeckSlide[] = apPresentation15.map((s, idx) => ({
  ...s,
  sectionNum: String(idx + 1).padStart(2, '0'),
}))
