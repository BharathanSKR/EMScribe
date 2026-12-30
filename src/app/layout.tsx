import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { DemoBanner } from "@/components/DemoBanner";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: { default: "EMScribe", template: "%s · EMScribe" },
  description:
    "Voice-first patient care reports and hospital handoff for EMS. Demo with synthetic data.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.variable}>
      <body>
        <DemoBanner />
        {children}
      </body>
    </html>
  );
}
