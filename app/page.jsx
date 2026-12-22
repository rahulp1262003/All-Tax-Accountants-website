"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Check,
  LoaderCircle,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import toast from "react-hot-toast";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const groups = [
  {
    number: "01",
    title: "Taxation services",
    intro:
      "Clear guidance to help you understand and manage your UK tax responsibilities.",
    services: [
      "Making Tax Digital (MTD)",
      "Self Assessment Tax Returns",
      "VAT Services",
      "Corporation Tax",
      "Capital Gains Tax on UK Property",
      "Trust and Estate Tax Returns",
      "PAYE & Construction Industry Scheme (CIS)",
    ],
  },
  {
    number: "02",
    title: "Accounting & business",
    intro:
      "Practical support to keep your business organised, accurate and compliant.",
    services: [
      "Self-Employed Accounting",
      "Bookkeeping Services",
      "Year-End Accounts",
      "Company Accounts",
      "Company Formation",
    ],
  },
  {
    number: "03",
    title: "Payroll services",
    intro:
      "Reliable payroll administration that gives you more time to run your business.",
    services: [
      "Payroll Processing",
      "Pension Auto-Enrolment",
      "CIS Payroll Services",
      "Payroll Outsourcing",
      "New Employer Payroll Setup",
    ],
  },
  {
    number: "04",
    title: "IT services",
    intro:
      "Practical technology support to help your business stay connected, secure and productive.",
    services: [
      "AI & Automation Solutions",
      "IT Support & Helpdesk",
      "Cloud Solutions & Migration",
      "Web Development & Hosting",
      "Mobile App Development (IOS & Android)",
      "Enterprise Software Solutions",
      "Ongoing IT Maintenance",
    ],
  },
];

const benefits = [
  "Professional and reliable support",
  "A wide range of accounting and tax services",
  "Solutions for individuals, sole traders and limited companies",
  "Support with UK tax and statutory compliance",
  "Convenient and efficient accounting and payroll assistance",
];

const quoteServices = [
  "Taxation services",
  "Accounting & business",
  "Payroll services",
  "IT services",
];

export default function Home() {
  const [sending, setSending] = useState(false);
  const [serviceError, setServiceError] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  async function requestQuote(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const selectedServices = data.getAll("services");
    if (selectedServices.length === 0) {
      setServiceError(true);
      form.querySelector('input[name="services"]')?.focus();
      return;
    }
    setSending(true);
    try {
      const response = await fetch("/api/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.get("name"),
          email: data.get("email"),
          phone: data.get("phone"),
          business: data.get("business"),
          employees: data.get("employees"),
          frequency: data.get("frequency"),
          services: selectedServices,
          message: data.get("message"),
        }),
      });
      const contentType = response.headers.get("content-type") || "";
      const result = contentType.includes("application/json")
        ? await response.json()
        : {
            error: `The server returned an unexpected response (${response.status}). Please try again or contact us directly.`,
          };
      if (!response.ok)
        throw new Error(result.error || "Unable to send your request.");
      setSubmitted(true);
    } catch (error) {
      toast.error(
        error.message || "Unable to send your request. Please try again.",
      );
    } finally {
      setSending(false);
    }
  }

  return (
    <div className="min-h-screen bg-bg font-sans">
      <Navbar />

      <main>
        <section className="relative overflow-hidden border-b border-border bg-[#F1F2EC] dark:bg-[#111815]">
          <div className="relative z-10 mx-auto max-w-6xl px-4 pb-20 pt-16 sm:px-6 sm:pb-28 sm:pt-24 md:pt-32">
            <div className="max-w-3xl">
              <p className="inline-flex rounded-full bg-white/80 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-brand shadow-sm dark:bg-black/20">
                Accounting · Tax · Payroll
              </p>
              <h1 className="mt-6 font-heading text-4xl leading-tight text-fg sm:text-5xl md:text-6xl">
                Professional support for your finances and your business.
              </h1>
              <p className="mt-6 max-w-2xl text-base leading-7 text-muted sm:text-lg">
                We provide a comprehensive range of accounting, taxation and
                payroll services to individuals, self-employed professionals,
                landlords and businesses across the UK.
              </p>
              <p className="mt-3 max-w-2xl text-sm leading-6 text-muted">
                Our aim is to make managing your finances, meeting tax
                obligations and running your business easier through reliable,
                professional and efficient support.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <a
                  href="#quote"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-brand px-6 py-3 text-center text-sm font-semibold text-white transition hover:bg-brand-light dark:text-[#06110f]"
                >
                  Request a quote <ArrowRight size={16} />
                </a>
                <a
                  href="#services"
                  className="rounded-full border border-border bg-white/70 px-6 py-3 text-center text-sm font-semibold text-fg transition hover:border-brand/50 dark:bg-black/10"
                >
                  Explore our services
                </a>
              </div>
            </div>
          </div>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-10 -right-10 z-0 h-40 w-40 rounded-full border-[22px] border-white/40 sm:-bottom-14 sm:-right-14 sm:h-52 sm:w-52 sm:border-[30px] lg:-bottom-20 lg:-right-20 lg:h-72 lg:w-72 lg:border-[40px] dark:border-white/5"
          />
        </section>

        <section
          id="services"
          className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24"
        >
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-accent">
              Our services
            </p>
            <h2 className="mt-3 font-heading text-3xl text-fg sm:text-4xl">
              The right support, all in one place.
            </h2>
            <p className="mt-4 leading-7 text-muted">
              From your first tax return to the day-to-day running of a growing
              company, we can help you stay on top of the details.
            </p>
          </div>
          <div className="mt-10 grid gap-5 lg:grid-cols-2 xl:grid-cols-4">
            {groups.map((group) => (
              <article
                key={group.number}
                className="rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-7"
              >
                <span className="font-mono text-xs text-brand">
                  {group.number} / SERVICES
                </span>
                <h3 className="mt-4 font-heading text-2xl text-fg">
                  {group.title}
                </h3>
                <p className="mt-3 min-h-[3rem] text-sm leading-6 text-muted">
                  {group.intro}
                </p>
                <ul className="mt-6 divide-y divide-border">
                  {group.services.map((service) => (
                    <li
                      key={service}
                      className="flex gap-3 py-3 text-sm leading-5 text-fg"
                    >
                      <Check size={17} className="mt-0.5 shrink-0 text-brand" />
                      {service}
                    </li>
                  ))}
                </ul>
                {group.number === "03" && (
                  <a
                    href="#quote"
                    className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-brand hover:underline"
                  >
                    Get a payroll quote <ArrowRight size={15} />
                  </a>
                )}
              </article>
            ))}
          </div>
        </section>

        <section
          id="pricing"
          className="border-y border-border bg-card px-4 py-16 sm:px-6 sm:py-20"
        >
          <div className="mx-auto max-w-6xl">
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-accent">
                Straightforward payroll
              </p>
              <h2 className="mt-3 font-heading text-3xl text-fg sm:text-4xl">
                Payroll that works around your business.
              </h2>
              <p className="mt-4 leading-7 text-muted">
                Tell us what you need and we’ll put together a clear,
                no-obligation quote for your team.
              </p>
            </div>
            <div className="mt-10 rounded-3xl border border-border bg-bg p-6 shadow-[0_12px_45px_rgba(20,30,35,0.08)] sm:p-10">
              <div className="grid gap-10 md:grid-cols-2">
                <ul className="divide-y divide-border">
                  {[
                    "Weekly and fortnightly payroll available",
                    "Monthly and four-weekly payroll available",
                    "No setup fees",
                    "No exit fees",
                  ].map((item) => (
                    <li
                      key={item}
                      className="flex gap-3 py-4 text-sm sm:text-base"
                    >
                      <Check className="mt-0.5 shrink-0 text-brand" size={20} />
                      {item}
                    </li>
                  ))}
                </ul>
                <div>
                  <ul className="divide-y divide-border">
                    {[
                      "No long-term contract",
                      "Pension auto-enrolment support",
                      "Payslips and payroll administration",
                      "Clear payment amounts and payroll deadlines",
                    ].map((item) => (
                      <li
                        key={item}
                        className="flex gap-3 py-4 text-sm sm:text-base"
                      >
                        <Check
                          className="mt-0.5 shrink-0 text-brand"
                          size={20}
                        />
                        {item}
                      </li>
                    ))}
                  </ul>
                  <a
                    href="#quote"
                    className="mt-6 inline-flex items-center gap-2 rounded-full bg-brand px-7 py-3 text-sm font-semibold text-white transition hover:bg-brand-light dark:text-[#06110f]"
                  >
                    Request a quote <ArrowRight size={16} />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 sm:py-24 md:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-accent">
              Why choose us
            </p>
            <h2 className="mt-3 font-heading text-3xl text-fg sm:text-4xl">
              Good advice. Less to worry about.
            </h2>
            <p className="mt-4 leading-7 text-muted">
              Whether you’re an individual, sole trader or limited company, get
              dependable help with the numbers and the rules.
            </p>
          </div>
          <ul className="grid gap-3 sm:grid-cols-2">
            {benefits.map((benefit) => (
              <li
                key={benefit}
                className="flex items-start gap-3 rounded-xl border border-border bg-card p-4 text-sm leading-6 text-fg"
              >
                <Check className="mt-0.5 shrink-0 text-brand" size={18} />
                {benefit}
              </li>
            ))}
          </ul>
        </section>

        <section
          id="quote"
          className="border-y border-border bg-[#F1F2EC] px-4 py-16 dark:bg-[#111815] sm:px-6 sm:py-24"
        >
          <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-[0.8fr_1.2fr]">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-accent">
                No obligation quote
              </p>
              <h2 className="mt-3 font-heading text-3xl text-fg sm:text-4xl">
                Let’s talk about your payroll.
              </h2>
              <p className="mt-4 leading-7 text-muted">
                Share a few details and we’ll get back to you with a quote
                tailored to your business.
              </p>
              <div className="mt-7 space-y-3 text-sm text-muted">
                <a
                  href="mailto:contact@revaaccounting.com"
                  className="flex items-center gap-3 hover:text-brand"
                >
                  <Mail size={17} className="text-brand" />
                  contact@revaaccounting.com
                </a>
                <a
                  href="tel:+447587496649"
                  className="flex items-center gap-3 hover:text-brand"
                >
                  <Phone size={17} className="text-brand" />
                  +44 7587 496649
                </a>
                <a
                  href="https://maps.google.com/?q=30+Park+Parade+Centre+Hazlemere+High+Wycombe+HP15+7AA"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-start gap-3 hover:text-brand"
                >
                  <MapPin size={17} className="mt-0.5 shrink-0 text-brand" />
                  <span>
                    30 Park Parade Centre, Hazlemere,
                    <br />
                    High Wycombe, HP15 7AA
                  </span>
                </a>
              </div>
            </div>
            {submitted ? (
              <motion.div
                role="status"
                aria-live="polite"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex min-h-64 flex-col items-center justify-center rounded-2xl border border-brand/30 bg-card p-8 text-center shadow-sm"
              >
                <motion.div
                  initial={{ scale: 0, rotate: -45 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ type: "spring", stiffness: 220, damping: 14 }}
                  className="flex h-16 w-16 items-center justify-center rounded-full bg-brand text-white dark:text-[#06110f]"
                >
                  <Check size={32} strokeWidth={3} />
                </motion.div>
                <h3 className="mt-5 font-heading text-2xl text-fg">
                  Request sent successfully
                </h3>
                <p className="mt-2 max-w-md leading-7 text-muted">
                  Your quote request has been sent. Our team will contact you
                  shortly.
                </p>
              </motion.div>
            ) : (
              <form
                onSubmit={requestQuote}
                className="grid min-w-0 gap-4 rounded-2xl border border-border bg-card p-4 shadow-sm sm:grid-cols-2 sm:p-8"
              >
                <fieldset disabled={sending} className="contents">
                  <label className="text-sm font-medium text-fg">
                    Your name
                    <input
                      required
                      name="name"
                      autoComplete="name"
                      className="mt-2 w-full rounded-lg border border-border bg-bg px-3 py-3 font-normal outline-none focus:border-brand"
                      placeholder="Name"
                    />
                  </label>
                  <label className="text-sm font-medium text-fg">
                    Email address
                    <input
                      required
                      type="email"
                      name="email"
                      autoComplete="email"
                      className="mt-2 w-full rounded-lg border border-border bg-bg px-3 py-3 font-normal outline-none focus:border-brand"
                      placeholder="you@business.co.uk"
                    />
                  </label>
                  <label className="text-sm font-medium text-fg">
                    Phone number
                    <input
                      name="phone"
                      type="tel"
                      inputMode="tel"
                      autoComplete="tel"
                      pattern="(?:[+]44[ ]?(?:[(]0[)][ ]?)?|0)(?:[0-9][ -]?){9,10}"
                      title="Enter a valid UK phone number, for example +44 9876 543210."
                      className="mt-2 w-full rounded-lg border border-border bg-bg px-3 py-3 font-normal outline-none focus:border-brand"
                      placeholder="e.g. +44 9876 543210"
                    />
                  </label>
                  <label className="text-sm font-medium text-fg">
                    Business name
                    <input
                      name="business"
                      autoComplete="organization"
                      className="mt-2 w-full rounded-lg border border-border bg-bg px-3 py-3 font-normal outline-none focus:border-brand"
                      placeholder="Optional"
                    />
                  </label>
                  <label className="text-sm font-medium text-fg">
                    Number of employees
                    <select
                      name="employees"
                      defaultValue=""
                      className="mt-2 w-full rounded-lg border border-border bg-bg px-3 py-3 font-normal outline-none focus:border-brand"
                    >
                      <option value="" disabled>
                        Select range
                      </option>
                      <option>1</option>
                      <option>2–5</option>
                      <option>6–10</option>
                      <option>11–25</option>
                      <option>26+</option>
                    </select>
                  </label>
                  <label className="text-sm font-medium text-fg">
                    Pay frequency
                    <select
                      name="frequency"
                      defaultValue=""
                      className="mt-2 w-full rounded-lg border border-border bg-bg px-3 py-3 font-normal outline-none focus:border-brand"
                    >
                      <option value="" disabled>
                        Select frequency
                      </option>
                      <option>Weekly</option>
                      <option>Monthly</option>
                    </select>
                  </label>
                  <fieldset className="min-w-0 sm:col-span-2">
                    <legend className="text-sm font-medium text-fg">
                      Which services do you need?
                    </legend>
                    <div className="mt-3 grid gap-3 sm:grid-cols-2">
                      {quoteServices.map((service) => (
                        <label
                          key={service}
                          className="flex cursor-pointer items-center gap-3 rounded-lg border border-border bg-bg px-3 py-3 text-sm text-fg transition hover:border-brand/50"
                        >
                          <input
                            type="checkbox"
                            name="services"
                            value={service}
                            aria-invalid={serviceError}
                            onChange={() => setServiceError(false)}
                            className="h-4 w-4 accent-brand"
                          />
                          {service}
                        </label>
                      ))}
                    </div>
                    {serviceError && (
                      <p className="mt-2 text-sm text-red-600" role="alert">
                        Select at least one service to continue.
                      </p>
                    )}
                  </fieldset>
                  <label className="text-sm font-medium text-fg sm:col-span-2">
                    Anything else we should know?
                    <textarea
                      name="message"
                      rows={3}
                      className="mt-2 w-full resize-y rounded-lg border border-border bg-bg px-3 py-3 font-normal outline-none focus:border-brand"
                      placeholder="Tell us what you need help with"
                    />
                  </label>
                </fieldset>
                <button
                  disabled={sending}
                  aria-live="polite"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-brand px-6 py-3 text-sm font-semibold text-white transition hover:bg-brand-light disabled:cursor-wait disabled:opacity-60 dark:text-[#06110f] sm:col-span-2 sm:justify-self-start"
                >
                  {sending && (
                    <LoaderCircle size={17} className="animate-spin" />
                  )}
                  {sending ? "Submitting…" : "Submit"}
                </button>
                <p className="text-xs leading-5 text-muted sm:col-span-2">
                  Your request will be emailed directly to our team.
                </p>
              </form>
            )}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
