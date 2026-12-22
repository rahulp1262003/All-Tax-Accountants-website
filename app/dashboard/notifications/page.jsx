"use client";

import { useEffect, useState } from "react";
import { BellRing, CreditCard, FileText, Info } from "lucide-react";
import DashboardShell from "@/components/DashboardShell";
import api from "@/lib/api";

const iconFor = { payment: CreditCard, document: FileText, general: Info };

export default function NotificationsPage() {
  const [notifications, setNotifications] = useState([]);

  const load = () => api.get("/notifications").then((res) => setNotifications(res.data)).catch(() => {});

  useEffect(() => { load(); }, []);

  const markAllRead = async () => {
    await api.patch("/notifications/mark-all-read");
    load();
  };

  const markRead = async (id) => {
    await api.patch(`/notifications/${id}/read`);
    load();
  };

  return (
    <DashboardShell>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-heading text-2xl text-brand">Notifications</h1>
          <p className="mt-1 text-sm text-muted">Payment and document updates, as they happen.</p>
        </div>
        <button onClick={markAllRead} className="text-sm font-medium text-brand hover:underline">
          Mark all as read
        </button>
      </div>

      <div className="mt-8 space-y-3">
        {notifications.length === 0 ? (
          <p className="text-sm text-muted">
            <BellRing className="mb-2 inline" size={18} /> No notifications yet.
          </p>
        ) : (
          notifications.map((n) => {
            const Icon = iconFor[n.type] || Info;
            return (
              <div
                key={n._id}
                onClick={() => !n.read && markRead(n._id)}
                className={`flex cursor-pointer items-start gap-4 rounded-lg border p-4 transition ${
                  n.read ? "border-border bg-card" : "border-brand/20 bg-brand/10"
                }`}
              >
                <Icon className="mt-0.5 text-brand" size={18} />
                <div className="flex-1">
                  <p className="text-sm font-medium text-fg">{n.title}</p>
                  <p className="text-sm text-muted">{n.message}</p>
                  <p className="mt-1 text-xs text-muted">{new Date(n.createdAt).toLocaleString()}</p>
                </div>
                {!n.read && <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-brand-gold" />}
              </div>
            );
          })
        )}
      </div>
    </DashboardShell>
  );
}
