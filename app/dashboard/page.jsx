"use client";

import { useEffect, useState } from "react";
import DashboardShell from "@/components/DashboardShell";
import api from "@/lib/api";

export default function DashboardPage() {
  const [user, setUser] = useState(null);
  const [docs, setDocs] = useState([]);
  const [unread, setUnread] = useState(0);

  useEffect(() => {
    api.get("/auth/me").then((res) => setUser(res.data)).catch(() => {});
    api.get("/documents/my").then((res) => setDocs(res.data)).catch(() => {});
    api.get("/notifications/unread-count").then((res) => setUnread(res.data.count)).catch(() => {});
  }, []);

  return (
    <DashboardShell>
      <h1 className="font-heading text-2xl text-brand">
        Welcome{user?.name ? `, ${user.name}` : ""}
      </h1>
      <p className="mt-1 text-sm text-muted">Here's what's happening with your account.</p>

      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        <div className="rounded-lg border border-border bg-card p-6">
          <p className="text-sm text-muted">Documents uploaded</p>
          <p className="mt-2 font-heading text-3xl text-brand">{docs.length}</p>
        </div>
        <div className="rounded-lg border border-border bg-card p-6">
          <p className="text-sm text-muted">Unread notifications</p>
          <p className="mt-2 font-heading text-3xl text-brand">{unread}</p>
        </div>
        <div className="rounded-lg border border-border bg-card p-6">
          <p className="text-sm text-muted">Pending review</p>
          <p className="mt-2 font-heading text-3xl text-brand">
            {docs.filter((d) => d.status === "pending-review").length}
          </p>
        </div>
      </div>

      <div className="mt-8 rounded-lg border border-border bg-card p-6">
        <p className="mb-4 text-sm font-semibold text-fg">Recent documents</p>
        {docs.length === 0 ? (
          <p className="text-sm text-muted">No documents yet — upload your first bill to get started.</p>
        ) : (
          <div className="divide-y divide-border">
            {docs.slice(0, 5).map((d) => (
              <div key={d._id} className="flex items-center justify-between py-3">
                <span className="text-sm text-fg">{d.title}</span>
                <span className="rounded-full bg-bg px-2.5 py-1 text-xs text-muted">{d.status}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </DashboardShell>
  );
}
