import Image from "next/image";

export default function Footer() {
  return (
    <footer
      id="contact"
      className="border-t border-white/10 bg-brand text-teal-50 dark:text-[#06110f]"
    >
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-14 md:grid-cols-3">
        <div>
          <div className="flex items-center gap-3">
            <Image
              src="/reva-logo.png"
              alt="Reva Accounting and Payroll logo"
              width={72}
              height={72}
              className="h-14 w-14 shrink-0 rounded-full bg-white p-1.5 object-contain"
            />
            <p className="font-serif text-xl text-white dark:text-[#06110f]">
              Reva Accounting & Payroll
            </p>
          </div>
          <p className="mt-3 text-sm text-teal-100/80 dark:text-[#06110f]/80">
            Professional accounting, tax and payroll support for individuals,
            self-employed professionals and businesses across the UK.
          </p>
        </div>
        <div>
          <p className="mb-3 text-sm font-semibold text-white dark:text-[#06110f]">
            Services
          </p>
          <ul className="space-y-2 text-sm text-teal-100/80 dark:text-[#06110f]/80">
            <li>
              <a
                href="#services"
                className="hover:text-white dark:hover:text-black"
              >
                Taxation services
              </a>
            </li>
            <li>
              <a
                href="#services"
                className="hover:text-white dark:hover:text-black"
              >
                Accounting & business
              </a>
            </li>
            <li>
              <a
                href="#pricing"
                className="hover:text-white dark:hover:text-black"
              >
                Payroll services
              </a>
            </li>
            <li>
              <a
                href="#quote"
                className="hover:text-white dark:hover:text-black"
              >
                Request a payroll quote
              </a>
            </li>
          </ul>
        </div>
        <div>
          <p className="mb-3 text-sm font-semibold text-white dark:text-[#06110f]">
            Contact
          </p>
          <ul className="space-y-2 text-sm leading-6 text-teal-100/80 dark:text-[#06110f]/80">
            <li><a href="https://maps.google.com/?q=30+Park+Parade+Centre+Hazlemere+High+Wycombe+HP15+7AA" target="_blank" rel="noreferrer" className="hover:text-white dark:hover:text-black">30 Park Parade Centre<br />Hazlemere<br />High Wycombe<br />HP15 7AA</a></li>
            <li><a href="tel:+447587496649" className="hover:text-white dark:hover:text-black">+44 7587 496649</a></li>
            <li><a href="mailto:contact@revaaccounting.com" className="break-words hover:text-white dark:hover:text-black">contact@revaaccounting.com</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 py-5 text-center text-xs text-teal-100/60 dark:text-[#06110f]/60">
        © {new Date().getFullYear()} Reva Accounting &amp; Payroll. All rights reserved.
      </div>
    </footer>
  );
}
