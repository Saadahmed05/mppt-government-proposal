import { useEffect } from 'react'
import { slides } from '../content'
import { DeckContext, defaultShowDraft } from './context'
import { SlideRenderer } from './SlideRenderer'

/** ?print — every slide stacked at 1920x1080, one per page, no motion. Used by `npm run export:pdf`. */
export function PrintDeck() {
  useEffect(() => {
    document.body.style.overflow = 'visible'
    void document.fonts.ready.then(() => {
      document.body.dataset.ready = '1'
    })
  }, [])
  return (
    <DeckContext.Provider value={{ mode: 'print', showDraft: defaultShowDraft, index: 0, total: slides.length }}>
      {slides.map((s, i) => (
        <div key={s.id} className="relative h-[1080px] w-[1920px] overflow-hidden" style={{ breakAfter: 'page' }}>
          <SlideRenderer slide={s} page={i + 1} total={slides.length} />
        </div>
      ))}
    </DeckContext.Provider>
  )
}
