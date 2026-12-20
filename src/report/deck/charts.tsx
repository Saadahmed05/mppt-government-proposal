/**
 * Slide charts. Each renders an SVG for the web and carries its data in
 * data-chart, so the PowerPoint export can draw the same chart natively.
 */
export const COL = { navy: '#0B2E59', blue: '#2563A8', sky: '#8DB8E6', ink: '#0F1B2D', mute: '#5B6B80', line: '#DCE3EC' }
const FONT = 'var(--sans)'

export function BarChart({ items, w, h }: { items: { label: string; value: number }[]; w: number; h: number }) {
  const top = 24, bottom = 44, pad = 10
  const max = Math.max(...items.map((i) => i.value))
  const slot = (w - pad * 2) / items.length
  const bw = slot * 0.56
  const ph = h - top - bottom
  const spec = { type: 'bar', categories: items.map((i) => i.label), series: [{ name: 'Year 3, planning case (₹ crore)', values: items.map((i) => i.value), color: COL.blue }], fmt: '"₹"#,##0' }
  return (
    <div className="chart" data-chart={JSON.stringify(spec)} style={{ width: w, height: h }}>
      <svg viewBox={`0 0 ${w} ${h}`} width={w} height={h} role="img" aria-label="Year-3 planning-case advertising revenue by state, in ₹ crore">
        {items.map((it, k) => {
          const bh = (it.value / max) * ph
          const x = pad + slot * k + (slot - bw) / 2
          const y = top + ph - bh
          const words = it.label.split(' ')
          return (
            <g key={it.label}>
              <rect x={x} y={y} width={bw} height={bh} rx={4} fill={COL.blue} />
              <text x={x + bw / 2} y={y - 8} textAnchor="middle" fontSize={17} fontWeight={700} fill={COL.ink} fontFamily={FONT}>
                ₹{it.value}
              </text>
              {words.map((wd, j) => (
                <text key={j} x={x + bw / 2} y={top + ph + 19 + j * 17} textAnchor="middle" fontSize={14} fill={COL.mute} fontFamily={FONT}>
                  {wd}
                </text>
              ))}
            </g>
          )
        })}
        <line x1={pad} x2={w - pad} y1={top + ph} y2={top + ph} stroke={COL.line} />
      </svg>
    </div>
  )
}

export function LineChart({ xs, series, w, h }: { xs: string[]; series: { name: string; values: number[]; color: string }[]; w: number; h: number }) {
  const side = 30, top = 12, bottom = 30
  const max = Math.max(...series.flatMap((x) => x.values)) * 1.05
  const X = (i: number) => side + ((w - side * 2) * i) / (xs.length - 1)
  const Y = (v: number) => top + (h - top - bottom) * (1 - v / max)
  const spec = { type: 'line', categories: xs, series: series.map((x) => ({ name: x.name, values: x.values, color: x.color })), fmt: '"₹"#,##0', labels: false }
  return (
    <div className="chart" data-chart={JSON.stringify(spec)} style={{ width: w, height: h }}>
      <svg viewBox={`0 0 ${w} ${h}`} width={w} height={h} role="img" aria-label="Projected four-state advertising revenue in ₹ crore, years 1 to 3: planning case and accelerated target">
        <line x1={8} x2={w - 8} y1={Y(0)} y2={Y(0)} stroke={COL.line} />
        {xs.map((x, i) => (
          <text key={x} x={X(i)} y={Y(0) + 20} textAnchor="middle" fontSize={14} fill={COL.mute} fontFamily={FONT}>
            {x}
          </text>
        ))}
        {series.map((se) => (
          <g key={se.name}>
            <polyline points={se.values.map((v, i) => `${X(i)},${Y(v)}`).join(' ')} fill="none" stroke={se.color} strokeWidth={3.5} />
            {se.values.map((v, i) => (
              <circle key={i} cx={X(i)} cy={Y(v)} r={5} fill={se.color} />
            ))}
          </g>
        ))}
      </svg>
    </div>
  )
}

export function DonutChart({ parts, w }: { parts: { name: string; value: number; color: string }[]; w: number }) {
  const r = w / 2 - 12, c = w / 2, sw = 26
  const total = parts.reduce((a, p) => a + p.value, 0)
  let acc = 0
  const spec = { type: 'doughnut', categories: parts.map((p) => p.name), series: [{ name: 'Share', values: parts.map((p) => p.value), colors: parts.map((p) => p.color) }] }
  return (
    <div className="donut" style={{ width: w, height: w }}>
    <div className="chart" data-chart={JSON.stringify(spec)} style={{ width: w, height: w }}>
      <svg viewBox={`0 0 ${w} ${w}`} width={w} height={w} role="img" aria-label="Proposed revenue share of net revenue: up to 40% corporation, 60% Transit">
        {parts.map((p) => {
          const a0 = (acc / total) * 2 * Math.PI - Math.PI / 2
          acc += p.value
          const a1 = (acc / total) * 2 * Math.PI - Math.PI / 2
          const large = a1 - a0 > Math.PI ? 1 : 0
          const d = `M ${c + r * Math.cos(a0)} ${c + r * Math.sin(a0)} A ${r} ${r} 0 ${large} 1 ${c + r * Math.cos(a1)} ${c + r * Math.sin(a1)}`
          return <path key={p.name} d={d} fill="none" stroke={p.color} strokeWidth={sw} />
        })}
      </svg>
    </div>
      <span className="donut-c">40 : 60</span>
    </div>
  )
}
