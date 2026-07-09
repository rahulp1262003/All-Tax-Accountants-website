"use client";

import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import LedgerCard from "@/components/LedgerCard";

const services = [
  { no: "SA", name: "Self-Assessment", desc: "Personal tax returns filed accurately and on time.", turnaround: "5–7 days", price: "from £149" },
  { no: "BK", name: "Bookkeeping", desc: "Monthly reconciliations so your numbers stay clean.", turnaround: "Ongoing", price: "from £79/mo" },
  { no: "PR", name: "Payroll", desc: "PAYE, pensions and payslips handled every month.", turnaround: "Monthly", price: "from £5/payslip" },
  { no: "CA", name: "Company Accounts", desc: "Statutory accounts and Companies House filing.", turnaround: "2–3 weeks", price: "from £349" },
  { no: "VAT", name: "VAT Returns", desc: "Quarterly VAT prepared and submitted for you.", turnaround: "Quarterly", price: "from £99" },
  { no: "TP", name: "Tax Planning", desc: "Proactive advice to keep more of what you earn.", turnaround: "By appointment", price: "from £199" },
];

const reviews = [
  { name: "Priya S.", role: "Small business owner", quote: "Sorted my VAT return within two days of uploading everything — no chasing needed." },
  { name: "James O.", role: "Contractor", quote: "The portal makes sending receipts painless. I get an email the moment they've reviewed them." },
  { name: "Amara K.", role: "Director, ODK Ltd", quote: "Finally an accountant that tells me what a number means, not just what it is." },
];

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};

export default function Home() {
  return (
    <div className="min-h-screen bg-bg font-sans">
      <Navbar />

      {/* Hero */}
      <section className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-14 sm:px-6 sm:py-20 md:grid-cols-2 md:gap-12 md:py-28">
        <motion.div initial="hidden" animate="show" variants={stagger}>
          <motion.p variants={fadeUp} className="mb-4 inline-flex items-center gap-2 rounded-full bg-brand/10 px-3 py-1 text-xs font-medium text-brand">
            ★★★★★ Rated 5.0 by 200+ clients in Milton Keynes
          </motion.p>
          <motion.h1 variants={fadeUp} className="font-serif text-3xl leading-tight text-fg sm:text-4xl md:text-5xl">
            Numbers you can trust,<br /> explained in plain English.
          </motion.h1>
          <motion.p variants={fadeUp} className="mt-5 max-w-md text-muted">
            All Tax Accountants handles your Self-Assessment, bookkeeping,
            payroll and company accounts — while you run the business.
            Upload documents and track payments from one secure portal.
          </motion.p>
          <motion.div variants={fadeUp} className="mt-8 flex flex-wrap gap-4">
            <a href="/register" className="rounded-full bg-brand px-6 py-3 text-sm font-semibold text-white transition hover:bg-brand-light hover:shadow-lg hover:shadow-brand/20 dark:text-[#06110f]">
              Open your client account
            </a>
            <a href="#services" className="rounded-full border border-border px-6 py-3 text-sm font-semibold text-fg transition hover:border-brand/40 hover:text-brand">
              View services
            </a>
          </motion.div>
        </motion.div>
        <div className="flex justify-center md:justify-end">
          <LedgerCard />
        </div>
      </section>

      {/* Services - ledger table style */}
      <section id="services" className="border-y border-border bg-card py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <p className="text-sm font-semibold uppercase tracking-widest text-accent">Services</p>
          <h2 className="mt-2 font-serif text-3xl text-fg">Everything on the ledger, nothing hidden</h2>

          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            variants={stagger}
            className="mt-10 divide-y divide-border border-y border-border"
          >
            {services.map((s) => (
              <motion.div
                key={s.no}
                variants={fadeUp}
                className="grid grid-cols-[2rem_1fr_auto] items-center gap-3 py-5 transition hover:bg-brand/5 sm:grid-cols-[3rem_1fr_auto_auto] sm:gap-4 md:grid-cols-[3rem_2fr_1fr_1fr]"
              >
                <span className="font-mono text-xs text-muted">{s.no}</span>
                <div>
                  <p className="font-medium text-fg">{s.name}</p>
                  <p className="text-sm text-muted">{s.desc}</p>
                </div>
                <span className="hidden text-sm text-muted md:block">{s.turnaround}</span>
                <span className="font-mono text-sm font-medium text-brand">{s.price}</span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Portal feature highlight */}
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
        <div className="grid items-center gap-10 md:grid-cols-2 md:gap-12">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-sm font-semibold uppercase tracking-widest text-accent">Client Portal</p>
            <h2 className="mt-2 font-serif text-3xl text-fg">Send a bill, get an update — that's it.</h2>
            <ul className="mt-6 space-y-4 text-muted">
              <li className="flex gap-3">
                <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                Upload bills, receipts and tax documents as PDF or photo, straight from your phone.
              </li>
              <li className="flex gap-3">
                <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                Get an email and in-app notification the moment a payment is due, received, or a document is reviewed.
              </li>
              <li className="flex gap-3">
                <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                Every document stored securely and available anytime — no more digging through email threads.
              </li>
            </ul>
            <a href="/register" className="mt-8 inline-block rounded-full bg-brand px-6 py-3 text-sm font-semibold text-white transition hover:bg-brand-light dark:text-[#06110f]">
              Create your account
            </a>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="rounded-lg border border-dashed border-border bg-card p-6 text-center sm:p-10"
          >
            <p className="font-serif text-lg text-fg">Drop a bill in, we'll take it from here</p>
            <p className="mt-2 text-sm text-muted">JPG, PNG or PDF — up to 10MB</p>
            <motion.div
              whileHover={{ scale: 1.02, borderColor: "rgb(var(--color-brand))" }}
              className="mt-6 rounded-md border border-border bg-bg px-6 py-10 text-sm text-muted transition"
            >
              Drag & drop or tap to upload
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Reviews */}
      <section id="reviews" className="border-t border-border bg-card py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <p className="text-sm font-semibold uppercase tracking-widest text-accent">Reviews</p>
          <h2 className="mt-2 font-serif text-3xl text-fg">What clients say</h2>
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            variants={stagger}
            className="mt-10 grid gap-6 md:grid-cols-3"
          >
            {reviews.map((r) => (
              <motion.div
                key={r.name}
                variants={fadeUp}
                whileHover={{ y: -4 }}
                className="rounded-lg border border-border bg-bg p-6 transition-shadow hover:shadow-lg hover:shadow-brand/5"
              >
                <p className="text-sm text-fg">"{r.quote}"</p>
                <p className="mt-4 text-sm font-semibold text-brand">{r.name}</p>
                <p className="text-xs text-muted">{r.role}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
