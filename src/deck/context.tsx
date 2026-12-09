import { createContext, useContext } from 'react'

export type DeckMode = 'present' | 'print' | 'thumb'

export type DeckCtx = {
  /** present = animated; print/thumb = render final state, no motion */
  mode: DeckMode
  /** Show DRAFT marks on unverified figures (dev server, or ?review) */
  showDraft: boolean
  index: number
  total: number
}

export const DeckContext = createContext<DeckCtx>({ mode: 'present', showDraft: false, index: 0, total: 0 })
export const useDeck = () => useContext(DeckContext)
export const useIsStatic = () => useDeck().mode !== 'present'

const params = typeof window === 'undefined' ? new URLSearchParams() : new URLSearchParams(window.location.search)
export const urlFlags = {
  print: params.has('print'),
  review: params.has('review'),
  clean: params.has('clean'),
}
export const defaultShowDraft = urlFlags.review || (import.meta.env.DEV && !urlFlags.clean && !urlFlags.print)
