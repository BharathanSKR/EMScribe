"use client";

import { useStorageStatus } from "@/lib/store";

const LABELS = {
  loading: "Loading demo data",
  ready: "Saved on this device",
  unavailable: "Storage unavailable in this browser",
};

export function StorageStatus() {
  const status = useStorageStatus();
  return (
    <div role="status" className="ml-auto flex items-center gap-2 text-[13px] text-header-muted">
      <span className="size-[7px] rounded-full bg-[#8fb3ff]" />
      {LABELS[status]}
    </div>
  );
}
