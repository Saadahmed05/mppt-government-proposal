import { slides } from '../content'
import { DeckContext } from './context'
import { SlideRenderer } from './SlideRenderer'
import { H, W } from './Stage'

const T = 0.2

/** Grid of all 18 slides (press O). Click any slide to jump directly. */
export function Overview({
  current,
  onPick,
  onClose,
}: {
  current: number
  showDraft?: boolean
  onPick: (i: number) => void
  onClose: () => void
}) {
  const thumbW = Math.round(W * T)
  const thumbH = Math.round(H * T)
  return (
    <div className="fixed inset-0 z-30 overflow-y-auto bg-[#06080A]/95 p-10 backdrop-blur" onClick={onClose}>
      <div className="mx-auto flex max-w-[1700px] flex-wrap justify-center gap-6">
        {slides.map((s, i) => (
          <button
            key={s.id}
            style={{ width: thumbW }}
            onClick={(e) => {
              e.stopPropagation()
              onPick(i)
            }}
            className={`overflow-hidden rounded-xl text-left transition-transform hover:scale-[1.02] ${i === current ? 'ring-2 ring-marigold' : 'ring-1 ring-line hover:ring-line-strong'}`}
          >
            <div className="relative overflow-hidden bg-ink" style={{ width: thumbW, height: thumbH }}>
              <div className="pointer-events-none absolute left-0 top-0 origin-top-left" style={{ width: W, height: H, transform: `scale(${T})` }}>
                <DeckContext.Provider value={{ mode: 'thumb', showDraft: false, index: i, total: slides.length }}>
                  <SlideRenderer slide={s} page={i + 1} total={slides.length} />
                </DeckContext.Provider>
              </div>
            </div>
            <div className="flex justify-between bg-ink-2 px-3 py-2 font-mono text-[13px] text-mute">
              <span className="font-semibold text-marigold">{String(i + 1).padStart(2, '0')}</span>
              <span className="truncate pl-3">{s.sectionTitle}</span>
            </div>
          </button>
        ))}
      </div>
    </div>
  )
}
