/**
 * Small SVG chart set for the executive report. Every value is passed in from
 * model.ts or evidence.ts; nothing here holds data. viewBox widths match the
 * printed width in CSS pixels so text sizes stay readable in the PDF.
 */
import type { ReactNode } from 'react'

export const C = {
  navy: '#12305a',
  teal: '#0d7a6f',
  amber: '#c98512',
  sky: '#8fb3dc',
  grey: '#b9c2cf',
  red: '#c2503d',
  ink: '#0f1b2d',
  mute: '#5d6b80',
  line: '#e2e6ec',
}
export const SCEN_COLORS = [C.sky, C.navy, C.teal]

const fmt = (n: number, d = 1) => n.toLocaleString('en-IN', { minimumFractionDigits: d, maximumFractionDigits: d })

function Frame({ title, note, legend, children }: { title: string; note?: ReactNode; legend?: { name: string; color: string; hatch?: boolean }[]; children: ReactNode }) {
  return (
    <figure className="chart">
      <figcaption className="chart-title">{title}</figcaption>
      {legend && (
        <div className="chart-legend">
          {legend.map((l) => (
            <span key={l.name}>
              <i style={{ background: l.color }} className={l.hatch ? 'hatch' : undefined} />
              {l.name}
            </span>
          ))}
        </div>
      )}
      {children}
      {note && <div className="chart-note">{note}</div>}
    </figure>
  )
}

/** Horizontal bars, one value per row. */
export function HBars({ title, items, w = 330, note, unit = '' }: { title: string; items: { label: string; value: number; display?: string; color?: string; muted?: boolean }[]; w?: number; note?: ReactNode; unit?: string }) {
  const max = Math.max(...items.map((i) => i.value))
  const lw = 104
  const row = 30
  const h = items.length * row + 6
  const bw = w - lw - 74
  return (
    <Frame title={title} note={note}>
      <svg viewBox={`0 0 ${w} ${h}`} role="img" aria-label={title}>
        <defs>
          <pattern id="hatch" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <rect width="6" height="6" fill="#dfe6ef" />
            <line x1="0" y1="0" x2="0" y2="6" stroke={C.sky} strokeWidth="3" />
          </pattern>
        </defs>
        {items.map((it, i) => {
          const y = i * row + 4
          const len = Math.max(2, (it.value / max) * bw)
          return (
            <g key={it.label}>
              <text x={0} y={y + 15} className="t-lab">{it.label}</text>
              <rect x={lw} y={y + 3} width={len} height={17} rx={3} fill={it.muted ? 'url(#hatch)' : it.color ?? C.navy} />
              <text x={lw + len + 6} y={y + 15.5} className="t-val">{it.display ?? `${fmt(it.value, 0)}${unit}`}</text>
            </g>
          )
        })}
      </svg>
    </Frame>
  )
}

/** Vertical grouped bars: categories × series. */
export function GroupedBars({ title, categories, series, w = 340, h = 190, note, decimals = 0 }: { title: string; categories: string[]; series: { name: string; color: string; values: number[] }[]; w?: number; h?: number; note?: ReactNode; decimals?: number }) {
  const max = Math.max(...series.flatMap((s) => s.values)) * 1.12
  const top = 14
  const bottom = 34
  const left = 4
  const ph = h - top - bottom
  const gw = (w - left) / categories.length
  const bw = Math.min(22, (gw - 14) / series.length)
  return (
    <Frame title={title} note={note} legend={series.map((s) => ({ name: s.name, color: s.color }))}>
      <svg viewBox={`0 0 ${w} ${h}`} role="img" aria-label={title}>
        <line x1={0} x2={w} y1={top + ph} y2={top + ph} stroke={C.line} />
        {categories.map((c, ci) => {
          const gx = left + ci * gw + (gw - bw * series.length) / 2
          return (
            <g key={c}>
              {series.map((s, si) => {
                const v = s.values[ci]
                const bh = (v / max) * ph
                const x = gx + si * bw
                return (
                  <g key={s.name}>
                    <rect x={x + 1} y={top + ph - bh} width={bw - 2} height={bh} rx={2} fill={s.color} />
                    <text x={x + bw / 2} y={top + ph - bh - 3} textAnchor="middle" className="t-small">{fmt(v, decimals)}</text>
                  </g>
                )
              })}
              {c.split(' ').map((line, li, all) => (
                <text key={line} x={left + ci * gw + gw / 2} y={h - (all.length === 1 ? 13 : 20 - li * 13)} textAnchor="middle" className="t-lab">{line}</text>
              ))}
            </g>
          )
        })}
      </svg>
    </Frame>
  )
}

/** Line chart across a few x points, one line per series, with end labels. */
export function Lines({ title, xs, series, w = 340, h = 190, note }: { title: string; xs: string[]; series: { name: string; color: string; values: number[] }[]; w?: number; h?: number; note?: ReactNode }) {
  const max = Math.max(...series.flatMap((s) => s.values)) * 1.08
  const top = 14
  const bottom = 24
  const left = 30
  const right = 52
  const ph = h - top - bottom
  const px = (i: number) => left + (i * (w - left - right)) / (xs.length - 1)
  const py = (v: number) => top + ph - (v / max) * ph
  const step = [10, 20, 25, 50, 100, 200, 250, 500, 1000].find((s) => max / s <= 5) ?? 1000
  const ticks = Array.from({ length: Math.floor(max / step) + 1 }, (_, i) => i * step)
  return (
    <Frame title={title} note={note} legend={series.map((s) => ({ name: s.name, color: s.color }))}>
      <svg viewBox={`0 0 ${w} ${h}`} role="img" aria-label={title}>
        {ticks.map((t) => (
          <g key={t}>
            <line x1={left} x2={w - right} y1={py(t)} y2={py(t)} stroke={C.line} />
            <text x={left - 5} y={py(t) + 3.5} textAnchor="end" className="t-small">{t}</text>
          </g>
        ))}
        {xs.map((x, i) => (
          <text key={x} x={px(i)} y={h - 7} textAnchor="middle" className="t-lab">{x}</text>
        ))}
        {series.map((s) => (
          <g key={s.name}>
            <polyline points={s.values.map((v, i) => `${px(i)},${py(v)}`).join(' ')} fill="none" stroke={s.color} strokeWidth={2.4} />
            {s.values.map((v, i) => (
              <circle key={i} cx={px(i)} cy={py(v)} r={3.2} fill="#fff" stroke={s.color} strokeWidth={2} />
            ))}
            <text x={px(xs.length - 1) + 7} y={py(s.values[s.values.length - 1]) + 4} className="t-val">{fmt(s.values[s.values.length - 1], 0)}</text>
          </g>
        ))}
      </svg>
    </Frame>
  )
}

/** Horizontal 100%-style stacked bars sized to their totals. */
export function Stacked({ title, rows, segments, w = 340, note }: { title: string; rows: string[]; segments: { name: string; color: string; values: number[] }[]; w?: number; note?: ReactNode }) {
  const totals = rows.map((_, i) => segments.reduce((a, s) => a + s.values[i], 0))
  const max = Math.max(...totals)
  const lw = 84
  const row = 34
  const h = rows.length * row + 4
  const bw = w - lw - 46
  return (
    <Frame title={title} note={note} legend={segments.map((s) => ({ name: s.name, color: s.color }))}>
      <svg viewBox={`0 0 ${w} ${h}`} role="img" aria-label={title}>
        {rows.map((r, i) => {
          let x = lw
          const y = i * row + 4
          return (
            <g key={r}>
              <text x={0} y={y + 16} className="t-lab">{r}</text>
              {segments.map((s) => {
                const len = (s.values[i] / max) * bw
                const el = (
                  <g key={s.name}>
                    <rect x={x} y={y + 3} width={Math.max(0, len - 1)} height={20} fill={s.color} />
                    {len > 30 && (
                      <text x={x + len / 2} y={y + 17} textAnchor="middle" className="t-in">{fmt(s.values[i], 0)}</text>
                    )}
                  </g>
                )
                x += len
                return el
              })}
              <text x={x + 5} y={y + 17} className="t-val">{fmt(totals[i], 0)}</text>
            </g>
          )
        })}
      </svg>
    </Frame>
  )
}

/** Waterfall: totals are full bars, steps float. */
export function Waterfall({ title, steps, w = 340, h = 200, note, decimals = 0, prefix = '' }: { title: string; steps: { label: string; value: number; kind: 'total' | 'minus' | 'part' }[]; w?: number; h?: number; note?: ReactNode; decimals?: number; prefix?: string }) {
  const max = Math.max(...steps.map((s) => s.value)) * 1.1
  const top = 16
  const bottom = 34
  const ph = h - top - bottom
  const bw = w / steps.length
  let level = 0
  const bars = steps.map((s) => {
    let y0: number
    let y1: number
    if (s.kind === 'total') {
      y0 = 0
      y1 = s.value
      level = s.value
    } else if (s.kind === 'minus') {
      y1 = level
      y0 = level - s.value
      level = y0
    } else {
      y0 = level - s.value
      y1 = level
      level = y0
    }
    return { ...s, y0, y1 }
  })
  const color = { total: C.navy, minus: C.grey, part: C.teal }
  return (
    <Frame title={title} note={note}>
      <svg viewBox={`0 0 ${w} ${h}`} role="img" aria-label={title}>
        <line x1={0} x2={w} y1={top + ph} y2={top + ph} stroke={C.line} />
        {bars.map((b, i) => {
          const x = i * bw + 6
          const yTop = top + ph - (b.y1 / max) * ph
          const hh = ((b.y1 - b.y0) / max) * ph
          const words = b.label.split(' ')
          const mid = Math.ceil(words.length / 2)
          return (
            <g key={b.label}>
              <rect x={x} y={yTop} width={bw - 12} height={Math.max(1, hh)} rx={2} fill={b.label.toLowerCase().includes('government') ? C.amber : color[b.kind]} />
              <text x={x + (bw - 12) / 2} y={yTop - 4} textAnchor="middle" className="t-val">{(b.kind === 'minus' ? '−' : '') + prefix + fmt(b.value, decimals)}</text>
              <text x={x + (bw - 12) / 2} y={h - 19} textAnchor="middle" className="t-small">{words.slice(0, mid).join(' ')}</text>
              <text x={x + (bw - 12) / 2} y={h - 7} textAnchor="middle" className="t-small">{words.slice(mid).join(' ')}</text>
            </g>
          )
        })}
      </svg>
    </Frame>
  )
}

/** Donut with centre label. */
export function Donut({ title, segments, center, sub, size = 150, note }: { title: string; segments: { name: string; value: number; color: string }[]; center: string; sub: string; size?: number; note?: ReactNode }) {
  const total = segments.reduce((a, s) => a + s.value, 0)
  const r = size / 2 - 14
  const circ = 2 * Math.PI * r
  let off = 0
  return (
    <Frame title={title} note={note} legend={segments.map((s) => ({ name: `${s.name} ${Math.round((s.value / total) * 100)}%`, color: s.color }))}>
      <svg viewBox={`0 0 ${size} ${size}`} role="img" aria-label={title} className="donut">
        <g transform={`rotate(-90 ${size / 2} ${size / 2})`}>
          {segments.map((s) => {
            const len = (s.value / total) * circ
            const el = <circle key={s.name} cx={size / 2} cy={size / 2} r={r} fill="none" stroke={s.color} strokeWidth={22} strokeDasharray={`${len} ${circ - len}`} strokeDashoffset={-off} />
            off += len
            return el
          })}
        </g>
        <text x={size / 2} y={size / 2 + 2} textAnchor="middle" className="t-big">{center}</text>
        <text x={size / 2} y={size / 2 + 18} textAnchor="middle" className="t-small">{sub}</text>
      </svg>
    </Frame>
  )
}
