import { Reveal } from '../Reveal'

type CityNode = {
  name: string
  x: number
  y: number
  primary?: boolean
}

const DEFAULT_CITIES: CityNode[] = [{ name: 'Amaravati', x: 285, y: 199, primary: true }]

/**
 * Schematic map of Andhra Pradesh marking the Amaravati pilot zone only.
 * Outline and point are projected from approximate latitude and longitude (about 54 px per degree):
 * a schematic, not a survey map.
 */
const AP_OUTLINE =
  'M 512.3 60.1 L 496.2 78.8 L 477.4 103.0 L 447.8 121.8 L 434.4 136.3 L 402.2 156.7 L 380.7 172.8 L 383.4 188.9 L 351.2 207.7 L 321.6 215.8 L 308.2 229.2 L 281.4 234.6 L 262.6 253.4 L 259.9 280.2 L 268.0 309.8 L 265.3 339.3 L 273.3 363.5 L 254.5 376.9 L 219.6 384.9 L 171.3 401.1 L 155.2 384.9 L 147.1 355.4 L 117.6 342.0 L 106.8 317.8 L 88.1 309.8 L 85.4 288.3 L 98.8 264.1 L 101.5 245.3 L 120.3 231.9 L 152.5 231.9 L 179.3 221.2 L 203.5 210.4 L 216.9 197.0 L 243.8 183.6 L 273.3 180.9 L 286.7 170.1 L 308.2 156.7 L 313.6 143.3 L 332.4 132.6 L 340.4 113.8 L 361.9 100.3 L 375.4 86.9 L 388.8 70.8 L 415.6 65.4 L 439.8 73.5 L 464.0 62.7 L 488.1 57.4 Z'

export function StateMap({
  cities = DEFAULT_CITIES,
  caption = 'Andhra Pradesh · Amaravati pilot zone',
  footer = '',
  height = 380,
}: {
  cities?: CityNode[]
  caption?: string
  footer?: string
  height?: number
}) {
  const hub = cities.find((c) => c.primary) ?? cities[0]
  return (
    <Reveal className="flex flex-col items-center">
      <div className="relative w-full overflow-hidden rounded-2xl border border-line-strong bg-gradient-to-b from-[#131920] to-[#0D1217] p-4 shadow-xl">
        <svg viewBox="72 42 456 372" style={{ height }} className="w-full" role="img" aria-label="Map of Andhra Pradesh marking the Amaravati pilot zone">
          <defs>
            <radialGradient id="ap-hub-glow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#F4B544" stopOpacity="0.42" />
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

          {/* Amaravati pilot zone: glow and rings */}
          <circle cx={hub.x} cy={hub.y} r="80" fill="url(#ap-hub-glow)" />
          <circle cx={hub.x} cy={hub.y} r="54" fill="none" stroke="#42BDB1" strokeWidth="1.5" strokeDasharray="3 5" opacity="0.5" />
          <circle cx={hub.x} cy={hub.y} r="32" fill="none" stroke="#F4B544" strokeWidth="1.8" strokeDasharray="3 4" opacity="0.7" />
          <circle cx={hub.x} cy={hub.y} r="22" fill="#F4B544" opacity="0.28" />
          <circle cx={hub.x} cy={hub.y} r="10.5" fill="#0B0F12" stroke="#F4B544" strokeWidth="4" />
          <text x={hub.x - 44} y={hub.y - 30} textAnchor="end" className="fill-marigold font-sans text-[24px] font-extrabold">
            {hub.name}
          </text>
          <text x={hub.x - 44} y={hub.y - 9} textAnchor="end" className="fill-paper/75 font-sans text-[15px] font-semibold">
            Pilot zone
          </text>
        </svg>
        <div className="mt-2 flex items-center justify-between border-t border-line pt-2.5 text-[16px] text-mute">
          <span>{caption}</span>
          <span className="font-mono text-[14px] font-semibold text-marigold">{footer}</span>
        </div>
      </div>
    </Reveal>
  )
}
