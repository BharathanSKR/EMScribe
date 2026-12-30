import type { Metadata } from "next";
import Link from "next/link";
import { AppShell } from "@/components/AppShell";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <AppShell>
      <h1 className="text-[28px] font-semibold tracking-tight">Page not found</h1>
      <Link href="/" className="btn mt-5 bg-primary text-white hover:bg-link">
        Back to Home
      </Link>
    </AppShell>
  );
}
