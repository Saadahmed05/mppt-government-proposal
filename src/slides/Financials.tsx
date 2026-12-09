import { Icon } from '../components/Icon'
import { Grow, Reveal } from '../components/Reveal'
import { SlideFrame } from '../components/SlideFrame'
import { accentBg, accentBorder, accentHex, accentText, accentTint } from '../components/accent'
import { DigitalTicketPhone } from '../components/visuals/TicketMockups'
import type { SlideSpec } from '../content/types'

type Of<K extends SlideSpec['kind']> = Extract<SlideSpec, { kind: K }>

/* ── Slide 04 — APSRTC Annual Revenue, Expenditure & Potential Savings ────────── */
export function TgFinancialPosition({ s }: { s: Of<'tg-financial-position'> }) {
  const maxBar = Math.max(...s.leftSection.bars.map((x) => x.numeric))
  return (
    <SlideFrame
      eyebrow="04 · APSRTC Financial Baseline & Savings"
      headline={s.headline}
      footnote={s.footnote}
      badge={{ label: 'APSRTC At a Glance · Subject to Verification', tone: 'gold' }}
      dense
      backdrop="b"
    >
      <div className="grid h-full grid-cols-[1.02fr_0.98fr] gap-7">
        {/* Left Section: Existing Annual Financial Position */}
        <Reveal className="card flex flex-col justify-between p-7">
          <div>
            <div className="eyebrow text-marigold">{s.leftSection.title}</div>
            <div className="mt-1.5 text-[23px] text-mute">{s.leftSection.subtitle}</div>
          </div>

          <div className="my-4 flex flex-1 flex-col justify-center gap-7">
            {s.leftSection.bars.map((b, i) => (
              <div key={b.label}>
                <div className="flex items-baseline justify-between gap-4">
                  <div>
                    <div className="text-[25px] font-semibold text-paper">{b.label}</div>
                    <div className="text-[18px] text-mute">{b.note}</div>
                  </div>
                  <div className={`whitespace-nowrap text-[50px] font-extrabold leading-none tnum ${accentText[b.accent]}`}>
                    {b.value}
                  </div>
                </div>
                <div className="mt-3 h-9 overflow-hidden rounded-full bg-white/[0.06]">
                  <Grow
                    delay={0.14 + i * 0.07}
                    className={`h-full rounded-full ${accentBg[b.accent]}`}
                    style={{ width: `${Math.max(10, (b.numeric / maxBar) * 100)}%` }}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="rounded-xl border border-line bg-ink/80 px-5 py-3.5 text-[20px] leading-snug text-paper/90">
            {s.leftSection.surplusNote}
          </div>
        </Reveal>

        {/* Right Section: Potential Improvement Through Transit */}
        <Reveal delay={0.1} className="flex flex-col justify-between gap-4">
          <div className="card flex flex-1 flex-col justify-between p-6">
            <div className="eyebrow text-emerald">{s.rightSection.title}</div>
            <div className="mt-3 grid flex-1 grid-cols-1 gap-3.5">
              {s.rightSection.items.map((it) => (
                <div
                  key={it.label}
                  className={`relative flex items-center justify-between gap-4 overflow-hidden rounded-xl border bg-ink/75 px-5 py-3.5 ${accentBorder[it.accent]}`}
                >
                  <span className="absolute inset-y-0 left-0 w-1.5" style={{ background: accentHex[it.accent] }} />
                  <div className="min-w-0 pl-2">
                    <div className="text-[22px] font-semibold leading-tight text-paper">{it.label}</div>
                    <div className="mt-1 text-[18px] text-mute">{it.sub}</div>
                  </div>
                  <div className={`shrink-0 whitespace-nowrap text-[38px] font-extrabold leading-none tnum ${accentText[it.accent]}`}>
                    {it.value}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Prominent Combined Financial Improvement Callout */}
          <div className="card-highlight border-emerald/60 bg-emerald/[0.10] px-7 py-5">
            <div className="flex items-baseline justify-between gap-4">
              <div className="text-[24px] font-bold text-paper">{s.rightSection.combinedTotal.label}</div>
              <div className="whitespace-nowrap text-[52px] font-extrabold leading-none text-emerald tnum">
                {s.rightSection.combinedTotal.value}
              </div>
            </div>
            <div className="mt-2 text-[19px] leading-snug text-paper/80">{s.rightSection.combinedTotal.disclaimer}</div>
          </div>
        </Reveal>
      </div>
    </SlideFrame>
  )
}

/* ── Slide 05 — Turning Digital Tickets into Revenue ──────────────────────────── */
export function TgAdFunnel({ s }: { s: Of<'tg-ad-funnel'> }) {
  return (
    <SlideFrame
      eyebrow="05 · Digital Ticket Monetization"
      headline={s.headline}
      footnote={s.footnote}
      badge={{ label: 'Potential Inventory Funnel · 30% Adoption', tone: 'gold' }}
      dense
      backdrop="a"
    >
      <div className="flex h-full flex-col justify-between gap-3">
        {/* Prominent zero fare hike banner */}
        <Reveal className="rounded-2xl border border-emerald/45 bg-emerald/12 px-7 py-2.5">
          <div className="flex items-center justify-between gap-4">
            <span className="text-[26px] font-bold text-paper">{s.prominentStatement}</span>
            <span className="font-mono text-[15px] font-semibold uppercase tracking-wider text-emerald">
              Advertiser-Funded Visibility
            </span>
          </div>
        </Reveal>

        <div className="grid min-h-0 flex-1 grid-cols-[1.32fr_0.68fr] items-center gap-8">
          <div className="flex h-full flex-col justify-between py-1">
            {s.funnelSteps.map((step, i) => (
              <Reveal key={step.label} delay={0.07 + i * 0.05} className="flex items-center gap-6">
                <div className="w-[258px] shrink-0 text-right">
                  <div className={`whitespace-nowrap text-[42px] font-extrabold leading-none tnum ${accentText[step.accent]}`}>
                    {step.value}
                  </div>
                </div>
                <div className="min-w-0 flex-1">
                  <div className="relative flex h-[54px] items-center overflow-hidden rounded-xl border border-line-strong bg-ink-2">
                    <span className="absolute inset-y-0 left-0 z-10 w-1.5" style={{ background: accentHex[step.accent] }} />
                    <Grow
                      delay={0.12 + i * 0.05}
                      className="flex h-full items-center rounded-r-xl"
                      style={{
                        width: `${step.widthPct}%`,
                        background: `linear-gradient(90deg, ${accentHex[step.accent]}35, ${accentHex[step.accent]}14)`,
                      }}
                    />
                    <div className="absolute inset-0 flex items-center justify-between gap-4 pl-6 pr-5">
                      <span className="whitespace-nowrap text-[23px] font-bold text-paper">{step.label}</span>
                      <span className="whitespace-nowrap rounded-lg bg-ink/70 px-3 py-0.5 font-mono text-[15px] text-paper/85">
                        {step.sub}
                      </span>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.24} className="flex flex-col items-center justify-center">
            <DigitalTicketPhone compact showAd label="Conceptual Ticket · Sponsored Ad Placement" />
          </Reveal>
        </div>
      </div>
    </SlideFrame>
  )
}

/* ── Slide 06 — Annual Commercial Revenue Projections (1:2:4 Ratio) ───────────── */
export function TgRevenueProjections({ s }: { s: Of<'tg-revenue-projections'> }) {
  const maxVal = s.scenarios[s.scenarios.length - 1].annualNumeric // 66.9483

  return (
    <SlideFrame
      eyebrow="06 · Revised Yield Projections"
      headline={s.headline}
      intro={s.supportingHeadline}
      footnote={s.footnote}
      badge={{ label: s.baselineSummary, tone: 'gold' }}
      dense
      backdrop="a"
    >
      <div className="flex h-full flex-col justify-between gap-4">
        {/* 3 Large Scenario Cards */}
        <div className="grid grid-cols-3 gap-6">
          {s.scenarios.map((sc, i) => (
            <Reveal
              key={sc.key}
              delay={0.08 + i * 0.06}
              className={`${sc.featured ? 'card-highlight' : 'card'} relative flex flex-col justify-between px-7 py-5 ${accentBorder[sc.accent]}`}
            >
              <div className="flex items-center justify-between">
                <span className={`text-[27px] font-bold ${accentText[sc.accent]}`}>
                  {sc.label} — {sc.yieldTag}
                </span>
                {sc.featured && (
                  <span className="rounded-full bg-marigold/20 px-3 py-0.5 font-mono text-[13px] font-semibold uppercase tracking-wider text-marigold">
                    Planning Case
                  </span>
                )}
              </div>

              <div className="mt-3">
                <div className={`text-[84px] font-extrabold leading-none tracking-tight tnum ${accentText[sc.accent]}`}>
                  {sc.annualCr}
                </div>
                <div className="mt-1.5 text-[21px] font-medium text-mute">Potential annual gross revenue</div>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-4 border-t border-line pt-3.5">
                <div>
                  <div className="font-mono text-[14px] uppercase text-faint">Daily</div>
                  <div className="mt-0.5 text-[27px] font-bold text-paper tnum">{sc.dailyText}</div>
                </div>
                <div>
                  <div className="font-mono text-[14px] uppercase text-faint">Monthly (30d)</div>
                  <div className="mt-0.5 text-[27px] font-bold text-paper tnum">{sc.monthlyText}</div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Exact 1:2:4 Proportional Horizontal Bar Chart */}
        <Reveal delay={0.24} className="card px-7 py-5">
          <div className="flex items-center justify-between pb-3.5">
            <span className="text-[24px] font-bold text-paper">
              Proportional Annual Revenue Comparison (Exact 1 : 2 : 4 Yield Ratio)
            </span>
            <span className="rounded-xl border border-marigold/35 bg-marigold/10 px-4 py-1 font-mono text-[17px] font-semibold text-marigold">
              {s.formula}
            </span>
          </div>
          <div className="space-y-3.5">
            {s.scenarios.map((sc, i) => (
              <div key={sc.key} className="grid grid-cols-[310px_1fr_210px] items-center gap-5">
                <div className="flex items-center justify-between gap-2">
                  <span className={`whitespace-nowrap text-[23px] font-bold ${accentText[sc.accent]}`}>
                    {sc.label} ({sc.yieldTag})
                  </span>
                  <span className="rounded-md border border-line bg-ink px-2 py-0.5 font-mono text-[14px] font-bold text-mute">
                    {i === 0 ? '1×' : i === 1 ? '2×' : '4×'}
                  </span>
                </div>
                <div className="h-9 overflow-hidden rounded-full bg-white/[0.06]">
                  <Grow
                    delay={0.28 + i * 0.06}
                    className={`h-full rounded-full ${accentBg[sc.accent]}`}
                    style={{ width: `${(sc.annualNumeric / maxVal) * 100}%` }}
                  />
                </div>
                <div className={`text-right text-[31px] font-extrabold tnum ${accentText[sc.accent]}`}>{sc.annualCr}</div>
              </div>
            ))}
          </div>
        </Reveal>

        {/* Clear Commercial Disclaimers Strip */}
        <Reveal delay={0.32} className="grid grid-cols-3 gap-4">
          {s.disclaimers.map((d) => (
            <div key={d} className="flex items-center gap-3 rounded-xl border border-line bg-ink-2 px-5 py-3 text-[19px] font-medium text-paper/90">
              <span className="h-2 w-2 shrink-0 rounded-full bg-marigold" />
              <span>{d}</span>
            </div>
          ))}
        </Reveal>
      </div>
    </SlideFrame>
  )
}

/* ── Slide 07 — Six Revenue Generation Channels ───────────────────────────────── */
export function TgRevenueChannels({ s }: { s: Of<'tg-revenue-channels'> }) {
  return (
    <SlideFrame eyebrow="07 · Commercial Revenue Verticals" headline={s.headline} footnote={s.footnote} dense backdrop="b">
      <div className="flex h-full flex-col justify-between gap-4">
        <div className="grid flex-1 grid-cols-3 grid-rows-2 gap-5">
          {s.channels.map((ch, i) => (
            <Reveal key={ch.num} delay={0.06 + i * 0.04} className={`card relative flex flex-col justify-between overflow-hidden p-6 ${accentBorder[ch.accent]}`}>
              <span className="absolute inset-x-0 top-0 h-1" style={{ background: accentHex[ch.accent] }} />
              <div>
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className={`flex h-12 w-12 items-center justify-center rounded-xl ${accentTint[ch.accent]}`}>
                      <Icon name={ch.icon} size={24} />
                    </span>
                    <span className={`font-mono text-[19px] font-bold ${accentText[ch.accent]}`}>{ch.num}</span>
                  </div>
                  <span className="rounded-full border border-line bg-ink px-3.5 py-1 font-mono text-[14px] text-mute">
                    {ch.visualTag}
                  </span>
                </div>
                <h3 className="mt-4 text-[29px] font-bold leading-tight text-paper">{ch.title}</h3>
                <p className="mt-2.5 text-[22px] leading-snug text-mute">{ch.description}</p>
              </div>

              {ch.highlight && (
                <div className={`mt-4 border-t border-line pt-3 text-[21px] font-bold tnum ${accentText[ch.accent]}`}>
                  {ch.highlight}
                </div>
              )}
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.3}>
          <div className="flex items-center justify-between rounded-2xl border border-sky/40 bg-sky/10 px-7 py-3.5">
            <div className="flex items-center gap-4">
              <Icon name="shield" size={24} className="shrink-0 text-sky" />
              <span className="text-[21px] font-medium text-paper">{s.complianceNote}</span>
            </div>
            <span className="shrink-0 font-mono text-[15px] font-semibold uppercase tracking-wider text-sky">
              Included in Per-Ticket Yield
            </span>
          </div>
        </Reveal>
      </div>
    </SlideFrame>
  )
}

/* ── Slide 08 — Government Financial Savings & Benefits ───────────────────────── */
export function TgGovBenefits({ s }: { s: Of<'tg-gov-benefits'> }) {
  const maxSub = Math.max(...s.subsidySection.bars.map((x) => x.savingsCr)) * 1.06
  return (
    <SlideFrame
      eyebrow="08 · Government Savings & Commercial Share"
      headline={s.headline}
      footnote={s.footnote}
      badge={{ label: 'Four Distinct Benefit Categories', tone: 'emerald' }}
      dense
      backdrop="b"
    >
      <div className="grid h-full grid-cols-[1.06fr_0.94fr] gap-6">
        {/* Left column: 01 Subsidy Accountability + 02 Paper + 03 Fare Collection */}
        <div className="flex flex-col justify-between gap-4">
          {/* 01 — Stree Shakti reimbursement accuracy */}
          <Reveal className="card flex flex-1 flex-col justify-between border-teal/40 p-6">
            <div className="flex items-baseline justify-between gap-4">
              <div>
                <div className="eyebrow text-teal">{s.subsidySection.title}</div>
                <div className="mt-1 text-[21px] text-mute">{s.subsidySection.explain}</div>
              </div>
              <div className="shrink-0 text-right">
                <div className="font-mono text-[14px] text-faint">{s.subsidySection.allocationLabel}</div>
                <div className="text-[40px] font-extrabold leading-none text-paper tnum">{s.subsidySection.allocation}</div>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-3 gap-3">
              {s.subsidySection.budgetFacts.map((f) => (
                <div key={f.label} className="rounded-xl border border-line bg-ink/70 px-4 py-2.5">
                  <div className="text-[24px] font-extrabold leading-none text-paper tnum">{f.value}</div>
                  <div className="mt-1.5 text-[16px] leading-snug text-mute">{f.label}</div>
                </div>
              ))}
            </div>

            <div className="my-2 grid h-[170px] grid-cols-4 items-end gap-5">
              {s.subsidySection.bars.map((b, i) => (
                <div key={b.pctLabel} className="flex h-full flex-col items-center justify-end">
                  <div className={`mb-2 text-[24px] font-extrabold tnum ${b.highlighted ? 'text-emerald' : 'text-paper'}`}>
                    ₹{b.savingsCr.toFixed(2)} Cr
                  </div>
                  <div className="flex w-full flex-1 items-end">
                    <Grow
                      delay={0.14 + i * 0.05}
                      axis="y"
                      className={`w-full rounded-t-xl ${b.highlighted ? 'bg-emerald shadow-[0_0_24px_rgba(73,198,155,0.28)]' : 'bg-teal/75'}`}
                      style={{ height: `${Math.max(18, (b.savingsCr / maxSub) * 100)}%` }}
                    />
                  </div>
                  <div className="mt-2 text-[22px] font-bold text-paper tnum">{b.pctLabel}</div>
                </div>
              ))}
            </div>

            <div className="flex items-center justify-between rounded-xl border border-emerald/45 bg-emerald/12 px-5 py-3">
              <span className="text-[20px] font-semibold text-paper">Illustrative 5%–8% reimbursement accuracy</span>
              <span className="text-[30px] font-extrabold text-emerald tnum">{s.subsidySection.highlight}</span>
            </div>
          </Reveal>

          {/* 02 & 03 side by side */}
          <div className="grid grid-cols-2 gap-4">
            <Reveal delay={0.14} className="card relative overflow-hidden border-sky/45 p-5">
              <span className="absolute inset-x-0 top-0 h-1 bg-sky" />
              <div className="eyebrow text-sky">{s.paperSection.title}</div>
              <div className="mt-2.5 text-[42px] font-extrabold leading-none text-sky tnum">{s.paperSection.value}</div>
              <p className="mt-2 text-[19px] leading-snug text-mute">{s.paperSection.formulaText}</p>
            </Reveal>

            <Reveal delay={0.2} className="card relative overflow-hidden border-orange/45 p-5">
              <span className="absolute inset-x-0 top-0 h-1 bg-orange" />
              <div className="eyebrow text-orange">{s.fareSection.title}</div>
              <div className="mt-2.5 text-[42px] font-extrabold leading-none text-orange tnum">{s.fareSection.value}</div>
              <p className="mt-2 text-[19px] leading-snug text-mute">{s.fareSection.explain}</p>
            </Reveal>
          </div>
        </div>

        {/* Right column: 04 Additional APSRTC Commercial Revenue (30%-40% Share) */}
        <Reveal delay={0.16} className="card flex flex-col justify-between border-marigold/45 p-6">
          <div>
            <div className="eyebrow text-marigold">{s.commercialSection.title}</div>
            <div className="mt-1.5 text-[21px] leading-snug text-mute">
              Proposed 30%–40% share across revised yield tiers:
            </div>
          </div>

          <div className="my-3 space-y-3.5">
            {s.commercialSection.rows.map((r, idx) => (
              <div key={r.label} className={`rounded-2xl border bg-ink/80 p-5 ${accentBorder[r.accent]}`}>
                <div className="flex items-baseline justify-between">
                  <span className={`text-[24px] font-bold ${accentText[r.accent]}`}>{r.label}</span>
                  <span className="font-mono text-[19px] font-semibold text-paper/80 tnum">Gross: {r.gross}</span>
                </div>
                <div className="mt-2 flex items-baseline justify-between">
                  <span className="text-[19px] text-mute">APSRTC Share (30%–40%)</span>
                  <span className={`text-[44px] font-extrabold leading-none tnum ${accentText[r.accent]}`}>{r.share}</span>
                </div>
                <div className="mt-3 h-2 overflow-hidden rounded-full bg-white/[0.06]">
                  <div
                    className={`h-full rounded-full ${accentBg[r.accent]}`}
                    style={{ width: idx === 0 ? '25%' : idx === 1 ? '50%' : '100%' }}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="rounded-2xl border border-emerald/55 bg-emerald/14 p-5">
            <div className="flex items-baseline justify-between gap-4">
              <span className="text-[22px] font-bold text-paper">Potential Annual Share</span>
              <span className="whitespace-nowrap text-[44px] font-extrabold leading-none text-emerald tnum">
                {s.commercialSection.highlight}
              </span>
            </div>
            <p className="mt-1.5 text-[18px] leading-snug text-paper/80">{s.commercialSection.note}</p>
          </div>
        </Reveal>
      </div>
    </SlideFrame>
  )
}
