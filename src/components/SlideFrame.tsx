import type { ReactNode } from 'react'
import { useSlideMeta } from '../deck/slideMeta'
import { Backdrop } from './Backdrop'
import { Reveal } from './Reveal'
import { Rich } from './Rich'

type Props = {
  eyebrow?: string
  headline: string
  intro?: string
  footnote?: string
  children: ReactNode
  backdrop?: 'a' | 'b' | 'c'
  headlineWidth?: number
  dense?: boolean
  badge?: { label: string; tone?: 'gold' | 'emerald' | 'sky' | 'teal' | 'rose' }
}

const badgeStyles = {
  gold: 'border-marigold/45 bg-marigold/12 text-marigold',
  emerald: 'border-emerald/45 bg-emerald/12 text-emerald',
  sky: 'border-sky/45 bg-sky/12 text-sky',
  teal: 'border-teal/45 bg-teal/12 text-teal',
  rose: 'border-rose/45 bg-rose/12 text-rose',
}

/**
 * Standard 1920x1080 executive presentation frame for Government of Andhra Pradesh & APSRTC slides.
 * Engineered for effortless readability from the back of a ministerial conference room.
 */
export function SlideFrame({
  eyebrow,
  headline,
  intro,
  footnote,
  children,
  backdrop = 'a',
  headlineWidth = 1620,
  dense = false,
  badge,
}: Props) {
  const meta = useSlideMeta()
  const label = eyebrow ?? meta.sectionTitle

  return (
    <div className={`relative flex h-[1080px] w-[1920px] flex-col overflow-hidden bg-ink px-[92px] pb-[48px] ${dense ? 'pt-[50px]' : 'pt-[64px]'}`}>
      <Backdrop variant={backdrop} />

      <header className="relative shrink-0">
        <Reveal y={10}>
          <div className="flex items-center justify-between gap-6">
            <div className="eyebrow flex items-center gap-4">
              {meta.sectionNum && (
                <>
                  <span className="font-semibold text-marigold tnum">{meta.sectionNum}</span>
                  <span className="h-px w-10 bg-line-strong" />
                </>
              )}
              <span className="text-mute">{label}</span>
            </div>
            {badge && (
              <span className={`rounded-full border px-4 py-1.5 font-mono text-[16px] uppercase tracking-[0.11em] ${badgeStyles[badge.tone ?? 'gold']}`}>
                {badge.label}
              </span>
            )}
          </div>
        </Reveal>

        <Reveal delay={0.05}>
          <h2
            className={`${dense ? 'mt-3.5 text-[66px] leading-[1.05]' : 'mt-4 text-[74px] leading-[1.04]'} font-display tracking-[-0.012em] text-paper text-balance`}
            style={{ maxWidth: headlineWidth }}
          >
            <Rich text={headline} />
          </h2>
        </Reveal>

        {intro && (
          <Reveal delay={0.1}>
            <p className={`${dense ? 'mt-2.5 text-[27px] leading-[1.35]' : 'mt-3.5 text-[30px] leading-[1.38]'} max-w-[1580px] text-mute text-pretty`}>
              {intro}
            </p>
          </Reveal>
        )}
      </header>

      <main className={`relative ${dense ? 'mt-6' : 'mt-8'} min-h-0 flex-1`}>{children}</main>

      <footer className="relative mt-5 flex shrink-0 items-center justify-between gap-6 border-t border-line pt-4">
        <span className="shrink-0 whitespace-nowrap font-mono text-[16px] uppercase tracking-[0.11em] text-faint">
          Transit · Andhra Pradesh &amp; APSRTC
        </span>
        {footnote ? (
          <span className="min-w-0 flex-1 truncate text-center text-[20px] leading-snug text-faint" title={footnote}>
            {footnote}
          </span>
        ) : (
          <span className="flex-1" />
        )}
        <span className="shrink-0 whitespace-nowrap font-mono text-[18px] font-semibold tracking-[0.1em] text-paper tnum">
          {String(meta.page).padStart(2, '0')} / {String(meta.total).padStart(2, '0')}
        </span>
      </footer>
    </div>
  )
}
