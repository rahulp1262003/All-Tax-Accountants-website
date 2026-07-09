import "./globals.css";
import { Toaster } from "react-hot-toast";
import { Fraunces, Inter } from "next/font/google";
import ThemeProvider from "@/components/ThemeProvider";

const fraunces = Fraunces({
  subsets: ["latin"],
  weight: ["500", "600"],
  variable: "--font-serif",
});
const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });

export const metadata = {
  title: "All Tax Accountants | Milton Keynes",
  description: "5* Rated & Great Value Accountants — Tax, Bookkeeping & Payroll",
  icons: { icon: [] },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${fraunces.variable} ${inter.variable}`} suppressHydrationWarning>
      <body>
        <ThemeProvider>
          <Toaster position="top-right" />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
