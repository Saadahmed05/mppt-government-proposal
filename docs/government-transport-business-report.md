# Transit Government Transport Business & Technology Proposal

_Digital passenger services and commercial revenue for state transport corporations in Andhra Pradesh, Telangana, Karnataka and Tamil Nadu_

**Version 1.0 · 15 December 2026** · Prepared by Transit for the founder, APSRTC, TGSRTC, other state transport corporations, government departments, educational institutions and prospective CSR partners

> **Status.** Proposal for discussion. As communicated to us, the APSRTC IT team has approved the project to move to the next stage. No pilot, commercial term or partnership described here has been approved, signed or launched.

> **Supporting document.** This is the detailed research report behind the 6-slide proposal (web: https://transit-andhra-pradesh.vercel.app/government-proposal · PDF: https://transit-andhra-pradesh.vercel.app/downloads/Transit-Government-Transport-Business-Proposal.pdf). Both use the same model (src/report/model.ts) and evidence register (src/report/evidence.ts).

## Contents

1. [Executive overview](#1-executive-overview)
2. [Who we are](#2-who-we-are)
3. [Target audience and stakeholders](#3-target-audience-and-stakeholders)
4. [How the Transit system works](#4-how-the-transit-system-works)
5. [Passenger application explanation](#5-passenger-application-explanation)
6. [Actual application screenshots](#6-actual-application-screenshots)
7. [Dashboard explanations](#7-dashboard-explanations)
8. [Advertising revenue model](#8-advertising-revenue-model)
9. [Proposed 40% government / 60% Transit revenue-sharing model](#9-proposed-40-government--60-transit-revenue-sharing-model)
10. [Educational institution partnerships](#10-educational-institution-partnerships)
11. [Student travel cards — QR and NFC / tap-and-pay](#11-student-travel-cards--qr-and-nfc--tap-and-pay)
12. [Existing application integration versus building a new application](#12-existing-application-integration-versus-building-a-new-application)
13. [Andhra Pradesh transport statistics](#13-andhra-pradesh-transport-statistics)
14. [Telangana transport statistics](#14-telangana-transport-statistics)
15. [Karnataka transport statistics](#15-karnataka-transport-statistics)
16. [Tamil Nadu transport statistics](#16-tamil-nadu-transport-statistics)
17. [Operational cost reduction](#17-operational-cost-reduction)
18. [Passenger benefits](#18-passenger-benefits)
19. [Crowd management](#19-crowd-management)
20. [City-wise advertising revenue projections](#20-city-wise-advertising-revenue-projections)
21. [Overall four-state revenue projections](#21-overall-four-state-revenue-projections)
22. [Transit profitability and operating expenses](#22-transit-profitability-and-operating-expenses)
23. [Scalability](#23-scalability)
24. [CSR funding opportunities](#24-csr-funding-opportunities)
25. [Visakhapatnam pilot proposal (APSRTC)](#25-visakhapatnam-pilot-proposal-apsrtc)
26. [Hyderabad pilot proposal (TGSRTC)](#26-hyderabad-pilot-proposal-tgsrtc)
27. [Implementation roadmap](#27-implementation-roadmap)
28. [Government support requested](#28-government-support-requested)
29. [Final business proposition](#29-final-business-proposition)
30. [Sources, references, assumptions and methodology](#30-sources-references-assumptions-and-methodology)

## 1. Executive overview

_The proposal in one page_

Transit is a digital passenger-service and commercial-revenue platform for state transport corporations. It gives passengers digital tickets, passes and student travel cards, gives corporations dashboards built on their own transaction data, and sells advertising on the ticket and pass screens that passengers already open on every journey. The corporation receives a proposed share of up to 40% of the net distributable advertising revenue, and the platform is proposed to be provided without a conventional upfront software licence fee, subject to final scope and agreement.

- **442.17 lakh** — Passenger journeys a day across the four states’ corporations (AP-09, TG-03, KA-01, TN-03) _(Official / reported)_
- **₹121.04 Cr – ₹484.18 Cr** — Gross advertising collections a year, all four states, year 3 (excl. GST) _(Projection)_
- **₹38.73 Cr – ₹154.94 Cr** — Proposed corporation share (40% of net), year 3, four states _(Projection)_
- **₹64.62 Cr** — Transit operating profit, base case, year 3, four states _(Projection)_

- Status: as communicated to us, the APSRTC IT team has approved the project to move to the next stage. Nothing else is approved.
- Today Transit exists as two web presentations (Andhra Pradesh and Telangana). The passenger application, dashboards and integrations described in this report are proposed and will be built and configured for the pilots (Section 4).
- We request two proposed pilots: Visakhapatnam with APSRTC and Hyderabad with TGSRTC (Sections 25–27).
- Revenue modelled: advertising only. Student passes and other passes add ₹0 until the corporations share baseline data, because existing free and concession passes are not new revenue.
- Break-even: at the year-3 adoption assumption, Transit covers its four-state operating costs at about ₹0.22 of advertising per digital journey, below the 25-paise conservative case. In year 1 it needs ₹0.32, so the conservative case makes a loss in year 1 (Section 22).
- Every figure is labelled as official, reported, estimate, assumption or proposed commercial term. Projections are not guaranteed earnings.

> **How to read the numbers.** Gross collections are what advertisers pay, before GST. Net distributable revenue is gross minus agency commission, ad-technology costs and refunds. The 40% / 60% split is applied to net distributable revenue. Revenue is not profit: Transit’s profit is its 60% share minus its own operating costs and tax.

## 2. Who we are

_Transit in four lines_

Transit is a digital technology and revenue-enablement platform for public bus transport. We help passengers buy and show tickets and passes on their phones or a smart card instead of queues and paper; we help corporations see verified journey, pass and revenue data in one place; and we turn the screens passengers already use into advertising inventory that earns new, non-fare revenue shared with the corporation. One core platform is configured per corporation — its fares, pass rules, language and existing systems — so it can scale from one city to four states without forcing every corporation onto the same software.

**What Transit is and is not**

| Transit is | Transit is not |
| --- | --- |
| A passenger-facing digital layer (app, web, smart card) and a corporation dashboard layer | A replacement for the corporation’s ticket machines, depots, fares or fleet operations |
| A commercial partner that sells and manages advertising and shares the revenue | A buyer of buses, a fare-setter or an operator of services |
| Built to integrate with existing corporation apps and systems where they exist | A promise that a new app is always better than the existing one |
| At proposal stage: presentations exist; the platform will be configured for pilots | A product already in live use with passengers (Evidence PRD-01, PRD-02) |


The state presentations use the working product name “Transit”. This report uses Transit, the platform and company name.

## 3. Target audience and stakeholders

_Who benefits and how_

**Passengers**

| Group | What Transit offers | Benefit |
| --- | --- | --- |
| Daily commuters and office employees | Digital tickets and passes, trip history, service alerts | Less time at counters; one place for tickets and passes |
| College students | Online concession-pass application and renewal, institution verification | No repeat visits to pass counters |
| School students (up to Class 12) | Dedicated student travel card (QR or NFC), parent notifications | Faster verification at boarding; a lost card can be blocked and reissued |
| Women passengers | Zero-fare digital tickets under Stree Shakti, Mahalakshmi, Shakti or the Tamil Nadu scheme where the corporation adopts them; safety and service alerts | Faster eligibility checks; better records for reimbursement |
| Senior citizens | Large-text interface, concession pass on phone or card | Simpler renewals; fewer documents to carry |
| Tourists and occasional passengers | Route and service information, day tickets where the corporation offers them | Easier first journey without knowing local routes |
| Intercity and intracity travellers | Links to the corporation’s existing reservation system; digital ticket wallet | One wallet for city and intercity tickets |


**Educational institutions**

| Institution | Role | Benefit |
| --- | --- | --- |
| Schools (to Class 12) | Verify enrolment; distribute student travel cards | Less paperwork; a list of which students hold valid passes |
| Junior and degree colleges, universities | Verify students online; bulk pass applications | Fewer queues at the start of term |
| Coaching centres and educational organisations | Sponsored routes or passes where policy allows; advertisers | Reach students near their stops |


**Government and transport authorities**

| Stakeholder | What they get |
| --- | --- |
| APSRTC, TGSRTC, KSRTC, BMTC, NWKRTC, KKRTC, MTC, SETC, TNSTCs | A proposed 40% share of net advertising revenue; dashboards; digital pass records; no upfront licence fee (proposed) |
| IT departments | API-based integration with documented data flows; security and DPDP compliance documentation |
| Transport departments | State-level reporting across corporations; verified free-travel journey data |
| Depot and regional managers | Depot-level pass and ticket trends; crowded-stop indicators where ticket data allows |
| Finance and revenue teams | Monthly advertising revenue statements and settlement reports |
| Operations teams | Demand patterns by stop and hour from digital ticket data |


**Commercial partners**

| Partner | What they buy or contribute |
| --- | --- |
| National brands and retail chains | City-wide and state-wide campaigns on ticket and pass screens |
| Local businesses and merchants | Stop-level and route-level offers (clinic, pharmacy, supermarket near a stop) |
| Educational organisations and advertisers | Student-focused campaigns, subject to the corporation’s content policy |
| Travel booking platforms | Referral links for intercity or last-mile trips |
| CSR organisations and corporate partners | Funding for eligible public-impact components such as student travel cards (Section 24) |


## 4. How the Transit system works

_From the passenger to the dashboard_

**Diagram — System workflow: Passenger → Transit application → backend and APIs → corporation systems → dashboards → operational insights and commercial revenue**

`Passenger → Transit application → Backend & APIs → Corporation systems → Dashboards → Insights & revenue`

**Role of each component, and whether it exists today**

| Component | Role | Status today |
| --- | --- | --- |
| Passenger application (Android, iOS, web) | Registration, onboarding, route information, tickets, passes, student card, notifications, ad display | Proposed — designs shown in the AP deck; not yet built |
| Student travel card (QR or NFC) | Identifies the student and the pass at boarding | Proposed |
| Transit backend and APIs | Accounts, pass records, ticket records, ad serving, consent records, audit logs | Proposed |
| Integration adapters | Connect to the corporation’s ticketing, pass, reservation and payment systems | Proposed — depends on each corporation’s APIs |
| Corporation systems | Ticket Issuing Machines / ETMs, pass systems, OPRS, payment gateways, GPS where available | Existing, owned by the corporation (AP-59, AP-60, TN-16, TN-17, KA-14) |
| Dashboards | Corporation, government, depot, advertising and institution views | Proposed (Section 7) |
| Ad platform | Campaign booking, targeting by city/route/stop, frequency caps, reporting and revenue settlement | Proposed |
| Analytics | Aggregated, anonymised demand and adoption reports | Proposed |


1. Registration: the passenger signs up with a mobile number (one-time SMS OTP) and consents to data use under the Digital Personal Data Protection Act, 2023.
2. Onboarding: language choice, home stop, optional concession category with proof uploaded for verification by the corporation or institution.
3. Route and service discovery: from the corporation’s published timetables and, where GPS feeds exist, live positions.
4. Ticketing and passes: tickets and passes are issued by, or reconciled with, the corporation’s system; Transit never sets fares.
5. QR-based verification: the conductor’s machine or a validator scans the ticket or pass QR, where the hardware supports it.
6. Contactless payment: UPI or card through the corporation’s payment gateway; NFC cards where readers exist.
7. Student travel cards: issued through the institution, verified by the corporation (Section 11).
8. Advertising delivery: sponsored slots on booking, ticket and inspection screens, capped per journey.
9. Notifications: service changes, pass expiry and renewal reminders by app or email; SMS only for one-time passwords.
10. Transaction recording, revenue tracking and monitoring feed the dashboards and the monthly revenue-share statement.

> **Existing versus future.** Nothing in the list above is live today. The AP and Telangana deployments are presentations (PRD-01, PRD-02). Real-time features need live data feeds from the corporation (ticket transactions, GPS); until those are connected, dashboards show batch data only.

## 5. Passenger application explanation

_The passenger journey, step by step_

**Passenger journey (all steps are proposed features)**

| Step | What the passenger does | What the system does | Depends on |
| --- | --- | --- | --- |
| 1. Open the application | Opens the app or web app; chooses Telugu, Kannada, Tamil, Hindi or English | Loads the city configuration | — |
| 2. Register and onboard | Enters a mobile number, OTP, name; accepts the privacy notice | Creates an account; records consent | SMS gateway (OTP) |
| 3. Transport information | Searches a stop or route | Shows timetable data | Corporation timetable data |
| 4. Discover services and routes | Plans a trip; sees live arrivals where available | Combines timetable and GPS | Corporation GPS feed (where it exists) |
| 5. Tickets or passes | Buys a ticket or renews a pass | Issues or reconciles with the corporation system; emails an e-ticket | Ticketing and pass APIs; payment gateway |
| 6. QR verification | Shows the QR to the conductor | Validates the QR and records the scan | QR-capable ETM or validator |
| 7. Contactless payment | Pays by UPI or card; or taps an NFC card | Records payment against the ticket | Gateway; NFC readers |
| 8. Student travel card | Student shows the card or taps it | Checks eligibility, validity and route | Institution verification; reader hardware |
| 9. Notifications | Receives alerts | Sends service and expiry alerts | App push; email |
| 10. Sponsored offers | Sees a sponsored slot; may redeem an offer | Serves the ad within frequency caps; counts impressions | Ad platform; consent for location-based ads |


> **Design principles.** No fare increase for passengers; advertising never blocks the ticket QR; no ads on screens used by children under the student card; location-based ads only with consent; a minimal-data mode for passengers who do not consent.

## 6. Actual application screenshots

_What exists today, captured from the live deployments on 15 December 2026_

> **What these screenshots are.** They are genuine screenshots of our two live deployments, which are web presentations, not a passenger app. The phone ticket shown inside the Andhra Pradesh deck is a design mock-up (“Conceptual Ticket”) and is labelled Proposed Interface. No screenshot below shows a working passenger feature.

![Cover slide of the Andhra Pradesh web presentation](https://transit-andhra-pradesh.vercel.app/report/screens/ap-01-cover.jpg)

*Genuine screenshot · transit-andhra-pradesh.vercel.app.* Andhra Pradesh deployment, slide 1: the proposal presented to the Government of Andhra Pradesh and APSRTC.

![Citizen benefits slide with four passenger groups](https://transit-andhra-pradesh.vercel.app/report/screens/ap-03-citizen-benefits.jpg)

*Genuine screenshot · features shown are proposed.* Slide 3: the four passenger groups and their proposed features, including contactless ticketing for health emergencies.

![Ticket monetisation slide with a mock-up phone ticket](https://transit-andhra-pradesh.vercel.app/report/screens/ap-05-ticket-monetization.jpg)

*Genuine screenshot · phone ticket = Proposed Interface.* Slide 5: the advertising inventory funnel (44.66 lakh journeys, 30% digital, 2.5 ad slots per ticket) and the conceptual phone ticket with a sponsored slot below the QR.

![Revenue projections slide](https://transit-andhra-pradesh.vercel.app/report/screens/ap-06-revenue-projections.jpg)

*Genuine screenshot.* Slide 6: the 25 paise / 50 paise / ₹1 yield scenarios that this report extends to four states.

![Cost reduction slide](https://transit-andhra-pradesh.vercel.app/report/screens/ap-12-cost-reduction.jpg)

*Genuine screenshot.* Slide 12: cost-reduction levers and the messaging decision (email e-tickets, SMS for OTP only).

![Passenger insights slide](https://transit-andhra-pradesh.vercel.app/report/screens/ap-13-passenger-insights.jpg)

*Genuine screenshot · insights are proposed.* Slide 13: proposed passenger insights by group, with DPDP safeguards.

![Cover slide of the Telangana web presentation](https://transit-andhra-pradesh.vercel.app/report/screens/tg-01-cover.jpg)

*Genuine screenshot · mppt-six.vercel.app.* Telangana deployment, slide 1: the TGSRTC proposal (12 slides). The bus image on that slide is marked “Illustrative visual” in the deck.

## 7. Dashboard explanations

_All five dashboards are proposed; none is live today_

**Proposed dashboards**

| Dashboard | Who uses it | What it shows | Decisions it supports | Data refresh |
| --- | --- | --- | --- | --- |
| 1. Transport corporation | MD, IT, finance, commercial | Passenger activity, digital transactions, pass usage, revenue performance, advertising revenue, adoption, regional performance, trends | Where to push digital adoption; which regions lag; monthly settlement | Daily batch; near real time only after live ticket APIs are connected |
| 2. Government | Transport department, finance department | State overview, corporation comparison, adoption, revenue contribution, commercial performance, regional KPIs | Scheme monitoring; budgeting; policy decisions | Monthly |
| 3. Depot / regional | Depot and regional managers | Depot-level ticket and pass trends, route data where available, busiest stops, peak-hour indicators, ad opportunities | Extra trips at peak; staff at busy stops | Daily batch |
| 4. Advertising | Transit ad operations; corporation commercial team (read-only) | Advertisers, campaigns, impressions, clicks and engagement, revenue, government share, Transit share | Campaign approvals; content policy; settlement checks | Daily |
| 5. Educational institution | Principals, administrators | Student registrations, pass applications, active passes, expiry and renewals, verification status | Which students need renewal; verification backlog | Daily |


Transparency: every dashboard figure links to the underlying transaction or campaign record; the advertising dashboard shows the same gross, deductions, net and share figures used for the monthly payment to the corporation, so both sides reconcile from one statement.

> **No real-time claim.** Real-time reporting needs live ticket transaction feeds and GPS feeds from the corporation. Until the integration in Phase 2 of the roadmap proves these feeds, dashboards are described as daily batch.

## 8. Advertising revenue model

_Why ticket screens are valuable inventory, and how they are priced_

**Advertising formats**

| Format | Where it appears | Typical buyer |
| --- | --- | --- |
| In-app banner | Below the ticket QR; booking screen | National and local brands |
| Sponsored placement | Top slot in route search or pass renewal | Retail chains, travel platforms |
| Brand campaign | All screens in a city or state for a period | National brands, festivals |
| Location-based (with consent) | Ads for businesses near the passenger’s stop | Clinics, pharmacies, shops, restaurants |
| City-specific and route-specific | Only in a chosen city or on chosen routes | Real estate, colleges, events |
| Local business and merchant promotions | Offer with a QR code redeemable at the shop | Local merchants |
| Retail and educational advertising | Student-facing screens follow a content policy | Coaching, colleges, stationery |
| Festival and seasonal campaigns | Sankranti, Dasara, Pongal, Ugadi, Diwali | Retail, FMCG, apparel |
| Sponsored passenger offers | Discount coupons for app users | Food, retail, telecom |
| National brand partnerships | Annual inventory packages | FMCG, banking, telecom |


- Repeated engagement: commuters open their ticket or pass at least twice a day.
- City-specific reach: every journey belongs to a known city, route and stop.
- Location relevance: a stop is a physical place where a nearby business can be reached.
- Scale: 442.17 lakh journeys a day across the four states (Section 21).
- Local discovery: small businesses can buy one stop for one week.
- Targeting subject to consent under the DPDP Act, 2023; contextual ads (no personal data) for everyone else.

### Pricing method

The model prices advertising as revenue per digital journey (“yield”): ₹0.25 conservative, ₹0.50 base and ₹1.00 optimistic (A-02), the same tiers as the AP and Telangana decks. With 2.5 ad slots per journey (A-03), these equal ₹100, ₹200 and ₹400 per 1,000 slots, counting every slot whether sold or not. The table shows what fill rate and price per 1,000 sold impressions (CPM) each yield requires, against the indicative Indian mobile display CPM of ₹120–180 and premium ₹200–400 (AP-74).

**What must be true for each yield**

| Scenario | Yield per digital journey | = revenue per 1,000 slots | Needs, for example | Compared with AP-74 |
| --- | --- | --- | --- | --- |
| Conservative | ₹0.25 | ₹100 | 67% fill at ₹150 CPM | Within the general mobile display range |
| Base | ₹0.50 | ₹200 | 80% fill at ₹250 CPM | Premium pricing for location and city targeting |
| Optimistic | ₹1.00 | ₹400 | 100% fill at ₹400 CPM | Top of the premium range at full fill — demanding |

_Fill rate and CPM are illustrations of the yield, not separate inputs. The pilots measure the real yield._

### Calculation formulas

1. Digital journeys per day = daily passenger journeys × digital adoption (A-01).
2. Gross advertising collections (excl. GST) = digital journeys per day × yield (A-02) × 365.
3. GST = gross × 18% — charged to advertisers on top and paid to government; not revenue (A-08).
4. Deductions = gross × 20% (agency commission 15% + ad technology 3% + refunds and make-goods 2%; A-05 to A-07).
5. Net distributable revenue = gross − deductions.
6. Government / corporation share = net × 40% (P-01, proposed, “up to”).
7. Transit share = net × 60% (P-02, proposed).

> **No double counting.** Impressions are counted once per digital journey. Sponsored offers, festival campaigns and local promotions are sold from the same slots, so they are part of the yield, not added on top. City figures (Section 20) are subsets of state figures and are never added to them.

## 9. Proposed 40% government / 60% Transit revenue-sharing model

_A proposed commercial term — not agreed or signed_

**Diagram — From advertiser payment to the two shares (illustration on ₹100 of gross collections)**

`₹100 gross (+ ₹18 GST pass-through) → ₹20 deductions → ₹80 net → ₹32 government (40%) + ₹48 Transit (60%)`

- The corporation may receive up to 40% of eligible net distributable commercial revenue.
- Transit receives the proposed 60% share, from which it pays all its own platform, cloud, support, sales and marketing costs.
- The platform is proposed to be provided without a conventional upfront software licence fee, subject to final scope and agreement.
- Final commercial terms will be negotiated with each corporation.

**Illustration: if eligible net distributable revenue is ₹100**

| Party | Amount |
| --- | --- |
| Government / transport corporation (up to 40%) | ₹40 |
| Transit (60%) | ₹60 |


**Gross versus net basis — the same ₹100 of gross advertising collections**

| Line | Option A: share of net (proposed) | Option B: share of gross (alternative) |
| --- | --- | --- |
| Advertiser pays (excl. GST) | ₹100.00 | ₹100.00 |
| GST at 18% (pass-through to government) | ₹18.00 — not shared | ₹18.00 — not shared |
| Agency, ad-tech, refunds (20%) | ₹20.00 deducted first | ₹20.00 borne by Transit |
| Net distributable | ₹80.00 | — |
| Corporation receives | ₹32.00 | ₹40.00 |
| Transit keeps (before its own costs) | ₹48.00 | ₹40.00 |

_All figures in this report use Option A. Option B gives the corporation more and Transit less; it is shown because the basis has not been agreed. Taxes on income (each party’s own income tax) are paid by each party separately._

**Four-state year 3 shares by scenario (Option A)**

| Scenario | Gross | Net distributable | Government (40%) | Transit (60%) | Government under Option B |
| --- | ---: | ---: | ---: | ---: | ---: |
| Conservative | ₹121.04 Cr | ₹96.84 Cr | ₹38.73 Cr | ₹58.10 Cr | ₹48.42 Cr |
| Base | ₹242.09 Cr | ₹193.67 Cr | ₹77.47 Cr | ₹116.20 Cr | ₹96.84 Cr |
| Optimistic | ₹484.18 Cr | ₹387.34 Cr | ₹154.94 Cr | ₹232.40 Cr | ₹193.67 Cr |


> **Illustrative, not actual.** None of these amounts has been earned. They depend on adoption and yield, which the pilots will measure. The earlier AP deck showed the corporation share as 30–40% of gross; this report proposes up to 40% of net and shows the gross basis as an alternative.

## 10. Educational institution partnerships

_Simplifying student mobility with schools and colleges_

Institutions already sit between the student and the corporation: they certify enrolment for concession passes. Transit gives them a portal to do this online, in bulk, with a record of every verification. The corporation keeps full control of eligibility rules and fares.

**How the partnership works**

| Step | Institution | Corporation | Transit |
| --- | --- | --- | --- |
| 1. Onboarding | Signs a data-sharing agreement; names an administrator | Approves the institution | Creates the institution account |
| 2. Applications | Uploads the student list or approves online applications | Sets the pass rules and fares | Validates documents and duplicates |
| 3. Verification | Confirms enrolment | Approves eligibility | Records who verified what and when |
| 4. Issue | Distributes cards or app passes | Issues the pass in its system | Delivers the QR or NFC credential |
| 5. Renewal | Confirms continued enrolment | Renews the pass | Sends expiry reminders |
| 6. Reporting | Sees its students’ pass status | Sees institution-wise reports | Produces the reports |


- Existing practice: Tamil Nadu already issues school bus passes digitally through the EMIS portal — 60.08 lakh passes in 2025-26 (TN-13). Transit should integrate with such systems, not replace them.
- Andhra Pradesh gives free route passes to all students under 12 and to girl students up to Class X (AP-57); other students pay concession tariffs such as ₹120–270 a month for city route passes (AP-53).
- Telangana’s student general monthly pass is reported at ₹600 (TG-36).

## 11. Student travel cards — QR and NFC / tap-and-pay

_A dedicated card for students up to Class 12, subject to government and corporation policy_

**Diagram — Student travel card workflow: application → institution verification → corporation approval → card issue → boarding scan or tap → record → renewal**

`Apply → Verify (institution) → Approve (corporation) → Issue (QR / NFC) → Board (scan or tap) → Record → Renew`

**Option A (QR) versus Option B (NFC)**

|  | Option A: QR-based card | Option B: NFC / tap-and-pay card |
| --- | --- | --- |
| What the student carries | A printed or digital card with a unique, signed QR code | A physical contactless smart card (NCMC-compatible where possible) |
| At boarding | Conductor or staff scans the QR | Student taps the card on a reader |
| Verification | System checks eligibility, validity and route; works offline with a signed QR and syncs later | Reader checks the card’s entitlement; syncs with the back office |
| Hardware on the bus | A QR-capable ticket machine or phone app for conductors | An NFC reader on the ticket machine or a validator at the door |
| Software | Transit pass service, QR signing keys, conductor scan app or ETM firmware update | Card management system, key management, reader integration |
| Integrations | Corporation pass system; institution portal | Same, plus card issuer / bank (for NCMC) and reader vendor |
| Card cost | Low (print or phone) | Higher (chip card); a candidate for CSR funding |
| Speed and accessibility | Needs a readable code; fine for most students | Fastest; works for students without phones |
| Best fit | Pilot start; corporations whose machines already read QR | Where NFC/NCMC readers exist or are being deployed |


> **Hardware is not assumed.** We have not verified that APSRTC’s 15,847 Ticket Issuing Machines (AP-59) or TGSRTC’s machines can read QR codes or NFC cards. Tamil Nadu’s AFCS already accepts QR, UPI and NCMC through SBI-provided ETMs (TN-16, TN-17), and NWKRTC already sells RFID-card tickets and passes through upgraded ETMs (KA-14). Where readers are missing, a validator costs roughly ₹10,000 per bus (TG model assumption A-40) and is outside every total in this report.

**Student management features**

| Feature | Description |
| --- | --- |
| Online applications | Students or institutions apply online with documents |
| Student verification | Institution confirms enrolment; corporation approves |
| Institution-wise registration | Each institution sees only its own students |
| Pass renewals | One-step renewal for the next term |
| Expiry notifications | App or email to the student or parent |
| Digital records and verification history | Every approval and boarding scan is logged |
| Payment tracking | For paid concession passes, through the corporation’s gateway |
| Administrative reporting | Institution-wise and depot-wise reports |


- Reduced queues at pass counters
- Less paperwork for students, schools and depots
- Easier pass management and renewals
- Better verification and fewer duplicate passes
- More convenient student travel
- Better coordination between institutions and depots

### Revenue considerations

**What counts as new revenue**

| Pass type | Example | Counted as new revenue? |
| --- | --- | --- |
| Existing government-funded free student passes | AP: students under 12, girls to Class X (AP-57); TN: all school students I–XII (TN-12) | No — already reimbursed by government |
| Existing concession passes | AP city route pass ₹120–270 (AP-53); TG ₹600 (TG-36) | No — moving them online changes the channel, not the revenue |
| New eligible paid passes | Students who previously paid cash fares or did not travel by bus | Only if verified as genuinely new |
| Incremental pass revenue in this model | A-22 | Set to ₹0 in all scenarios until the corporation shares a pass baseline |


## 12. Existing application integration versus building a new application

_Recommendation: hybrid, decided per corporation after a technical assessment_

**Existing corporation digital services found in this research**

| State | Corporation | Existing digital services | Evidence |
| --- | --- | --- | --- |
| Andhra Pradesh | APSRTC | OPRS online reservation (111 bus stations, 3,585 services, 2,051 agents); online passes since 2015; 15,847 Ticket Issuing Machines; Unified Ticketing Solution agreement with ixigo-AbhiBus (2022) | AP-58, AP-59, AP-60, AP-62 |
| Telangana | TGSRTC | Gamyam tracking app (App Store rating 2.1); MeeSeva MeTicket for passes; UPI collections of ₹505.95 crore in 11 months | TG-27, TG-21, TG-19 |
| Karnataka | KSRTC, BMTC, NWKRTC, KKRTC | KSRTC online reservation; Namma BMTC app; BMTC UPI share 46% (Jun 2025); NWKRTC RFID-card tickets and passes | KA-17, KA-14 |
| Tamil Nadu | MTC, SETC, TNSTCs | AFCS with cards, QR, UPI, NCMC; SBI ETMs in all 8 STUs; Chennai One app with QR validation; EMIS student passes; OTRS reservations | TN-16, TN-17, TN-18, TN-13 |


**Option A versus Option B**

| Factor | Option A: integrate with the existing corporation app | Option B: build a new dedicated Transit app |
| --- | --- | --- |
| User base | Existing users from day one | Starts at zero; must be built |
| Reuse | Reuses ticketing, pass and payment systems | Connects to the same systems through APIs |
| API integrations | Needs the app vendor’s cooperation (SDK or web view for ads, passes) | Needs corporation APIs only |
| Ticketing and pass integration | Already inside the app | Must be integrated |
| Payment integration | Existing gateway | Corporation gateway or a new merchant account |
| Passenger migration | None | Passengers must download and register |
| Duplication | None | Risk of two official apps |
| Custom experience | Limited by the existing app | Full control (student card, insights, ad formats) |
| Onboarding and marketing | Low | High (A-18 budgets ₹0.5 crore per state per year) |
| Infrastructure and maintenance | Shared with the app vendor | Transit maintains it |
| Technical dependencies | Vendor contracts; release cycles | Corporation API availability |


> **Recommendation.** Use a hybrid: integrate Transit’s ad, pass and student-card modules into an existing corporation app where its owner agrees and its APIs allow (likely in Tamil Nadu, given Chennai One and AFCS); offer the Transit app where no suitable app exists or the existing app cannot host the modules. Decide per corporation after the Phase 1 technical assessment — we have not yet reviewed any corporation app’s code or APIs.

## 13. Andhra Pradesh transport statistics

_APSRTC_

**APSRTC key statistics**

| Metric | Value | Period | Source ID | Status |
| --- | --- | --- | --- | --- |
| APSRTC buses held (RTC 7,705 + hired 2,658) | 10,363 buses | As on 30.09.2026 | AP-01 | Official and verified |
| APSRTC depots | 129 depots | Sep 2026 | AP-05 | Official and verified |
| APSRTC bus stations | 423 bus stations | Sep 2026 | AP-06 | Official and verified |
| APSRTC passengers transported per day | 44.66 lakh passengers/day | Apr–Sep 2026 (FY 2026-27 to date) | AP-09 | Official and verified |
| APSRTC average daily operation | 37.79 lakh km/day | Apr–Sep 2026 | AP-18 | Official and verified |
| APSRTC average daily earnings | 1,944.83 ₹ lakh/day | Apr–Sep 2026 | AP-13 | Official and verified |
| APSRTC gross earnings per km | 58.20 ₹/km | Apr–Jun 2026 | AP-20 | Official and verified |
| APSRTC cost per km | 62.07 ₹/km | Apr–Jun 2026 | AP-21 | Official and verified |
| APSRTC profit/loss | −134.89 ₹ crore | Apr–Jun 2026 (3 months) | AP-23 | Provisional |
| APSRTC employees | 41,834 employees | Sep 2026 | AP-26 | Official and verified |
| Women travelling free per day under Stree Shakti | 24 lakh women/day | Oct 2026 | AP-34 | Secondary source |
| Stree Shakti reimbursement to APSRTC per month | 160 ₹ crore/month | Oct 2026 | AP-38 | Secondary source |
| Stree Shakti budget allocation | 1,420 ₹ crore | BE 2026-2027 | AP-42 | Official and verified |
| Share of ticket revenue collected in cash | 85 % | c. 2022 (UTS project text) | AP-61 | Official and verified |
| Ticket Issuing Machines in use | 15,847 machines (incl. 20% spares) | Undated page | AP-59 | Official and verified |


- Financial position: cost per km (₹62.07) exceeds gross earnings per km (₹58.20) for Apr–Jun 2026, and the corporation reported a provisional loss of ₹134.89 crore for those three months (AP-20, AP-21, AP-23).
- Bus passes: free route passes for students under 12 and girl students up to Class X; city student passes ₹120–270 a month; 135 pass centres (AP-57, AP-53, AP-58).
- Commercial revenue: APSRTC already tenders advertising rights on bus stations, hoardings, ticket reverses and screens; revenue from them is not published (AP-65).
- Annual revenue: not published as an audited figure in the sources read. Average daily earnings of ₹1,944.83 lakh (Apr–Sep 2026) would be about ₹7,099 crore a year if held — a derived figure, not an official one.

## 14. Telangana transport statistics

_TGSRTC_

**TGSRTC key statistics**

| Metric | Value | Period | Source ID | Status |
| --- | --- | --- | --- | --- |
| TGSRTC total buses (RTC 6,633 + hired 3,588) | 10,221 buses | As on 31-10-2026 | TG-01 | Official and verified |
| TGSRTC depots | 98 depots | Oct 2026 | TG-28 | Official and verified |
| TGSRTC passengers transported per day | 61.14 lakh passengers/day | FY 2026-27 up to Oct 2026 | TG-03 | Official and verified |
| Greater Hyderabad passengers per day | 25.00 lakh passengers/day | Oct 2026 | TG-04 | Secondary source |
| TGSRTC average daily earnings | 2,089.13 ₹ lakh/day | Up to Oct 2026 | TG-05 | Official and verified |
| TGSRTC gross earnings per km | 60.29 ₹/km | Apr–Oct 2026 | TG-07 | Official and verified |
| TGSRTC cost per km | 67.86 ₹/km | Apr–Oct 2026 | TG-08 | Official and verified |
| TGSRTC profit/loss, cumulative | −575.30 ₹ crore | Apr–Oct 2026 | TG-09 | Provisional |
| Mahalaxmi (free travel for women) budget estimate | 4,305 ₹ crore/year | BE 2026-27 | TG-12 | Official and verified |
| Women travelling free per day (Mahalakshmi) | 35 lakh women/day | Mar 2026 | TG-15 | Secondary source |
| TGSRTC UPI collections (42.75 crore digital tickets) | 505.95 ₹ crore | 11 months to ~Jun 2026 | TG-19 | Secondary source |
| City Ordinary monthly pass (pass renewal in MeeSeva MeTicket) | 1,400 ₹/month | Feb 2026 | TG-21 | Secondary source |
| Student general monthly pass | 600 ₹/month | From 9 Jun 2025 | TG-36 | Secondary source |
| TGSRTC Gamyam app rating on the App Store | 2.1 out of 5 (154 ratings) | Viewed 2026 | TG-27 | Secondary source |


- Financial position: cost per km (₹67.86) exceeds gross earnings per km (₹60.29) for Apr–Oct 2026, with a provisional cumulative loss of ₹575.30 crore (TG-07, TG-08, TG-09).
- Daily km operated and bus stations: not publicly verified in the sources read.
- Commercial revenue: TGSRTC tenders bus-station advertising and commercial spaces; amounts are not published.

## 15. Karnataka transport statistics

_Four corporations: KSRTC, BMTC, NWKRTC, KKRTC_

**Corporation by corporation**

| Corporation | Fleet | Passengers/day | Km/day | Depots / stations | Daily revenue | Period | Source IDs |
| --- | --- | --- | --- | --- | --- | --- | --- |
| KSRTC | 8,891 vehicles | 35.56 lakh | 30.73 lakh | 85 depots / 181 stations (Nov 2024) | ₹1,515.61 lakh | Oct 2026 | KA-05 to KA-10 |
| BMTC (Bengaluru) | 6,889 buses (2025) | 42 lakh (2025) | 12.5 lakh | Not publicly verified | Not publicly verified | 2025, secondary | KA-15, KA-16 |
| NWKRTC | 5,398 operating daily | 25.93 lakh | 16.99 lakh | 9 divisions, 56 units / 176 stations | Not publicly verified | Mar 2026 | KA-11 to KA-13 |
| KKRTC | Not publicly verified | Not publicly verified | Not publicly verified | Not publicly verified | Not publicly verified | — | KA-18 |
| All four (reported) | 26,125 buses | 124.79 lakh | — | — | — | Nov 2026 | KA-01, KA-03 |

_The model uses the reported four-corporation total (KA-01) and does not add the corporation rows, which come from different periods. KKRTC is not published separately on any page we could open._

- Shakti scheme: about 74.40 lakh women travel free each day across the four corporations (KA-02).
- Financial position: the four corporations together report losses of about ₹10,200 crore (period not stated; KA-04).
- Digital services: Namma BMTC app; BMTC UPI share rose to 46% by June 2025 (KA-17); NWKRTC RFID-card tickets and passes (KA-14); KSRTC online reservation.

## 16. Tamil Nadu transport statistics

_Eight State Transport Undertakings_

**Statewide key statistics (Policy Note 2026-27)**

| Metric | Value | Period | Source ID | Status |
| --- | --- | --- | --- | --- |
| Tamil Nadu STU fleet (8 undertakings) | 21,198 buses | As on 01.08.2026 | TN-01 | Official and verified |
| Scheduled services / routes | 19,283 / 10,160 count | As on 01.08.2026 | TN-02 | Official and verified |
| Passenger travel per day, all STUs | 211.58 lakh passengers/day | 2026-27 up to July 2026 (unaudited) | TN-03 | Official and verified |
| Daily distance covered | 84.75 lakh km/day | As on 01.08.2026 | TN-04 | Official and verified |
| Concession vs fare-paying passenger ratio | 66:34 ratio | As on 01.08.2026 | TN-05 | Official and verified |
| Daily revenue / daily expenditure / daily deficit | 47.89 / 70.15 / 22.26 ₹ crore/day | As on 01.08.2026 | TN-06 | Official and verified |
| Depots (all STUs) | 317 depots | 2026-27 | TN-07 | Official and verified |
| Free travel for women: beneficiaries per day | 71.70 lakh women/day | 2026-27 | TN-11 | Official and verified |
| School bus passes issued through EMIS (plus 2.03 lakh college/ITI cards) | 60.08 lakh passes | Academic year 2025-26 | TN-13 | Official and verified |
| Student bus fare concession reimbursed (operating revenue table) | 3,202.28 ₹ crore | 2025-26 (unaudited) | TN-14 | Official and verified |
| Zero-fare travel for women reimbursed | 3,917.58 ₹ crore | 2025-26 (unaudited) | TN-15 | Official and verified |
| Automatic Fare Collection System accepts cards, QR, UPI, NCMC and wallets; digital share of transactions SETC 31%, MTC 20%, other STUs 10% | 31 / 20 / 10 % of transactions | 2026-27 | TN-16 | Official and verified |


**Undertaking by undertaking (Policy Note 2026-27, Section 2.2, p. 26)**

| Undertaking | Buses | Depots | Passengers 1 Apr–31 Jul 2026 (lakh) | Derived per day (lakh, ÷122) |
| --- | ---: | ---: | ---: | ---: |
| MTC (Chennai) | 4,109 | 33 | 4,115.26 | 33.73 |
| SETC (long distance) | 1,080 | 21 | 83.78 | 0.69 |
| TNSTC Villupuram | 3,443 | 58 | 3,884.78 | 31.84 |
| TNSTC Salem | 2,105 | 32 | 2,660.12 | 21.80 |
| TNSTC Coimbatore | 2,787 | 44 | 3,563.36 | 29.21 |
| TNSTC Kumbakonam | 3,551 | 59 | 5,203.73 | 42.65 |
| TNSTC Madurai | 2,381 | 40 | 3,448.11 | 28.26 |
| TNSTC Tirunelveli | 1,742 | 30 | 2,854.22 | 23.40 |
| Total | 21,198 | 317 | 25,813.36 | 211.58 |

_The per-day column is our derivation. The Policy Note’s own per-day figure for 2026-27 to July is 211.58 lakh (TN-03), which the model uses._

- Financial position: daily revenue ₹47.89 crore against daily expenditure ₹70.15 crore — a daily deficit of ₹22.26 crore (TN-06).
- Two in three passengers travel on a concession (66:34; TN-05). Advertising on zero-fare tickets is therefore an important part of the inventory.
- Tamil Nadu already lists bus-body, in-bus and next-stop advertising as non-fare revenue avenues (TN-19).

## 17. Operational cost reduction

_Measurable efficiency, not promised savings_

> **Approach.** This section names no rupee saving. Each improvement is measured in the pilot against a baseline the corporation provides. Technology does not by itself remove posts or reduce operating expenditure; any staff time freed can be redeployed by the corporation.

**Improvements, KPIs and baselines**

| Area | Current process | Transit-enabled process | Expected improvement | KPI | Baseline needed |
| --- | --- | --- | --- | --- | --- |
| Pass processing | Paper forms at pass counters (AP: 135 centres, AP-58) | Online application, institution verification | Fewer counter visits | Share of passes issued online; minutes per pass | Monthly passes issued by channel |
| Paperwork | Photocopies and registers | Digital records | Less storage and handling | Documents per pass | Current document checklist |
| Verification | Visual check of paper passes | QR or NFC check | Faster, auditable checks | Seconds per check; invalid passes caught | Sample timing study |
| Counter dependence | Counters for renewals | Renewal in the app | Shorter queues | Counter transactions per day | Counter footfall |
| Revenue reconciliation | Manual matching of collections | Transaction-level records | Faster month-end close | Days to reconcile | Current close timeline |
| Passenger communication | Notices at bus stations | App and email alerts | Wider reach | Alerts delivered; complaint volume | Complaint log |
| Demand visibility | Periodic surveys | Digital ticket data by stop and hour | Better schedule decisions | Trips added or moved using data | Current planning process |
| Manual reporting | Spreadsheets compiled by depots | Dashboards | Less depot clerical time | Hours on reporting per month | Time study |
| Advertising management | Separate tenders and contracts | Digital campaign booking and settlement | Transparent ad revenue | Monthly statement accuracy | Current ad income records |
| Transaction records | Ticket machine data held by depot | Central digital records | Single source of truth | Share of journeys with digital records | ETM data availability |
| Invalid or duplicate passes | Hard to detect | One pass per verified student, scan logs | Fewer duplicates where supported | Duplicates detected | Current audit findings |


## 18. Passenger benefits

_Convenience first_

> **A hassle-free journey.** The process is designed to be simple and contact-free for the passenger: sign up with a mobile number, plan the trip, buy a ticket or pass and pay by UPI or card, then board by showing a QR code or tapping a card. No queue, no change to count, no paper to hand over, wherever the corporation’s machines and payment partners support it. Cash and counter sales remain available for passengers who prefer them.

**Benefits**

| Benefit | How |
| --- | --- |
| Contactless payment | UPI and card payment through the corporation’s gateway; NFC cards where readers exist |
| QR-based verification | Show a QR instead of a paper ticket or pass |
| Travel information | Timetables and, where GPS exists, live arrivals |
| Reduced queues | Buy and renew online |
| Digital pass access | Pass on the phone or a card |
| Easier renewals | One-step renewal with reminders |
| Student travel cards | Section 11 |
| Notifications | Service changes, pass expiry |
| Less handling of cash and documents | Where digital tickets and passes are supported |
| Better information access | In Telugu, Kannada, Tamil, Hindi and English |


Less physical contact: digital tickets and QR or tap checks mean less handling of cash, paper tickets and documents between passengers and staff — useful during outbreaks such as COVID-19 or Nipah. Better information and demand data can help corporations plan extra trips at crowded times. Transit does not guarantee physical distancing and does not eliminate overcrowding; capacity remains a fleet and scheduling decision.

## 19. Crowd management

_What the data can and cannot show_

**Diagram — Crowd insight levels: each level needs more data and integration**

`Level 1 corporation data → Level 2 ticket integration → Level 3 GPS → Level 4 real-time feeds → Level 5 door counters (live occupancy)`

**Capabilities and what each requires**

| Capability | Example | Requires |
| --- | --- | --- |
| Identify high-demand locations | The busiest boarding stops in a city | Ticket integration (stop on each ticket) |
| Analyse peak hours | Demand at 8–10 am vs midday | Ticket integration |
| Understand passenger patterns | Weekday vs weekend, student vs commuter | Ticket and pass integration; consent |
| Identify crowded stations | Bus stations with long waits | Ticket integration + GPS |
| Support route planning | Add a trip on a route full every morning | Existing corporation data + ticket data |
| Passenger communication | Alert: next bus is full, another in 10 minutes | Real-time feeds + GPS + load data |
| Resource allocation | More conductors at a terminus during a festival | Existing corporation data |
| Live bus occupancy | How full is this bus now | Additional hardware (counters or validators on every door) + real-time feeds |


> **Limits.** The application does not independently know the live occupancy of any bus. Passengers paying cash, and free journeys not recorded digitally, are invisible to the app. Estimates improve as the digital share grows.

## 20. City-wise advertising revenue projections

_Year 3 (30% digital adoption), three yield scenarios_

Only cities with a published ridership figure get a projection. For the others we show Census 2011 population for context and no revenue number. Ready reckoner for any city once its ridership is confirmed: each 1 lakh daily journeys at 30% adoption yields gross collections of ₹0.27 Cr / ₹0.55 Cr / ₹1.10 Cr a year (conservative / base / optimistic).

**City projections (gross in ₹ crore a year; shares at base case)**

| State | City | Population (Census 2011) | Ridership used | Addressable inventory (year 3) | Gross: cons. / base / opt. | Govt share (base) | Transit share (base) | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Andhra Pradesh | Visakhapatnam | 17.28 lakh (City, 2011) | 4.50 lakh/day — District, 720 buses (reported Dec 2026) | 1.35 lakh digital journeys/day; 3.37 lakh ad slots/day | 1.23 / 2.46 / 4.93 | ₹0.79 Cr | ₹1.18 Cr | AP-67, AP-75 |
| Andhra Pradesh | Vijayawada | 14.77 lakh (Aggl, 2011) | Not publicly verified | — | — | — | — | AP-76 |
| Andhra Pradesh | Tirupati | 4.62 lakh (Aggl, 2011) | Not publicly verified | — | — | — | — | AP-77 |
| Andhra Pradesh | Guntur | 6.70 lakh (CityOG, 2011) | Not publicly verified | — | — | — | — | AP-78 |
| Andhra Pradesh | Kurnool | 4.84 lakh (Aggl, 2011) | Not publicly verified | — | — | — | — | AP-80 |
| Telangana | Hyderabad | 76.77 lakh (Aggl, 2011) | 25.00 lakh/day — Greater Hyderabad (reported Oct 2026) | 7.50 lakh digital journeys/day; 18.75 lakh ad slots/day | 6.84 / 13.69 / 27.38 | ₹4.38 Cr | ₹6.57 Cr | TG-04, TG-31 |
| Telangana | Warangal | 7.53 lakh (Aggl, 2011) | Not publicly verified | — | — | — | — | TG-32 |
| Telangana | Karimnagar | 2.97 lakh (Aggl, 2011) | Not publicly verified | — | — | — | — | TG-33 |
| Karnataka | Bengaluru | 85.20 lakh (Aggl, 2011) | 42.00 lakh/day — BMTC daily ridership (2025, secondary source) | 12.60 lakh digital journeys/day; 31.50 lakh ad slots/day | 11.50 / 23.00 / 45.99 | ₹7.36 Cr | ₹11.04 Cr | KA-15, KA-20 |
| Karnataka | Mysuru | 9.91 lakh (Aggl, 2011) | Not publicly verified | — | — | — | — | KA-21 |
| Karnataka | Mangaluru | 6.24 lakh (Aggl, 2011) | Not publicly verified | — | — | — | — | KA-22 |
| Tamil Nadu | Chennai (MTC) | 86.54 lakh (Aggl, 2011) | 33.73 lakh/day — MTC: 4,115.26 lakh passengers, 1 Apr–31 Jul 2026 (122 days) | 10.12 lakh digital journeys/day; 25.30 lakh ad slots/day | 9.23 / 18.47 / 36.94 | ₹5.91 Cr | ₹8.86 Cr | TN-08, TN-20 |
| Tamil Nadu | Coimbatore (TNSTC Coimbatore region) | 21.37 lakh (Aggl, 2011) | 29.21 lakh/day — Corporation-wide, several districts; 1 Apr–31 Jul 2026 (122 days) | 8.76 lakh digital journeys/day; 21.91 lakh ad slots/day | 8.00 / 15.99 / 31.98 | ₹5.12 Cr | ₹7.68 Cr | TN-09, TN-21 |
| Tamil Nadu | Madurai (TNSTC Madurai region) | 14.66 lakh (Aggl, 2011) | 28.26 lakh/day — Corporation-wide, several districts; 1 Apr–31 Jul 2026 (122 days) | 8.48 lakh digital journeys/day; 21.20 lakh ad slots/day | 7.74 / 15.47 / 30.95 | ₹4.95 Cr | ₹7.43 Cr | TN-10, TN-22 |

_Formula: ridership × 30% (A-01, year 3) × yield (A-02) × 365. Net = gross × 80%; government 40% and Transit 60% of net. Coimbatore and Madurai figures cover the whole corporation region, not the city alone. City figures are part of their state totals and must not be added to them._

**Advertiser categories and inventory notes**

| City | Likely advertiser categories |
| --- | --- |
| Visakhapatnam | Port and logistics firms, IT parks, hospitals, colleges, retail and malls, tourism (beaches, hill stations) |
| Vijayawada | Retail and textiles, education and coaching, hospitals, government services, temples and tourism |
| Tirupati | Pilgrim services, hotels, food, travel and transport, local retail |
| Guntur | Agri-inputs, education, hospitals, retail |
| Kurnool | Agri-inputs, education, hospitals, retail |
| Hyderabad | National brands, IT and pharma employers, e-commerce, quick commerce, hospitals, education, real estate, entertainment |
| Warangal | Education, hospitals, retail, textiles |
| Karimnagar | Agri-inputs, education, retail |
| Bengaluru | National brands, technology employers, start-ups, e-commerce, quick commerce, fintech, education, healthcare |
| Mysuru | Tourism and heritage, hotels, education, silk and handicrafts, retail |
| Mangaluru | Banking, education, hospitals, port and logistics, retail |
| Chennai (MTC) | National brands, IT and automotive employers, e-commerce, healthcare, education, entertainment |
| Coimbatore (TNSTC Coimbatore region) | Textiles, engineering and pumps, education, hospitals, retail |
| Madurai (TNSTC Madurai region) | Temple tourism, hotels, textiles, education, hospitals, retail |


Assumed fill rate and pricing are embedded in the yield (Section 8): conservative ≈ 67% fill at ₹150 CPM; base ≈ 80% at ₹250; optimistic ≈ 100% at ₹400.

## 21. Overall four-state revenue projections

_Years 1–3 after statewide go-live, all revenue streams_

> **Projections, not actual revenue.** Years are counted from each state’s statewide go-live after a successful pilot, not calendar years. The consolidated figure assumes all four states proceed — an opportunity size, not a timeline.

**Revenue streams and how each is treated**

| Stream | Market assumption | Formula | Conservative / Base / Optimistic |
| --- | --- | --- | --- |
| 1. Advertising | A-01, A-02 | Journeys × adoption × yield × 365 | Modelled (tables below) |
| 2. Student passes | A-22: no verified baseline of new paid passes | New paid passes × pass price × 12 | ₹0 / ₹0 / ₹0 |
| 3. Other eligible pass transactions | A-23: online sales of existing passes are not new revenue | — | ₹0 / ₹0 / ₹0 |
| 4. Sponsored campaigns | Sold from the same ad slots | Inside stream 1 | Included in stream 1 — not added |
| 5. Commercial partnerships | A-24: none secured | — | ₹0 / ₹0 / ₹0 |
| 6. Other verifiable opportunities | None verified (e.g. travel referrals) | — | ₹0 / ₹0 / ₹0 |


**Andhra Pradesh: advertising revenue (Stream 1) by year and scenario**

| Year | Scenario | Digital journeys/day (lakh) | Gross collections (excl. GST) | Deductions (20%) | Net distributable | Government (40%) | Transit (60%) |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Year 1 | Conservative | 4.47 | ₹4.08 Cr | ₹0.82 Cr | ₹3.26 Cr | ₹1.30 Cr | ₹1.96 Cr |
| Year 1 | Base | 4.47 | ₹8.15 Cr | ₹1.63 Cr | ₹6.52 Cr | ₹2.61 Cr | ₹3.91 Cr |
| Year 1 | Optimistic | 4.47 | ₹16.30 Cr | ₹3.26 Cr | ₹13.04 Cr | ₹5.22 Cr | ₹7.82 Cr |
| Year 2 | Conservative | 8.93 | ₹8.15 Cr | ₹1.63 Cr | ₹6.52 Cr | ₹2.61 Cr | ₹3.91 Cr |
| Year 2 | Base | 8.93 | ₹16.30 Cr | ₹3.26 Cr | ₹13.04 Cr | ₹5.22 Cr | ₹7.82 Cr |
| Year 2 | Optimistic | 8.93 | ₹32.60 Cr | ₹6.52 Cr | ₹26.08 Cr | ₹10.43 Cr | ₹15.65 Cr |
| Year 3 | Conservative | 13.40 | ₹12.23 Cr | ₹2.45 Cr | ₹9.78 Cr | ₹3.91 Cr | ₹5.87 Cr |
| Year 3 | Base | 13.40 | ₹24.45 Cr | ₹4.89 Cr | ₹19.56 Cr | ₹7.82 Cr | ₹11.74 Cr |
| Year 3 | Optimistic | 13.40 | ₹48.90 Cr | ₹9.78 Cr | ₹39.12 Cr | ₹15.65 Cr | ₹23.47 Cr |

_Formula: 44.66 lakh journeys/day (AP-09) × adoption (A-01) × yield (A-02) × 365. Streams 2–6 (student passes, other passes, sponsored campaigns, partnerships, other) add ₹0 — see Section 21._

**Telangana: advertising revenue (Stream 1) by year and scenario**

| Year | Scenario | Digital journeys/day (lakh) | Gross collections (excl. GST) | Deductions (20%) | Net distributable | Government (40%) | Transit (60%) |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Year 1 | Conservative | 6.11 | ₹5.58 Cr | ₹1.12 Cr | ₹4.46 Cr | ₹1.79 Cr | ₹2.68 Cr |
| Year 1 | Base | 6.11 | ₹11.16 Cr | ₹2.23 Cr | ₹8.93 Cr | ₹3.57 Cr | ₹5.36 Cr |
| Year 1 | Optimistic | 6.11 | ₹22.32 Cr | ₹4.46 Cr | ₹17.85 Cr | ₹7.14 Cr | ₹10.71 Cr |
| Year 2 | Conservative | 12.23 | ₹11.16 Cr | ₹2.23 Cr | ₹8.93 Cr | ₹3.57 Cr | ₹5.36 Cr |
| Year 2 | Base | 12.23 | ₹22.32 Cr | ₹4.46 Cr | ₹17.85 Cr | ₹7.14 Cr | ₹10.71 Cr |
| Year 2 | Optimistic | 12.23 | ₹44.63 Cr | ₹8.93 Cr | ₹35.71 Cr | ₹14.28 Cr | ₹21.42 Cr |
| Year 3 | Conservative | 18.34 | ₹16.74 Cr | ₹3.35 Cr | ₹13.39 Cr | ₹5.36 Cr | ₹8.03 Cr |
| Year 3 | Base | 18.34 | ₹33.47 Cr | ₹6.69 Cr | ₹26.78 Cr | ₹10.71 Cr | ₹16.07 Cr |
| Year 3 | Optimistic | 18.34 | ₹66.95 Cr | ₹13.39 Cr | ₹53.56 Cr | ₹21.42 Cr | ₹32.14 Cr |

_Formula: 61.14 lakh journeys/day (TG-03) × adoption (A-01) × yield (A-02) × 365. Streams 2–6 (student passes, other passes, sponsored campaigns, partnerships, other) add ₹0 — see Section 21._

**Karnataka: advertising revenue (Stream 1) by year and scenario**

| Year | Scenario | Digital journeys/day (lakh) | Gross collections (excl. GST) | Deductions (20%) | Net distributable | Government (40%) | Transit (60%) |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Year 1 | Conservative | 12.48 | ₹11.39 Cr | ₹2.28 Cr | ₹9.11 Cr | ₹3.64 Cr | ₹5.47 Cr |
| Year 1 | Base | 12.48 | ₹22.77 Cr | ₹4.55 Cr | ₹18.22 Cr | ₹7.29 Cr | ₹10.93 Cr |
| Year 1 | Optimistic | 12.48 | ₹45.55 Cr | ₹9.11 Cr | ₹36.44 Cr | ₹14.58 Cr | ₹21.86 Cr |
| Year 2 | Conservative | 24.96 | ₹22.77 Cr | ₹4.55 Cr | ₹18.22 Cr | ₹7.29 Cr | ₹10.93 Cr |
| Year 2 | Base | 24.96 | ₹45.55 Cr | ₹9.11 Cr | ₹36.44 Cr | ₹14.58 Cr | ₹21.86 Cr |
| Year 2 | Optimistic | 24.96 | ₹91.10 Cr | ₹18.22 Cr | ₹72.88 Cr | ₹29.15 Cr | ₹43.73 Cr |
| Year 3 | Conservative | 37.44 | ₹34.16 Cr | ₹6.83 Cr | ₹27.33 Cr | ₹10.93 Cr | ₹16.40 Cr |
| Year 3 | Base | 37.44 | ₹68.32 Cr | ₹13.66 Cr | ₹54.66 Cr | ₹21.86 Cr | ₹32.79 Cr |
| Year 3 | Optimistic | 37.44 | ₹136.65 Cr | ₹27.33 Cr | ₹109.32 Cr | ₹43.73 Cr | ₹65.59 Cr |

_Formula: 124.79 lakh journeys/day (KA-01) × adoption (A-01) × yield (A-02) × 365. Streams 2–6 (student passes, other passes, sponsored campaigns, partnerships, other) add ₹0 — see Section 21._

**Tamil Nadu: advertising revenue (Stream 1) by year and scenario**

| Year | Scenario | Digital journeys/day (lakh) | Gross collections (excl. GST) | Deductions (20%) | Net distributable | Government (40%) | Transit (60%) |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Year 1 | Conservative | 21.16 | ₹19.31 Cr | ₹3.86 Cr | ₹15.45 Cr | ₹6.18 Cr | ₹9.27 Cr |
| Year 1 | Base | 21.16 | ₹38.61 Cr | ₹7.72 Cr | ₹30.89 Cr | ₹12.36 Cr | ₹18.53 Cr |
| Year 1 | Optimistic | 21.16 | ₹77.23 Cr | ₹15.45 Cr | ₹61.78 Cr | ₹24.71 Cr | ₹37.07 Cr |
| Year 2 | Conservative | 42.32 | ₹38.61 Cr | ₹7.72 Cr | ₹30.89 Cr | ₹12.36 Cr | ₹18.53 Cr |
| Year 2 | Base | 42.32 | ₹77.23 Cr | ₹15.45 Cr | ₹61.78 Cr | ₹24.71 Cr | ₹37.07 Cr |
| Year 2 | Optimistic | 42.32 | ₹154.45 Cr | ₹30.89 Cr | ₹123.56 Cr | ₹49.43 Cr | ₹74.14 Cr |
| Year 3 | Conservative | 63.47 | ₹57.92 Cr | ₹11.58 Cr | ₹46.34 Cr | ₹18.53 Cr | ₹27.80 Cr |
| Year 3 | Base | 63.47 | ₹115.84 Cr | ₹23.17 Cr | ₹92.67 Cr | ₹37.07 Cr | ₹55.60 Cr |
| Year 3 | Optimistic | 63.47 | ₹231.68 Cr | ₹46.34 Cr | ₹185.34 Cr | ₹74.14 Cr | ₹111.21 Cr |

_Formula: 211.58 lakh journeys/day (TN-03) × adoption (A-01) × yield (A-02) × 365. Streams 2–6 (student passes, other passes, sponsored campaigns, partnerships, other) add ₹0 — see Section 21._

**Consolidated four-state opportunity**

| Year | Scenario | Gross collections | GST collected (pass-through) | Net distributable | Government (40%) | Transit (60%) |
| --- | --- | ---: | ---: | ---: | ---: | ---: |
| Year 1 | Conservative | ₹40.35 Cr | ₹7.26 Cr | ₹32.28 Cr | ₹12.91 Cr | ₹19.37 Cr |
| Year 1 | Base | ₹80.70 Cr | ₹14.53 Cr | ₹64.56 Cr | ₹25.82 Cr | ₹38.73 Cr |
| Year 1 | Optimistic | ₹161.39 Cr | ₹29.05 Cr | ₹129.11 Cr | ₹51.65 Cr | ₹77.47 Cr |
| Year 2 | Conservative | ₹80.70 Cr | ₹14.53 Cr | ₹64.56 Cr | ₹25.82 Cr | ₹38.73 Cr |
| Year 2 | Base | ₹161.39 Cr | ₹29.05 Cr | ₹129.11 Cr | ₹51.65 Cr | ₹77.47 Cr |
| Year 2 | Optimistic | ₹322.78 Cr | ₹58.10 Cr | ₹258.23 Cr | ₹103.29 Cr | ₹154.94 Cr |
| Year 3 | Conservative | ₹121.04 Cr | ₹21.79 Cr | ₹96.84 Cr | ₹38.73 Cr | ₹58.10 Cr |
| Year 3 | Base | ₹242.09 Cr | ₹43.58 Cr | ₹193.67 Cr | ₹77.47 Cr | ₹116.20 Cr |
| Year 3 | Optimistic | ₹484.18 Cr | ₹87.15 Cr | ₹387.34 Cr | ₹154.94 Cr | ₹232.40 Cr |


**Year 3 gross collections by state (₹ crore a year)**

| | Conservative | Base | Optimistic |
| --- | ---: | ---: | ---: |
| Andhra Pradesh | ₹12.23 Cr | ₹24.45 Cr | ₹48.90 Cr |
| Telangana | ₹16.74 Cr | ₹33.47 Cr | ₹66.95 Cr |
| Karnataka | ₹34.16 Cr | ₹68.32 Cr | ₹136.65 Cr |
| Tamil Nadu | ₹57.92 Cr | ₹115.84 Cr | ₹231.68 Cr |

> **Year-1 target: the year-3 revenue level.** As requested, the revenue-scale target for year 1 is ₹242.09 Cr, the planning-case year-3 gross (30% of 442.17 lakh daily journeys digital, at ₹0.50 each). It is an ambitious target, not guaranteed revenue. It needs about 133 lakh digital journeys a day from the first day in all four states, with no ramp-up period, and a yield that is still unproven. The planning case, which ramps adoption 10% / 20% / 30%, is the prudent view and gives ₹80.70 Cr in year 1. Pilots must run first, so calendar-year revenue will be lower.

**Revised trajectory: planning case versus year-1 target (base yield, gross collections excl. GST)**

| Year | Planning case: adoption | Planning case: gross | Year-1 target: adoption | Year-1 target: gross | Year-1 target: government (40% of net) | Year-1 target: Transit (60% of net) |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Year 1 | 10% | ₹80.70 Cr | 30.0% | ₹242.09 Cr | ₹77.47 Cr | ₹116.20 Cr |
| Year 2 | 20% | ₹161.39 Cr | 35.0% | ₹282.44 Cr | ₹90.38 Cr | ₹135.57 Cr |
| Year 3 | 30% | ₹242.09 Cr | 40.0% | ₹322.78 Cr | ₹103.29 Cr | ₹154.94 Cr |

_Same basis as the planning case: year 1 is the first 12 months after statewide go-live. The year-1 target holds 30% adoption from go-live, then 35% and 40%. Yield, deductions, shares and costs are unchanged. Workbook sheet: Accelerated Rollout_

Check against the AP deck: Andhra Pradesh year 3 gross is ₹12.23 Cr / ₹24.45 Cr / ₹48.90 Cr, the same figures as the AP presentation (slide 6).

## 22. Transit profitability and operating expenses

_Revenue is not profit_

**Transit operating expense assumptions**

| Cost | Assumption | Basis |
| --- | --- | --- |
| Engineering (core platform, shared) | ₹3.00 Cr | A-14 |
| Operations, maintenance, security, compliance (shared) | ₹1.50 Cr | A-15 |
| Integration and account team | ₹0.60 Cr per state | A-16 |
| Customer support | ₹0.30 Cr per state | A-17 |
| Marketing | ₹0.50 Cr per state | A-18 |
| Sales (advertiser) | ₹0.30 Cr per state | A-19 |
| Cloud infrastructure, maps, OTP | ₹1.90 per monthly active user per month | A-09 to A-11 |
| Email e-tickets | ₹0.0088 per digital journey | A-12 |
| Payment gateway / collection charges | 1% of gross billings | A-13 |
| Taxes | 25.17% of positive operating profit | A-20 |
| One-time platform build and two pilots | ₹2.50 Cr | A-21 (year 0) |


**Consolidated Transit P&L (four states)**

| Year | Scenario | Transit revenue (60%) | Operating expenses | Operating profit / loss | Tax | Profit after tax |
| --- | --- | ---: | ---: | ---: | ---: | ---: |
| Year 1 | Conservative | ₹19.37 Cr | ₹24.33 Cr | −₹4.96 Cr | ₹0.05 Cr | −₹5.01 Cr |
| Year 1 | Base | ₹38.73 Cr | ₹24.73 Cr | ₹14.01 Cr | ₹3.59 Cr | ₹10.41 Cr |
| Year 1 | Optimistic | ₹77.47 Cr | ₹25.54 Cr | ₹51.93 Cr | ₹13.07 Cr | ₹38.86 Cr |
| Year 2 | Conservative | ₹38.73 Cr | ₹37.35 Cr | ₹1.38 Cr | ₹1.01 Cr | ₹0.38 Cr |
| Year 2 | Base | ₹77.47 Cr | ₹38.16 Cr | ₹39.31 Cr | ₹9.89 Cr | ₹29.42 Cr |
| Year 2 | Optimistic | ₹154.94 Cr | ₹39.77 Cr | ₹115.16 Cr | ₹28.98 Cr | ₹86.18 Cr |
| Year 3 | Conservative | ₹58.10 Cr | ₹50.38 Cr | ₹7.73 Cr | ₹2.22 Cr | ₹5.50 Cr |
| Year 3 | Base | ₹116.20 Cr | ₹51.59 Cr | ₹64.62 Cr | ₹16.26 Cr | ₹48.35 Cr |
| Year 3 | Optimistic | ₹232.40 Cr | ₹54.01 Cr | ₹178.40 Cr | ₹44.90 Cr | ₹133.50 Cr |

_Tax is computed state by state on positive profit only; a loss in one state is not offset against another, so consolidated tax can be positive even when the total is a loss._

**State-level P&L, year 3, base case**

| State | Gross | Net | Government | Transit revenue | Transit opex | Transit operating profit |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Andhra Pradesh | ₹24.45 Cr | ₹19.56 Cr | ₹7.82 Cr | ₹11.74 Cr | ₹6.89 Cr | ₹4.84 Cr |
| Telangana | ₹33.47 Cr | ₹26.78 Cr | ₹10.71 Cr | ₹16.07 Cr | ₹8.40 Cr | ₹7.67 Cr |
| Karnataka | ₹68.32 Cr | ₹54.66 Cr | ₹21.86 Cr | ₹32.79 Cr | ₹14.19 Cr | ₹18.60 Cr |
| Tamil Nadu | ₹115.84 Cr | ₹92.67 Cr | ₹37.07 Cr | ₹55.60 Cr | ₹22.10 Cr | ₹33.50 Cr |


**State-level P&L, year 1, conservative case**

| State | Gross | Net | Government | Transit revenue | Transit opex | Transit operating profit |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Andhra Pradesh | ₹4.08 Cr | ₹3.26 Cr | ₹1.30 Cr | ₹1.96 Cr | ₹4.14 Cr | −₹2.18 Cr |
| Telangana | ₹5.58 Cr | ₹4.46 Cr | ₹1.79 Cr | ₹2.68 Cr | ₹4.63 Cr | −₹1.95 Cr |
| Karnataka | ₹11.39 Cr | ₹9.11 Cr | ₹3.64 Cr | ₹5.47 Cr | ₹6.50 Cr | −₹1.04 Cr |
| Tamil Nadu | ₹19.31 Cr | ₹15.45 Cr | ₹6.18 Cr | ₹9.27 Cr | ₹9.06 Cr | ₹0.21 Cr |


**Break-even and payback**

| Measure | Value |
| --- | --- |
| Break-even yield per digital journey, year 1 (10% adoption) | ₹0.315 |
| Break-even yield, year 2 (20% adoption) | ₹0.241 |
| Break-even yield, year 3 (30% adoption) | ₹0.216 |
| Cumulative cash after year 3 incl. ₹2.50 Cr upfront — Conservative | −₹1.63 Cr |
| Cumulative cash after year 3 incl. ₹2.50 Cr upfront — Base | ₹85.68 Cr |
| Cumulative cash after year 3 incl. ₹2.50 Cr upfront — Optimistic | ₹256.04 Cr |

_The conservative case does not recover the upfront investment within three years; the base case does so in year 1._

**Sensitivity: consolidated year-3 Transit operating profit (₹ crore) by adoption and yield**

| Adoption \ Yield | ₹0.10 | ₹0.25 | ₹0.50 | ₹1.00 |
| --- | ---: | ---: | ---: | ---: |
| 10% | -16.34 | -4.96 | 14.01 | 51.93 |
| 20% | -21.37 | 1.38 | 39.31 | 115.16 |
| 30% | -26.41 | 7.73 | 64.62 | 178.40 |
| 40% | -31.45 | 14.07 | 89.92 | 241.63 |

_Negative values are losses. At ₹0.10 per journey Transit loses money at every adoption level._

**Operating expense breakdown, Andhra Pradesh, year 3, base case**


| Line | ₹ crore / year |
| --- | ---: |
| Cloud, maps, OTP | 3.39 |
| Email e-tickets | 0.43 |
| Gateway / collection | 0.24 |
| State team (integration, support, marketing, sales) | 1.70 |
| Share of shared costs (¼ of engineering and operations) | 1.13 |
| Total | 6.89 |


## 23. Scalability

_One platform, many corporations_

**Diagram — Scalability architecture: one shared core with per-corporation configuration and integration adapters**

`Corporation tenants (APSRTC · TGSRTC · Karnataka corporations · Tamil Nadu STUs) → integration adapters → shared Transit core → security & compliance`

**What is configured per corporation**

| Dimension | How Transit handles it |
| --- | --- |
| State-specific configuration | Each corporation is a separate tenant with its own data, branding and settings |
| Corporation policies | Concession rules (Stree Shakti, Mahalakshmi, Shakti, Tamil Nadu free travel) as configurable rule sets |
| Languages | Telugu, Kannada, Tamil, Hindi, English |
| Fare structures | Read from the corporation’s system; Transit never computes fares independently |
| Student pass policies | Free, concession and paid pass types per corporation |
| Existing app integration | SDK or API modules for corporation apps (Section 12) |
| Dashboards | Per depot, region, corporation and state |
| City-wise advertising | Inventory sold per city, route and stop |
| Institution partnerships | Per-institution accounts within the corporation’s tenant |
| Shared architecture | Common identity, ticket wallet, ad engine and analytics |
| State-level reporting | Aggregates across corporations for the transport department |
| Centralised management | One operations team, security monitoring and release process |


Corporations differ: Tamil Nadu runs eight undertakings with an AFCS and NCMC already in place, Karnataka four corporations with different apps, while APSRTC and TGSRTC are single corporations. Integration adapters absorb these differences; we do not assume any two corporations’ systems are identical.

## 24. CSR funding opportunities

_An opportunity, not guaranteed funding_

- Who must spend: companies with net worth of ₹500 crore or more, turnover of ₹1,000 crore or more, or net profit of ₹5 crore or more must spend at least 2% of their average net profit of the three preceding years on CSR (Companies Act 2013, s.135; CSR-01, CSR-02).
- What counts: Schedule VII areas include promoting education, gender equality and empowering women, environmental sustainability, technology incubators, rural development and slum area development (CSR-03).
- What does not count: activities in the company’s normal course of business and activities that benefit only its employees (CSR-04).

**Components that could be proposed for CSR support**

| Component | Possible Schedule VII area | Measurable outcome |
| --- | --- | --- |
| Student travel cards for eligible students (cards, readers) | Promoting education | Students with active cards; attendance-linked travel |
| Women’s mobility and safety features | Gender equality and empowering women | Verified journeys by women; safety alerts used |
| Digital literacy drives for passengers | Promoting education | People trained; digital adoption at pilot depots |
| Accessibility features (large text, voice, Telugu/Tamil/Kannada audio) | Promoting education / reducing inequality | Users of accessibility features |
| Pilot digital infrastructure in rural depots | Rural development | Rural digital ticket share |
| Electric or low-emission transport data tools | Environmental sustainability | Trips shifted to public transport (survey) |


> **Eligibility is not automatic.** Transit is a commercial company. Advertising, platform licences and anything earning Transit revenue cannot be CSR. A CSR-funded component must be implemented by an eligible implementing agency (for example a registered trust, society or Section 8 company, as the CSR Rules require) or by the donor company itself, under a project design agreed with the donor and the corporation. The 2021 amendments to the CSR Rules (agency registration, impact assessment, unspent amounts) were not verified from the primary text for this report. Legal counsel must confirm eligibility before any approach to a donor.

- Why companies may support it: visible public-good outcomes in education and women’s mobility, measurable reporting, and alignment with state priorities.
- Pilot funding: CSR could fund the student-card component of the Visakhapatnam and Hyderabad pilots; Transit funds the platform (A-21).
- Transparency: a separate project account, quarterly outcome reports, independent verification of card distribution, and public reporting to the corporation.

## 25. Visakhapatnam pilot proposal (APSRTC)

_Proposed pilot — not approved or operational_

- Why Visakhapatnam: the largest city in Andhra Pradesh by Census 2011 city population (17.28 lakh, AP-75), with a reported 4.50 lakh APSRTC passengers a day in the district on 720 buses (AP-67), a dense city network, large colleges and a strong local advertiser base. The same report describes overcrowding, which makes demand data valuable.
- Passenger application rollout on selected city routes from one or two depots chosen with APSRTC.
- QR verification where APSRTC’s machines can scan QR (to be tested in Phase 2); conductor phone app as fallback.
- Student travel cards with two or three partner schools and colleges, starting with QR cards.
- Contactless payment through APSRTC’s existing gateway and UPI.
- Advertising trials with local businesses near pilot stops and one or two city-wide campaigns.
- Depot dashboard for the pilot depots; weekly review with APSRTC.

**Proposed pilot KPIs (targets are proposed assumptions, to be agreed with APSRTC)**

| KPI | Measure | Proposed target |
| --- | --- | --- |
| Passenger adoption | Share of pilot-route journeys with an Transit digital ticket or pass | ≥ 10% by the end of the launch period |
| Student cards | Cards issued and used at least weekly | To be set with partner institutions |
| Advertising yield | Ad revenue per digital journey (A-02 test) | Measure; ≥ ₹0.25 supports the conservative case |
| Reliability | App and API availability | ≥ 99.5% |
| Verification speed | Seconds per QR check | Measure against today’s baseline |
| Feedback | Passenger and conductor survey score | Measure |


Number of buses, routes and depots: to be fixed with APSRTC in Phase 1. We do not assume any figure.

## 26. Hyderabad pilot proposal (TGSRTC)

_Proposed pilot — not approved or operational_

- Why Hyderabad: about 25 lakh TGSRTC passengers a day in Greater Hyderabad (reported, TG-04), the largest single-city base in this report after Bengaluru and Chennai, a national-brand advertiser market, and existing digital habits (₹505.95 crore of UPI collections in 11 months, TG-19).
- Passenger adoption: integrate with TGSRTC’s existing channels (Gamyam, MeeSeva MeTicket) where possible, rather than a competing app (Section 12).
- Advertising opportunities: city-wide campaigns plus stop-level offers on selected corridors.
- Pass integration: digital renewal of existing city passes (e.g. City Ordinary ₹1,400 a month, TG-21) without changing fares.
- Student partnerships with colleges on pilot corridors.
- Dashboards for the pilot depots and TGSRTC head office.
- Operational insights: busiest stops and peak hours on pilot corridors from digital ticket data.
- Revenue monitoring: monthly statement of gross, deductions, net and the 40% / 60% shares.

**Proposed pilot KPIs (targets are proposed assumptions, to be agreed with TGSRTC)**

| KPI | Measure | Proposed target |
| --- | --- | --- |
| Passenger adoption | Share of pilot-corridor journeys with an Transit digital ticket or pass screen | ≥ 10% by the end of the launch period |
| Pass renewals online | Share of pilot-depot pass renewals done digitally | Measure against baseline |
| Advertising yield | Ad revenue per digital journey | Measure; ≥ ₹0.25 supports the conservative case |
| Reliability | App and API availability | ≥ 99.5% |
| Settlement accuracy | Monthly statement reconciled without disputes | 100% |


Corridors, depots and bus numbers: to be fixed with TGSRTC in Phase 1. We do not assume any figure.

## 27. Implementation roadmap

_Five phases; durations are proposed assumptions_

**Diagram — Pilot implementation roadmap**

`1 Discovery (4–6 weeks) → 2 Development & integration (8–10 weeks) → 3 Controlled launch (60–90 days) → 4 Evaluation (4 weeks) → 5 Expansion (from month 7–9) — all proposed`

**Phases, activities and exit criteria**

| Phase | Proposed duration | Activities | Exit criteria / KPIs |
| --- | --- | --- | --- |
| 1. Discovery | 4–6 weeks | Corporation requirements; technical assessment; existing app assessment; data availability; integration feasibility; pilot scope (depots, routes, institutions) | Signed pilot scope; data-sharing agreement; API access confirmed |
| 2. Development and integration | 8–10 weeks | Platform configuration; API integration; dashboards; QR/NFC validation feasibility; payment integration; security audit | Integration tests pass; security audit cleared; validation method chosen |
| 3. Controlled launch | 60–90 days | Limited deployment; passenger onboarding; institution onboarding; advertising trials; monitoring | Adoption, yield and reliability KPIs tracked weekly |
| 4. Evaluation | 4 weeks | Adoption; transactions; pass usage; ad performance; operational efficiency; reliability; user feedback | Evaluation report with measured yield and adoption |
| 5. Expansion | From month 7–9 | Results presentation; corporation feedback; expansion plan | Corporation decision to scale or stop |

_Durations, targets and scope are proposals to be agreed with each corporation._

## 28. Government support requested

_What we ask for — none of it is granted yet_

1. Permission to conduct a structured pilot in Visakhapatnam (APSRTC) and Hyderabad (TGSRTC).
2. Coordination with each corporation’s IT department.
3. Access to relevant non-sensitive operational data (timetables, stop lists, aggregated ticket and pass data).
4. Technical integration discussions with ticketing, pass and payment system owners.
5. Identification of pilot depots or locations.
6. Cooperation with educational institutions for student cards.
7. Permission for controlled advertising trials under an agreed content policy.
8. Payment and validation integration support (QR / NFC testing on existing machines).
9. A nominated point of contact in each corporation.
10. Permission to evaluate the pilot and present measurable results.

> **Scope.** The final scope of each pilot will be decided with the transport corporation. We do not imply that any of these permissions has been granted.

## 29. Final business proposition

_Our request_

- Transit is a digital passenger and commercial revenue-enablement platform for state transport corporations.
- It can improve passenger convenience through digital tickets, passes and student travel cards.
- It can create additional advertising and commercial revenue: ₹121.04 Cr to ₹484.18 Cr gross a year across four states in year 3 (projection).
- It can simplify student pass management with institutions.
- It can provide management dashboards and better reporting.
- The proposed government share is up to 40% of eligible net distributable commercial revenue — ₹38.73 Cr to ₹154.94 Cr a year across four states in year 3 (projection).
- Transit’s proposed share is 60%, from which Transit bears all platform costs; no upfront licence fee is proposed.
- We will integrate with existing applications or build a new one, depending on each corporation’s technical requirements.
- CSR funding may support eligible public-impact components such as student travel cards, subject to legal confirmation.
- We request pilot opportunities in Visakhapatnam and Hyderabad.

> **Formal request.** We respectfully request the opportunity to demonstrate measurable results through controlled pilot projects with APSRTC in Visakhapatnam and TGSRTC in Hyderabad, on the scope, safeguards and evaluation criteria set out in this report and as finally agreed with each corporation.

## 30. Sources, references, assumptions and methodology

_Everything a reviewer needs to check the numbers_

### Methodology

- Research: primary government sources first (APSRTC At a Glance, TGSRTC website, KSRTC and NWKRTC websites, Tamil Nadu Policy Note 2026-27, PRS budget analysis), then attributed news reports. Original documents were opened and read; the APSRTC At a Glance PDF is a scan read visually.
- Classification: Official and verified · Audited (none available) · Provisional · Secondary source · Estimate · Assumption · Proposed commercial term.
- Reporting periods differ by state (Apr–Sep 2026 to Nov 2026); each figure carries its own period and none is rescaled to another period.
- Model: one TypeScript model (src/report/model.ts) produces every projection; the Excel workbook rebuilds the same formulas and a script checks both give the same results.
- Gaps are stated as “Not publicly verified” and never filled with estimates.

**Assumptions and proposed commercial terms**

| ID | Assumption | Value | Unit | Basis |
| --- | --- | --- | --- | --- |
| A-01 | Digital adoption: share of daily journeys made with an Transit digital ticket, pass or ticket screen (years 1, 2, 3 after statewide go-live) | 10% / 20% / 30% | share | No corporation app-usage data covers this. Year 3 = 30%, the target used in the AP and TG decks. Tamil Nadu already reports 10–31% digital transactions (TN-16). |
| A-02 | Advertising revenue per digital journey (yield) | ₹0.25 / ₹0.50 / ₹1.00 | ₹ per digital journey | The 25 paise / 50 paise / ₹1 tiers used in the AP and TG decks. Equivalent to ₹100 / ₹200 / ₹400 per 1,000 ad slots at 2.5 slots per journey (compare AP-74: ₹120–180 general mobile display, ₹200–400 premium). To be measured in the pilots. |
| A-03 | Ad slots shown per digital journey | 2.5 | slots | Booking, ride and inspection screens (AP deck). |
| A-04 | Days per year | 365 | days | Daily averages held for a full year. |
| A-05 | Agency / sales commission | 0.15 | share of gross | Customary agency commission. |
| A-06 | Ad-serving technology, verification and fraud filtering | 0.03 | share of gross | Ad-server and verification fees. |
| A-07 | Refunds, make-goods and bad debt | 0.02 | share of gross | Allowance for under-delivered campaigns. |
| A-08 | GST on advertising (charged on top; pass-through) | 0.18 | rate | TAX-01. Collected from advertisers and paid to government; never counted as revenue. |
| P-01 | Government / corporation share of net distributable commercial revenue | 0.4 | share (up to) | Proposed commercial term; not agreed or signed. |
| P-02 | Transit share of net distributable commercial revenue | 0.6 | share | Proposed commercial term; not agreed or signed. |
| A-09 | Journeys per rider per day | 2 | journeys | Outbound and return (TG model A-03). |
| A-10 | Daily ÷ monthly active users | 0.45 | ratio | Commuter apps are used on most working days (TG model A-13). |
| A-11 | Cloud, maps and OTP cost per monthly active user | 1.9 | ₹ per MAU per month | Cloud ₹1.50 + maps ₹0.30 + SMS OTP ₹0.10 (TG model A-28 to A-30). |
| A-12 | Email e-ticket cost per digital journey | 0.0088 | ₹ per journey | Market email pricing used in the AP deck (₹0.0088 per email). |
| A-13 | Collection and payment-gateway charges on advertiser billings | 0.01 | share of gross | Most advertisers pay by bank transfer; cards ~1–2%. |
| A-14 | Core platform engineering team (shared by all states) | 3 | ₹ crore per year | About 15 engineers, product and design staff. |
| A-15 | Shared operations, maintenance, security, compliance and audits | 1.5 | ₹ crore per year | Includes CERT-In / DPDP compliance work and third-party audits. |
| A-16 | Per-state integration and account management team | 0.6 | ₹ crore per state per year | TG model A-32. |
| A-17 | Per-state passenger customer support | 0.3 | ₹ crore per state per year | Helpdesk in the state language. |
| A-18 | Per-state marketing and passenger onboarding | 0.5 | ₹ crore per state per year | Digital, campus and depot activation (TG model A-53 to A-57). |
| A-19 | Per-state advertiser sales team | 0.3 | ₹ crore per state per year | Local and national brand sales. |
| A-20 | Corporate income tax on Transit profit | 0.25168 | rate | TAX-02 (s.115BAA). Applied only to positive profit. |
| A-21 | One-time platform build and two pilots (year 0) | 2.5 | ₹ crore | Platform ₹1.5 crore + ₹0.5 crore per pilot. Funded by Transit, partners or eligible CSR; not charged to the corporation. |
| A-22 | Incremental new paid student passes | 0 | passes per month | No verified baseline. Existing free and concession passes are not new revenue. Set to 0 until the corporation shares pass data. |
| A-23 | Other eligible pass transactions (incremental) | 0 | ₹ crore per year | Moving existing pass sales online changes the channel, not the revenue. |
| A-24 | Commercial partnerships outside advertising | 0 | ₹ crore per year | None secured. Sponsored campaigns and offers are inside the A-02 yield, so they are not added again. |


**Evidence register (sources with links)**

| ID | Claim | Value | Period | Source | Type |
| --- | --- | --- | --- | --- | --- |
| AP-01 | APSRTC buses held (RTC 7,705 + hired 2,658) | 10,363 buses | As on 30.09.2026 | APSRTC, 'At a Glance' as on 01.10.2026 (official PDF) — https://apsrtc.ap.gov.in/images/AT%20a%20GLANCE%20011026.pdf | Official and verified |
| AP-05 | APSRTC depots | 129 depots | Sep 2026 | APSRTC, 'At a Glance' as on 01.10.2026 (official PDF) — https://apsrtc.ap.gov.in/images/AT%20a%20GLANCE%20011026.pdf | Official and verified |
| AP-06 | APSRTC bus stations | 423 bus stations | Sep 2026 | APSRTC, 'At a Glance' as on 01.10.2026 (official PDF) — https://apsrtc.ap.gov.in/images/AT%20a%20GLANCE%20011026.pdf | Official and verified |
| AP-09 | APSRTC passengers transported per day | 44.66 lakh passengers/day | Apr–Sep 2026 (FY 2026-27 to date) | APSRTC, 'At a Glance' as on 01.10.2026 (official PDF) — https://apsrtc.ap.gov.in/images/AT%20a%20GLANCE%20011026.pdf | Official and verified |
| AP-13 | APSRTC average daily earnings | 1,944.83 ₹ lakh/day | Apr–Sep 2026 | APSRTC, 'At a Glance' as on 01.10.2026 (official PDF) — https://apsrtc.ap.gov.in/images/AT%20a%20GLANCE%20011026.pdf | Official and verified |
| AP-18 | APSRTC average daily operation | 37.79 lakh km/day | Apr–Sep 2026 | APSRTC, 'At a Glance' as on 01.10.2026 (official PDF) — https://apsrtc.ap.gov.in/images/AT%20a%20GLANCE%20011026.pdf | Official and verified |
| AP-20 | APSRTC gross earnings per km | 58.20 ₹/km | Apr–Jun 2026 | APSRTC, 'At a Glance' as on 01.10.2026 (official PDF) — https://apsrtc.ap.gov.in/images/AT%20a%20GLANCE%20011026.pdf | Official and verified |
| AP-21 | APSRTC cost per km | 62.07 ₹/km | Apr–Jun 2026 | APSRTC, 'At a Glance' as on 01.10.2026 (official PDF) — https://apsrtc.ap.gov.in/images/AT%20a%20GLANCE%20011026.pdf | Official and verified |
| AP-23 | APSRTC profit/loss | −134.89 ₹ crore | Apr–Jun 2026 (3 months) | APSRTC, 'At a Glance' as on 01.10.2026 (official PDF) — https://apsrtc.ap.gov.in/images/AT%20a%20GLANCE%20011026.pdf | Provisional |
| AP-26 | APSRTC employees | 41,834 employees | Sep 2026 | APSRTC, 'At a Glance' as on 01.10.2026 (official PDF) — https://apsrtc.ap.gov.in/images/AT%20a%20GLANCE%20011026.pdf | Official and verified |
| AP-34 | Women travelling free per day under Stree Shakti | 24 lakh women/day | Oct 2026 | Deccan Chronicle, 6 Oct 2026, 'AP's Stree Shakti scheme crosses 100 cr free bus trips' — https://www.deccanchronicle.com/southern-states/andhra-pradesh/aps-stree-shakti-scheme-crosses-100-cr-free-bus-trips-1993573 | Secondary source |
| AP-38 | Stree Shakti reimbursement to APSRTC per month | 160 ₹ crore/month | Oct 2026 | Deccan Chronicle, 6 Oct 2026 (Transport Minister as reported) — https://www.deccanchronicle.com/southern-states/andhra-pradesh/aps-stree-shakti-scheme-crosses-100-cr-free-bus-trips-1993573 | Secondary source |
| AP-42 | Stree Shakti budget allocation | 1,420 ₹ crore | BE 2026-2027 | PRS Legislative Research, Andhra Pradesh Budget Analysis 2026-27 — https://prsindia.org/files/budget/budget_state/andhra-pradesh/2026/Budget_Analysis_2026-27-AP.pdf | Official and verified |
| AP-53 | Student city route pass, monthly | 120–270 ₹/month (4–22 km) | w.e.f. 01.07.2022 | APSRTC, 'Bus Passes Eligibility Criteria' (official PDF, Oct 2024) — https://www.apsrtc.ap.gov.in/Tenders/BUS%20PASSES%20ELIGIBILITY%20CRITERIA%20OCT24.pdf | Official and verified |
| AP-57 | Free route passes: all students under 12; girl students up to Class X (age ≤ 18) | Free rule | Since 1984 / 2000 | APSRTC, 'Bus Passes Eligibility Criteria' (official PDF, Oct 2024) — https://www.apsrtc.ap.gov.in/Tenders/BUS%20PASSES%20ELIGIBILITY%20CRITERIA%20OCT24.pdf | Official and verified |
| AP-58 | Bus pass issue centres (online passes since 02.06.2015) | 135 centres | Undated page | APSRTC, 'IT Initiatives' web page (undated) — https://apsrtc.ap.gov.in/itinitiatives.php | Official and verified |
| AP-59 | Ticket Issuing Machines in use | 15,847 machines (incl. 20% spares) | Undated page | APSRTC, 'IT Initiatives' web page (undated) — https://apsrtc.ap.gov.in/itinitiatives.php | Official and verified |
| AP-60 | OPRS coverage: bus stations / services / ATB agents | 111 / 3,585 / 2,051 count | Undated page | APSRTC, 'IT Initiatives' web page (undated) — https://apsrtc.ap.gov.in/itinitiatives.php | Official and verified |
| AP-61 | Share of ticket revenue collected in cash | 85 % | c. 2022 (UTS project text) | APSRTC, 'IT Initiatives' web page (undated) — https://apsrtc.ap.gov.in/itinitiatives.php | Official and verified |
| AP-62 | APSRTC master service agreement with ixigo-AbhiBus for the Unified Ticketing Solution (UTS) | MSA agreement | Mar 2022 | w.media, 17 Mar 2022, 'APSRTC partners with ixigo-AbhiBus to set up UTS' — https://w.media/andhra-pradesh-state-road-transport-corporation-partners-with-ixigo-abhibus-to-set-up-uts-on-its-cloud-platform/ | Secondary source |
| AP-65 | Advertising rights already tendered by APSRTC (bus-station premises, hoardings, TIM ticket reverse, digital screens, etc.) | Listed rights | Undated notice | APSRTC, 'Tenders: Advertisements' web page — https://apsrtc.ap.gov.in/T_Advertisements.php | Official and verified |
| AP-67 | Visakhapatnam district daily passengers (720 buses) | 4.50 lakh passengers/day | Dec 2026 | Deccan Chronicle, 5 Dec 2026, 'Overcrowding in APSRTC buses exasperating North Andhra commuters' — https://www.deccanchronicle.com/southern-states/andhra-pradesh/overcrowding-in-apsrtc-buses-exasperating-north-andhra-commuters-2011070 | Secondary source |
| AP-74 | Indicative mobile display CPM in India (premium programmatic ₹200–400) | 120–180 ₹ per 1,000 impressions | 2026 | exchange4media, 2026, 'Cheap reach, costly intent: India's mobile ad rates split across formats' — https://www.exchange4media.com/digital-news/cheap-reach-costly-intent-indias-mobile-ad-rates-split-across-formats | Secondary source |
| AP-75 | Visakhapatnam population (City) | 17,28,128 people | Census 2011 | Census of India 2011, read via citypopulation.de — https://citypopulation.de/en/india/cities/andhrapradesh/ | Official and verified |
| AP-76 | Vijayawada population (Aggl) | 14,76,931 people | Census 2011 | Census of India 2011, read via citypopulation.de — https://citypopulation.de/en/india/cities/andhrapradesh/ | Official and verified |
| AP-77 | Tirupati population (Aggl) | 4,61,900 people | Census 2011 | Census of India 2011, read via citypopulation.de — https://citypopulation.de/en/india/cities/andhrapradesh/ | Official and verified |
| AP-78 | Guntur population (CityOG) | 6,70,073 people | Census 2011 | Census of India 2011, read via citypopulation.de — https://citypopulation.de/en/india/cities/andhrapradesh/ | Official and verified |
| AP-80 | Kurnool population (Aggl) | 4,84,327 people | Census 2011 | Census of India 2011, read via citypopulation.de — https://citypopulation.de/en/india/cities/andhrapradesh/ | Official and verified |
| TG-01 | TGSRTC total buses (RTC 6,633 + hired 3,588) | 10,221 buses | As on 31-10-2026 | TGSRTC website, 'The Corporation' (Oct 2026) — https://www.tgsrtc.telangana.gov.in/about-the-corporation | Official and verified |
| TG-03 | TGSRTC passengers transported per day | 61.14 lakh passengers/day | FY 2026-27 up to Oct 2026 | TGSRTC website, 'The Corporation' (Oct 2026) — https://www.tgsrtc.telangana.gov.in/about-the-corporation | Official and verified |
| TG-04 | Greater Hyderabad passengers per day | 25.00 lakh passengers/day | Oct 2026 | The Hans India, 2 Oct 2026 (TGSRTC launch statement as reported) — https://www.thehansindia.com/news/cities/hyderabad/tgsrtc-launches-common-bus-metro-pass-1127872 | Secondary source |
| TG-05 | TGSRTC average daily earnings | 2,089.13 ₹ lakh/day | Up to Oct 2026 | TGSRTC website, 'The Corporation' (Oct 2026) — https://www.tgsrtc.telangana.gov.in/about-the-corporation | Official and verified |
| TG-07 | TGSRTC gross earnings per km | 60.29 ₹/km | Apr–Oct 2026 | TGSRTC website, 'The Corporation' (Oct 2026) — https://www.tgsrtc.telangana.gov.in/about-the-corporation | Official and verified |
| TG-08 | TGSRTC cost per km | 67.86 ₹/km | Apr–Oct 2026 | TGSRTC website, 'The Corporation' (Oct 2026) — https://www.tgsrtc.telangana.gov.in/about-the-corporation | Official and verified |
| TG-09 | TGSRTC profit/loss, cumulative | −575.30 ₹ crore | Apr–Oct 2026 | TGSRTC website, 'The Corporation' (Oct 2026) — https://www.tgsrtc.telangana.gov.in/about-the-corporation | Provisional |
| TG-12 | Mahalaxmi (free travel for women) budget estimate | 4,305 ₹ crore/year | BE 2026-27 | Telangana Budget in Brief 2026-27 — https://www.telangana.gov.in/wp-content/uploads/2026/05/Budget-in-Brief.pdf | Official and verified |
| TG-15 | Women travelling free per day (Mahalakshmi) | 35 lakh women/day | Mar 2026 | All India Radio, 30 Mar 2026 (TGSRTC announcement) — https://www.newsonair.gov.in/tgsrtc-announces-mahalakshmi-free-bus-travel-scheme-saved-travel-costs-of-women-across-state/ | Secondary source |
| TG-19 | TGSRTC UPI collections (42.75 crore digital tickets) | 505.95 ₹ crore | 11 months to ~Jun 2026 | Telangana Today, 3 Jul 2026 — https://telanganatoday.com/tgsrtc-generates-rs-505-crore-via-upi-in-11-months | Secondary source |
| TG-21 | City Ordinary monthly pass (pass renewal in MeeSeva MeTicket) | 1,400 ₹/month | Feb 2026 | Siasat, 24 Feb 2026 (MeeSeva MeTicket) — https://www.siasat.com/tgsrtc-makes-booking-tickets-easy-with-meeseva-meticket-mobile-app-3375037/ | Secondary source |
| TG-27 | TGSRTC Gamyam app rating on the App Store | 2.1 out of 5 (154 ratings) | Viewed 2026 | TGSRTC Gamyam, App Store listing — https://apps.apple.com/in/app/tgsrtc-gamyam/id6459445191 | Secondary source |
| TG-28 | TGSRTC depots | 98 depots | Oct 2026 | TGSRTC website, 'The Corporation' (Oct 2026) — https://www.tgsrtc.telangana.gov.in/about-the-corporation | Official and verified |
| TG-36 | Student general monthly pass | 600 ₹/month | From 9 Jun 2025 | Siasat, Jun 2025 (student pass revision) — https://www.siasat.com/telangana-tgsrtc-hikes-bus-fare-by-20-percent-3230740/ | Secondary source |
| TG-31 | Hyderabad urban agglomeration population | 76,77,018 people | Census 2011 | Census of India 2011, read via citypopulation.de — https://citypopulation.de/en/india/cities/telangana/ | Official and verified |
| TG-32 | Warangal urban agglomeration population | 7,53,438 people | Census 2011 | Census of India 2011, read via citypopulation.de — https://citypopulation.de/en/india/cities/telangana/ | Official and verified |
| TG-33 | Karimnagar urban agglomeration population | 2,97,447 people | Census 2011 | Census of India 2011, read via citypopulation.de — https://citypopulation.de/en/india/cities/telangana/ | Official and verified |
| KA-01 | Passengers per day, all four Karnataka corporations (KSRTC, BMTC, NWKRTC, KKRTC) | 124.79 lakh passengers/day | Nov 2026 | The Bengaluru Live, 4 Nov 2026 (citing the four corporations’ press note) — https://thebengalurulive.com/karnataka-ksrtc-kkrtc-nwkrtc-bus-fares-up-23-per-cent-from-midnight-up-to-rs-18-express/ | Secondary source |
| KA-02 | Women travelling free per day under Shakti (four corporations) | 74.40 lakh women/day | Nov 2026 | The Bengaluru Live, 4 Nov 2026 (citing the four corporations’ press note) — https://thebengalurulive.com/karnataka-ksrtc-kkrtc-nwkrtc-bus-fares-up-23-per-cent-from-midnight-up-to-rs-18-express/ | Secondary source |
| KA-03 | Buses operated per day, all four corporations | 26,125 buses | Nov 2026 | The Bengaluru Live, 4 Nov 2026 (citing the four corporations’ press note) — https://thebengalurulive.com/karnataka-ksrtc-kkrtc-nwkrtc-bus-fares-up-23-per-cent-from-midnight-up-to-rs-18-express/ | Secondary source |
| KA-04 | Combined losses of the four corporations | 10,200 ₹ crore (approx.) | Reported Nov 2026; period not stated | The Bengaluru Live, 4 Nov 2026 (citing the four corporations’ press note) — https://thebengalurulive.com/karnataka-ksrtc-kkrtc-nwkrtc-bus-fares-up-23-per-cent-from-midnight-up-to-rs-18-express/ | Secondary source |
| KA-05 | KSRTC fleet (including 48 electric) | 8,891 vehicles | Oct 2026 | KSRTC official website, 'About KSRTC' (Present Status, Oct 2026) — https://ksrtc.karnataka.gov.in/26/About%20%20KSRTC/en | Official and verified |
| KA-06 | KSRTC passengers per day | 35.56 lakh passengers/day | Oct 2026 | KSRTC official website, 'About KSRTC' (Present Status, Oct 2026) — https://ksrtc.karnataka.gov.in/26/About%20%20KSRTC/en | Official and verified |
| KA-07 | KSRTC traffic revenue per day | 1,515.61 ₹ lakh/day | Oct 2026 | KSRTC official website, 'About KSRTC' (Present Status, Oct 2026) — https://ksrtc.karnataka.gov.in/26/About%20%20KSRTC/en | Official and verified |
| KA-08 | KSRTC depots / divisions | 85 / 18 count | Oct 2026 | KSRTC official website, 'About KSRTC' (Present Status, Oct 2026) — https://ksrtc.karnataka.gov.in/26/About%20%20KSRTC/en | Official and verified |
| KA-09 | KSRTC daily km operated | 30.73 lakh km/day | Oct 2026 | KSRTC official website, 'About KSRTC' (Present Status, Oct 2026) — https://ksrtc.karnataka.gov.in/26/About%20%20KSRTC/en | Official and verified |
| KA-10 | KSRTC bus stations | 181 bus stations | Nov 2024 | KSRTC official website, 'About KSRTC' (Present Status, Oct 2026) — https://ksrtc.karnataka.gov.in/26/About%20%20KSRTC/en | Official and verified |
| KA-11 | NWKRTC passengers per day | 25.93 lakh passengers/day | End of March 2026 | NWKRTC official website, 'About us' (Operations details, end of March 2026) — https://nwkrtc.karnataka.gov.in/32/about-us/kn | Official and verified |
| KA-12 | NWKRTC vehicles operating daily / schedules | 5,398 / 5,060 count | End of March 2026 | NWKRTC official website, 'About us' (Operations details, end of March 2026) — https://nwkrtc.karnataka.gov.in/32/about-us/kn | Official and verified |
| KA-13 | NWKRTC km per day / bus stations | 16.99 lakh km / 176 count | End of March 2026 | NWKRTC official website, 'About us' (Operations details, end of March 2026) — https://nwkrtc.karnataka.gov.in/32/about-us/kn | Official and verified |
| KA-14 | NWKRTC cashless RFID-card tickets and monthly passes through upgraded ETMs (award citation) | In use capability | 2024 award | NWKRTC official website, 'About us' (Operations details, end of March 2026) — https://nwkrtc.karnataka.gov.in/32/about-us/kn | Official and verified |
| KA-15 | BMTC daily ridership (peak 45.93 lakh on 21 Jun 2025) | 42 lakh passengers/day | 2025 | Motor India, 25 Aug 2025, interview with the BMTC Managing Director — https://www.motorindiaonline.in/how-bmtc-is-leading-indias-urban-mobility-revolution/ | Secondary source |
| KA-16 | BMTC fleet / schedules / daily km | 6,889 / 6,053 / 12.5 lakh km count | 2025 | Motor India, 25 Aug 2025, interview with the BMTC Managing Director — https://www.motorindiaonline.in/how-bmtc-is-leading-indias-urban-mobility-revolution/ | Secondary source |
| KA-17 | BMTC UPI share of transactions (from 8% in Dec 2024) | 46 % | Jun 2025 | Motor India, 25 Aug 2025, interview with the BMTC Managing Director — https://www.motorindiaonline.in/how-bmtc-is-leading-indias-urban-mobility-revolution/ | Secondary source |
| KA-18 | KKRTC fleet, passengers per day and revenue | Not publicly verified — | — | KKRTC official website could not be opened (certificate error); no dated public source found — https://kkrtc.karnataka.gov.in/ | Secondary source |
| KA-20 | Bengaluru urban agglomeration population | 85,20,435 people | Census 2011 | Census of India 2011, read via citypopulation.de — https://citypopulation.de/en/india/cities/karnataka/ | Official and verified |
| KA-21 | Mysuru urban agglomeration population | 9,90,900 people | Census 2011 | Census of India 2011, read via citypopulation.de — https://citypopulation.de/en/india/cities/karnataka/ | Official and verified |
| KA-22 | Mangaluru urban agglomeration population | 6,23,841 people | Census 2011 | Census of India 2011, read via citypopulation.de — https://citypopulation.de/en/india/cities/karnataka/ | Official and verified |
| KA-23 | Hubballi-Dharwad population (City) | 9,43,788 people | Census 2011 | Census of India 2011, read via citypopulation.de — https://citypopulation.de/en/india/cities/karnataka/ | Official and verified |
| TN-01 | Tamil Nadu STU fleet (8 undertakings) | 21,198 buses | As on 01.08.2026 | Government of Tamil Nadu, Transport Department Policy Note 2026-27 — https://cms.tn.gov.in/cms_migrated/document/docfiles/transport_e_pn_2026_27.pdf | Official and verified |
| TN-02 | Scheduled services / routes | 19,283 / 10,160 count | As on 01.08.2026 | Government of Tamil Nadu, Transport Department Policy Note 2026-27 — https://cms.tn.gov.in/cms_migrated/document/docfiles/transport_e_pn_2026_27.pdf | Official and verified |
| TN-03 | Passenger travel per day, all STUs | 211.58 lakh passengers/day | 2026-27 up to July 2026 (unaudited) | Government of Tamil Nadu, Transport Department Policy Note 2026-27 — https://cms.tn.gov.in/cms_migrated/document/docfiles/transport_e_pn_2026_27.pdf | Official and verified |
| TN-04 | Daily distance covered | 84.75 lakh km/day | As on 01.08.2026 | Government of Tamil Nadu, Transport Department Policy Note 2026-27 — https://cms.tn.gov.in/cms_migrated/document/docfiles/transport_e_pn_2026_27.pdf | Official and verified |
| TN-05 | Concession vs fare-paying passenger ratio | 66:34 ratio | As on 01.08.2026 | Government of Tamil Nadu, Transport Department Policy Note 2026-27 — https://cms.tn.gov.in/cms_migrated/document/docfiles/transport_e_pn_2026_27.pdf | Official and verified |
| TN-06 | Daily revenue / daily expenditure / daily deficit | 47.89 / 70.15 / 22.26 ₹ crore/day | As on 01.08.2026 | Government of Tamil Nadu, Transport Department Policy Note 2026-27 — https://cms.tn.gov.in/cms_migrated/document/docfiles/transport_e_pn_2026_27.pdf | Official and verified |
| TN-07 | Depots (all STUs) | 317 depots | 2026-27 | Government of Tamil Nadu, Transport Department Policy Note 2026-27 — https://cms.tn.gov.in/cms_migrated/document/docfiles/transport_e_pn_2026_27.pdf | Official and verified |
| TN-08 | MTC (Chennai) buses / depots / ridership Apr–Jul 2026 | 4,109 / 33 / 4,115.26 lakh buses / depots / passengers | 2026-27 up to July 2026 | Government of Tamil Nadu, Transport Department Policy Note 2026-27 — https://cms.tn.gov.in/cms_migrated/document/docfiles/transport_e_pn_2026_27.pdf | Official and verified |
| TN-09 | TNSTC (Coimbatore) buses / depots / ridership Apr–Jul 2026 | 2,787 / 44 / 3,563.36 lakh buses / depots / passengers | 2026-27 up to July 2026 | Government of Tamil Nadu, Transport Department Policy Note 2026-27 — https://cms.tn.gov.in/cms_migrated/document/docfiles/transport_e_pn_2026_27.pdf | Official and verified |
| TN-10 | TNSTC (Madurai) buses / depots / ridership Apr–Jul 2026 | 2,381 / 40 / 3,448.11 lakh buses / depots / passengers | 2026-27 up to July 2026 | Government of Tamil Nadu, Transport Department Policy Note 2026-27 — https://cms.tn.gov.in/cms_migrated/document/docfiles/transport_e_pn_2026_27.pdf | Official and verified |
| TN-11 | Free travel for women: beneficiaries per day | 71.70 lakh women/day | 2026-27 | Government of Tamil Nadu, Transport Department Policy Note 2026-27 — https://cms.tn.gov.in/cms_migrated/document/docfiles/transport_e_pn_2026_27.pdf | Official and verified |
| TN-12 | Free travel for school students (Standards I–XII), government polytechnics, ITIs and colleges | Free rule | 2026-27 | Government of Tamil Nadu, Transport Department Policy Note 2026-27 — https://cms.tn.gov.in/cms_migrated/document/docfiles/transport_e_pn_2026_27.pdf | Official and verified |
| TN-13 | School bus passes issued through EMIS (plus 2.03 lakh college/ITI cards) | 60.08 lakh passes | Academic year 2025-26 | Government of Tamil Nadu, Transport Department Policy Note 2026-27 — https://cms.tn.gov.in/cms_migrated/document/docfiles/transport_e_pn_2026_27.pdf | Official and verified |
| TN-14 | Student bus fare concession reimbursed (operating revenue table) | 3,202.28 ₹ crore | 2025-26 (unaudited) | Government of Tamil Nadu, Transport Department Policy Note 2026-27 — https://cms.tn.gov.in/cms_migrated/document/docfiles/transport_e_pn_2026_27.pdf | Official and verified |
| TN-15 | Zero-fare travel for women reimbursed | 3,917.58 ₹ crore | 2025-26 (unaudited) | Government of Tamil Nadu, Transport Department Policy Note 2026-27 — https://cms.tn.gov.in/cms_migrated/document/docfiles/transport_e_pn_2026_27.pdf | Official and verified |
| TN-16 | Automatic Fare Collection System accepts cards, QR, UPI, NCMC and wallets; digital share of transactions SETC 31%, MTC 20%, other STUs 10% | 31 / 20 / 10 % of transactions | 2026-27 | Government of Tamil Nadu, Transport Department Policy Note 2026-27 — https://cms.tn.gov.in/cms_migrated/document/docfiles/transport_e_pn_2026_27.pdf | Official and verified |
| TN-17 | SBI MoUs with all 8 STUs for Electronic Ticketing Machines and software, 10 years, no STU capital cost | 8 MoUs agreements | 2026-27 | Government of Tamil Nadu, Transport Department Policy Note 2026-27 — https://cms.tn.gov.in/cms_migrated/document/docfiles/transport_e_pn_2026_27.pdf | Official and verified |
| TN-18 | Chennai One App (CUMTA): multimodal planning, live bus tracking, tickets, passes, QR validation | Live app | 2026-27 | Government of Tamil Nadu, Transport Department Policy Note 2026-27 — https://cms.tn.gov.in/cms_migrated/document/docfiles/transport_e_pn_2026_27.pdf | Official and verified |
| TN-19 | Non-fare revenue avenues include advertising on bus bodies, inside buses and next-stop announcements | Listed policy | 2026-27 | Government of Tamil Nadu, Transport Department Policy Note 2026-27 — https://cms.tn.gov.in/cms_migrated/document/docfiles/transport_e_pn_2026_27.pdf | Official and verified |
| TN-20 | Chennai urban agglomeration population | 86,53,521 people | Census 2011 | Census of India 2011, read via citypopulation.de — https://citypopulation.de/en/india/cities/tamilnadu/ | Official and verified |
| TN-21 | Coimbatore urban agglomeration population | 21,36,916 people | Census 2011 | Census of India 2011, read via citypopulation.de — https://citypopulation.de/en/india/cities/tamilnadu/ | Official and verified |
| TN-22 | Madurai urban agglomeration population | 14,65,625 people | Census 2011 | Census of India 2011, read via citypopulation.de — https://citypopulation.de/en/india/cities/tamilnadu/ | Official and verified |
| CSR-01 | CSR applies to companies with net worth ≥ ₹500 crore, turnover ≥ ₹1,000 crore or net profit ≥ ₹5 crore (Companies Act 2013, s.135(1)) | 500 / 1,000 / 5 ₹ crore thresholds | Current | Indian Economic Service, Arthapedia: 'Corporate Social Responsibility (CSR)' — https://ies.gov.in/arthapedia/concept/corporate-social-responsibility-csr | Secondary source |
| CSR-02 | Qualifying companies spend at least 2% of average net profits of the three preceding financial years (s.135(5)) | 2 % | Current | Indian Economic Service, Arthapedia: 'Corporate Social Responsibility (CSR)' — https://ies.gov.in/arthapedia/concept/corporate-social-responsibility-csr | Secondary source |
| CSR-03 | Schedule VII areas include education, gender equality and empowering women, environmental sustainability, technology incubators, rural development and slum area development | Listed areas | Current | Indian Economic Service, Arthapedia: 'Corporate Social Responsibility (CSR)' — https://ies.gov.in/arthapedia/concept/corporate-social-responsibility-csr | Secondary source |
| CSR-04 | Activities in the normal course of business and activities that benefit only employees do not count as CSR | Rule exclusion | Current | Indian Economic Service, Arthapedia: 'Corporate Social Responsibility (CSR)' — https://ies.gov.in/arthapedia/concept/corporate-social-responsibility-csr | Secondary source |
| TAX-01 | GST on sale of internet advertising space is charged at 18% on top of the advertising price | 18 % | Current | Commercial GST rate summaries (SAC 998365); primary CBIC notification not opened — https://cbic-gst.gov.in/gst-goods-services-rates.html | Assumption |
| TAX-02 | Corporate income tax for a domestic company opting for s.115BAA: 22% + 10% surcharge + 4% cess | 25.168 % | Current | Income-tax Act s.115BAA (rate as commonly applied); primary text not opened — https://incometaxindia.gov.in/ | Assumption |
| PRD-01 | The Andhra Pradesh deployment is a 15-slide web presentation (React, Vite, static hosting). It has no passenger login, backend, database or API. | Presentation only status | Inspected 15 Dec 2026 | Repository Saadahmed05/transit-andhra-pradesh and https://transit-andhra-pradesh.vercel.app — https://transit-andhra-pradesh.vercel.app/ | Official and verified |
| PRD-02 | The Telangana deployment is a 12-slide web presentation of the same kind; no passenger application is deployed. | Presentation only status | Inspected 15 Dec 2026 | Repository syedmukheeth/mppt and https://mppt-six.vercel.app — https://mppt-six.vercel.app/ | Official and verified |

