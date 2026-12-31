import type {
  AuditEvent, Hospital, Note, Run, RunStatus, Treatment, Vitals,
} from "@/lib/types";
import { HOSPITALS, LOCAL_HOSPITALS } from "./hospitals";
import { SCENARIOS, type Scenario, type ScenarioKey } from "./scenarios";

export type SeedData = {
  hospitals: Hospital[];
  runs: Run[];
  vitals: Vitals[];
  treatments: Treatment[];
  auditEvents: AuditEvent[];
  notes: Note[];
};

type Case = {
  number: number;
  /** Minutes before the newest run. */
  minutesBefore: number;
  scenario: ScenarioKey;
  status: RunStatus;
  age?: number;
  sex?: "M" | "F";
  hospitalId?: string;
};

// The ten most recent runs match the wireframes.
const RECENT: Case[] = [
  { number: 4812, minutesBefore: 0, scenario: "stemi", status: "in_progress", age: 67, sex: "M" },
  { number: 4809, minutesBefore: 82, scenario: "hipFall", status: "to_finish", age: 82, sex: "F", hospitalId: "st-brendan" },
  { number: 4806, minutesBefore: 165, scenario: "breathing", status: "closed", age: 59, sex: "M", hospitalId: "bayside" },
  { number: 4803, minutesBefore: 251, scenario: "mvc", status: "closed", age: 24, sex: "F", hospitalId: "harbor-ridge" },
  { number: 4801, minutesBefore: 356, scenario: "refusal", status: "closed", age: 45, sex: "M" },
  { number: 4799, minutesBefore: 453, scenario: "seizure", status: "closed", age: 31, sex: "F", hospitalId: "st-brendan" },
  { number: 4790, minutesBefore: 651, scenario: "stroke", status: "closed", age: 74, sex: "M", hospitalId: "bayside" },
  { number: 4784, minutesBefore: 856, scenario: "allergic", status: "closed", age: 8, sex: "M", hospitalId: "harbor-ridge" },
  { number: 4777, minutesBefore: 1018, scenario: "abdominal", status: "closed", age: 56, sex: "F", hospitalId: "st-brendan" },
  { number: 4771, minutesBefore: 1643, scenario: "diabetic", status: "closed", age: 63, sex: "M", hospitalId: "harbor-ridge" },
];

// Weighted by repetition, so common calls come up more often.
const OLDER_MIX: ScenarioKey[] = [
  "stemi", "chestPain", "chestPain", "hipFall", "hipFall", "wristFall", "breathing", "breathing",
  "asthma", "mvc", "mvc", "majorTrauma", "stroke", "seizure", "abdominal", "diabetic", "allergic", "refusal",
];
const OLDER_COUNT = 46;

const FIRST_NAMES = {
  F: ["Alma", "Bettina", "Corinne", "Delia", "Esme", "Farah", "Greta", "Honora", "Imani", "Junia"],
  M: ["Abel", "Bertrand", "Cyrus", "Dorian", "Emeka", "Felix", "Gideon", "Hollis", "Ivo", "Jorge"],
};
const LAST_NAMES = [
  "Ashdown", "Brackett", "Calloway", "Dunmore", "Ellery", "Farrow", "Garrick", "Hathorne",
  "Ibarra", "Jessop", "Kestrel", "Lomax", "Marchetti", "Nakano", "Okonjo", "Pemberly",
];
const SCENES = [
  "Residence, Towson", "Residence, Parkville", "Office building, Timonium", "Grocery store, Cockeysville",
  "Senior living, Lutherville", "Residence, Pikesville", "Park, Baltimore", "Restaurant, Hampden",
];
const ROAD_SCENES = ["I-695 near exit 23", "I-83 near Timonium Road", "York Road, Towson"];

const ME = "K. Patel";
const PARTNER = "D. Ruiz";

/** Small repeatable random generator, so every visitor gets the same history. */
function createRandom(seed: number) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Builds the demo data, dated relative to `now` so the history always looks recent. */
export function buildSeed(now: Date): SeedData {
  const random = createRandom(14);
  const int = (min: number, max: number) => min + Math.floor(random() * (max - min + 1));
  const pick = <T,>(items: readonly T[]): T => items[int(0, items.length - 1)];

  const cases = [...RECENT];
  for (let i = 0; i < OLDER_COUNT; i++) {
    const previous = cases[cases.length - 1];
    cases.push({
      number: previous.number - int(3, 9),
      minutesBefore: previous.minutesBefore + int(700, 1600),
      scenario: pick(OLDER_MIX),
      status: "closed",
    });
  }

  const data: SeedData = {
    hospitals: structuredClone(HOSPITALS),
    runs: [], vitals: [], treatments: [], auditEvents: [], notes: [],
  };
  const newestStart = now.getTime() - 21 * 60_000;

  for (const item of cases) {
    const s: Scenario = SCENARIOS[item.scenario];
    const start = newestStart - item.minutesBefore * 60_000;
    const at = (minute: number) => new Date(start + minute * 60_000).toISOString();
    const id = `${at(0).slice(2, 4)}-${String(item.number).padStart(5, "0")}`;

    const inProgress = item.status === "in_progress";
    const sex = item.sex ?? pick(["F", "M"] as const);
    const age = item.age ?? int(...s.ages);
    const transported = !s.refusal;
    const hospital =
      inProgress || !transported
        ? null
        : (HOSPITALS.find((h) => h.id === item.hospitalId) ??
          pick(LOCAL_HOSPITALS.filter((h) => s.needs.every((n) => h.capabilities.includes(n)))));

    const arrival = hospital ? int(32, 40) : null;
    const closing = item.status !== "closed" ? null : arrival !== null ? arrival + int(9, 19) : 22;
    const jitter = (value: number, by: number) => value + int(-by, by);

    data.runs.push({
      id,
      status: item.status,
      priority: s.priority,
      patient: { name: `${pick(FIRST_NAMES[sex])} ${pick(LAST_NAMES)}`, age, sex },
      complaint: s.complaint,
      complaintGroup: s.group,
      impression: s.impression,
      scene: s.group === "Trauma" ? pick(ROAD_SCENES) : pick(SCENES),
      needs: [...s.needs],
      intake: [
        { key: "complaint" as const, label: "Chief complaint", value: s.complaint },
        { key: "patient" as const, label: "Age, sex", value: `${age}, ${sex === "M" ? "male" : "female"}` },
        { key: "history" as const, label: "History", value: s.history },
        { key: "medications" as const, label: "Medications", value: s.medications },
        { key: "allergies" as const, label: "Allergies", value: s.allergies },
      ].map((field) => ({ ...field, confirmed: true, at: at(10), by: ME })),
      transcript: `${age}-year-old ${sex === "M" ? "male" : "female"}, ${s.presentation}. History: ${s.history}. Medications: ${s.medications}. Allergies: ${s.allergies}.`,
      narrative: inProgress ? "" : buildNarrative(s, age, sex, hospital),
      hospitalId: hospital?.id ?? null,
      transported,
      startedAt: at(0),
      arrivedAt: arrival === null ? null : at(arrival),
      closedAt: closing === null ? null : at(closing),
    });

    const readings = inProgress ? [s.first] : [s.first, s.last];
    readings.forEach((reading, i) => {
      data.vitals.push({
        id: `${id}-v${i + 1}`,
        runId: id,
        at: at(i === 0 ? 12 : arrival !== null ? arrival + 2 : 17),
        by: PARTNER,
        ...reading,
        systolic: jitter(reading.systolic, 4),
        diastolic: jitter(reading.diastolic, 3),
        heartRate: jitter(reading.heartRate, 4),
      });
    });

    s.treatments.forEach((treatment, i) => {
      data.treatments.push({
        id: `${id}-t${i + 1}`, runId: id, at: at(14 + i * 2), by: i % 2 ? PARTNER : ME, ...treatment,
      });
    });

    const log = (minute: number, title: string, detail: string) =>
      data.auditEvents.push({
        id: `${id}-a${String(minute).padStart(2, "0")}`, runId: id, at: at(minute), title, detail,
      });
    log(0, "Dispatched", `${s.complaint} · priority ${s.priority}`);
    log(7, "On scene", data.runs[data.runs.length - 1].scene);
    log(9, "Recording started", "Intake");
    log(11, "Intake verified", `5 fields confirmed · ${ME}`);
    log(12, "Vitals recorded", `BP, HR, SpO₂, RR, GCS · ${PARTNER}`);
    if (s.treatments.length > 0) log(14, `${s.treatments[0].name} confirmed`, `${s.treatments[0].dose} · ${ME}`);
    if (hospital && arrival !== null) {
      log(22, "Destination chosen", `${hospital.shortName} · ${ME}`);
      log(24, "Handoff PDF generated", "Version 1");
      log(26, "Handoff given", `${hospital.shortName} ED via EMRC`);
      log(arrival, "Arrived at destination", hospital.name);
    }
    if (!transported) log(19, "Refusal signed", "Patient declined transport");
    if (closing !== null) {
      if (arrival !== null) log(arrival + 6, "Transfer of care signed", `Receiving RN, ${hospital?.shortName}`);
      log(closing, "Run closed", `${ME} · submitted (simulated)`);
    }

    if (inProgress) {
      data.notes.push(
        { id: `${id}-n1`, runId: id, at: at(13), by: ME, text: "Pt took 1 nitro at home before we arrived." },
        { id: `${id}-n2`, runId: id, at: at(17), by: PARTNER, text: "12-lead sent ahead. Family following by car." },
      );
    } else if (random() < 0.4) {
      data.notes.push({
        id: `${id}-n1`, runId: id, at: at(18), by: PARTNER,
        text: transported ? "Family notified and meeting us at the hospital." : "Advised to call 911 if symptoms return.",
      });
    }
  }

  return data;
}

function buildNarrative(s: Scenario, age: number, sex: "M" | "F", hospital: Hospital | null) {
  const care = s.treatments.map((t) => `${t.name} (${t.dose}, ${t.route}): ${t.response}.`).join(" ");
  const outcome = hospital
    ? `Transported priority ${s.priority} to ${hospital.name}. Report given by EMRC before arrival.`
    : "Patient declined transport after the risks were explained and signed the refusal.";
  return [
    `Medic 14 found a ${age}-year-old ${sex === "M" ? "male" : "female"} with ${s.presentation}.`,
    `Impression: ${s.impression}.`,
    care,
    outcome,
  ].filter(Boolean).join(" ");
}
