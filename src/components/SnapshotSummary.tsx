import type { ReconciliationSnapshot } from "@/types/reconciliation";

interface SnapshotSummaryProps {
  snapshot: ReconciliationSnapshot;
}

const formatter = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 2
});

const numberFormatter = new Intl.NumberFormat("en-IN");

const summaryTiles = (
  snapshot: ReconciliationSnapshot
): Array<{ label: string; value: string; sub?: string; tone?: "success" | "warn" | "danger" }> => [
  {
    label: "Matched invoices",
    value: numberFormatter.format(snapshot.matched),
    sub: `${Math.round((snapshot.matched / Math.max(snapshot.totalGstr2bDocs, 1)) * 100)}% alignment`,
    tone: "success"
  },
  {
    label: "Probable matches",
    value: numberFormatter.format(snapshot.probable),
    sub: "Needs manual review",
    tone: "warn"
  },
  {
    label: "Exceptions",
    value: numberFormatter.format(snapshot.unmatched),
    sub: "Unlinked invoices",
    tone: "danger"
  },
  {
    label: "Gap value",
    value: formatter.format(snapshot.gapValue)
  },
  {
    label: "Eligible ITC",
    value: formatter.format(snapshot.eligibleItc),
    tone: "success"
  },
  {
    label: "Blocked ITC",
    value: formatter.format(snapshot.blockedItc),
    tone: "warn"
  }
];

export const SnapshotSummary = ({ snapshot }: SnapshotSummaryProps) => (
  <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
    <header className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h2 className="text-xl font-semibold text-slate-900">Recon snapshot</h2>
        <p className="text-sm text-slate-500">
          Filing period {snapshot.filingPeriod} • generated {new Date(snapshot.generatedAt).toLocaleString("en-IN")}
        </p>
      </div>
      <div className="text-xs uppercase tracking-wide text-slate-400">
        GSTIN summary • {snapshot.filerGstin || "N/A"}
      </div>
    </header>
    <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {summaryTiles(snapshot).map((tile) => (
        <div
          key={tile.label}
          className={`rounded-2xl border p-4 transition hover:shadow ${
            tile.tone === "success"
              ? "border-emerald-200 bg-emerald-50/60"
              : tile.tone === "warn"
              ? "border-amber-200 bg-amber-50/60"
              : tile.tone === "danger"
              ? "border-rose-200 bg-rose-50/60"
              : "border-slate-200 bg-slate-50/60"
          }`}
        >
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">{tile.label}</p>
          <p className="mt-2 text-2xl font-bold text-slate-900">{tile.value}</p>
          {tile.sub && <p className="mt-1 text-xs text-slate-600">{tile.sub}</p>}
        </div>
      ))}
    </div>
    {snapshot.remarks && <p className="mt-6 text-sm text-rose-600">⚠️ {snapshot.remarks}</p>}
  </section>
);
