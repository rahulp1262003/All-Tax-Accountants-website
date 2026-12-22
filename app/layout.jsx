import "./globals.css";
import { Toaster } from "react-hot-toast";
import { DM_Sans, Fraunces, Inter } from "next/font/google";
import ThemeProvider from "@/components/ThemeProvider";
import SmoothScroll from "@/components/SmoothScroll";

const fraunces = Fraunces({
  subsets: ["latin"],
  weight: ["500", "600"],
  variable: "--font-display",
});
const dmSans = DM_Sans({ subsets: ["latin"], variable: "--font-heading" });
const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });

export const metadata = {
  title: "Reva Accounting and Payroll | UK",
  description: "Professional accounting, tax and payroll support across the UK.",
  icons: { icon: "/reva-logo.png" },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${fraunces.variable} ${dmSans.variable} ${inter.variable}`} suppressHydrationWarning>
      <body className={inter.className}>
        <ThemeProvider>
          <SmoothScroll />
          <Toaster position="top-right" />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
