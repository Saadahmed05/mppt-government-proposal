import { Icon } from '../components/Icon'
import { Grow, Reveal } from '../components/Reveal'
import { SlideFrame } from '../components/SlideFrame'
import { accentBg, accentBorder, accentHex, accentText } from '../components/accent'
import type { SlideSpec } from '../content/types'

type Of<K extends SlideSpec['kind']> = Extract<SlideSpec, { kind: K }>

/* ── Slide 09 — CSR Funding & Investment Model ────────────────────────────────── */
export function TgCsrInvestment({ s }: { s: Of<'tg-csr-investment'> }) {
  const swWidths = [100, 59, 59] // 2.20 / 1.30 / 1.30 Cr relative bar lengths
  return (
    <SlideFrame
      eyebrow="09 · CSR Funding & Capital Structure"
      headline={s.headline}
      footnote={s.footnote}
      badge={{ label: 'Proposed CSR + External Funding · Not Committed Yet', tone: 'emerald' }}
      dense
      backdrop="a"
    >
      <div className="flex h-full flex-col justify-between gap-4">
        {/* Top Hero ₹0 Banner + Funding Mechanism Flow */}
        <div className="grid grid-cols-[0.86fr_1.14fr] gap-5">
          <Reveal className="card-highlight flex items-center gap-6 px-7 py-4">
            <div className="text-[96px] font-extrabold leading-none tracking-tight text-emerald tnum">
              {s.heroZero.value}
            </div>
            <div>
              <div className="text-[27px] font-bold leading-snug text-paper">{s.heroZero.label}</div>
              <div className="mt-1 text-[19px] leading-snug text-mute">{s.heroZero.sub}</div>
            </div>
          </Reveal>

          <Reveal delay={0.08} className="card flex flex-col justify-between px-6 py-4">
            <div className="eyebrow text-teal">Proposed CSR Funding Flow</div>
            <div className="mt-2 flex items-center justify-between gap-2">
              {s.csrFlow.map((step, idx) => (
                <span key={step} className="flex items-center gap-2">
                  <span
                    className={`rounded-xl border px-3.5 py-2 text-[18px] font-semibold ${
                      idx === 0
                        ? 'border-emerald/45 bg-emerald/15 text-emerald'
                        : idx === s.csrFlow.length - 1
                          ? 'border-marigold/45 bg-marigold/12 text-marigold'
                          : 'border-line bg-ink text-paper'
                    }`}
                  >
                    {step}
                  </span>
                  {idx < s.csrFlow.length - 1 && <Icon name="arrowRight" size={16} className="shrink-0 text-marigold" />}
                </span>
              ))}
            </div>
            <div className="mt-2.5 flex items-center gap-2.5">
              {s.socialOutcomes.map((o) => (
                <span key={o} className="rounded-lg border border-teal/35 bg-teal/10 px-3 py-1 text-[16px] font-medium text-paper/90">
                  {o}
                </span>
              ))}
            </div>
          </Reveal>
        </div>

        {/* Middle Row: Phase 1 Pilot Breakdown + Phase 2 Statewide */}
        <div className="grid min-h-0 flex-1 grid-cols-[1.18fr_0.82fr] gap-5">
          <Reveal delay={0.14} className="card flex flex-col justify-between border-emerald/45 p-6">
            <div className="flex items-baseline justify-between gap-4">
              <div>
                <div className="eyebrow text-emerald">{s.phase1.title}</div>
                <div className="mt-1 text-[19px] text-mute">{s.phase1.fundingBullets.join(' · ')}</div>
              </div>
              <div className="whitespace-nowrap text-[48px] font-extrabold leading-none text-emerald tnum">
                {s.phase1.total}
              </div>
            </div>

            <div className="my-2 space-y-3.5">
              {s.phase1.breakdown.map((b, i) => (
                <div key={b.label}>
                  <div className="flex items-baseline justify-between gap-4 text-[22px]">
                    <span className="font-medium text-paper">{b.label}</span>
                    <span className={`shrink-0 text-[24px] font-extrabold tnum ${accentText[b.accent]}`}>{b.range}</span>
                  </div>
                  <div className="mt-1.5 h-4 overflow-hidden rounded-full bg-white/[0.06]">
                    <Grow
                      delay={0.2 + i * 0.05}
                      className={`h-full rounded-full ${accentBg[b.accent]}`}
                      style={{ width: `${(b.maxLakh / 22) * 100}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.2} className="card flex flex-col justify-between border-sky/45 p-6">
            <div>
              <div className="flex items-baseline justify-between gap-2">
                <div className="eyebrow text-sky">{s.phase2.title}</div>
                <div className="whitespace-nowrap text-[44px] font-extrabold leading-none text-sky tnum">{s.phase2.total}</div>
              </div>
              <div className="mt-1 text-[18px] text-mute">Indicative Year-1 operational &amp; rollout capital</div>
              <div className="mt-4 space-y-3.5 border-t border-line pt-4">
                {s.phase2.items.map((it, i) => (
                  <div key={it.label}>
                    <div className="flex items-baseline justify-between gap-3 text-[21px]">
                      <span className="font-medium text-paper">{it.label}</span>
                      <span className="shrink-0 text-[23px] font-extrabold text-sky tnum">{it.range}</span>
                    </div>
                    <div className="mt-1.5 h-3 overflow-hidden rounded-full bg-white/[0.06]">
                      <div className="h-full rounded-full bg-sky/80" style={{ width: `${swWidths[i] ?? 60}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="mt-3 rounded-xl border border-line bg-ink/80 px-4 py-3 text-[18px] leading-snug text-paper/85">
              {s.phase2.note}
            </div>
          </Reveal>
        </div>

        {/* CSR Legal & Commercial Separation Guardrail */}
        <Reveal delay={0.28} className="flex items-center gap-3 rounded-xl border border-orange/45 bg-orange/12 px-6 py-3 text-[20px] font-medium text-paper">
          <Icon name="shield" size={22} className="shrink-0 text-orange" />
          <span>
            <strong className="text-orange">CSR Governance:</strong> {s.governanceNote}
          </span>
        </Reveal>
      </div>
    </SlideFrame>
  )
}

/* ── Slide 10 — 60-Day Pilot Implementation ───────────────────────────────────── */
export function TgPilot60({ s }: { s: Of<'tg-pilot-60'> }) {
  return (
    <SlideFrame
      eyebrow="10 · Accelerated Visakhapatnam Proof of Concept"
      headline={s.headline}
      footnote={s.footnote}
      badge={{ label: 'Proposed 60-Day Pilot Schedule', tone: 'gold' }}
      dense
      backdrop="b"
    >
      <div className="flex h-full flex-col justify-between gap-4">
        {/* Top 5 Pilot Scope Indicators */}
        <div className="grid grid-cols-5 gap-4">
          {s.indicators.map((ind, i) => (
            <Reveal key={ind.label} delay={0.05 + i * 0.04} className={`card relative overflow-hidden px-5 py-4 ${accentBorder[ind.accent]}`}>
              <span className="absolute inset-x-0 top-0 h-1" style={{ background: accentHex[ind.accent] }} />
              <div className={`text-[42px] font-extrabold leading-none tnum ${accentText[ind.accent]}`}>{ind.value}</div>
              <div className="mt-2 text-[21px] font-bold leading-tight text-paper">{ind.label}</div>
              <div className="mt-0.5 text-[17px] text-mute">{ind.sub}</div>
            </Reveal>
          ))}
        </div>

        {/* Horizontal 4-Stage Timeline */}
        <div className="grid min-h-0 flex-1 grid-cols-4 gap-5">
          {s.stages.map((st, i) => (
            <Reveal key={st.days} delay={0.12 + i * 0.05} className={`card relative flex flex-col overflow-hidden p-6 ${accentBorder[st.accent]}`}>
              <span className="absolute inset-x-0 top-0 h-1" style={{ background: accentHex[st.accent] }} />
              <div className="flex items-center justify-between border-b border-line pb-3">
                <span className={`font-mono text-[22px] font-extrabold tnum ${accentText[st.accent]}`}>{st.days}</span>
                <span className={`flex h-8 w-8 items-center justify-center rounded-full border border-line bg-ink font-mono text-[15px] font-bold ${accentText[st.accent]}`}>
                  0{i + 1}
                </span>
              </div>
              <h3 className="mt-4 text-[26px] font-bold leading-tight text-paper">{st.title}</h3>
              <ul className="mt-4 space-y-3">
                {st.items.map((it) => (
                  <li key={it} className="flex items-start gap-3 text-[21px] leading-snug text-paper/95">
                    <span className="mt-2.5 h-2 w-2 shrink-0 rounded-full" style={{ background: accentHex[st.accent] }} />
                    <span>{it}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>

        {/* Bottom Success Indicators + Authentic Conductor QR Validation Visual */}
        <Reveal delay={0.28}>
          <div className="flex items-center justify-between gap-5 rounded-2xl border border-line-strong bg-ink-2 px-5 py-3">
            <div className="flex shrink-0 items-center gap-4">
              <img
                src="/images/conductor-qr-scan.jpg"
                alt="Illustrative: conductor validating a digital QR ticket"
                className="h-[58px] w-[96px] rounded-xl border border-white/10 object-cover"
              />
              <div>
                <div className="font-mono text-[14px] uppercase tracking-wider text-marigold">Pilot Success Indicators</div>
                <div className="text-[20px] font-semibold text-paper">{s.locationsNote}</div>
              </div>
            </div>
            <div className="flex flex-wrap justify-end gap-2">
              {s.successIndicators.map((kpi) => (
                <span key={kpi} className="rounded-xl border border-emerald/40 bg-emerald/12 px-3.5 py-1.5 text-[18px] font-semibold text-paper">
                  {kpi}
                </span>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </SlideFrame>
  )
}
