import type { DeckSlide } from './types'
import { apPresentation12 } from './ap/presentationAP'

export type { DeckSlide } from './types'

/**
 * The 12-slide presentation for the Government of Andhra Pradesh and APSRTC.
 */
export const slides: DeckSlide[] = apPresentation12.map((s, idx) => ({
  ...s,
  sectionNum: String(idx + 1).padStart(2, '0'),
}))
