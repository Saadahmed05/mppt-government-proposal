import { Icon } from '../components/Icon'
import { Reveal } from '../components/Reveal'
import { SlideFrame } from '../components/SlideFrame'
import { accentBorder, accentHex, accentText } from '../components/accent'
import { GovDashboardMockup } from '../components/visuals/GovDashboardMockup'
import { StateMap } from '../components/visuals/StateMap'
import type { SlideSpec } from '../content/types'

type Of<K extends SlideSpec['kind']> = Extract<SlideSpec, { kind: K }>

/* ── Slide 11 — Statewide Expansion & Government Monitoring ───────────────────── */
export function TgScaleMonitoring({ s }: { s: Of<'tg-scale-monitoring'> }) {
  return (
    <SlideFrame
      eyebrow="11 · Statewide Rollout & Oversight"
      headline={s.headline}
      footnote={s.footnote}
      badge={{ label: 'Pilot-Gated Statewide Expansion', tone: 'sky' }}
      dense
      backdrop="b"
    >
      <div className="grid h-full grid-cols-[0.95fr_1.05fr] gap-7">
        {/* Left: state expansion map + 4 large statewide stats */}
        <div className="flex flex-col justify-between gap-3.5">
          <StateMap cities={s.cities} height={335} caption={s.mapCaption} footer={s.mapFooter} />

          <Reveal delay={0.14} className="card flex items-center justify-between gap-4 px-5 py-3">
            <span className="eyebrow shrink-0 text-marigold">Rollout Gate</span>
            <div className="flex items-center gap-2.5 text-[20px] font-bold text-paper">
              {s.phases.map((p, idx) => (
                <span key={p} className="flex items-center gap-2">
                  <span className={idx === 0 ? 'text-marigold' : 'text-paper'}>{p}</span>
                  {idx < s.phases.length - 1 && <Icon name="arrowRight" size={16} className="text-marigold" />}
                </span>
              ))}
            </div>
          </Reveal>

          <div className="grid grid-cols-2 gap-3.5">
            {s.statewideStats.map((st, i) => (
              <Reveal key={st.label} delay={0.2 + i * 0.04} className={`card relative overflow-hidden px-5 py-3.5 ${accentBorder[st.accent]}`}>
                <span className="absolute inset-x-0 top-0 h-1" style={{ background: accentHex[st.accent] }} />
                <div className={`text-[38px] font-extrabold leading-none tnum ${accentText[st.accent]}`}>{st.value}</div>
                <div className="mt-1.5 text-[19px] font-medium text-paper">{st.label}</div>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Right: Simplified Illustrative Government Monitoring Dashboard + Approval Gate */}
        <div className="flex flex-col justify-between gap-4">
          <Reveal delay={0.18} className="min-h-0 flex-1">
            <GovDashboardMockup
              metrics={s.dashboardMetrics.map((m) => ({ ...m, sub: '' }))}
              securityNote={s.approvalStatement}
            />
          </Reveal>
        </div>
      </div>
    </SlideFrame>
  )
}
