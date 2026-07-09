export default function Footer() {
  return (
    <footer id="contact" className="border-t border-white/10 bg-brand text-teal-50 dark:text-[#06110f]">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-14 md:grid-cols-4">
        <div>
          <p className="font-serif text-xl text-white dark:text-[#06110f]">All Tax Accountants</p>
          <p className="mt-3 text-sm text-teal-100/80 dark:text-[#06110f]/80">
            Chartered accountants based in Milton Keynes, serving individuals
            and small businesses across the UK.
          </p>
        </div>
        <div>
          <p className="mb-3 text-sm font-semibold text-white dark:text-[#06110f]">Services</p>
          <ul className="space-y-2 text-sm text-teal-100/80 dark:text-[#06110f]/80">
            <li>Self-Assessment</li>
            <li>Bookkeeping</li>
            <li>Payroll</li>
            <li>Company Accounts</li>
            <li>VAT Returns</li>
          </ul>
        </div>
        <div>
          <p className="mb-3 text-sm font-semibold text-white dark:text-[#06110f]">Client Portal</p>
          <ul className="space-y-2 text-sm text-teal-100/80 dark:text-[#06110f]/80">
            <li><a href="/login" className="hover:text-white dark:hover:text-black">Login</a></li>
            <li><a href="/register" className="hover:text-white dark:hover:text-black">Create account</a></li>
            <li><a href="/dashboard/upload" className="hover:text-white dark:hover:text-black">Upload documents</a></li>
          </ul>
        </div>
        <div>
          <p className="mb-3 text-sm font-semibold text-white dark:text-[#06110f]">Contact</p>
          <ul className="space-y-2 text-sm text-teal-100/80 dark:text-[#06110f]/80">
            <li>Milton Keynes, UK</li>
            <li>hello@all-tax.co.uk</li>
            <li>01908 000 000</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 py-5 text-center text-xs text-teal-100/60 dark:text-[#06110f]/60">
        © {new Date().getFullYear()} All Tax Accountants. All rights reserved.
      </div>
    </footer>
  );
}
