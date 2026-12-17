"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import ThemeToggle from "./ThemeToggle";

const navLinks = [
  { href: "#services", label: "Services" },
  { href: "#pricing", label: "Payroll" },
  { href: "#quote", label: "Request a Quote" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="sticky top-0 z-50 border-b border-border bg-bg/90 backdrop-blur"
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
        <Link
          href="/"
          className="flex min-w-0 max-w-[13rem] items-center gap-2 sm:max-w-none sm:gap-3"
          onClick={() => setOpen(false)}
        >
          <Image
            src="/reva-logo.png"
            alt="Reva Accounting and Payroll logo"
            width={64}
            height={64}
            priority
            className="h-10 w-10 shrink-0 rounded-full bg-white p-1 object-contain sm:h-12 sm:w-12"
          />
          <span className="block min-w-0 break-words font-serif text-sm font-semibold leading-tight tracking-tight text-fg sm:text-xl">
            Reva Accounting & Payroll
          </span>
        </Link>

        <nav className="hidden shrink-0 items-center gap-4 text-xs font-medium text-muted lg:gap-6 lg:text-sm md:flex">
          {navLinks.map((l) => (
            <a key={l.href} href={l.href} className="hover:text-brand">
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-1.5 sm:gap-3">
          <ThemeToggle />
          <Link
            href="/register"
            className="hidden rounded-full bg-brand px-4 py-2 text-sm font-semibold text-white transition hover:bg-brand-light lg:block dark:text-[#06110f]"
          >
            Get Started
          </Link>
          <button
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-border text-fg md:hidden"
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden border-t border-border bg-bg md:hidden"
          >
            <nav className="flex flex-col gap-1 px-4 py-4 text-sm font-medium text-muted">
              {navLinks.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="rounded-md px-2 py-2.5 hover:bg-brand/10 hover:text-brand"
                >
                  {l.label}
                </a>
              ))}
              <div className="mt-2 flex flex-col gap-2 border-t border-border pt-4">
                <Link
                  href="/register"
                  onClick={() => setOpen(false)}
                  className="rounded-full bg-brand px-4 py-2.5 text-center font-semibold text-white dark:text-[#06110f]"
                >
                  Get Started
                </Link>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
