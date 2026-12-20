import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Catatan Keuangan — Aplikasi Manajemen Keuangan Praktikum",
  description:
    "Aplikasi web manajemen keuangan pribadi sederhana untuk mencatat pemasukan, pengeluaran, dan rekap saldo.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-full bg-[#F8FAFC] text-[#1E293B] font-sans">
        {children}
      </body>
    </html>
  );
}
