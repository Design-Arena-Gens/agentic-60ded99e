"use client";

import { useMemo } from "react";
import { FileUploadCard } from "@/components/FileUploadCard";
import { InsightsPanel } from "@/components/InsightsPanel";
import { MatchTable } from "@/components/MatchTable";
import { SnapshotSummary } from "@/components/SnapshotSummary";
import { useReconciliationEngine } from "@/hooks/useReconciliationEngine";

export const WorkspaceClient = () => {
  const {
    gstr2b,
    tally,
    records,
    snapshot,
    ingestGstr2bFile,
    ingestTallyFile,
    loadSample,
    runReconciliation,
    clearWorkspace,
    isProcessing,
    lastError
  } = useReconciliationEngine();

  const progress = useMemo(() => {
    const total = (gstr2b.length ? 1 : 0) + (tally.length ? 1 : 0) + (snapshot ? 1 : 0);
    return Math.round((total / 3) * 100);
  }, [gstr2b.length, tally.length, snapshot]);

  return (
    <div className="mx-auto flex max-w-6xl flex-col gap-8 px-6 py-10 lg:px-8">
      <header className="flex flex-col gap-6 rounded-3xl border border-slate-200 bg-white/80 p-8 shadow-sm">
        <div className="flex flex-col gap-2">
          <p className="text-xs uppercase tracking-wide text-brand-600">Workspace</p>
          <h1 className="text-3xl font-semibold text-slate-900">Reconciliation cockpit</h1>
          <p className="max-w-2xl text-sm text-slate-600">
            Upload your latest GSTR-2B JSON/CSV and Tally purchase register exports. Trigger the reconciliation engine to
            produce variance insights, ITC exposure, and an audit trail you can download or share.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3 text-sm">
          <button
            type="button"
            onClick={loadSample}
            className="rounded-full border border-brand-600 px-4 py-2 font-medium text-brand-600 transition hover:bg-brand-50"
          >
            Load sample data
          </button>
          <button
            type="button"
            onClick={runReconciliation}
            className="rounded-full bg-brand-600 px-4 py-2 font-semibold text-white transition hover:bg-brand-700 disabled:cursor-not-allowed disabled:bg-brand-300"
            disabled={isProcessing || !gstr2b.length || !tally.length}
          >
            {isProcessing ? "Reconciling…" : "Run reconciliation"}
          </button>
          <button
            type="button"
            onClick={clearWorkspace}
            className="rounded-full border border-slate-300 px-4 py-2 text-slate-500 transition hover:border-rose-300 hover:text-rose-600"
          >
            Reset workspace
          </button>
          <div className="ml-auto flex items-center gap-3 text-xs text-slate-500">
            <span>Progress</span>
            <div className="h-2 w-40 overflow-hidden rounded-full bg-slate-100">
              <div className="h-full bg-brand-500" style={{ width: `${progress}%` }} />
            </div>
            <span>{progress}%</span>
          </div>
        </div>
        {lastError && <p className="rounded-xl bg-rose-50 px-4 py-2 text-xs text-rose-600">{lastError}</p>}
      </header>

      <section className="grid gap-6 md:grid-cols-2">
        <FileUploadCard
          title="GSTR-2B statement"
          description="Export from the GST portal as CSV (Documents Summary). We'll normalise, deduplicate, and harmonise column names."
          onUpload={ingestGstr2bFile}
          footer={
            <p>
              Supports standard GSTN columns like Supplier Name, GSTIN, Invoice Number, Invoice Date, Taxable Value, Tax
              Amount, ITC Eligibility.
            </p>
          }
        />
        <FileUploadCard
          title="Tally purchase register"
          description="Download purchase ledger in CSV via Tally Prime ODBC or Tally ERP export. We'll map ledger/tax heads automatically."
          onUpload={ingestTallyFile}
          footer={<p>Ensure voucher dates align with the same tax period for most accurate matching.</p>}
        />
      </section>

      {snapshot ? <SnapshotSummary snapshot={snapshot} /> : (
        <div className="rounded-3xl border border-dashed border-slate-200 bg-slate-50 p-8 text-center text-sm text-slate-500">
          Upload both datasets and run reconciliation to view summary analytics, or load sample data to explore the workspace.
        </div>
      )}

      {records.length > 0 && (
        <div className="grid gap-6 lg:grid-cols-[2fr_1fr]">
          <MatchTable records={records} />
          <InsightsPanel records={records} />
        </div>
      )}
    </div>
  );
};
