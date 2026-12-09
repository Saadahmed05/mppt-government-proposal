import { slides } from '../content'

const titleOf = (i: number) => {
  const s = slides[i]
  if (!s) return '— End of presentation —'
  if ('headline' in s) return s.headline.replaceAll('*', '')
  if ('title' in s) return s.title
  return 'Closing'
}

/** Structured speaker notes drawer for formal ministerial briefings (press N). */
export function NotesPanel({ index, onClose }: { index: number; onClose: () => void }) {
  const s = slides[index]
  return (
    <div className="fixed inset-x-0 bottom-0 z-30 border-t border-line-strong bg-ink-2/98 px-10 py-6 shadow-2xl backdrop-blur-md">
      <div className="mx-auto flex max-w-[1600px] items-start gap-10">
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-4">
            <span className="eyebrow text-marigold">
              Speaker Notes · Slide {String(index + 1).padStart(2, '0')} / {String(slides.length).padStart(2, '0')} · {s.sectionTitle}
            </span>
          </div>
          <div className="mt-4 grid grid-cols-3 gap-6">
            <div className="rounded-xl border border-line bg-ink/60 p-4">
              <div className="font-mono text-[12px] uppercase tracking-[0.14em] text-marigold">What to explain</div>
              <p className="mt-2 text-[16px] leading-relaxed text-paper">{s.notes.explain}</p>
            </div>
            <div className="rounded-xl border border-line bg-ink/60 p-4">
              <div className="font-mono text-[12px] uppercase tracking-[0.14em] text-emerald">How to explain the numbers</div>
              <p className="mt-2 text-[16px] leading-relaxed text-paper">{s.notes.numbers}</p>
            </div>
            <div className="rounded-xl border border-line bg-ink/60 p-4">
              <div className="font-mono text-[12px] uppercase tracking-[0.14em] text-sky">Why it matters to Government</div>
              <p className="mt-2 text-[16px] leading-relaxed text-paper">{s.notes.matters}</p>
            </div>
          </div>
        </div>
        <div className="w-[310px] shrink-0 border-l border-line pl-6">
          <div className="font-mono text-[12px] uppercase tracking-[0.14em] text-teal">Transition to next slide</div>
          <p className="mt-2 text-[15px] leading-relaxed text-mute">{s.notes.transition}</p>
          <div className="mt-4 font-mono text-[12px] uppercase tracking-[0.14em] text-faint">Up next</div>
          <p className="mt-1 text-[15px] leading-snug text-paper">{titleOf(index + 1)}</p>
        </div>
        <button
          onClick={onClose}
          aria-label="Close speaker notes"
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-line text-[20px] text-mute transition-colors hover:bg-white/10 hover:text-paper"
        >
          ×
        </button>
      </div>
    </div>
  )
}
