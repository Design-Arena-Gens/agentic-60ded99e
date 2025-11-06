"use client";

import { useMemo, useState } from "react";
import type { MatchRecord, MatchStatus } from "@/types/reconciliation";

interface MatchTableProps {
  records: MatchRecord[];
}

const statusChipStyles: Record<MatchStatus, string> = {
  matched: "bg-emerald-50 text-emerald-700 border border-emerald-200",
  probable: "bg-amber-50 text-amber-700 border border-amber-200",
  unmatched: "bg-rose-50 text-rose-700 border border-rose-200",
  missing_in_tally: "bg-rose-50 text-rose-700 border border-rose-200",
  missing_in_2b: "bg-slate-100 text-slate-600 border border-slate-200"
};

const STATUS_FILTERS: Array<{ key: MatchStatus | "all"; label: string }> = [
  { key: "all", label: "All" },
  { key: "matched", label: "Matched" },
  { key: "probable", label: "Probable" },
  { key: "missing_in_tally", label: "Missing in Tally" },
  { key: "missing_in_2b", label: "Missing in GSTR-2B" }
];

export const MatchTable = ({ records }: MatchTableProps) => {
  const [filter, setFilter] = useState<MatchStatus | "all">("all");
  const [searchTerm, setSearchTerm] = useState("");

  const filtered = useMemo(() => {
    return records.filter((record) => {
      if (filter !== "all" && record.status !== filter) return false;
      if (!searchTerm) return true;
      const term = searchTerm.toLowerCase();
      const safeIncludes = (value?: string) => value?.toLowerCase().includes(term);
      return (
        safeIncludes(record.gstr2b?.supplierName) ||
        safeIncludes(record.tally?.supplierName) ||
        safeIncludes(record.gstr2b?.invoiceNumber) ||
        safeIncludes(record.tally?.invoiceNumber)
      );
    });
  }, [filter, searchTerm, records]);

  return (
    <section className="rounded-3xl border border-slate-200 bg-white shadow-sm">
      <div className="flex flex-col gap-4 border-b border-slate-200 p-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-xl font-semibold text-slate-900">Reconciliation grid</h2>
          <p className="text-sm text-slate-500">Filter mismatches, drill into variance drivers and export review trail.</p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {STATUS_FILTERS.map((item) => (
            <button
              key={item.key}
              type="button"
              onClick={() => setFilter(item.key)}
              className={`rounded-full border px-4 py-1 text-sm font-medium transition ${
                filter === item.key
                  ? "border-brand-500 bg-brand-500 text-white shadow"
                  : "border-slate-200 bg-slate-50 text-slate-600 hover:border-brand-300 hover:text-brand-600"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>
      <div className="flex items-center gap-3 border-b border-slate-200 px-6 py-4">
        <input
          type="search"
          placeholder="Search by supplier or invoice number"
          value={searchTerm}
          onChange={(event) => setSearchTerm(event.target.value)}
          className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2 text-sm outline-none focus:border-brand-400"
        />
      </div>
      <div className="max-h-[480px] overflow-auto">
        <table className="min-w-full divide-y divide-slate-200 text-sm">
          <thead className="bg-slate-50 text-left text-xs uppercase tracking-wide text-slate-500">
            <tr>
              <th className="px-6 py-3">Supplier</th>
              <th className="px-6 py-3">Invoice</th>
              <th className="px-6 py-3">GST portal</th>
              <th className="px-6 py-3">Tally</th>
              <th className="px-6 py-3">Variance</th>
              <th className="px-6 py-3">Status</th>
              <th className="px-6 py-3">Insights</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 bg-white">
            {filtered.map((record, index) => {
              const variance = (record.gstr2b?.totalValue ?? 0) - (record.tally?.totalValue ?? 0);
              return (
                <tr key={`${record.gstr2b?.invoiceNumber ?? record.tally?.invoiceNumber}-${index}`} className="hover:bg-slate-50">
                  <td className="px-6 py-3 text-slate-700">
                    <div className="font-medium">{record.gstr2b?.supplierName ?? record.tally?.supplierName ?? "—"}</div>
                    <div className="text-xs text-slate-500">GSTIN {record.gstr2b?.supplierGstin ?? record.tally?.supplierGstin ?? "N/A"}</div>
                  </td>
                  <td className="px-6 py-3 text-slate-700">
                    <div className="font-mono text-sm">{record.gstr2b?.invoiceNumber ?? record.tally?.invoiceNumber ?? "—"}</div>
                    <div className="text-xs text-slate-500">{record.gstr2b?.invoiceDate ?? record.tally?.invoiceDate ?? ""}</div>
                  </td>
                  <td className="px-6 py-3 text-slate-700">
                    {record.gstr2b ? (
                      <div>
                        <div>₹{record.gstr2b.totalValue.toLocaleString("en-IN", { maximumFractionDigits: 2 })}</div>
                        <div className="text-xs text-slate-500">Tax ₹{record.gstr2b.taxValue.toLocaleString("en-IN", { maximumFractionDigits: 2 })}</div>
                        <div className="text-xs text-slate-500">ITC {record.gstr2b.itcEligibility}</div>
                      </div>
                    ) : (
                      <span className="text-slate-400">—</span>
                    )}
                  </td>
                  <td className="px-6 py-3 text-slate-700">
                    {record.tally ? (
                      <div>
                        <div>₹{record.tally.totalValue.toLocaleString("en-IN", { maximumFractionDigits: 2 })}</div>
                        <div className="text-xs text-slate-500">Ledger {record.tally.ledgerName}</div>
                        <div className="text-xs text-slate-500">Voucher {record.tally.voucherType}</div>
                      </div>
                    ) : (
                      <span className="text-slate-400">—</span>
                    )}
                  </td>
                  <td className="px-6 py-3 text-slate-700">
                    {variance ? (
                      <span className={variance > 0 ? "text-rose-600" : "text-emerald-600"}>
                        ₹{variance.toLocaleString("en-IN", { maximumFractionDigits: 2 })}
                      </span>
                    ) : (
                      <span className="text-slate-400">—</span>
                    )}
                    <div className="text-xs text-slate-500">Confidence {(record.confidence * 100).toFixed(0)}%</div>
                  </td>
                  <td className="px-6 py-3">
                    <span className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ${statusChipStyles[record.status]}`}>
                      {record.status.replace(/_/g, " ")}
                    </span>
                  </td>
                  <td className="px-6 py-3 text-slate-600">
                    <p className="text-xs text-slate-500">{record.reason}</p>
                    {record.exceptions?.map((exception) => (
                      <div
                        key={`${exception.heading}-${exception.severity}`}
                        className="mt-2 rounded-lg border border-slate-200 bg-slate-50 p-2 text-xs"
                      >
                        <p className="font-medium text-slate-600">{exception.heading}</p>
                        <p className="text-slate-500">{exception.body}</p>
                      </div>
                    ))}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
        {!filtered.length && (
          <div className="flex h-48 flex-col items-center justify-center gap-2 text-sm text-slate-500">
            <p>No records match the current filter. Adjust filters or rerun reconciliation.</p>
          </div>
        )}
      </div>
    </section>
  );
};
