import type { DeckSlide } from './types'
import { apPresentation13 } from './ap/presentationAP'

export type { DeckSlide } from './types'

/**
 * The 13-slide presentation for the Government of Andhra Pradesh and APSRTC.
 */
export const slides: DeckSlide[] = apPresentation13.map((s, idx) => ({
  ...s,
  sectionNum: String(idx + 1).padStart(2, '0'),
}))
