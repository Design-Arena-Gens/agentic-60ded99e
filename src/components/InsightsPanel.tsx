import type { MatchRecord } from "@/types/reconciliation";

interface InsightsPanelProps {
  records: MatchRecord[];
}

const currencyFormatter = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0
});

export const InsightsPanel = ({ records }: InsightsPanelProps) => {
  const riskRecords = records.filter((record) => record.status === "missing_in_tally" || record.status === "missing_in_2b");
  const probableRecords = records.filter((record) => record.status === "probable");

  const totalRiskExposure = riskRecords.reduce((acc, record) => acc + (record.gstr2b?.taxValue ?? record.tally?.taxValue ?? 0), 0);
  const probableExposure = probableRecords.reduce((acc, record) => acc + (record.gstr2b?.taxValue ?? record.tally?.taxValue ?? 0), 0);

  return (
    <aside className="flex flex-col gap-4 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
      <div>
        <h2 className="text-lg font-semibold text-slate-900">AI insights</h2>
        <p className="text-sm text-slate-500">Quick risks & review priorities derived from variance analytics.</p>
      </div>
      <div className="space-y-4">
        <InsightCard
          title="High-risk exposure"
          metric={currencyFormatter.format(totalRiskExposure)}
          tone="danger"
          bullets={[
            `${riskRecords.length} documents require immediate supplier follow-up`,
            "Ensure vendor and purchase ledgers are synchronised before ITC claim"
          ]}
        />
        <InsightCard
          title="Probable matches"
          metric={`${probableRecords.length} invoices`}
          tone="warn"
          bullets={[
            `Variance window totals ${currencyFormatter.format(probableExposure)}`,
            "Validate booking period and rate differences before filing GSTR-3B"
          ]}
        />
        <InsightCard
          title="Automation coverage"
          metric={`${Math.round(((records.length - riskRecords.length) / Math.max(records.length, 1)) * 100)}%`}
          tone="success"
          bullets={[
            "Leverage managed rules and tolerance settings from workspace settings",
            "Automate nudges to suppliers for non-filer cases"
          ]}
        />
      </div>
    </aside>
  );
};

interface InsightCardProps {
  title: string;
  metric: string;
  tone: "success" | "warn" | "danger";
  bullets: string[];
}

const toneStyles: Record<InsightCardProps["tone"], string> = {
  success: "border-emerald-200 bg-emerald-50",
  warn: "border-amber-200 bg-amber-50",
  danger: "border-rose-200 bg-rose-50"
};

const InsightCard = ({ title, metric, tone, bullets }: InsightCardProps) => (
  <div className={`rounded-2xl border p-4 ${toneStyles[tone]}`}>
    <p className="text-xs font-semibold uppercase tracking-wide text-slate-600">{title}</p>
    <p className="mt-2 text-2xl font-bold text-slate-900">{metric}</p>
    <ul className="mt-3 space-y-2 text-sm text-slate-600">
      {bullets.map((bullet) => (
        <li key={bullet} className="flex gap-2">
          <span className="mt-1 h-1.5 w-1.5 rounded-full bg-slate-500" />
          <span>{bullet}</span>
        </li>
      ))}
    </ul>
  </div>
);
