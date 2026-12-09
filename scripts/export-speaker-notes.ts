import { mkdirSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { slides } from '../src/content'

const lines: string[] = [
  '# Transit · Government of Andhra Pradesh & APSRTC Presentation',
  '## Speaker Notes (13 Slides · Target Duration: 15 Minutes)',
  '',
  'Audience: Government of Andhra Pradesh, Transport Department, APSRTC leadership and senior officials.',
  '',
  '---',
  '',
]

slides.forEach((s, i) => {
  const num = String(i + 1).padStart(2, '0')
  const title = 'headline' in s ? s.headline.replaceAll('*', '').replaceAll('\n', ' ') : s.title
  lines.push(`### Slide ${num}: ${s.sectionTitle}: ${title}`)
  lines.push('')
  lines.push(`- **What to explain:** ${s.notes.explain}`)
  lines.push(`- **How to explain the numbers:** ${s.notes.numbers}`)
  lines.push(`- **Why it matters to the government:** ${s.notes.matters}`)
  lines.push(`- **Transition to next slide:** ${s.notes.transition}`)
  lines.push('')
})

mkdirSync(resolve('docs'), { recursive: true })
const out = resolve('docs', 'andhra-pradesh-speaker-notes.md')
writeFileSync(out, lines.join('\n'), 'utf8')

mkdirSync(resolve('exports'), { recursive: true })
const notesJson = slides.map((s, i) => ({
  slide: i + 1,
  sectionTitle: s.sectionTitle,
  headline: 'headline' in s ? s.headline.replaceAll('*', '').replaceAll('\n', ' ') : s.title,
  notes: s.notes,
}))
writeFileSync(resolve('exports', 'notes-13.json'), JSON.stringify(notesJson, null, 2), 'utf8')
console.log(`✓ Speaker notes written: ${out} (${slides.length} slides)`)
