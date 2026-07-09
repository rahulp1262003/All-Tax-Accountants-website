"use client";

import { motion } from "framer-motion";

const rows = [
  { label: "Self-Assessment", ref: "SA-2026", amount: "Filed" },
  { label: "VAT Return Q2", ref: "VAT-118", amount: "Due 7 Aug" },
  { label: "Payroll — June", ref: "PR-0612", amount: "Processed" },
  { label: "Company Accounts", ref: "CA-2025", amount: "In review" },
];

export default function LedgerCard() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.2 }}
      className="relative w-full max-w-md animate-float rounded-lg border border-border bg-card shadow-xl shadow-brand/5"
    >
      <div className="flex items-center justify-between border-b border-dashed border-border px-5 py-4 sm:px-6">
        <p className="font-serif text-sm tracking-wide text-muted">Client Ledger</p>
        <span className="rounded-full bg-emerald-500/10 px-2.5 py-1 text-xs font-medium text-emerald-500">
          Up to date
        </span>
      </div>
      <div className="divide-y divide-border/60">
        {rows.map((row, i) => (
          <motion.div
            key={row.ref}
            initial={{ opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4, delay: 0.3 + i * 0.08 }}
            className="flex items-center justify-between px-5 py-3.5 sm:px-6"
          >
            <div>
              <p className="text-sm font-medium text-fg">{row.label}</p>
              <p className="font-mono text-xs text-muted">{row.ref}</p>
            </div>
            <span className="font-mono text-sm tabular-nums text-brand">{row.amount}</span>
          </motion.div>
        ))}
      </div>
      <div className="flex items-center justify-between rounded-b-lg bg-bg px-5 py-4 sm:px-6">
        <p className="text-xs text-muted">Documents & payments, one place</p>
        <span className="h-2 w-2 rounded-full bg-accent" />
      </div>
    </motion.div>
  );
}
