import { Icon } from '../Icon'
import { accentBorder, accentHex, accentText } from '../accent'
import type { Accent } from '../../content/types'

/**
 * Executive illustrative Government Monitoring Dashboard UI for Slide 11.
 * Large projector-friendly numbers, trend bars, and clean audit indicator.
 */
export function GovDashboardMockup({
  metrics,
  securityNote,
}: {
  metrics: { label: string; value: string; sub: string; accent: Accent }[]
  securityNote: string
}) {
  const trendBars = [22, 31, 44, 52, 68, 76, 89, 100]
  return (
    <div className="flex h-full flex-col justify-between rounded-2xl border border-sky/45 bg-gradient-to-b from-[#131922] to-[#0E1319] p-6 shadow-2xl">
      <div className="flex items-center justify-between border-b border-line pb-4">
        <div className="flex items-center gap-3.5">
          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-sky/18 text-sky">
            <Icon name="barChart" size={24} />
          </span>
          <div>
            <div className="text-[25px] font-bold leading-tight text-paper">APSRTC Command Dashboard</div>
            <div className="font-mono text-[14px] tracking-wider text-faint">ILLUSTRATIVE VIEW · PENDING PILOT DATA</div>
          </div>
        </div>
        <div className="flex items-center gap-3">
          {/* Mini trajectory bars */}
          <div className="flex h-7 items-end gap-1 rounded-lg border border-line bg-ink-2 px-2.5 py-1.5" aria-hidden>
            {trendBars.map((h, i) => (
              <span
                key={i}
                className="w-1.5 rounded-sm bg-emerald/85"
                style={{ height: `${Math.round((h / 100) * 16)}px` }}
              />
            ))}
          </div>
          <span className="flex items-center gap-2 rounded-full border border-emerald/45 bg-emerald/15 px-3.5 py-1 font-mono text-[14px] font-bold text-emerald">
            <span className="h-2 w-2 rounded-full bg-emerald" />
            AUDIT LOGS
          </span>
        </div>
      </div>

      {/* Top 4 KPI tiles */}
      <div className="mt-4 grid grid-cols-2 gap-4">
        {metrics.slice(0, 4).map((m) => (
          <div
            key={m.label}
            className={`relative overflow-hidden rounded-xl border bg-ink-2 px-5 py-4 ${accentBorder[m.accent]}`}
          >
            <span className="absolute inset-y-0 left-0 w-1.5" style={{ background: accentHex[m.accent] }} />
            <div className="pl-2">
              <div className="text-[19px] font-medium text-mute">{m.label}</div>
              <div className={`mt-1.5 text-[42px] font-extrabold leading-none tracking-tight tnum ${accentText[m.accent]}`}>
                {m.value}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Bottom 3 operational tiles */}
      <div className="mt-4 grid grid-cols-3 gap-4">
        {metrics.slice(4).map((m) => (
          <div key={m.label} className="rounded-xl border border-line bg-ink-2 px-4 py-3.5">
            <div className="text-[18px] text-mute">{m.label}</div>
            <div className={`mt-1.5 text-[29px] font-extrabold leading-none tnum ${accentText[m.accent]}`}>{m.value}</div>
          </div>
        ))}
      </div>

      {/* Security & governance bar */}
      <div className="mt-4 flex items-center gap-3.5 rounded-xl border border-sky/35 bg-sky/12 px-5 py-3.5 text-[20px] font-medium text-paper">
        <Icon name="lock" size={22} className="shrink-0 text-sky" />
        <span>{securityNote}</span>
      </div>
    </div>
  )
}
