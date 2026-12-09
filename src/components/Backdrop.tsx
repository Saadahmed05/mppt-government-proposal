const grain =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.5'/%3E%3C/svg%3E\")"

import { useDeck } from '../deck/context'

/** Ambient background: two soft glows + film grain. `variant` shifts glow placement for rhythm. */
export function Backdrop({ variant = 'a' }: { variant?: 'a' | 'b' | 'c' }) {
  // Grain is skipped in print: blend-mode noise forces full-page rasterisation (≈50 MB PDFs)
  const { mode } = useDeck()
  const pos = {
    a: { m: 'right-[-420px] top-[-520px]', t: 'left-[-520px] bottom-[-640px]' },
    b: { m: 'left-[-380px] top-[-560px]', t: 'right-[-560px] bottom-[-600px]' },
    c: { m: 'left-1/2 -translate-x-1/2 top-[-700px]', t: 'right-[-600px] bottom-[-700px]' },
  }[variant]
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0">
      <div className={`glow-marigold absolute h-[1200px] w-[1200px] ${pos.m}`} />
      <div className={`glow-teal absolute h-[1300px] w-[1300px] ${pos.t}`} />
      {mode === 'present' && <div className="absolute inset-0 opacity-[0.07] mix-blend-overlay" style={{ backgroundImage: grain }} />}
    </div>
  )
}
