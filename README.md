# Transit · Andhra Pradesh

A 12 slide, 16:9 web presentation proposing the Transit platform to the Government of Andhra Pradesh and APSRTC.
It follows the same structure and design as the Telangana edition, with Andhra Pradesh figures.

Live: https://transit-andhra-pradesh.vercel.app

Downloads: [PPTX](public/downloads/transit-andhra-pradesh-12-slides.pptx) · [PDF](public/downloads/transit-andhra-pradesh-12-slides.pdf) · [Speaker notes](docs/andhra-pradesh-speaker-notes.md)

## Commands
```bash
npm install
npm run dev           # http://localhost:5173
npm run check         # typecheck + audit:ap + build. Run before every commit
npm run qa            # screenshots every slide to exports/qa-1920/ and checks layout
npm run export:pptx   # needs npm run qa first; writes exports/transit-andhra-pradesh-12-slides.pptx
npm run export:pdf    # writes exports/transit-andhra-pradesh-12-slides.pdf
```
Keys: `→` / `Space` next, `←` back, `O` overview, `N` speaker notes, `F` fullscreen, `?` help.

## Where things live
- `src/content/ap/apModel.ts`: every number, with its source. Slides never hold a hand-typed figure.
- `src/content/ap/presentationAP.ts`: the 12 slides' copy and speaker notes.
- `src/slides/`, `src/components/`, `src/deck/`: layouts and the presenter.
- `scripts/audit-ap.ts`: 12 slides in order, no out-of-scope terms, figures match the model.

## Sources
APSRTC "At a Glance" as on 01.10.2026 (network, ridership, earnings and cost per km, provisional loss);
PRS Andhra Pradesh Budget 2026-27 (Stree Shakti budget); Deccan Chronicle (Stree Shakti ridership and
reimbursement, Visakhapatnam ridership; reported). Yields, adoption, paper costs, revenue share and budgets
are proposal assumptions to be validated in the pilot.
