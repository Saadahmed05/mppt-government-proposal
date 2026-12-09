import { Fragment } from 'react'

/** Renders "Save *₹105 Cr* a year" with the *wrapped* part in italic marigold serif. */
export function Rich({ text, accentClass = 'text-marigold' }: { text: string; accentClass?: string }) {
  const parts = text.split('*')
  return (
    <>
      {parts.map((p, i) =>
        i % 2 === 1 ? (
          <em key={i} className={`font-display italic font-normal ${accentClass}`}>
            {p}
          </em>
        ) : (
          <Fragment key={i}>{p}</Fragment>
        ),
      )}
    </>
  )
}
