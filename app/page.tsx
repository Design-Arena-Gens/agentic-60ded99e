import Link from "next/link";

const features = [
  {
    title: "Smart invoice matching",
    description: "Tolerance-based engine links GSTN and Tally records with confidence scoring and insight tags."
  },
  {
    title: "Exception analytics",
    description: "Visualise ITC exposure, map supplier gaps, and auto-prioritise review queues."
  },
  {
    title: "Audit-ready trail",
    description: "Capture reconciliations with time-stamped snapshots and exportable variance logs."
  }
];

export default function HomePage() {
  return (
    <main className="mx-auto flex min-h-screen max-w-6xl flex-col gap-20 px-6 py-16 lg:px-8">
      <header className="grid gap-6 rounded-3xl border border-slate-200 bg-white/80 p-10 shadow-sm backdrop-blur">
        <span className="max-w-fit rounded-full border border-brand-200 bg-brand-50 px-4 py-1 text-xs font-medium uppercase tracking-wide text-brand-600">
          GSTR-2B ↔ Tally automation
        </span>
        <h1 className="text-4xl font-bold leading-tight text-slate-900 sm:text-5xl">
          Reconcile supplier ITC eligibility without spreadsheets
        </h1>
        <p className="max-w-2xl text-lg text-slate-600">
          Upload GSTR-2B statements and Tally purchase registers, auto-match documents with configurable tolerances,
          and produce submission-ready variance reports in minutes.
        </p>
        <div className="flex flex-wrap items-center gap-4">
          <Link
            href="/workspace"
            className="rounded-full bg-brand-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-brand-500/30 transition hover:bg-brand-700"
          >
            Launch reconciliation workspace
          </Link>
          <a
            href="#features"
            className="rounded-full border border-slate-300 px-6 py-3 text-sm font-semibold text-slate-600 transition hover:border-brand-400 hover:text-brand-600"
          >
            Explore capabilities
          </a>
        </div>
      </header>
      <section id="features" className="grid gap-6 md:grid-cols-3">
        {features.map((feature) => (
          <div key={feature.title} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <h3 className="text-lg font-semibold text-slate-900">{feature.title}</h3>
            <p className="mt-2 text-sm text-slate-600">{feature.description}</p>
          </div>
        ))}
      </section>
      <section className="overflow-hidden rounded-3xl border border-slate-200 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-10 text-slate-100">
        <div className="max-w-3xl space-y-4">
          <p className="text-sm uppercase tracking-wide text-brand-200">Purpose-built for GST teams</p>
          <h2 className="text-3xl font-semibold">Reduce ITC leakage, accelerate month-end close</h2>
          <p className="text-sm text-slate-300">
            Configure custom matching rules, maintain approval hierarchies, and export reconciled ledgers back into Tally.
            Built for finance controllers, GST consultants, and compliance automation teams who want audit-ready control. Give
            it a spin with sample data or drop in your own exports securely via your browser.
          </p>
          <div className="flex flex-wrap gap-3 text-xs text-slate-300">
            <span className="rounded-full border border-slate-700 px-3 py-1">Adaptive tolerance control</span>
            <span className="rounded-full border border-slate-700 px-3 py-1">Confidence scoring</span>
            <span className="rounded-full border border-slate-700 px-3 py-1">Supplier gap analytics</span>
            <span className="rounded-full border border-slate-700 px-3 py-1">Excel-ready exports</span>
          </div>
        </div>
      </section>
    </main>
  );
}
