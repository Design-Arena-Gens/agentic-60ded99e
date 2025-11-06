# GSTR-2B ↔︎ Tally Reconciliation Studio

Web workspace for finance and GST teams to upload GSTR-2B statements alongside Tally purchase registers, auto-match invoices, and surface reconciliation insights instantly.

## ✨ Capabilities

- Smart tolerance-based matching with confidence scoring and variance notes
- Exception analytics summarising ITC risk, supplier gaps, and manual review queues
- Interactive grid to filter mismatches, inspect invoice level details, and explore insights
- Sample datasets bundled for an immediate walkthrough

## 🛠️ Stack

- [Next.js 14](https://nextjs.org/) with the App Router and TypeScript
- React server/client components, Tailwind CSS for styling
- `papaparse` for CSV ingestion, custom reconciliation engine written in TypeScript

## 🚀 Running Locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to access the landing page. Launch the workspace via the “Launch reconciliation workspace” button and either load the sample data or upload your own CSV exports.

## 📦 Scripts

- `npm run dev` – start the development server
- `npm run build` – production build
- `npm run start` – run the production build
- `npm run lint` – lint with ESLint
- `npm run format` – apply Prettier formatting

## 📁 Key Structure

```
app/
  layout.tsx              # Root layout + metadata
  page.tsx                # Marketing landing page
  workspace/              # Reconciliation cockpit UI
src/
  components/             # UI widgets (upload cards, tables, insights)
  hooks/useReconciliationEngine.ts
  lib/                    # CSV normalisers and matching engine
  types/reconciliation.ts # Shared domain types
```

## 📘 Sample Data

Sample GSTN and Tally exports live in `data/`. Load them from the workspace header to experience the reconciliation flow instantly.
