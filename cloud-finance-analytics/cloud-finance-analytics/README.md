# Cloud Finance Analytics

A FinOps-style dashboard for monitoring cloud spend across AWS, GCP, and
Azure — cost trends, category/department budgets, and spend anomalies.

## Stack

- React 18 + Vite
- Tailwind CSS
- Recharts (charts)
- lucide-react (icons)

## Getting started

```bash
npm install
npm run dev
```

Then open the URL Vite prints (usually `http://localhost:5173`).

To build for production:

```bash
npm run build
npm run preview
```

## Project structure

```
src/
  theme.js              # colors, fonts, provider list, range presets
  mockData.js           # mock billing data — swap for a real API here
  App.jsx               # page layout, state, derived totals
  components/
    Header.jsx           # title, provider filter chips, date-range toggle
    LedgerTicker.jsx      # scrolling recent-events strip
    KpiRow.jsx            # top KPI cards
    KpiCard.jsx
    TrendChart.jsx        # stacked area chart, spend over time
    ProviderDonut.jsx     # spend share by provider
    CategoryChart.jsx     # spend vs. budget by category
    DepartmentBudgets.jsx # budget utilization bars by department
    AnomalyLog.jsx        # recent cost anomalies list
    Atoms.jsx             # SectionLabel, CustomTooltip shared bits
```

## Connecting real data

Everything in `src/mockData.js` simulates a billing API response. To go
live, replace the functions there with real calls, keeping the same
return shapes so the rest of the app keeps working unchanged:

- **AWS** — Cost Explorer API (`GetCostAndUsage`)
- **GCP** — Cloud Billing Budget API, or query your BigQuery billing export
- **Azure** — Cost Management API (`Query`)

A typical approach: create a small backend/serverless function that calls
these provider APIs on a schedule, normalizes the result into the shapes
used here (`buildTrend`, `buildCategorySpend`, `buildDepartmentSpend`,
`ANOMALIES`), and serve it to the frontend from your own `/api/*` route.

## Customizing

- Colors/fonts: `src/theme.js`
- Categories and department budgets: top of `src/mockData.js`
- Anomaly detection rules: wherever you generate `ANOMALIES` from real data
