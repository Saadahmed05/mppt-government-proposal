import { motion } from 'motion/react'
import { Backdrop } from '../components/Backdrop'
import { Icon } from '../components/Icon'
import { Reveal } from '../components/Reveal'
import { Rich } from '../components/Rich'
import { SlideFrame } from '../components/SlideFrame'
import { accentBorder, accentHex, accentText, accentTint } from '../components/accent'
import type { SlideSpec } from '../content/types'
import { useIsStatic } from '../deck/context'

type Of<K extends SlideSpec['kind']> = Extract<SlideSpec, { kind: K }>

const COVER_ROUTES = [
  { d: 'M 100 840 C 340 670, 520 710, 680 540 S 940 280, 1180 180', c: '#F4B544', w: 3 },
  { d: 'M 40 620 C 300 580, 440 430, 660 410 S 960 470, 1180 340', c: '#42BDB1', w: 2.5 },
  { d: 'M 180 960 C 400 860, 590 890, 740 710 S 920 460, 1160 540', c: '#79A9F5', w: 2 },
]

function CoverRouteLines() {
  const isStatic = useIsStatic()
  return (
    <svg width="1180" height="1080" viewBox="0 0 1180 1080" className="pointer-events-none absolute right-0 top-0" aria-hidden>
      <defs>
        <radialGradient id="tg-route-fade" cx="65%" cy="45%" r="62%">
          <stop offset="0%" stopColor="#fff" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
        <mask id="tg-route-mask">
          <rect width="1180" height="1080" fill="url(#tg-route-fade)" />
        </mask>
      </defs>
      <g mask="url(#tg-route-mask)">
        {COVER_ROUTES.map((r, i) =>
          isStatic ? (
            <path key={i} d={r.d} stroke={r.c} strokeWidth={r.w} fill="none" strokeLinecap="round" opacity={0.75} />
          ) : (
            <motion.path
              key={i}
              d={r.d}
              stroke={r.c}
              strokeWidth={r.w}
              fill="none"
              strokeLinecap="round"
              opacity={0.75}
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.8, delay: 0.2 + i * 0.2, ease: [0.65, 0, 0.35, 1] }}
            />
          ),
        )}
      </g>
    </svg>
  )
}

/* ── Slide 01 — Transit Cover Page ────────────────────────────────────────────── */
export function TgCover({ s }: { s: Of<'tg-cover'> }) {
  return (
    <div className="relative h-[1080px] w-[1920px] overflow-hidden bg-ink">
      <img
        src={s.image}
        alt="Illustrative: modern city bus on an elevated corridor at dusk"
        className="absolute inset-0 h-full w-full object-cover object-right opacity-75"
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(90deg, #0B0F12 0%, rgba(11,15,18,0.92) 40%, rgba(11,15,18,0.52) 70%, rgba(11,15,18,0.28) 100%), linear-gradient(180deg, rgba(11,15,18,0.38) 0%, transparent 25%, rgba(11,15,18,0.90) 85%, #0B0F12 100%)',
        }}
      />
      <Backdrop variant="c" />
      <CoverRouteLines />

      <div className="relative flex h-full flex-col justify-between px-[96px] pb-[72px] pt-[76px]">
        <Reveal y={10}>
          <div className="flex items-center justify-between">
            <div className="eyebrow flex items-center gap-4 text-marigold">
              <span className="h-2.5 w-2.5 rounded-full bg-marigold" />
              {s.supportingTitle}
            </div>
            <span className="rounded-full border border-line-strong bg-ink-2/85 px-4 py-1.5 font-mono text-[15px] uppercase tracking-[0.14em] text-mute">
              Illustrative Visual · 01 / 13
            </span>
          </div>
        </Reveal>

        <div className="max-w-[1160px]">
          <Reveal delay={0.05}>
            <h1 className="font-display text-[148px] leading-[0.88] tracking-[-0.02em] text-paper">{s.title}</h1>
          </Reveal>
          <Reveal delay={0.12}>
            <div className="mt-4 font-display text-[68px] italic leading-[1.02] text-marigold">{s.subtitle}</div>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="mt-9 max-w-[940px] text-[31px] leading-[1.42] text-mute text-pretty">{s.description}</p>
          </Reveal>
        </div>

        <Reveal delay={0.28}>
          <dl className="grid grid-cols-4 gap-8 border-t border-line-strong pt-8">
            {s.meta.map((m) => (
              <div key={m.label}>
                <dt className="eyebrow text-marigold">{m.label}</dt>
                <dd className="mt-3 space-y-1 text-[23px] leading-snug text-paper">
                  {m.lines.map((line) => (
                    <div key={line}>{line}</div>
                  ))}
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </div>
  )
}

/* ── Slide 02 — Presentation Agenda ───────────────────────────────────────────── */
export function TgAgenda({ s }: { s: Of<'tg-agenda'> }) {
  return (
    <div className="relative flex h-[1080px] w-[1920px] flex-col overflow-hidden bg-ink px-[96px] pb-[52px] pt-[72px]">
      <Backdrop variant="a" />
      <div className="relative grid min-h-0 flex-1 grid-cols-[480px_1fr] gap-14">
        <div className="flex flex-col justify-between border-r border-line pr-10">
          <div>
            <Reveal y={10}>
              <div className="eyebrow text-marigold">02 · Presentation Agenda</div>
            </Reveal>
            <Reveal delay={0.06}>
              <h2 className="mt-7 font-display text-[104px] leading-[0.94] tracking-[-0.02em] text-paper">
                <Rich text={s.headline} />
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.18}>
            <div className="rounded-2xl border border-line bg-ink-2 p-7">
              <div className="font-mono text-[15px] uppercase tracking-[0.14em] text-marigold">Executive Focus</div>
              <p className="mt-3 text-[24px] leading-[1.4] text-mute">{s.support}</p>
            </div>
          </Reveal>
        </div>

        <ol className="grid grid-flow-col grid-cols-2 grid-rows-5 gap-x-12 gap-y-2">
          {s.items.map((item, i) => (
            <Reveal as="li" key={item.num} delay={0.08 + i * 0.03} className="flex gap-5 border-t border-line pt-4">
              <span className="w-12 shrink-0 pt-1 font-mono text-[22px] font-semibold text-marigold tnum">{item.num}</span>
              <div className="min-w-0">
                <div className="text-[26px] font-semibold leading-tight text-paper">{item.title}</div>
                <p className="mt-1.5 text-[21px] leading-[1.35] text-mute">{item.description}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>

      <footer className="relative mt-5 flex shrink-0 items-center justify-between border-t border-line pt-4">
        <span className="font-mono text-[16px] uppercase tracking-[0.11em] text-faint">
          Transit · Andhra Pradesh &amp; APSRTC
        </span>
        <span className="font-mono text-[18px] font-semibold tracking-[0.1em] text-paper tnum">02 / 13</span>
      </footer>
    </div>
  )
}

/* ── Slide 03 — One Platform, Four Tailored Journeys ──────────────────────────── */
export function TgAudiences({ s }: { s: Of<'tg-audiences'> }) {
  return (
    <SlideFrame eyebrow="03 · Citizen Benefits" headline={s.headline} footnote={s.footnote} backdrop="a">
      <div className="flex h-full flex-col gap-5 pb-1">
      <div className="grid min-h-0 flex-1 grid-cols-4 gap-7">
        {s.audiences.map((a, i) => (
          <Reveal
            key={a.name}
            delay={0.1 + i * 0.06}
            className={`card relative flex flex-col overflow-hidden p-8 ${accentBorder[a.accent]}`}
          >
            <span className="absolute inset-x-0 top-0 h-1.5" style={{ background: accentHex[a.accent] }} />
            <div className="flex items-center justify-between">
              <span className={`flex h-16 w-16 items-center justify-center rounded-2xl ${accentTint[a.accent]}`}>
                <Icon name={a.icon} size={34} />
              </span>
              <span className={`font-mono text-[16px] font-bold uppercase tracking-[0.14em] ${accentText[a.accent]}`}>
                0{i + 1}
              </span>
            </div>

            <h3 className="mt-5 font-display text-[54px] leading-none text-paper">{a.name}</h3>
            <p className={`mt-2.5 text-[24px] font-semibold ${accentText[a.accent]}`}>{a.tagline}</p>

            <ul className="mt-6 flex flex-col gap-4 border-t border-line pt-6">
              {a.features.map((f) => (
                <li key={f} className="flex items-start gap-3.5 text-[26px] leading-[1.35] text-paper">
                  <span className="mt-[13px] h-2.5 w-2.5 shrink-0 rounded-full" style={{ background: accentHex[a.accent] }} />
                  <span>{f}</span>
                </li>
              ))}
            </ul>

            <div className="mt-auto rounded-2xl border border-line bg-ink/85 p-5">
              <div className={`font-mono text-[14px] font-semibold uppercase tracking-[0.14em] ${accentText[a.accent]}`}>
                Primary Benefit
              </div>
              <div className="mt-1.5 text-[24px] font-bold leading-snug text-paper">{a.benefit}</div>
            </div>
          </Reveal>
        ))}
      </div>
      {s.healthReady && (
        <Reveal delay={0.36} className="card-highlight flex items-center gap-6 border-emerald/55 bg-emerald/[0.09] px-7 py-4">
          <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-emerald/15 text-emerald">
            <Icon name="shield" size={30} />
          </span>
          <div className="min-w-0 flex-1">
            <div className="font-mono text-[15px] font-semibold uppercase tracking-[0.14em] text-emerald">{s.healthReady.title}</div>
            <div className="mt-1 text-[21px] leading-snug text-paper">{s.healthReady.text}</div>
          </div>
          <div className="flex shrink-0 flex-col gap-1.5">
            {s.healthReady.points.map((p) => (
              <span key={p} className="flex items-center gap-2.5 text-[18px] font-semibold text-paper">
                <Icon name="check" size={18} className="text-emerald" />
                {p}
              </span>
            ))}
          </div>
        </Reveal>
      )}
      </div>
    </SlideFrame>
  )
}

/* ── Slide 12 — Final Proposal to Andhra Pradesh Government ────────────────────────── */
export function TgClosing({ s }: { s: Of<'tg-closing'> }) {
  return (
    <div className="relative flex h-[1080px] w-[1920px] flex-col overflow-hidden bg-ink px-[92px] pb-[56px] pt-[66px]">
      <img
        src={s.image}
        alt="Illustrative: modern city bus at dusk"
        className="absolute inset-0 h-full w-full object-cover object-right opacity-50"
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(100deg, #0B0F12 0%, rgba(11,15,18,0.90) 50%, rgba(11,15,18,0.62) 100%)',
        }}
      />
      <Backdrop variant="c" />

      <div className="relative flex h-full flex-col justify-between">
        <div>
          <Reveal y={10}>
            <div className="eyebrow flex items-center gap-4 text-marigold">
              <span className="h-2 w-2 rounded-full bg-marigold" />
              12 · Final Proposal to Andhra Pradesh Government
            </div>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="mt-4 max-w-[1480px] font-display text-[76px] leading-[1.03] tracking-[-0.015em] text-paper">
              <Rich text={s.headline} />
            </h2>
          </Reveal>
        </div>

        {/* 4 large financial & implementation highlight cards */}
        <div className="grid grid-cols-4 gap-5">
          {s.highlights.map((h, i) => (
            <Reveal
              key={h.label}
              delay={0.12 + i * 0.06}
              className={`card relative flex flex-col justify-between overflow-hidden bg-ink-2/92 p-6 ${accentBorder[h.accent]}`}
            >
              <span className="absolute inset-x-0 top-0 h-1.5" style={{ background: accentHex[h.accent] }} />
              <div className={`whitespace-nowrap text-[35px] font-extrabold leading-[1.08] tracking-tight tnum ${accentText[h.accent]}`}>
                {h.value}
              </div>
              <div className="mt-4 text-[21px] font-medium leading-snug text-paper">{h.label}</div>
            </Reveal>
          ))}
        </div>

        {/* Separate target ₹0 upfront capex statement + formal approval ask */}
        <Reveal delay={0.28}>
          <div className="rounded-3xl border-2 border-marigold/60 bg-ink-2/95 p-8 shadow-2xl">
            <div className="flex items-center justify-between gap-6 border-b border-line pb-4">
              <span className="eyebrow text-marigold">{s.approvalTitle}</span>
              <span className="rounded-full border border-emerald/45 bg-emerald/15 px-4 py-1 text-[19px] font-semibold text-emerald">
                {s.zeroCapexNote}
              </span>
            </div>
            <p className="mt-4 text-[32px] font-semibold leading-[1.32] text-paper">{s.approvalRequest}</p>
          </div>
        </Reveal>

        <Reveal delay={0.36}>
          <div className="flex items-end justify-between border-t border-line-strong pt-5">
            <div>
              <div className="font-display text-[54px] leading-none text-paper">{s.brand.name}</div>
              <div className="mt-2 text-[22px] font-medium text-marigold">{s.brand.tagline}</div>
            </div>
            <div className="text-right">
              <div className="text-[22px] text-paper">{s.brand.preparedFor}</div>
              <div className="mt-1 font-mono text-[16px] text-faint">
                12 / 13 · Estimates subject to verification &amp; 60-day pilot audit
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </div>
  )
}

/* ── Slide 13 — Benefits for Everyone ─────────────────────────────────────────── */
export function TgBenefitsAll({ s }: { s: Of<'tg-benefits-all'> }) {
  return (
    <SlideFrame eyebrow="13 · Benefits for Everyone" headline={s.headline} footnote={s.footnote} backdrop="c">
      <div className="flex h-full flex-col gap-6 pb-1">
        <Reveal delay={0.08} className="card-highlight flex items-stretch gap-0 overflow-hidden border-marigold/45 p-0">
          <div className="flex w-[230px] shrink-0 flex-col justify-center border-r border-line bg-marigold/[0.08] px-7">
            <div className="font-mono text-[15px] font-semibold uppercase tracking-[0.14em] text-marigold">Revenue</div>
            <div className="font-display text-[40px] leading-none text-paper">at a glance</div>
          </div>
          <div className="grid flex-1 grid-cols-[1.1fr_1fr_1.15fr_0.75fr]">
            {s.glance.map((g, i) => (
              <div key={g.label} className={`flex flex-col justify-center px-7 py-5 ${i > 0 ? 'border-l border-line' : ''}`}>
                <div className={`whitespace-nowrap text-[36px] font-extrabold leading-none tracking-tight tnum ${accentText[g.accent]}`}>{g.value}</div>
                <div className="mt-2.5 text-[19px] font-medium leading-snug text-paper">{g.label}</div>
              </div>
            ))}
          </div>
        </Reveal>

        <div className="grid min-h-0 flex-1 grid-cols-5 gap-5">
          {s.groups.map((g, i) => (
            <Reveal
              key={g.title}
              delay={0.16 + i * 0.05}
              className={`card relative flex flex-col overflow-hidden p-6 ${accentBorder[g.accent]}`}
            >
              <span className="absolute inset-x-0 top-0 h-1.5" style={{ background: accentHex[g.accent] }} />
              <span className={`flex h-14 w-14 items-center justify-center rounded-2xl ${accentTint[g.accent]}`}>
                <Icon name={g.icon} size={30} />
              </span>
              <div className={`mt-4 font-mono text-[14px] font-semibold uppercase tracking-[0.14em] ${accentText[g.accent]}`}>Benefits for</div>
              <h3 className="mt-1 whitespace-nowrap font-display text-[40px] leading-[1.02] text-paper">{g.title}</h3>
              <ul className="mt-6 flex flex-col gap-6 border-t border-line pt-6">
                {g.points.map((p) => (
                  <li key={p} className="flex items-start gap-3 text-[24px] leading-[1.3] text-paper">
                    <Icon name="check" size={22} className={`mt-[5px] shrink-0 ${accentText[g.accent]}`} />
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </SlideFrame>
  )
}
