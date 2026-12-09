import type { Accent } from '../content/types'

/** Literal class strings so Tailwind v4 can see every utility statically. */
export const accentText: Record<Accent, string> = {
  marigold: 'text-marigold',
  emerald: 'text-emerald',
  teal: 'text-teal',
  sky: 'text-sky',
  rose: 'text-rose',
  orange: 'text-orange',
}

export const accentBg: Record<Accent, string> = {
  marigold: 'bg-marigold',
  emerald: 'bg-emerald',
  teal: 'bg-teal',
  sky: 'bg-sky',
  rose: 'bg-rose',
  orange: 'bg-orange',
}

export const accentTint: Record<Accent, string> = {
  marigold: 'bg-marigold/15 text-marigold border border-marigold/30',
  emerald: 'bg-emerald/15 text-emerald border border-emerald/30',
  teal: 'bg-teal/15 text-teal border border-teal/30',
  sky: 'bg-sky/15 text-sky border border-sky/30',
  rose: 'bg-rose/15 text-rose border border-rose/30',
  orange: 'bg-orange/15 text-orange border border-orange/30',
}

export const accentBorder: Record<Accent, string> = {
  marigold: 'border-marigold/45',
  emerald: 'border-emerald/45',
  teal: 'border-teal/45',
  sky: 'border-sky/45',
  rose: 'border-rose/45',
  orange: 'border-orange/45',
}

export const accentHex: Record<Accent | 'faint' | 'mute' | 'paper', string> = {
  marigold: '#F4B544',
  emerald: '#49C69B',
  teal: '#42BDB1',
  sky: '#79A9F5',
  rose: '#E58AA7',
  orange: '#F28C48',
  paper: '#F5F2E9',
  mute: '#D0D5DB',
  faint: '#B6BEC8',
}
