import { describe, expect, it } from "vitest";
import { HOSPITALS } from "./hospitals";
import { SAMPLE_REPORTS } from "./samples";
import { buildSeed } from "./seed";

const now = new Date("2026-12-06T07:24:00Z");
const seed = buildSeed(now);

describe("seed data", () => {
  it("has enough runs and hospitals, with unique ids in every table", () => {
    expect(seed.runs.length).toBeGreaterThanOrEqual(40);
    expect(seed.hospitals).toHaveLength(15);
    for (const rows of Object.values(seed)) {
      expect(new Set(rows.map((row) => row.id)).size).toBe(rows.length);
    }
  });

  it("is the same every time for the same moment", () => {
    expect(buildSeed(now)).toEqual(seed);
  });

  it("links every record to a run", () => {
    const ids = new Set(seed.runs.map((run) => run.id));
    for (const row of [...seed.vitals, ...seed.treatments, ...seed.auditEvents, ...seed.notes]) {
      expect(ids).toContain(row.runId);
    }
  });

  it("never dates anything in the future", () => {
    for (const row of [...seed.vitals, ...seed.treatments, ...seed.auditEvents, ...seed.notes]) {
      expect(row.at <= now.toISOString()).toBe(true);
    }
    for (const run of seed.runs) {
      expect((run.closedAt ?? run.arrivedAt ?? run.startedAt) <= now.toISOString()).toBe(true);
    }
  });

  it("sends each patient to a hospital that can treat them", () => {
    for (const run of seed.runs.filter((r) => r.hospitalId)) {
      const hospital = HOSPITALS.find((h) => h.id === run.hospitalId);
      expect(hospital?.capabilities).toEqual(expect.arrayContaining(run.needs));
    }
  });

  it("has times that match each status", () => {
    for (const run of seed.runs) {
      expect(run.closedAt !== null).toBe(run.status === "closed");
      if (run.arrivedAt && run.closedAt) expect(run.closedAt > run.arrivedAt).toBe(true);
    }
    expect(seed.runs.filter((r) => r.status === "in_progress")).toHaveLength(1);
    expect(seed.runs.filter((r) => r.status === "to_finish")).toHaveLength(1);
  });
});

describe("hospitals", () => {
  it("sit inside Maryland and cover all three ED load bands", () => {
    for (const h of HOSPITALS) {
      expect(h.lat).toBeGreaterThan(37.88);
      expect(h.lat).toBeLessThan(39.73);
      expect(h.lng).toBeGreaterThan(-79.49);
      expect(h.lng).toBeLessThan(-75.04);
    }
    const loads = HOSPITALS.map((h) => h.edOccupancyPct);
    expect(loads.some((l) => l < 80)).toBe(true);
    expect(loads.some((l) => l >= 80 && l <= 100)).toBe(true);
    expect(loads.some((l) => l > 100)).toBe(true);
  });

  it("offer somewhere to go for every sample report", () => {
    for (const sample of SAMPLE_REPORTS) {
      expect(HOSPITALS.some((h) => sample.needs.every((n) => h.capabilities.includes(n)))).toBe(true);
    }
  });
});
