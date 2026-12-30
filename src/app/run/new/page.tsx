import type { Metadata } from "next";
import { AppShell } from "@/components/AppShell";

export const metadata: Metadata = { title: "New run" };

export default function NewRunPage() {
  return (
    <AppShell wide breadcrumb={[{ label: "New run" }]}>
      <h1 className="text-xl font-semibold tracking-tight">New run</h1>
      <p className="card mt-4 p-6 text-sm text-muted">The five run steps will appear here.</p>
    </AppShell>
  );
}
