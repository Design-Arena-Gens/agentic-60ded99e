export type GstRegistrationType = "regular" | "composition" | "unregistered" | "isdc";

export interface BaseEntry {
  supplierName: string;
  supplierGstin: string;
  invoiceNumber: string;
  invoiceDate: string;
  taxableValue: number;
  taxValue: number;
  totalValue: number;
  placeOfSupply: string;
  section?: string;
}

export interface Gstr2BEntry extends BaseEntry {
  documentType: "invoice" | "debit_note" | "credit_note";
  filingPeriod: string;
  counterpartyState: string;
  filingStatus: "uploaded" | "accepted" | "pending";
  itcEligibility: "eligible" | "ineligible" | "reversal";
}

export interface TallyEntry extends BaseEntry {
  ledgerName: string;
  voucherType: string;
  purchaseCategory: string;
  gstCategory: GstRegistrationType;
  importDate: string;
}

export type MatchStatus = "matched" | "probable" | "unmatched" | "missing_in_tally" | "missing_in_2b";

export interface MatchInsight {
  heading: string;
  body: string;
  severity: "high" | "medium" | "low";
}

export interface MatchRecord {
  gstr2b?: Gstr2BEntry;
  tally?: TallyEntry;
  status: MatchStatus;
  confidence: number;
  reason: string;
  exceptions?: MatchInsight[];
}

export interface ReconciliationSnapshot {
  generatedAt: string;
  filerGstin: string;
  filingPeriod: string;
  totalGstr2bDocs: number;
  totalTallyDocs: number;
  matched: number;
  probable: number;
  unmatched: number;
  gapValue: number;
  eligibleItc: number;
  blockedItc: number;
  remarks?: string;
}
