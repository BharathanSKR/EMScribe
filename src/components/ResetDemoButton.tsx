"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { resetDemo } from "@/lib/store";

export function ResetDemoButton() {
  const router = useRouter();
  const [busy, setBusy] = useState(false);

  async function handleClick() {
    if (!window.confirm("Reset the demo? This erases your changes in this browser and restores the original sample data.")) {
      return;
    }
    setBusy(true);
    try {
      await resetDemo();
      // Leave any run that no longer exists. Home updates itself from the store.
      router.push("/");
    } catch {
      window.alert("The demo could not be reset. Your data has not changed.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      disabled={busy}
      className="h-11 cursor-pointer px-2 font-semibold underline underline-offset-2 hover:text-primary disabled:cursor-default disabled:opacity-60"
    >
      {busy ? "Resetting…" : "Reset demo"}
    </button>
  );
}
