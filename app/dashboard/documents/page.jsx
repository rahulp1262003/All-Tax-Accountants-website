"use client";

import { useEffect, useState } from "react";
import DashboardShell from "@/components/DashboardShell";
import api from "@/lib/api";

const statusColor = {
  "pending-review": "bg-amber-500/10 text-amber-600 dark:text-amber-400",
  reviewed: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
  "action-required": "bg-red-500/10 text-red-600 dark:text-red-400",
};

export default function DocumentsPage() {
  const [docs, setDocs] = useState([]);

  useEffect(() => {
    api.get("/documents/my").then((res) => setDocs(res.data)).catch(() => {});
  }, []);

  return (
    <DashboardShell>
      <h1 className="font-heading text-2xl text-brand">My documents</h1>
      <p className="mt-1 text-sm text-muted">Everything you've sent us, in one place.</p>

      <div className="mt-8 overflow-hidden rounded-lg border border-border bg-card">
        {docs.length === 0 ? (
          <p className="p-6 text-sm text-muted">No documents uploaded yet.</p>
        ) : (
          <div className="divide-y divide-border">
            {docs.map((d) => (
              <div key={d._id} className="flex flex-col gap-2 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:px-6">
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium text-fg">{d.title}</p>
                  <p className="text-xs capitalize text-muted">{d.category} • {new Date(d.createdAt).toLocaleDateString()}</p>
                </div>
                <div className="flex items-center gap-3">
                  <span className={`rounded-full px-2.5 py-1 text-xs font-medium ${statusColor[d.status] || "bg-bg text-muted"}`}>
                    {d.status}
                  </span>
                  <a href={d.fileUrl} target="_blank" rel="noreferrer" className="text-sm font-medium text-brand hover:underline">
                    View
                  </a>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </DashboardShell>
  );
}
