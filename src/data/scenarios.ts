import type { Capability, ComplaintGroup, Vitals } from "@/lib/types";

type Reading = Pick<
  Vitals,
  "systolic" | "diastolic" | "heartRate" | "respiratoryRate" | "spo2" | "gcs" | "glucose"
>;

export type Scenario = {
  complaint: string;
  group: ComplaintGroup;
  priority: 1 | 2 | 3;
  impression: string;
  needs: Capability[];
  ages: [min: number, max: number];
  history: string;
  medications: string;
  allergies: string;
  presentation: string;
  first: Reading;
  last: Reading;
  treatments: { name: string; dose: string; route: string; response: string }[];
  refusal?: boolean;
};

const r = (
  systolic: number, diastolic: number, heartRate: number, respiratoryRate: number,
  spo2: number, gcs = 15, glucose: number | null = null,
): Reading => ({ systolic, diastolic, heartRate, respiratoryRate, spo2, gcs, glucose });

const IV = { name: "IV access", dose: "18 g", route: "Left antecubital", response: "Patent, saline lock" };

// Invented cases used to build the run history. Illustrative only, not treatment guidance.
export const SCENARIOS = {
  stemi: {
    complaint: "Chest pain", group: "Chest pain", priority: 1, impression: "Suspected STEMI (inferior)",
    needs: ["cardiac-interventional"], ages: [52, 78],
    history: "Hypertension, type 2 diabetes", medications: "Metformin", allergies: "Penicillin (hives)",
    presentation: "crushing substernal chest pain radiating to the left arm, diaphoretic",
    first: r(142, 88, 92, 20, 89), last: r(138, 84, 88, 18, 96),
    treatments: [
      { name: "Aspirin", dose: "324 mg", route: "PO", response: "Pain unchanged" },
      { name: "Oxygen", dose: "4 L/min", route: "Nasal cannula", response: "SpO₂ 89 → 95%" }, IV,
    ],
  },
  chestPain: {
    complaint: "Chest discomfort", group: "Chest pain", priority: 2, impression: "Chest pain, no ST elevation",
    needs: [], ages: [38, 80],
    history: "High cholesterol", medications: "Atorvastatin", allergies: "None known",
    presentation: "chest pressure for one hour, not radiating",
    first: r(148, 90, 84, 16, 97), last: r(136, 82, 78, 16, 98),
    treatments: [{ name: "Aspirin", dose: "324 mg", route: "PO", response: "Pain 6 → 4" }, IV],
  },
  hipFall: {
    complaint: "Fall, hip pain", group: "Falls", priority: 2, impression: "Suspected hip fracture",
    needs: ["orthopedics"], ages: [70, 92],
    history: "Osteoporosis, atrial fibrillation", medications: "Apixaban", allergies: "Sulfa (rash)",
    presentation: "left hip pain after a fall from standing, leg shortened and rotated, did not hit head",
    first: r(152, 84, 88, 18, 96), last: r(140, 80, 80, 16, 97),
    treatments: [{ name: "Fentanyl", dose: "50 mcg", route: "IV", response: "Pain 8 → 4" }, IV],
  },
  wristFall: {
    complaint: "Fall, wrist pain", group: "Falls", priority: 3, impression: "Suspected wrist fracture",
    needs: ["orthopedics"], ages: [19, 74],
    history: "None", medications: "None", allergies: "None known",
    presentation: "right wrist pain and swelling after a fall on an outstretched hand, pulses intact",
    first: r(132, 80, 86, 16, 99), last: r(126, 78, 78, 16, 99),
    treatments: [{ name: "Splint", dose: "Rigid", route: "Right wrist", response: "Pulses intact after" }],
  },
  breathing: {
    complaint: "Shortness of breath", group: "Breathing", priority: 1, impression: "COPD exacerbation",
    needs: [], ages: [55, 84],
    history: "COPD, CHF, former smoker", medications: "Albuterol, furosemide", allergies: "None known",
    presentation: "shortness of breath for two days, worse tonight, speaking in short phrases",
    first: r(156, 94, 112, 28, 86), last: r(144, 86, 98, 22, 94),
    treatments: [
      { name: "Albuterol", dose: "2.5 mg", route: "Nebulized", response: "Less wheezing" },
      { name: "Oxygen", dose: "4 L/min", route: "Nasal cannula", response: "SpO₂ 86 → 93%" },
    ],
  },
  asthma: {
    complaint: "Asthma attack", group: "Breathing", priority: 2, impression: "Asthma exacerbation",
    needs: [], ages: [18, 45],
    history: "Asthma", medications: "Albuterol inhaler", allergies: "None known",
    presentation: "wheezing since this morning, inhaler not helping",
    first: r(134, 82, 108, 26, 92), last: r(128, 78, 96, 18, 97),
    treatments: [{ name: "Albuterol", dose: "2.5 mg", route: "Nebulized", response: "Breathing easier" }],
  },
  mvc: {
    complaint: "MVC, neck pain", group: "Trauma", priority: 2, impression: "Neck strain after collision",
    needs: ["orthopedics"], ages: [18, 60],
    history: "None", medications: "None", allergies: "None known",
    presentation: "neck pain after a rear-end collision, belted driver, no loss of consciousness",
    first: r(128, 78, 94, 18, 99), last: r(122, 76, 82, 16, 99),
    treatments: [{ name: "Cervical collar", dose: "Adult", route: "Neck", response: "Movement and feeling intact" }],
  },
  majorTrauma: {
    complaint: "MVC, multiple injuries", group: "Trauma", priority: 1, impression: "Major trauma, suspected pelvic fracture",
    needs: ["trauma-1"], ages: [19, 55],
    history: "None", medications: "None", allergies: "None known",
    presentation: "pelvic and abdominal pain after a high-speed collision, pale and confused",
    first: r(88, 54, 124, 26, 93, 13), last: r(98, 60, 112, 22, 97, 14),
    treatments: [
      { name: "Pelvic binder", dose: "1", route: "Pelvis", response: "Pain reduced" },
      { name: "Oxygen", dose: "15 L/min", route: "Non-rebreather mask", response: "SpO₂ 93 → 97%" }, IV,
    ],
  },
  stroke: {
    complaint: "Stroke symptoms", group: "Other", priority: 1, impression: "Suspected LVO stroke",
    needs: ["stroke-comprehensive"], ages: [58, 88],
    history: "Atrial fibrillation, hypertension", medications: "Lisinopril", allergies: "None known",
    presentation: "right-sided weakness, facial droop and slurred speech, last known well 40 minutes ago",
    first: r(178, 98, 88, 18, 96, 14, 118), last: r(172, 94, 84, 18, 97, 14, 116),
    treatments: [IV],
  },
  seizure: {
    complaint: "Seizure", group: "Other", priority: 2, impression: "Seizure, now postictal",
    needs: [], ages: [19, 60],
    history: "Epilepsy", medications: "Levetiracetam", allergies: "None known",
    presentation: "one seizure lasting two minutes, stopped before arrival, confused but improving",
    first: r(136, 84, 104, 18, 96, 13, 102), last: r(126, 78, 86, 16, 98, 15, 104),
    treatments: [IV],
  },
  allergic: {
    complaint: "Allergic reaction", group: "Other", priority: 1, impression: "Anaphylaxis",
    needs: ["pediatrics"], ages: [8, 12],
    history: "Peanut allergy", medications: "Epinephrine auto-injector", allergies: "Peanuts (anaphylaxis)",
    presentation: "hives, lip swelling and wheezing after eating a cookie",
    first: r(94, 58, 128, 28, 93), last: r(102, 64, 108, 20, 98),
    treatments: [{ name: "Epinephrine", dose: "0.3 mg", route: "IM", response: "Wheezing improved" }],
  },
  abdominal: {
    complaint: "Abdominal pain", group: "Other", priority: 3, impression: "Abdominal pain",
    needs: [], ages: [22, 75],
    history: "Gallstones", medications: "None", allergies: "Codeine (nausea)",
    presentation: "right upper abdominal pain since last night with nausea",
    first: r(138, 84, 90, 18, 98), last: r(130, 80, 82, 16, 98),
    treatments: [{ name: "Ondansetron", dose: "4 mg", route: "IV", response: "Nausea eased" }, IV],
  },
  diabetic: {
    complaint: "Diabetic emergency", group: "Other", priority: 1, impression: "Hypoglycemia",
    needs: [], ages: [40, 76],
    history: "Type 1 diabetes", medications: "Insulin", allergies: "None known",
    presentation: "confused and sweating, skipped a meal after taking insulin",
    first: r(132, 80, 102, 18, 97, 12, 42), last: r(128, 78, 84, 16, 98, 15, 126),
    treatments: [IV, { name: "Dextrose 10%", dose: "250 mL", route: "IV", response: "Alert, glucose 42 → 126" }],
  },
  refusal: {
    complaint: "Refusal", group: "Other", priority: 3, impression: "No injury found",
    needs: [], ages: [21, 68],
    history: "None", medications: "None", allergies: "None known",
    presentation: "felt lightheaded at work, symptoms gone, alert and able to make decisions",
    first: r(124, 78, 76, 16, 99), last: r(122, 76, 74, 16, 99),
    treatments: [], refusal: true,
  },
} satisfies Record<string, Scenario>;

export type ScenarioKey = keyof typeof SCENARIOS;
