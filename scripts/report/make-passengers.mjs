/** Draws the passenger illustration (children, students, women, senior citizens) as SVG, then PNG. Original artwork, no third-party assets. */
import { writeFileSync } from 'node:fs'
import { chromium } from 'playwright-core'

const NAVY = '#0B2E59', BLUE = '#2563A8', SKY = '#8DB8E6', ICE = '#EEF4FB', WHITE = '#FFFFFF'
const person = ({ cx, s = 1, skin, hair, top, topDark, bottom, shoes = '#1b2433', extra = '', hairStyle = 'short', legs = 'trousers', face = '' }) => {
  const g = []
  // legs
  if (legs === 'trousers') g.push(`<rect x="-26" y="196" width="22" height="112" rx="9" fill="${bottom}"/><rect x="4" y="196" width="22" height="112" rx="9" fill="${bottom}"/>`)
  g.push(`<ellipse cx="-17" cy="311" rx="17" ry="7" fill="${shoes}"/><ellipse cx="17" cy="311" rx="17" ry="7" fill="${shoes}"/>`)
  if (legs === 'sari') g.push(`<path d="M-42 150 L42 150 L50 311 L-50 311 Z" fill="${bottom}"/>`)
  // torso
  g.push(`<path d="M-38 104 Q0 92 38 104 L40 206 L-40 206 Z" fill="${top}"/>`)
  g.push(`<rect x="-8" y="86" width="16" height="22" rx="6" fill="${skin}"/>`)
  // arms
  g.push(`<rect x="-52" y="108" width="17" height="86" rx="8" fill="${top}"/><rect x="35" y="108" width="17" height="86" rx="8" fill="${top}"/>`)
  g.push(`<circle cx="-44" cy="198" r="9" fill="${skin}"/><circle cx="44" cy="198" r="9" fill="${skin}"/>`)
  // head
  g.push(`<circle cx="0" cy="66" r="27" fill="${skin}"/>`)
  if (hairStyle === 'short') g.push(`<path d="M-28 62 Q-26 34 0 34 Q26 34 28 62 Q14 48 0 50 Q-14 48 -28 62Z" fill="${hair}"/>`)
  if (hairStyle === 'grey') g.push(`<path d="M-28 64 Q-27 36 0 36 Q27 36 28 64 Q16 52 0 53 Q-16 52 -28 64Z" fill="${hair}"/>`)
  if (hairStyle === 'bun') g.push(`<path d="M-29 66 Q-30 34 0 34 Q30 34 29 66 Q16 50 0 50 Q-16 50 -29 66Z" fill="${hair}"/><circle cx="0" cy="30" r="12" fill="${hair}"/>`)
  if (hairStyle === 'plaits') g.push(`<path d="M-29 66 Q-30 34 0 34 Q30 34 29 66 Q16 50 0 50 Q-16 50 -29 66Z" fill="${hair}"/><rect x="-33" y="58" width="11" height="52" rx="5" fill="${hair}"/><rect x="22" y="58" width="11" height="52" rx="5" fill="${hair}"/>`)
  g.push(face || `<circle cx="-9" cy="68" r="2.6" fill="#1b2433"/><circle cx="9" cy="68" r="2.6" fill="#1b2433"/><path d="M-8 79 Q0 86 8 79" stroke="#1b2433" stroke-width="2.4" fill="none" stroke-linecap="round"/>`)
  g.push(extra)
  return `<g transform="translate(${cx} 0) scale(${s}) translate(0 ${(1 - s) * 320 / s})">${g.join('')}</g>`
}
const halo = (cx, r) => `<circle cx="${cx}" cy="190" r="${r}" fill="${WHITE}" opacity=".75"/>`
const phone = (x, y) => `<g transform="translate(${x} ${y}) rotate(-12)"><rect x="0" y="0" width="22" height="38" rx="5" fill="${NAVY}"/><rect x="3" y="4" width="16" height="30" rx="3" fill="${WHITE}"/><rect x="6" y="11" width="10" height="10" fill="${NAVY}"/><rect x="8" y="13" width="2.5" height="2.5" fill="${WHITE}"/><rect x="11.5" y="16.5" width="2.5" height="2.5" fill="${WHITE}"/></g>`
const glasses = `<circle cx="-10" cy="67" r="8" fill="none" stroke="#1b2433" stroke-width="2.2"/><circle cx="10" cy="67" r="8" fill="none" stroke="#1b2433" stroke-width="2.2"/><path d="M-2 67 L2 67" stroke="#1b2433" stroke-width="2.2"/><circle cx="-10" cy="67" r="2.4" fill="#1b2433"/><circle cx="10" cy="67" r="2.4" fill="#1b2433"/><path d="M-8 80 Q0 86 8 80" stroke="#1b2433" stroke-width="2.4" fill="none" stroke-linecap="round"/>`

const people = [
  // child with school bag
  halo(130, 84) + person({ cx: 130, s: 0.66, skin: '#E0A97A', hair: '#1b1b1b', top: '#F2B544', bottom: NAVY, hairStyle: 'plaits',
    extra: `<rect x="-46" y="100" width="22" height="70" rx="9" fill="${BLUE}" transform="translate(-6 0)"/><rect x="40" y="150" width="12" height="40" rx="5" fill="${SKY}"/>` }),
  // student with backpack and phone
  halo(330, 96) + person({ cx: 330, s: 0.92, skin: '#C68642', hair: '#1b1b1b', top: ICE, bottom: NAVY, hairStyle: 'short',
    extra: `<rect x="-56" y="104" width="26" height="86" rx="11" fill="${BLUE}"/><rect x="-14" y="106" width="28" height="9" fill="${NAVY}" opacity=".0"/><rect x="-3" y="106" width="6" height="46" fill="${SKY}"/><rect x="-14" y="150" width="28" height="20" rx="3" fill="${WHITE}" stroke="${SKY}" stroke-width="2"/>${phone(40, 160)}` }),
  // woman in sari with handbag and phone
  halo(540, 100) + person({ cx: 540, s: 1, skin: '#8D5524', hair: '#1b1b1b', top: '#1E7A8C', bottom: '#1E7A8C', legs: 'sari', hairStyle: 'bun',
    extra: `<path d="M-40 104 L22 206 L44 206 L-4 100Z" fill="#F2B544" opacity=".95"/><path d="M-40 104 Q-10 130 22 206" stroke="#F2B544" stroke-width="6" fill="none"/><rect x="36" y="188" width="38" height="30" rx="7" fill="${NAVY}"/><path d="M42 188 Q55 168 68 188" stroke="${NAVY}" stroke-width="4" fill="none"/>${phone(-70, 152)}` }),
  // senior citizen with cane
  halo(740, 96) + person({ cx: 740, s: 0.97, skin: '#E0A97A', hair: '#D9DEE6', top: SKY, bottom: '#47566B', hairStyle: 'grey', face: glasses,
    extra: `<path d="M52 196 L66 312" stroke="#7A4B1E" stroke-width="7" stroke-linecap="round"/><path d="M52 196 Q50 184 60 184" stroke="#7A4B1E" stroke-width="7" fill="none" stroke-linecap="round"/>` }),
]
const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 880 340" width="880" height="340">
<rect width="880" height="340" fill="${ICE}"/>
<rect x="0" y="312" width="880" height="28" fill="${SKY}" opacity=".55"/>
${people.join('\n')}
</svg>`
writeFileSync('public/report/passengers.svg', svg)
const b = await chromium.launch({ channel: 'chrome' })
const p = await b.newPage({ viewport: { width: 880, height: 340 }, deviceScaleFactor: 2 })
await p.setContent(`<body style="margin:0">${svg}</body>`)
await p.screenshot({ path: 'public/report/passengers.png' })
await b.close()
console.log('✓ public/report/passengers.png')
