import "fake-indexeddb/auto";
import { expect, it } from "vitest";
import { addNote, getRunRecord, listHospitals, listRuns, resetDemo, saveRun } from "./store";

it("fills itself on first use, newest run first", async () => {
  const runs = await listRuns();
  expect(runs.length).toBeGreaterThanOrEqual(40);
  expect(runs[0].status).toBe("in_progress");
  expect(runs[0].startedAt > runs[1].startedAt).toBe(true);
  expect(await listHospitals()).toHaveLength(15);
});

it("returns a run with its linked records, or null", async () => {
  const [latest] = await listRuns();
  const record = await getRunRecord(latest.id);
  expect(record?.vitals.length).toBeGreaterThan(0);
  expect(record?.treatments.length).toBeGreaterThan(0);
  expect(record?.auditEvents[0].title).toBe("Dispatched");
  expect(await getRunRecord("missing")).toBeNull();
});

it("saves changes, and reset removes them", async () => {
  const before = await listRuns();
  const [latest] = before;
  await saveRun({ ...latest, complaint: "Changed" });
  await saveRun({ ...latest, id: "visitor-run" });
  await addNote({ id: "visitor-note", runId: latest.id, at: latest.startedAt, by: "K. Patel", text: "Hi" });
  expect((await getRunRecord(latest.id))?.run.complaint).toBe("Changed");

  await resetDemo();

  const after = await listRuns();
  expect(after).toHaveLength(before.length);
  expect(after[0].complaint).toBe(latest.complaint);
  expect(await getRunRecord("visitor-run")).toBeNull();
  expect((await getRunRecord(after[0].id))?.notes.map((n) => n.id)).not.toContain("visitor-note");
});
