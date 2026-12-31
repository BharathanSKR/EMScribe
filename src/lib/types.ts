// Plain, serialisable records: string ids and ISO 8601 times, so they can move
// to a hosted database later without changing shape.

export type Capability =
  | "cardiac-interventional"
  | "stroke-primary"
  | "stroke-thrombectomy"
  | "stroke-comprehensive"
  | "trauma-1"
  | "trauma-2"
  | "trauma-3"
  | "burn"
  | "pediatrics"
  | "perinatal"
  | "labor-delivery"
  | "orthopedics"
  | "psychiatry"
  | "cardiac-surgery"
  | "neurosurgery";

export type Hospital = {
  id: string;
  name: string;
  shortName: string;
  city: string;
  lat: number;
  lng: number;
  capabilities: Capability[];
  /** Simulated. Share of ED capacity in use; can go over 100. */
  edOccupancyPct: number;
  /** Simulated. */
  ambulancesInbound: number;
};

export type RunStatus = "in_progress" | "to_finish" | "closed";
export type ComplaintGroup = "Chest pain" | "Falls" | "Breathing" | "Trauma" | "Other";

export type IntakeField = {
  key: "complaint" | "patient" | "history" | "medications" | "allergies";
  label: string;
  value: string;
  confirmed: boolean;
  at: string;
  by: string;
};

export type Run = {
  /** Run number, e.g. "26-04812". */
  id: string;
  status: RunStatus;
  priority: 1 | 2 | 3;
  patient: { name: string; age: number; sex: "M" | "F" };
  complaint: string;
  complaintGroup: ComplaintGroup;
  impression: string;
  scene: string;
  /** What the destination must offer. */
  needs: Capability[];
  intake: IntakeField[];
  transcript: string;
  narrative: string;
  /** Null until chosen, or when the patient was not transported. */
  hospitalId: string | null;
  transported: boolean;
  startedAt: string;
  arrivedAt: string | null;
  closedAt: string | null;
};

export type Vitals = {
  id: string;
  runId: string;
  at: string;
  by: string;
  systolic: number;
  diastolic: number;
  heartRate: number;
  respiratoryRate: number;
  spo2: number;
  gcs: number;
  glucose: number | null;
};

export type Treatment = {
  id: string;
  runId: string;
  at: string;
  by: string;
  name: string;
  dose: string;
  route: string;
  response: string;
};

export type AuditEvent = {
  id: string;
  runId: string;
  at: string;
  title: string;
  detail: string;
};

export type Note = {
  id: string;
  runId: string;
  at: string;
  by: string;
  text: string;
};
