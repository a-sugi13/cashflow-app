import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Cash Flow - Pencatat Pemasukan & Pengeluaran",
  description:
    "Aplikasi pencatat pemasukan dan pengeluaran harian dengan penyimpanan lokal di browser.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={`${geistSans.variable} h-full antialiased`}>
      <body
        suppressHydrationWarning
        className="min-h-full bg-slate-50 font-sans text-slate-900"
      >
        {children}
      </body>
    </html>
  );
}
