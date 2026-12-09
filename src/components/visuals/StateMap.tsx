import { Reveal } from '../Reveal'

type CityNode = {
  name: string
  x: number
  y: number
  primary?: boolean
  /** Label side for secondary hubs. Defaults to the right. */
  side?: 'left' | 'right'
}

const DEFAULT_CITIES: CityNode[] = [
  { name: 'Visakhapatnam', x: 430, y: 136, primary: true },
  { name: 'Rajahmundry', x: 354, y: 173, side: 'left' },
  { name: 'Vijayawada', x: 292, y: 199 },
  { name: 'Tirupati', x: 226, y: 354 },
  { name: 'Kurnool', x: 152, y: 236, side: 'left' },
]

/**
 * Schematic map of Andhra Pradesh with the main APSRTC corridors.
 * Outline and points are projected from approximate latitude and longitude (about 54 px per degree):
 * a schematic, not a survey map.
 */
const AP_OUTLINE =
  'M 512.3 60.1 L 496.2 78.8 L 477.4 103.0 L 447.8 121.8 L 434.4 136.3 L 402.2 156.7 L 380.7 172.8 L 383.4 188.9 L 351.2 207.7 L 321.6 215.8 L 308.2 229.2 L 281.4 234.6 L 262.6 253.4 L 259.9 280.2 L 268.0 309.8 L 265.3 339.3 L 273.3 363.5 L 254.5 376.9 L 219.6 384.9 L 171.3 401.1 L 155.2 384.9 L 147.1 355.4 L 117.6 342.0 L 106.8 317.8 L 88.1 309.8 L 85.4 288.3 L 98.8 264.1 L 101.5 245.3 L 120.3 231.9 L 152.5 231.9 L 179.3 221.2 L 203.5 210.4 L 216.9 197.0 L 243.8 183.6 L 273.3 180.9 L 286.7 170.1 L 308.2 156.7 L 313.6 143.3 L 332.4 132.6 L 340.4 113.8 L 361.9 100.3 L 375.4 86.9 L 388.8 70.8 L 415.6 65.4 L 439.8 73.5 L 464.0 62.7 L 488.1 57.4 Z'

/** Corridors follow the coast and inland roads, so no line crosses the sea. */
const MAIN_CORRIDORS: [string, string][] = [
  ['Visakhapatnam', 'Rajahmundry'],
  ['Rajahmundry', 'Vijayawada'],
  ['Vijayawada', 'Kurnool'],
  ['Vijayawada', 'Nellore'],
  ['Nellore', 'Tirupati'],
]

const SECONDARY = [
  { name: 'Srikakulam', x: 467, y: 103 },
  { name: 'Nellore', x: 257, y: 310 },
  { name: 'Anantapur', x: 128, y: 297 },
]

export function StateMap({
  cities = DEFAULT_CITIES,
  showCorridors = true,
  caption = 'Andhra Pradesh Phased Network Schematic',
  footer = '',
  height = 380,
}: {
  cities?: CityNode[]
  showCorridors?: boolean
  caption?: string
  footer?: string
  height?: number
}) {
  const hub = cities.find((c) => c.primary) ?? cities[0]
  const pos = (name: string) => cities.find((c) => c.name === name) ?? SECONDARY.find((c) => c.name === name)
  return (
    <Reveal className="flex flex-col items-center">
      <div className="relative w-full overflow-hidden rounded-2xl border border-line-strong bg-gradient-to-b from-[#131920] to-[#0D1217] p-4 shadow-xl">
        <svg viewBox="72 42 456 372" style={{ height }} className="w-full" role="img" aria-label="Andhra Pradesh State Transport Network Map">
          <defs>
            <radialGradient id="ap-hub-glow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#F4B544" stopOpacity="0.38" />
              <stop offset="55%" stopColor="#42BDB1" stopOpacity="0.12" />
              <stop offset="100%" stopColor="#F4B544" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="ap-map-fill" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#1E2731" />
              <stop offset="100%" stopColor="#12181F" />
            </linearGradient>
          </defs>

          {/* Subtle coordinate grid */}
          {[90, 180, 270, 360].map((y) => (
            <line key={`h-${y}`} x1="70" x2="525" y1={y} y2={y} stroke="rgb(245 242 233 / 0.045)" strokeDasharray="4 6" />
          ))}
          {[140, 245, 350, 455].map((x) => (
            <line key={`v-${x}`} y1="30" y2="450" x1={x} x2={x} stroke="rgb(245 242 233 / 0.045)" strokeDasharray="4 6" />
          ))}

          <text x="420" y="300" textAnchor="middle" className="fill-paper/25 font-sans text-[16px] italic">
            Bay of Bengal
          </text>

          {/* Andhra Pradesh schematic boundary */}
          <path d={AP_OUTLINE} fill="url(#ap-map-fill)" stroke="rgb(244 181 68 / 0.55)" strokeWidth="3" strokeLinejoin="round" />

          {/* Secondary feeder lines */}
          {showCorridors && (
            <g stroke="#42BDB1" strokeWidth="2" strokeDasharray="5 5" opacity="0.65">
              <line x1={hub.x} y1={hub.y} x2={467} y2={103} />
              <line x1={152} y1={236} x2={128} y2={297} />
              <line x1={128} y1={297} x2={226} y2={354} />
            </g>
          )}

          {/* Main corridors */}
          {showCorridors &&
            MAIN_CORRIDORS.map(([a, b]) => {
              const p = pos(a)
              const q = pos(b)
              if (!p || !q) return null
              return <line key={`${a}-${b}`} x1={p.x} y1={p.y} x2={q.x} y2={q.y} stroke="#F4B544" strokeWidth="3.2" opacity="0.82" />
            })}

          {/* Pilot hub glow and radar ring */}
          <circle cx={hub.x} cy={hub.y} r="72" fill="url(#ap-hub-glow)" />
          <circle cx={hub.x} cy={hub.y} r="36" fill="none" stroke="#F4B544" strokeWidth="1.5" strokeDasharray="3 4" opacity="0.55" />

          {/* Secondary district dots */}
          {SECONDARY.map((d) => (
            <g key={d.name}>
              <circle cx={d.x} cy={d.y} r="5.5" fill="#42BDB1" />
              <text x={d.x + 11} y={d.y + 5} className="fill-paper/80 font-sans text-[16px] font-medium">
                {d.name}
              </text>
            </g>
          ))}

          {/* Major city hubs */}
          {cities.map((c) => (
            <g key={c.name}>
              {c.primary ? (
                <>
                  <circle cx={c.x} cy={c.y} r="22" fill="#F4B544" opacity="0.28" />
                  <circle cx={c.x} cy={c.y} r="10.5" fill="#0B0F12" stroke="#F4B544" strokeWidth="4" />
                  <text x={c.x - 22} y={c.y - 20} textAnchor="end" className="fill-marigold font-sans text-[22px] font-extrabold">
                    {c.name}
                  </text>
                </>
              ) : (
                <>
                  <circle cx={c.x} cy={c.y} r="13" fill="#49C69B" opacity="0.28" />
                  <circle cx={c.x} cy={c.y} r="6.5" fill="#0B0F12" stroke="#49C69B" strokeWidth="3" />
                  <text
                    x={c.x + (c.side === 'left' ? -15 : 15)}
                    y={c.y + (c.side === 'left' ? -12 : 6)}
                    textAnchor={c.side === 'left' ? 'end' : 'start'}
                    className="fill-paper font-sans text-[19px] font-bold"
                  >
                    {c.name}
                  </text>
                </>
              )}
            </g>
          ))}
        </svg>
        <div className="mt-2 flex items-center justify-between border-t border-line pt-2.5 text-[16px] text-mute">
          <span>{caption}</span>
          <span className="font-mono text-[14px] font-semibold text-marigold">{footer}</span>
        </div>
      </div>
    </Reveal>
  )
}
