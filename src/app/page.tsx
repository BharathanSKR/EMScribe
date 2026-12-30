import Link from "next/link";
import { AppShell } from "@/components/AppShell";

export default function HomePage() {
  return (
    <AppShell>
      <h1 className="text-[32px] font-semibold tracking-tight">Welcome back, K. Patel</h1>
      <div className="card mt-6 p-6">
        <p className="text-sm text-muted">Shift stats and recent runs will appear here.</p>
        <div className="mt-5 flex gap-2.5">
          <Link href="/run/new" className="btn bg-primary text-white hover:bg-link">
            New run
          </Link>
          <Link href="/runs" className="btn border border-line-strong bg-surface hover:bg-page">
            View previous runs
          </Link>
        </div>
      </div>
    </AppShell>
  );
}
