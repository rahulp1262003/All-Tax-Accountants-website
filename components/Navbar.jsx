"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import ThemeToggle from "./ThemeToggle";
import CompanyLogo from "./CompanyLogo";
import { ArrowRight } from "lucide-react";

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
        <CompanyLogo
          className="max-w-[11rem] gap-2 sm:max-w-[13rem] sm:gap-3 xl:max-w-none"
          imageClassName="h-10 w-10 sm:h-12 sm:w-12"
          textClassName="text-sm text-fg sm:text-xl"
          priority
          onClick={() => setOpen(false)}
        />

        <nav className="hidden shrink-0 items-center gap-4 text-sm font-medium text-muted xl:flex xl:gap-6">
          {navLinks.map((l) => (
            <a key={l.href} href={l.href} className="hover:text-brand">
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <ThemeToggle />
          <a
            href="#quote"
            className="hidden items-center justify-center gap-2 rounded-full bg-brand px-6 py-3 text-center text-sm font-semibold text-white transition hover:bg-brand-light dark:text-[#06110f] lg:inline-flex"
          >
            Request a quote
          </a>
          <button
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
            aria-expanded={open}
            aria-controls="mobile-navigation"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-border text-fg xl:hidden"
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
            id="mobile-navigation"
            className="overflow-hidden border-t border-border bg-bg xl:hidden"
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
              <a
                href="#quote"
                onClick={() => setOpen(false)}
                className="mt-3 inline-flex min-h-11 items-center justify-center rounded-full bg-brand px-5 py-2.5 text-center font-semibold text-white dark:text-[#06110f]"
              >
                Request a quote
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
