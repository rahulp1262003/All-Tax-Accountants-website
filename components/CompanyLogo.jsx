import Image from "next/image";
import Link from "next/link";

export default function CompanyLogo({
  className = "",
  imageClassName = "",
  textClassName = "",
  showName = true,
  priority = false,
  onClick,
}) {
  return (
    <Link
      href="/"
      onClick={onClick}
      aria-label="Reva Accounting and Payroll home"
      className={`flex min-w-0 items-center gap-1 ${className}`}
    >
      {/* <span
        className={`flex shrink-0 items-center justify-center rounded-full bg-white dark:rounded-none dark:bg-transparent ${imageClassName}`}
      > */}
        <Image
          src="/reva-logo.png"
          alt="Reva Accounting and Payroll logo"
          width={64}
          height={64}
          priority={priority}
          className="h-[15%] w-[15%] object-contain object-center"
        />
      {/* </span> */}
      {showName && (
        <span
          className={`block min-w-0 break-words font-serif font-semibold leading-tight tracking-tight ${textClassName}`}
        >
          Reva Accounting &amp; Payroll
        </span>
      )}
    </Link>
  );
}
