import type { Hospital } from "@/lib/types";

// Fictional hospitals placed at real Maryland coordinates. Designations, ED load
// and inbound ambulances are invented. The first five are Medic 14's local area.
export const HOSPITALS: Hospital[] = [
  {
    id: "harbor-ridge", name: "Harbor Ridge Medical Center", shortName: "Harbor Ridge",
    city: "Baltimore", lat: 39.348, lng: -76.635,
    capabilities: ["cardiac-interventional", "stroke-thrombectomy", "trauma-2", "pediatrics", "orthopedics", "neurosurgery"],
    edOccupancyPct: 64, ambulancesInbound: 1,
  },
  {
    id: "st-brendan", name: "St. Brendan Hospital", shortName: "St. Brendan",
    city: "Towson", lat: 39.4015, lng: -76.6019,
    capabilities: ["cardiac-interventional", "stroke-primary", "orthopedics", "labor-delivery", "psychiatry"],
    edOccupancyPct: 96, ambulancesInbound: 3,
  },
  {
    id: "bayside", name: "Bayside University Hospital", shortName: "Bayside University",
    city: "Baltimore", lat: 39.29, lng: -76.59,
    capabilities: ["cardiac-interventional", "cardiac-surgery", "stroke-comprehensive", "trauma-1", "burn", "pediatrics", "perinatal", "labor-delivery", "orthopedics", "neurosurgery", "psychiatry"],
    edOccupancyPct: 58, ambulancesInbound: 0,
  },
  {
    id: "patapsco-ridge", name: "Patapsco Ridge Hospital", shortName: "Patapsco Ridge",
    city: "Columbia", lat: 39.2037, lng: -76.861,
    capabilities: ["cardiac-interventional", "stroke-primary", "orthopedics", "labor-delivery", "psychiatry"],
    edOccupancyPct: 83, ambulancesInbound: 2,
  },
  {
    id: "larkfield", name: "Larkfield Community Hospital", shortName: "Larkfield",
    city: "Owings Mills", lat: 39.4196, lng: -76.7803,
    capabilities: ["stroke-primary", "orthopedics"],
    edOccupancyPct: 108, ambulancesInbound: 4,
  },
  {
    id: "severn-point", name: "Severn Point Medical Center", shortName: "Severn Point",
    city: "Annapolis", lat: 38.9784, lng: -76.4922,
    capabilities: ["cardiac-interventional", "cardiac-surgery", "stroke-primary", "perinatal", "labor-delivery", "orthopedics"],
    edOccupancyPct: 77, ambulancesInbound: 1,
  },
  {
    id: "deer-creek", name: "Deer Creek Medical Center", shortName: "Deer Creek",
    city: "Bel Air", lat: 39.5359, lng: -76.3483,
    capabilities: ["cardiac-interventional", "stroke-primary", "orthopedics", "labor-delivery", "psychiatry"],
    edOccupancyPct: 71, ambulancesInbound: 1,
  },
  {
    id: "catoctin", name: "Catoctin Valley Hospital", shortName: "Catoctin Valley",
    city: "Frederick", lat: 39.4143, lng: -77.4105,
    capabilities: ["cardiac-interventional", "stroke-primary", "orthopedics", "labor-delivery", "psychiatry"],
    edOccupancyPct: 89, ambulancesInbound: 2,
  },
  {
    id: "antietam-gap", name: "Antietam Gap Medical Center", shortName: "Antietam Gap",
    city: "Hagerstown", lat: 39.6418, lng: -77.72,
    capabilities: ["cardiac-interventional", "stroke-primary", "trauma-3", "orthopedics", "labor-delivery"],
    edOccupancyPct: 68, ambulancesInbound: 0,
  },
  {
    id: "rock-run", name: "Rock Run Medical Center", shortName: "Rock Run",
    city: "Bethesda", lat: 38.9847, lng: -77.0947,
    capabilities: ["cardiac-interventional", "cardiac-surgery", "stroke-thrombectomy", "trauma-2", "orthopedics", "neurosurgery"],
    edOccupancyPct: 79, ambulancesInbound: 2,
  },
  {
    id: "sligo-park", name: "Sligo Park Hospital", shortName: "Sligo Park",
    city: "Silver Spring", lat: 38.9907, lng: -77.0261,
    capabilities: ["stroke-primary", "pediatrics", "perinatal", "labor-delivery", "psychiatry"],
    edOccupancyPct: 102, ambulancesInbound: 3,
  },
  {
    id: "zekiah", name: "Zekiah Regional Hospital", shortName: "Zekiah Regional",
    city: "Waldorf", lat: 38.6246, lng: -76.9391,
    capabilities: ["stroke-primary", "orthopedics", "labor-delivery"],
    edOccupancyPct: 74, ambulancesInbound: 1,
  },
  {
    id: "tred-avon", name: "Tred Avon Hospital", shortName: "Tred Avon",
    city: "Easton", lat: 38.7743, lng: -76.0763,
    capabilities: ["stroke-primary", "orthopedics", "labor-delivery"],
    edOccupancyPct: 52, ambulancesInbound: 0,
  },
  {
    id: "wicomico-shore", name: "Wicomico Shore Medical Center", shortName: "Wicomico Shore",
    city: "Salisbury", lat: 38.3607, lng: -75.5994,
    capabilities: ["cardiac-interventional", "cardiac-surgery", "stroke-primary", "trauma-3", "pediatrics", "orthopedics", "labor-delivery", "psychiatry"],
    edOccupancyPct: 81, ambulancesInbound: 1,
  },
  {
    id: "wills-mountain", name: "Wills Mountain Medical Center", shortName: "Wills Mountain",
    city: "Cumberland", lat: 39.6529, lng: -78.7625,
    capabilities: ["cardiac-interventional", "stroke-primary", "trauma-3", "orthopedics", "labor-delivery"],
    edOccupancyPct: 61, ambulancesInbound: 0,
  },
];

export const LOCAL_HOSPITALS = HOSPITALS.slice(0, 5);
