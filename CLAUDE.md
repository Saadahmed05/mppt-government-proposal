# Transit: Government of Andhra Pradesh and APSRTC web presentation

A 12 slide, 16:9 deck that runs as a website (Vite + React 19 + TypeScript + Tailwind 4 + Motion).
It mirrors the Telangana edition slide for slide, with Andhra Pradesh figures, and is kept deliberately simple.
Live at https://transit-andhra-pradesh.vercel.app; a push to `main` redeploys it.

## Commands
```bash
npm run dev           # http://localhost:5173
npm run check         # typecheck + audit:ap + build. Run before every commit
npm run qa            # screenshots to exports/qa-1920/, layout and navigation checks
npm run export:notes  # docs/andhra-pradesh-speaker-notes.md + exports/notes-12.json
npm run export:pptx   # after qa; image slides with speaker notes
npm run export:pdf
```
After a content change: `npm run check`, `npm run qa`, `npm run export:pptx`, `npm run export:pdf`, then copy both
files from `exports/` to `public/downloads/`.

## Golden rules
- **Never invent numbers.** Every input is a `SOURCE_INPUTS` field in `src/content/ap/apModel.ts` with its source.
  Official figures come from APSRTC "At a Glance" (01.10.2026) and the PRS budget analysis. Press figures are
  labelled reported. Anything else is an assumption to be validated in the pilot.
- Derived numbers are computed in `apModel.ts` and formatted with `fmtNum` / `fmtInrGrouped`. Never hand type one.
- Content is data, layout is code: copy lives in `presentationAP.ts`.
- Exactly 12 slides in the order `scripts/audit-ap.ts` checks. Headline = the answer.
- Andhra Pradesh only: no Telangana, TGSRTC, Hyderabad or Mahalakshmi on slides. The audit fails on them in `src/`.
- Stree Shakti: free travel for women never changes. Reimbursement accuracy is illustrative and is never called
  a cut or an APSRTC loss.
- "Target ₹0 upfront government capex" always carries "subject to funding confirmation". No per-bus fees.
- No tobacco, alcohol or gambling advertising.
- Commits credit only Saadahmed05.
