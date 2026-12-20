/** Draws the sample sponsored banner (fictional advertiser, original artwork) and places it on the demo ticket screen. */
import { chromium } from 'playwright-core'
const html = `<body style="margin:0"><div id="ad" style="width:732px;height:357px;position:relative;overflow:hidden;border-radius:18px;font-family:Georgia,serif;background:radial-gradient(circle at 25% 40%,#c0392b 0%,#7b1313 70%)">
<svg width="330" height="357" viewBox="0 0 330 357" style="position:absolute;left:0;top:0">
 <circle cx="150" cy="150" r="130" fill="#f2b544" opacity=".18"/>
 <!-- man -->
 <g transform="translate(95 0)">
  <rect x="-30" y="205" width="24" height="140" rx="10" fill="#efe2c4"/><rect x="4" y="205" width="24" height="140" rx="10" fill="#efe2c4"/>
  <path d="M-46 120 Q0 104 46 120 L50 250 L-50 250 Z" fill="#f3e6c8"/>
  <path d="M-46 120 L-20 120 L10 300 L-30 300 Z" fill="#8c1c1c" opacity=".9"/>
  <rect x="-62" y="124" width="20" height="100" rx="9" fill="#f3e6c8"/><rect x="42" y="124" width="20" height="100" rx="9" fill="#f3e6c8"/>
  <circle cx="-52" cy="228" r="10" fill="#c68642"/><circle cx="52" cy="228" r="10" fill="#c68642"/>
  <rect x="-9" y="96" width="18" height="26" rx="7" fill="#c68642"/><circle cx="0" cy="72" r="30" fill="#c68642"/>
  <path d="M-31 66 Q-30 32 0 32 Q31 32 31 66 Q16 50 0 52 Q-16 50 -31 66Z" fill="#1b1b1b"/>
  <circle cx="-10" cy="74" r="2.8" fill="#1b1b1b"/><circle cx="10" cy="74" r="2.8" fill="#1b1b1b"/><path d="M-9 87 Q0 95 9 87" stroke="#1b1b1b" stroke-width="2.6" fill="none" stroke-linecap="round"/>
 </g>
 <!-- woman -->
 <g transform="translate(222 0)">
  <path d="M-50 150 L50 150 L66 345 L-66 345 Z" fill="#a31f2b"/><path d="M-50 150 L50 150 L56 200 L-56 200 Z" fill="#c0392b"/>
  <rect x="-48" y="150" width="96" height="9" fill="#f2b544"/><rect x="-62" y="330" width="124" height="9" fill="#f2b544"/>
  <path d="M-38 112 Q0 100 38 112 L42 160 L-42 160 Z" fill="#8c1c1c"/>
  <rect x="-54" y="116" width="17" height="80" rx="8" fill="#8c1c1c"/><rect x="37" y="116" width="17" height="80" rx="8" fill="#8c1c1c"/>
  <circle cx="-46" cy="200" r="9" fill="#e0a97a"/><circle cx="46" cy="200" r="9" fill="#e0a97a"/>
  <rect x="-8" y="92" width="16" height="24" rx="6" fill="#e0a97a"/>
  <path d="M-14 112 Q0 130 14 112" stroke="#f2b544" stroke-width="5" fill="none"/>
  <circle cx="0" cy="68" r="27" fill="#e0a97a"/>
  <path d="M-29 70 Q-30 36 0 36 Q30 36 29 70 Q16 52 0 54 Q-16 52 -29 70Z" fill="#1b1b1b"/><rect x="-33" y="62" width="10" height="56" rx="5" fill="#1b1b1b"/><rect x="23" y="62" width="10" height="56" rx="5" fill="#1b1b1b"/>
  <circle cx="-31" cy="80" r="4" fill="#f2b544"/><circle cx="31" cy="80" r="4" fill="#f2b544"/>
  <circle cx="-9" cy="70" r="2.6" fill="#1b1b1b"/><circle cx="9" cy="70" r="2.6" fill="#1b1b1b"/><path d="M-8 81 Q0 88 8 81" stroke="#b0243a" stroke-width="2.6" fill="none" stroke-linecap="round"/>
 </g>
</svg>
<div style="position:absolute;left:330px;top:0;right:0;bottom:0;padding:26px 28px;display:flex;flex-direction:column;align-items:center;text-align:center;color:#f7e3b0;background:#6e0f0f;border-left:3px solid #f2b544">
 <div style="display:flex;align-items:center;gap:12px;margin-top:2px"><div style="width:62px;height:62px;border:3px solid #f2b544;border-radius:10px;display:grid;place-items:center;font:700 30px Georgia;color:#f2b544">YB</div><div style="font:700 21px/1.1 Arial;letter-spacing:.14em;color:#f2b544;text-align:left">YOUR<br>BRAND</div></div>
 <div style="font:italic 700 29px/1.15 Georgia;color:#fff;margin-top:16px">Celebrate Every Occasion<br><span style="color:#f2b544">in Style</span></div>
 <div style="margin-top:14px;background:#f2b544;color:#5a0c0c;font:700 14px Arial;padding:8px 14px;border-radius:5px">Discover the latest festive collection</div>
 <div style="margin-top:14px;background:#f2b544;color:#5a0c0c;font:800 15px Arial;letter-spacing:.06em;padding:10px 22px;border-radius:999px">EXPLORE COLLECTION &nbsp;›</div>
 <div style="margin-top:auto;font:600 12px Arial;letter-spacing:.14em;color:#e9cf93">SPONSORED &nbsp;·&nbsp; SAMPLE ADVERTISER</div>
</div></div></body>`
const b = await chromium.launch({ channel: 'chrome' })
const p = await b.newPage({ viewport: { width: 732, height: 357 }, deviceScaleFactor: 2 })
await p.setContent(html)
await p.locator('#ad').screenshot({ path: 'public/report/screens/advert-sample.png', omitBackground: true })
await b.close()
console.log('✓ advert-sample.png')
