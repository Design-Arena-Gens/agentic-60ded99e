import type { Metadata } from "next";
import "./globals.css";

const title = "GSTR-2B vs Tally Reconciliation Studio";
const description = "Automated reconciliation workspace for comparing GSTN GSTR-2B statements with Tally purchase ledgers.";

export const metadata: Metadata = {
  title,
  description,
  keywords: [
    "GSTR-2B",
    "Tally",
    "GST Reconciliation",
    "Tax Automation",
    "Invoice Matching"
  ],
  robots: "index,follow",
  metadataBase: new URL("https://agentic-60ded99e.vercel.app"),
  openGraph: {
    title,
    description,
    url: "https://agentic-60ded99e.vercel.app",
    siteName: "GSTR-2B Reconciliation Studio"
  }
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-slate-50">
        <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-100">
          {children}
        </div>
      </body>
    </html>
  );
}
