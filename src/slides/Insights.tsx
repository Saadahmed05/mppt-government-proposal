import { Icon } from '../components/Icon'
import { Reveal } from '../components/Reveal'
import { SlideFrame } from '../components/SlideFrame'
import { accentBorder, accentHex, accentText, accentTint } from '../components/accent'
import type { SlideSpec } from '../content/types'

type Of<K extends SlideSpec['kind']> = Extract<SlideSpec, { kind: K }>

/* ── Slide 12 — Cost Reduction ─────────────────────────────────────────────────── */
export function TgCostReduction({ s }: { s: Of<'tg-cost-reduction'> }) {
  return (
    <SlideFrame eyebrow="12 · Cost Reduction" headline={s.headline} footnote={s.footnote} backdrop="b" dense>
      <div className="flex h-full flex-col gap-5 pb-1">
        {/* Today's gap */}
        <Reveal delay={0.06} className="card flex items-center gap-8 px-7 py-4">
          <div className="font-mono text-[15px] font-semibold uppercase tracking-[0.14em] text-mute">Today</div>
          {s.gap.items.map((g) => (
            <div key={g.label} className="flex items-baseline gap-3">
              <span className={`text-[36px] font-extrabold leading-none tnum ${accentText[g.accent]}`}>{g.value}</span>
              <span className="text-[19px] font-medium text-paper">{g.label}</span>
            </div>
          ))}
          <div className="ml-auto max-w-[520px] text-[18px] leading-snug text-mute">{s.gap.text}</div>
        </Reveal>

        {/* Five cost levers */}
        <div className="grid min-h-0 flex-1 grid-cols-5 gap-4">
          {s.levers.map((l, i) => (
            <Reveal key={l.title} delay={0.12 + i * 0.05} className={`card relative flex flex-col overflow-hidden p-5 ${accentBorder[l.accent]}`}>
              <span className="absolute inset-x-0 top-0 h-1.5" style={{ background: accentHex[l.accent] }} />
              <span className={`flex h-12 w-12 items-center justify-center rounded-xl ${accentTint[l.accent]}`}>
                <Icon name={l.icon} size={26} />
              </span>
              <div className="mt-4 text-[24px] font-bold leading-tight text-paper">{l.title}</div>
              <div className={`mt-5 whitespace-nowrap text-[33px] font-extrabold leading-none tnum ${accentText[l.accent]}`}>{l.value}</div>
              <div className="mt-1 font-mono text-[13px] font-semibold uppercase tracking-[0.1em] text-mute">{l.who}</div>
              <div className="mt-auto border-t border-line pt-4 text-[21px] leading-snug text-paper/85">{l.text}</div>
            </Reveal>
          ))}
        </div>

        {/* Messaging switch */}
        <Reveal delay={0.4} className="card-highlight flex flex-col border-teal/45 px-7 py-5">
          <div className="font-mono text-[15px] font-semibold uppercase tracking-[0.14em] text-teal">{s.messaging.title}</div>
          <div className="mt-3 grid grid-cols-4 gap-4">
            {s.messaging.rows.map((r) => (
              <div key={r.channel} className={`rounded-xl border bg-ink/70 px-4 py-3 ${accentBorder[r.accent]} ${r.muted ? 'opacity-75' : ''}`}>
                <div className="flex items-baseline justify-between gap-3">
                  <span className="text-[22px] font-bold text-paper">{r.channel}</span>
                  <span className={`whitespace-nowrap text-[22px] font-extrabold tnum ${accentText[r.accent]}`}>{r.cost}</span>
                </div>
                <div className="mt-1 text-[17px] text-mute">{r.use}</div>
              </div>
            ))}
          </div>
          <div className="mt-3 text-[20px] font-semibold leading-snug text-paper">{s.messaging.saving}</div>
          <div className="mt-2 text-[21px] font-semibold leading-snug text-marigold">{s.plus}</div>
        </Reveal>
      </div>
    </SlideFrame>
  )
}

/* ── Slide 13 — Passenger Insights ─────────────────────────────────────────────── */
export function TgDataInsights({ s }: { s: Of<'tg-data-insights'> }) {
  return (
    <SlideFrame eyebrow="13 · Passenger Insights" headline={s.headline} footnote={s.footnote} backdrop="a" dense>
      <div className="grid h-full grid-cols-[1fr_1.55fr_1fr] gap-6 pb-1">
        {/* What we learn */}
        <Reveal delay={0.08} className="card flex flex-col p-7">
          <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-sky/15 text-sky">
            <Icon name="database" size={26} />
          </span>
          <div className="mt-4 font-display text-[38px] leading-[1.05] text-paper">{s.learn.title}</div>
          <ul className="mt-5 flex flex-col gap-4 border-t border-line pt-5">
            {s.learn.items.map((x) => (
              <li key={x} className="flex items-start gap-3 text-[23px] leading-snug text-paper">
                <span className="mt-[11px] h-2.5 w-2.5 shrink-0 rounded-full bg-sky" />
                {x}
              </li>
            ))}
          </ul>
          <div className="mt-auto rounded-xl border border-emerald/40 bg-emerald/[0.08] p-4">
            <div className="font-mono text-[14px] font-semibold uppercase tracking-[0.12em] text-emerald">{s.safeguards.title}</div>
            <ul className="mt-2 flex flex-col gap-1.5">
              {s.safeguards.items.map((x) => (
                <li key={x} className="flex items-center gap-2.5 text-[18px] font-medium text-paper">
                  <Icon name="lock" size={17} className="shrink-0 text-emerald" />
                  {x}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        {/* Tailored for each group */}
        <div className="flex flex-col gap-4">
          <Reveal delay={0.12}>
            <div className="font-mono text-[15px] font-semibold uppercase tracking-[0.14em] text-marigold">Tailored suggestions, by group (opt-in)</div>
          </Reveal>
          <div className="grid min-h-0 flex-1 grid-cols-2 gap-4">
            {s.segments.map((g, i) => (
              <Reveal key={g.title} delay={0.16 + i * 0.05} className={`card relative flex flex-col overflow-hidden p-6 ${accentBorder[g.accent]}`}>
                <span className="absolute inset-x-0 top-0 h-1.5" style={{ background: accentHex[g.accent] }} />
                <div className="flex items-center gap-3.5">
                  <span className={`flex h-12 w-12 items-center justify-center rounded-xl ${accentTint[g.accent]}`}>
                    <Icon name={g.icon} size={26} />
                  </span>
                  <span className="font-display text-[36px] leading-none text-paper">{g.title}</span>
                </div>
                <ul className="mt-5 flex flex-col gap-3">
                  {g.points.map((p) => (
                    <li key={p} className="flex items-start gap-3 text-[23px] leading-snug text-paper">
                      <Icon name="check" size={21} className={`mt-[4px] shrink-0 ${accentText[g.accent]}`} />
                      {p}
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Government use */}
        <Reveal delay={0.3} className="card-highlight flex flex-col border-marigold/50 p-7">
          <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-marigold/15 text-marigold">
            <Icon name="landmark" size={26} />
          </span>
          <div className="mt-4 font-display text-[38px] leading-[1.05] text-paper">{s.government.title}</div>
          <ul className="mt-5 flex flex-col gap-5 border-t border-line pt-5">
            {s.government.items.map((x) => (
              <li key={x} className="flex items-start gap-3 text-[22px] leading-snug text-paper">
                <Icon name="check" size={20} className="mt-[4px] shrink-0 text-marigold" />
                {x}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </SlideFrame>
  )
}
