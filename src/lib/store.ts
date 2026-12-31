// The only module that touches storage. Screens call these functions and never
// import Dexie, so a hosted database can replace this file later.
import Dexie, { type EntityTable, type Transaction } from "dexie";
import { useLiveQuery } from "dexie-react-hooks";
import { buildSeed } from "@/data/seed";
import type { AuditEvent, Hospital, Note, Run, Treatment, Vitals } from "./types";

const db = new Dexie("emscribe") as Dexie & {
  hospitals: EntityTable<Hospital, "id">;
  runs: EntityTable<Run, "id">;
  vitals: EntityTable<Vitals, "id">;
  treatments: EntityTable<Treatment, "id">;
  auditEvents: EntityTable<AuditEvent, "id">;
  notes: EntityTable<Note, "id">;
};

db.version(1).stores({
  hospitals: "id",
  runs: "id, status, startedAt",
  vitals: "id, runId",
  treatments: "id, runId",
  auditEvents: "id, runId",
  notes: "id, runId",
});

// Dexie calls this once, when the database is first created in a browser.
db.on("populate", (tx) => fill(tx));

async function fill(tx: Transaction) {
  for (const [table, rows] of Object.entries(buildSeed(new Date()))) {
    await tx.table(table).bulkAdd(rows);
  }
}

/** Erases everything in this browser and restores the original sample data. */
export async function resetDemo() {
  // One transaction: if anything fails, the existing data is left as it was.
  await db.transaction("rw", db.tables, async (tx) => {
    for (const table of db.tables) await table.clear();
    await fill(tx);
  });
}

export async function listHospitals() {
  return db.hospitals.toArray();
}

/** Newest first. */
export async function listRuns() {
  return db.runs.orderBy("startedAt").reverse().toArray();
}

export type RunRecord = {
  run: Run;
  vitals: Vitals[];
  treatments: Treatment[];
  auditEvents: AuditEvent[];
  notes: Note[];
};

/** A run with everything linked to it, each list oldest first. */
export async function getRunRecord(id: string): Promise<RunRecord | null> {
  const run = await db.runs.get(id);
  if (!run) return null;
  const [vitals, treatments, auditEvents, notes] = await Promise.all([
    db.vitals.where({ runId: id }).sortBy("at"),
    db.treatments.where({ runId: id }).sortBy("at"),
    db.auditEvents.where({ runId: id }).sortBy("at"),
    db.notes.where({ runId: id }).sortBy("at"),
  ]);
  return { run, vitals, treatments, auditEvents, notes };
}

export async function saveRun(run: Run) {
  await db.runs.put(run);
}

export async function saveVitals(vitals: Vitals) {
  await db.vitals.put(vitals);
}

export async function saveTreatment(treatment: Treatment) {
  await db.treatments.put(treatment);
}

export async function addAuditEvent(event: AuditEvent) {
  await db.auditEvents.add(event);
}

export async function addNote(note: Note) {
  await db.notes.add(note);
}

/** Runs one of the reads above and re-renders when its data changes. Undefined while loading. */
export function useStored<T>(read: () => Promise<T>, deps: unknown[] = []): T | undefined {
  return useLiveQuery(read, deps);
}

export type StorageStatus = "loading" | "ready" | "unavailable";

/** Whether this browser lets us keep data. */
export function useStorageStatus(): StorageStatus {
  return (
    useLiveQuery(async () => {
      try {
        await db.runs.count();
        return "ready" as const;
      } catch {
        return "unavailable" as const;
      }
    }, []) ?? "loading"
  );
}
