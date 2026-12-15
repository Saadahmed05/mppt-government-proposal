/** Capture genuine screenshots of the live deployments for the government report. */
import { chromium } from 'playwright-core'
const shots = [
  ['ap-01-cover', 'https://transit-andhra-pradesh.vercel.app/#1'],
  ['ap-03-citizen-benefits', 'https://transit-andhra-pradesh.vercel.app/#3'],
  ['ap-05-ticket-monetization', 'https://transit-andhra-pradesh.vercel.app/#5'],
  ['ap-06-revenue-projections', 'https://transit-andhra-pradesh.vercel.app/#6'],
  ['ap-12-cost-reduction', 'https://transit-andhra-pradesh.vercel.app/#12'],
  ['ap-13-passenger-insights', 'https://transit-andhra-pradesh.vercel.app/#13'],
  ['tg-01-cover', 'https://mppt-six.vercel.app/'],
]
const browser = await chromium.launch({ channel: 'chrome' })
const page = await browser.newPage({ viewport: { width: 1600, height: 900 } })
for (const [name, url] of shots) {
  await page.goto('about:blank')
  await page.goto(url, { waitUntil: 'networkidle' })
  await page.waitForTimeout(2500)
  await page.screenshot({ path: `public/report/screens/${name}.jpg`, type: 'jpeg', quality: 82 })
  console.log('saved', name, await page.title())
}
await browser.close()
