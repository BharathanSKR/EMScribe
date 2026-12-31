import type { Capability } from "@/lib/types";

export type SampleReport = {
  id: "stemi" | "stroke" | "trauma" | "fracture";
  title: string;
  /** Spoken intake report, one entry per sentence. */
  report: string[];
  /** Spoken treatment entries for step 2. */
  treatments: string[];
  needs: Capability[];
  /** What extraction should find; the parser tests will check against this. */
  expected: {
    age: number;
    sex: "M" | "F";
    systolic: number;
    diastolic: number;
    heartRate: number;
    respiratoryRate: number;
    spo2: number;
    allergy: string | null;
  };
};

// Invented reports for "Try a sample run".
export const SAMPLE_REPORTS: SampleReport[] = [
  {
    id: "stemi",
    title: "Chest pain (STEMI)",
    report: [
      "Sixty-seven year old male, crushing substernal chest pain since about one a.m., radiating to the left arm, diaphoretic.",
      "Pressure is one forty-two over eighty-eight, heart rate ninety-two, respirations twenty, sat eighty-nine on room air.",
      "He's allergic to penicillin, hives.",
      "History of hypertension and type two diabetes, takes metformin.",
      "Twelve-lead shows ST elevation in two, three and a V F.",
    ],
    treatments: [
      "Gave aspirin three twenty-four milligrams by mouth at two fourteen, no change in pain.",
      "Oxygen four liters by nasal cannula at two twenty-two, sat up to ninety-five.",
    ],
    needs: ["cardiac-interventional"],
    expected: { age: 67, sex: "M", systolic: 142, diastolic: 88, heartRate: 92, respiratoryRate: 20, spo2: 89, allergy: "Penicillin" },
  },
  {
    id: "stroke",
    title: "Stroke symptoms",
    report: [
      "Seventy-four year old female, sudden right-sided weakness, facial droop and slurred speech.",
      "Last known well at nine ten a.m., per her husband.",
      "Pressure is one seventy-eight over ninety-eight, heart rate eighty-eight, respirations eighteen, sat ninety-six on room air.",
      "Glucose one eighteen.",
      "History of atrial fibrillation, takes lisinopril. No known allergies.",
      "She can't lift the right arm and is looking to the left, concerned for a large vessel occlusion.",
    ],
    treatments: ["Started an eighteen gauge IV in the left A C at nine forty-one, saline lock."],
    needs: ["stroke-thrombectomy"],
    expected: { age: 74, sex: "F", systolic: 178, diastolic: 98, heartRate: 88, respiratoryRate: 18, spo2: 96, allergy: null },
  },
  {
    id: "trauma",
    title: "Highway collision (major trauma)",
    report: [
      "Thirty-one year old male, driver in a high-speed collision, belted, airbags deployed.",
      "Pelvic and abdominal pain, pale, confused, GCS thirteen.",
      "Pressure is eighty-eight over fifty-four, heart rate one twenty-four, respirations twenty-six, sat ninety-three on room air.",
      "No medical history, no medications, no known allergies.",
      "Pelvis is unstable.",
    ],
    treatments: [
      "Pelvic binder applied at sixteen oh five, pain reduced.",
      "Oxygen fifteen liters by non-rebreather at sixteen oh six, sat up to ninety-seven.",
    ],
    needs: ["trauma-1"],
    expected: { age: 31, sex: "M", systolic: 88, diastolic: 54, heartRate: 124, respiratoryRate: 26, spo2: 93, allergy: null },
  },
  {
    id: "fracture",
    title: "Fall with a leg fracture",
    report: [
      "Forty-two year old female, slipped on ice, pain and deformity in the lower left leg.",
      "Open fracture with minor bleeding, controlled. Pulses present in the foot. Did not hit her head.",
      "Pressure is one thirty-six over eighty-two, heart rate one oh four, respirations eighteen, sat ninety-eight on room air.",
      "Allergic to sulfa, rash.",
      "History of hypothyroidism, takes levothyroxine.",
    ],
    treatments: [
      "Splinted the left leg at fourteen twenty, pulses intact after.",
      "Gave fentanyl fifty micrograms IV at fourteen twenty-four, pain eight down to four.",
    ],
    needs: ["orthopedics"],
    expected: { age: 42, sex: "F", systolic: 136, diastolic: 82, heartRate: 104, respiratoryRate: 18, spo2: 98, allergy: "Sulfa" },
  },
];
