import { AnimatePresence, motion } from 'motion/react'
import { useCallback, useEffect, useRef, useState } from 'react'
import { slides } from '../content'
import { DeckContext } from './context'
import { NotesPanel } from './NotesPanel'
import { Overview } from './Overview'
import { SlideRenderer } from './SlideRenderer'
import { Stage } from './Stage'

const readHash = (total: number) => {
  const n = parseInt(window.location.hash.replace('#', ''), 10)
  return Number.isFinite(n) ? Math.min(Math.max(n - 1, 0), total - 1) : 0
}

const SHORTCUTS: [string, string][] = [
  ['→ / Space / PgDn', 'Next slide'],
  ['← / Shift+Space / PgUp', 'Previous slide'],
  ['Home / End', 'First / last slide'],
  ['O', 'Overview grid (18 slides)'],
  ['N', 'Structured speaker notes'],
  ['F', 'Toggle fullscreen'],
  ['Esc', 'Exit fullscreen / close panel'],
  ['?print', 'Print / 16:9 PDF layout'],
]

/** Interactive presenter: keyboard / touch navigation, overview, notes, fullscreen. */
export function Deck() {
  const total = slides.length
  const [index, setIndex] = useState(() => readHash(total))
  const [overview, setOverview] = useState(false)
  const [notes, setNotes] = useState(false)
  const [help, setHelp] = useState(false)
  const [isFullscreen, setIsFullscreen] = useState(false)
  const touchX = useRef<number | null>(null)

  const go = useCallback((i: number) => setIndex(Math.min(Math.max(i, 0), total - 1)), [total])

  useEffect(() => {
    window.history.replaceState(null, '', `${window.location.search}#${index + 1}`)
  }, [index])

  useEffect(() => {
    const onHash = () => setIndex(readHash(total))
    const onFs = () => setIsFullscreen(!!document.fullscreenElement)
    window.addEventListener('hashchange', onHash)
    document.addEventListener('fullscreenchange', onFs)
    return () => {
      window.removeEventListener('hashchange', onHash)
      document.removeEventListener('fullscreenchange', onFs)
    }
  }, [total])

  const toggleFullscreen = useCallback(() => {
    if (document.fullscreenElement) void document.exitFullscreen()
    else void document.documentElement.requestFullscreen()
  }, [])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return
      switch (e.key) {
        case 'ArrowRight':
        case 'ArrowDown':
        case 'PageDown':
          e.preventDefault()
          go(index + 1)
          break
        case ' ':
          e.preventDefault()
          go(e.shiftKey ? index - 1 : index + 1)
          break
        case 'ArrowLeft':
        case 'ArrowUp':
        case 'PageUp':
        case 'Backspace':
          e.preventDefault()
          go(index - 1)
          break
        case 'Home':
          e.preventDefault()
          go(0)
          break
        case 'End':
          e.preventDefault()
          go(total - 1)
          break
        case 'f':
        case 'F':
          toggleFullscreen()
          break
        case 'o':
        case 'O':
          setOverview((v) => !v)
          break
        case 'Escape':
          if (overview || help || notes) {
            setOverview(false)
            setHelp(false)
            setNotes(false)
          } else if (document.fullscreenElement) {
            void document.exitFullscreen()
          }
          break
        case 'n':
        case 'N':
          setNotes((v) => !v)
          break
        case '?':
          setHelp((v) => !v)
          break
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [go, index, total, overview, help, notes, toggleFullscreen])

  const slide = slides[index]
  const controls = [
    { label: '←', title: 'Previous (←)', on: () => go(index - 1) },
    { label: `${String(index + 1).padStart(2, '0')}/${total}`, title: 'Slide overview (O)', on: () => setOverview(true), mono: true },
    { label: '→', title: 'Next (→ / Space)', on: () => go(index + 1) },
    { label: 'Notes', title: 'Speaker notes (N)', on: () => setNotes((v) => !v), mono: true },
    { label: isFullscreen ? 'Exit' : '⛶', title: 'Fullscreen (F)', on: toggleFullscreen, mono: isFullscreen },
    { label: '?', title: 'Keyboard shortcuts (?)', on: () => setHelp((v) => !v) },
  ]

  return (
    <DeckContext.Provider value={{ mode: 'present', showDraft: false, index, total }}>
      <div
        onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
        onTouchEnd={(e) => {
          if (touchX.current === null) return
          const dx = e.changedTouches[0].clientX - touchX.current
          if (Math.abs(dx) > 50) go(index + (dx < 0 ? 1 : -1))
          touchX.current = null
        }}
      >
        <Stage>
          <AnimatePresence initial={false} mode="sync">
            <motion.div
              key={slide.id}
              className="absolute inset-0"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            >
              <SlideRenderer slide={slide} page={index + 1} total={total} />
            </motion.div>
          </AnimatePresence>
        </Stage>
      </div>

      {/* Subtle top slide progress indicator */}
      <div className="fixed inset-x-0 top-0 z-20 h-[3px] bg-white/[0.05]">
        <div className="h-full bg-marigold transition-[width] duration-300 ease-out" style={{ width: `${((index + 1) / total) * 100}%` }} />
      </div>

      {/* Subtle bottom-right presenter controls (reveals on hover/focus without obstructing slide text) */}
      <div className="group fixed bottom-0 right-0 z-20 p-3">
        <div className="flex items-center gap-1.5 rounded-full border border-line bg-ink-2/95 px-2.5 py-1.5 opacity-0 shadow-lg backdrop-blur transition-opacity duration-200 group-hover:opacity-100 focus-within:opacity-100">
          {controls.map((b) => (
            <button
              key={b.title}
              title={b.title}
              aria-label={b.title}
              onClick={b.on}
              className={`flex h-9 items-center justify-center rounded-full px-3 text-mute transition-colors hover:bg-white/10 hover:text-paper ${b.mono ? 'font-mono text-[13px]' : 'text-[16px]'}`}
            >
              {b.label}
            </button>
          ))}
        </div>
      </div>

      {notes && <NotesPanel index={index} onClose={() => setNotes(false)} />}
      {overview && (
        <Overview
          current={index}
          showDraft={false}
          onPick={(i) => {
            go(i)
            setOverview(false)
          }}
          onClose={() => setOverview(false)}
        />
      )}
      {help && (
        <div className="fixed inset-0 z-40 flex items-center justify-center bg-black/70 backdrop-blur-sm" onClick={() => setHelp(false)}>
          <div className="card w-[480px] bg-ink-2 p-8 text-[16px] text-mute" onClick={(e) => e.stopPropagation()}>
            <div className="eyebrow mb-5 text-marigold">Presentation Shortcuts</div>
            {SHORTCUTS.map(([k, v]) => (
              <div key={k} className="flex justify-between border-b border-line py-2.5">
                <span className="font-mono text-paper">{k}</span>
                <span>{v}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </DeckContext.Provider>
  )
}
