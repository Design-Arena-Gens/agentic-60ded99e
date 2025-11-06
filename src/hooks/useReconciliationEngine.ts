"use client";

import { useState, useMemo } from "react";
import type { Gstr2BEntry, MatchRecord, ReconciliationSnapshot, TallyEntry } from "@/types/reconciliation";
import { parseGstr2bCsv, parseTallyCsv } from "@/lib/normalizers";
import { reconcileDocuments } from "@/lib/reconciliation";
import { getSampleData } from "@/lib/sample-loader";

interface EngineState {
  gstr2b: Gstr2BEntry[];
  tally: TallyEntry[];
  records: MatchRecord[];
  snapshot?: ReconciliationSnapshot;
  isProcessing: boolean;
  lastError?: string;
}

export const useReconciliationEngine = () => {
  const [state, setState] = useState<EngineState>({
    gstr2b: [],
    tally: [],
    records: [],
    isProcessing: false
  });

  const ingestGstr2bFile = async (file: File) => {
    setState((prev) => ({ ...prev, isProcessing: true, lastError: undefined }));
    try {
      const result = await parseGstr2bCsv(file);
      if (!result.data.length) {
        throw new Error("No valid rows detected in uploaded GSTR-2B extract.");
      }
      setState((prev) => {
        const gstr2b = result.data;
        const tally = prev.tally;
        const payload = tally.length ? reconcileDocuments(gstr2b, tally) : { records: [] as MatchRecord[], snapshot: undefined };
        return {
          ...prev,
          gstr2b,
          records: payload.records,
          snapshot: payload.snapshot,
          isProcessing: false,
          lastError: result.errors[0]
        };
      });
    } catch (error) {
      setState((prev) => ({
        ...prev,
        isProcessing: false,
        lastError: error instanceof Error ? error.message : "Unexpected error while reading GSTR-2B file."
      }));
    }
  };

  const ingestTallyFile = async (file: File) => {
    setState((prev) => ({ ...prev, isProcessing: true, lastError: undefined }));
    try {
      const result = await parseTallyCsv(file);
      if (!result.data.length) {
        throw new Error("No valid rows detected in uploaded Tally ledger export.");
      }
      setState((prev) => {
        const tally = result.data;
        const gstr2b = prev.gstr2b;
        const payload = gstr2b.length ? reconcileDocuments(gstr2b, tally) : { records: [] as MatchRecord[], snapshot: undefined };
        return {
          ...prev,
          tally,
          records: payload.records,
          snapshot: payload.snapshot,
          isProcessing: false,
          lastError: result.errors[0]
        };
      });
    } catch (error) {
      setState((prev) => ({
        ...prev,
        isProcessing: false,
        lastError: error instanceof Error ? error.message : "Unexpected error while reading Tally file."
      }));
    }
  };

  const runReconciliation = () => {
    setState((prev) => {
      if (!prev.gstr2b.length || !prev.tally.length) {
        return {
          ...prev,
          lastError: "Upload both GSTR-2B and Tally datasets to run reconciliation."
        };
      }
      const payload = reconcileDocuments(prev.gstr2b, prev.tally);
      return {
        ...prev,
        records: payload.records,
        snapshot: payload.snapshot,
        lastError: undefined
      };
    });
  };

  const loadSample = () => {
    const { gstr2b, tally } = getSampleData();
    const payload = reconcileDocuments(gstr2b, tally);
    setState({
      gstr2b,
      tally,
      records: payload.records,
      snapshot: payload.snapshot,
      isProcessing: false
    });
  };

  const clearWorkspace = () => {
    setState({ gstr2b: [], tally: [], records: [], isProcessing: false });
  };

  const stats = useMemo(() => {
    const matchCounts = state.records.reduce(
      (acc, record) => {
        acc[record.status] = (acc[record.status] ?? 0) + 1;
        return acc;
      },
      {} as Record<string, number>
    );
    return {
      matchCounts,
      totalRecords: state.records.length
    };
  }, [state.records]);

  return {
    ...state,
    stats,
    ingestGstr2bFile,
    ingestTallyFile,
    runReconciliation,
    loadSample,
    clearWorkspace
  };
};
