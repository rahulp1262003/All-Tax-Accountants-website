"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { LayoutDashboard, Upload, Bell, FileText, LogOut, Menu, X } from "lucide-react";
import ThemeToggle from "./ThemeToggle";
import CompanyLogo from "./CompanyLogo";
import api from "@/lib/api";

const links = [
  { href: "/dashboard", label: "Overview", icon: LayoutDashboard },
  { href: "/dashboard/upload", label: "Upload document", icon: Upload },
  { href: "/dashboard/documents", label: "My documents", icon: FileText },
  { href: "/dashboard/notifications", label: "Notifications", icon: Bell },
];

function SidebarLinks({ pathname, onNavigate }) {
  return (
    <nav className="mt-6 space-y-1">
      {links.map(({ href, label, icon: Icon }) => (
        <Link
          key={href}
          href={href}
          onClick={onNavigate}
          className={`flex items-center gap-3 rounded-md px-3 py-2.5 text-sm font-medium transition ${
            pathname === href ? "bg-brand/10 text-brand" : "text-muted hover:bg-bg"
          }`}
        >
          <Icon size={16} />
          {label}
        </Link>
      ))}
    </nav>
  );
}

export default function DashboardShell({ children }) {
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);

  const handleLogout = async () => {
    await api.post("/auth/logout");
    router.push("/login");
  };

  return (
    <div className="min-h-screen bg-bg md:flex">
      {/* Mobile top bar */}
      <div className="flex items-center justify-between border-b border-border bg-card px-4 py-3 md:hidden">
        <CompanyLogo imageClassName="h-8 w-8" textClassName="text-sm text-fg" />
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <button
            onClick={() => setOpen(true)}
            aria-label="Open menu"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-border text-fg"
          >
            <Menu size={18} />
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      <AnimatePresence>
        {open && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
              className="fixed inset-0 z-40 bg-black/40 md:hidden"
            />
            <motion.aside
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className="fixed inset-y-0 left-0 z-50 w-72 bg-card p-6 shadow-xl md:hidden"
            >
              <div className="flex items-center justify-between">
                <CompanyLogo
                  imageClassName="h-10 w-10"
                  textClassName="text-lg text-fg"
                  onClick={() => setOpen(false)}
                />
                <button
                  onClick={() => setOpen(false)}
                  aria-label="Close menu"
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-border text-fg"
                >
                  <X size={16} />
                </button>
              </div>
              <SidebarLinks pathname={pathname} onNavigate={() => setOpen(false)} />
              <button
                onClick={handleLogout}
                className="mt-8 flex items-center gap-3 rounded-md px-3 py-2.5 text-sm font-medium text-muted hover:bg-bg"
              >
                <LogOut size={16} /> Log out
              </button>
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* Desktop sidebar */}
      <aside className="hidden w-64 shrink-0 border-r border-border bg-card p-6 md:block">
        <div className="flex items-center justify-between">
          <CompanyLogo imageClassName="h-10 w-10" textClassName="text-lg text-fg" />
        </div>
        <div className="mt-4">
          <ThemeToggle />
        </div>
        <SidebarLinks pathname={pathname} />
        <button
          onClick={handleLogout}
          className="mt-8 flex items-center gap-3 rounded-md px-3 py-2.5 text-sm font-medium text-muted hover:bg-bg"
        >
          <LogOut size={16} /> Log out
        </button>
      </aside>

      <main className="flex-1 p-4 sm:p-6 md:p-10">{children}</main>
    </div>
  );
}
