# DrywallCalc

A lightweight, privacy-friendly, open-source estimating tool for drywall tradespeople and small contractors.

DrywallCalc targets a practical problem: calculating preliminary quantities and costs without a complex spreadsheet, especially for professionals working across languages. It is an early prototype, not a validated construction system or a professional installation plan.

## Features
- Framed partitions, direct linings, and simplified ceiling estimates.
- Configurable dimensions, board layers, openings, waste, profile spacing and screw density.
- Preliminary quantities for boards, primary profiles, tracks, screws and optional insulation.
- User-supplied unit prices, labour, fixed costs and tax; EUR, BRL or USD display (no exchange-rate conversion).
- Portuguese, French and English.
- Print-friendly estimate and CSV export.
- Runs entirely locally with no backend, accounts, tracking or dependencies.

## Run
Open `index.html` in a modern browser. No installation or build is needed.
To run tests: `node --test tests/calc.test.cjs` (Node.js 18+).

## Estimation model
- Net area = length × height (or width for ceilings) − opening area.
- Board coverage = net area × number of boarded faces (one for direct lining and ceiling) × layers.
- Board count = coverage × (1 + waste %) / board area, rounded up.
- Screw count = coverage × (1 + waste %) × user-supplied screw density, rounded up.
- Wall primary profiles = (ceil(length / spacing) + 1) × height; tracks = 2 × length.
- Simplified ceiling primary profiles = (ceil(width / spacing) + 1) × length; tracks = perimeter. Only a single direction of profiles is estimated.
- Insulation = net area × waste multiplier, counted once.
- Profile and insulation quantities include waste and are rounded up to 0.1 m or m². Profile results are linear metres, not cut lists or stock-length piece counts.
- Labour uses board area before waste. Each material's cost is rounded to cents; tax applies to materials, labour and fixed costs.

All default quantities and coefficients are editable examples, not engineering or regulatory recommendations. Openings reduce board and insulation quantities but not framing quantities; opening reinforcement is excluded. Layout, cut optimisation, hangers, cross-members, accessories, jointing compounds, acoustic/fire ratings and other installation details must be checked and priced independently. Use the system manufacturer's specifications, actual site measurements, local requirements and professional judgement. Tax and pricing are entered manually; the software does not determine legal tax treatment.

## Roadmap
- Multiple rooms and combined estimates.
- Stock length optimisation and accessory lists for specific systems verified with manufacturers.
- Expanded tests, accessibility checks and community feedback.

Contributions and issue reports are welcome. Please do not include personal or client data in public issue reports.

## License
MIT — see LICENSE.
