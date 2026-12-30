import type { Metadata } from "next";
import { AppShell } from "@/components/AppShell";

export const metadata: Metadata = { title: "Previous runs" };

export default function PreviousRunsPage() {
  return (
    <AppShell breadcrumb={[{ label: "Previous runs" }]}>
      <h1 className="text-[28px] font-semibold tracking-tight">Previous runs</h1>
      <p className="card mt-5 p-6 text-sm text-muted">Run history will appear here.</p>
    </AppShell>
  );
}
