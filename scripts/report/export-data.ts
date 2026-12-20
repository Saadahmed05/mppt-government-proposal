/**
 * Writes the report's inputs and expected outputs to exports/report-model.json,
 * so the Excel workbook can be built from the same numbers and checked against them.
 */
import { mkdirSync, writeFileSync } from 'node:fs'
import { ACCEL, accelConsolidated, accelDigitalTotal, yearThreeInYearOne, ASSUMPTIONS, A, CITIES, SCENARIOS, STATES, STATE_KEYS, breakEvenYield, consolidated, cumulativeCash, grossCr, opexCr, pnl, sensitivity, SENS_ADOPTION, SENS_YIELD } from '../../src/report/model'
import { EVIDENCE } from '../../src/report/evidence'

const expected: Record<string, number> = {}
for (const k of STATE_KEYS)
  for (const y of [1, 2, 3])
    for (const s of SCENARIOS) {
      const p = pnl(STATES[k].journeysLakh, y, s)
      const o = opexCr(STATES[k].journeysLakh, y, s)
      expected[`${k}.y${y}.${s}.gross`] = p.gross
      expected[`${k}.y${y}.${s}.gov`] = p.gov
      expected[`${k}.y${y}.${s}.mppt`] = p.mpptRevenue
      expected[`${k}.y${y}.${s}.opex`] = o.total
      expected[`${k}.y${y}.${s}.op`] = p.operatingProfit
      expected[`${k}.y${y}.${s}.pat`] = p.profitAfterTax
    }
for (const y of [1, 2, 3])
  for (const s of SCENARIOS) {
    const c = consolidated(y, s)
    expected[`ALL.y${y}.${s}.gross`] = c.gross
    expected[`ALL.y${y}.${s}.gov`] = c.gov
    expected[`ALL.y${y}.${s}.mppt`] = c.mpptRevenue
    expected[`ALL.y${y}.${s}.op`] = c.operatingProfit
    expected[`ALL.y${y}.${s}.pat`] = c.profitAfterTax
  }
for (const y of [1, 2, 3]) {
  expected[`ACC.y${y}.digital`] = accelDigitalTotal(y)
  for (const s of SCENARIOS) {
    const c = accelConsolidated(y, s)
    expected[`ACC.y${y}.${s}.gross`] = c.gross
    expected[`ACC.y${y}.${s}.gov`] = c.gov
    expected[`ACC.y${y}.${s}.mppt`] = c.mpptRevenue
    expected[`ACC.y${y}.${s}.opex`] = c.opex
    expected[`ACC.y${y}.${s}.op`] = c.operatingProfit
  }
}
const feas = yearThreeInYearOne()
expected['feas.shareOfTarget'] = feas.shareOfTarget
expected['feas.yieldNeeded'] = feas.yieldNeeded
expected['feas.digitalNeeded'] = feas.digitalNeededLakh
expected['ACC.adoptionY1'] = feas.accelAdoptionY1
for (const y of [1, 2, 3]) expected[`breakeven.y${y}`] = breakEvenYield(y)
for (const s of SCENARIOS) expected[`cash.${s}`] = cumulativeCash(s)[3]
sensitivity().forEach((r, i) => r.forEach((v, j) => (expected[`sens.${i}.${j}`] = v)))
CITIES.forEach((c, i) => {
  if (c.journeysLakh !== null) for (const s of SCENARIOS) expected[`city.${i}.${s}`] = grossCr(c.journeysLakh, 3, s)
})

mkdirSync('exports', { recursive: true })
writeFileSync(
  'exports/report-model.json',
  JSON.stringify({ ACCEL, A, ASSUMPTIONS, STATES, STATE_KEYS, CITIES, SENS_ADOPTION, SENS_YIELD, EVIDENCE, expected }, null, 1),
)
console.log(`✓ exports/report-model.json (${Object.keys(expected).length} expected values)`)
