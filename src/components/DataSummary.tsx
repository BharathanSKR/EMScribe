"use client";

import { listHospitals, listRuns, useStored } from "@/lib/store";

// Stand-in for the Home stats that come in milestone 3.
export function DataSummary() {
  const runs = useStored(listRuns);
  const hospitals = useStored(listHospitals);
  return (
    <p className="text-sm text-muted">
      {runs && hospitals
        ? `${runs.length} sample runs and ${hospitals.length} fictional hospitals loaded. Shift stats and recent runs will appear here.`
        : "Loading demo data…"}
    </p>
  );
}
