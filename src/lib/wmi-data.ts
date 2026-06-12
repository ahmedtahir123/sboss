// Aligned with Sindh Connect platform data model
export type AssetStatus = "Available" | "Under Review" | "EOI Open" | "Adopted" | "Operational";
export type AssetCategory = "Energy" | "Tourism" | "Commerce" | "Agriculture" | "Technology" | "Industrial" | "Infrastructure";
export type Authority =
  | "Karachi Metropolitan Corp."
  | "Board of Revenue, Sindh"
  | "Industries & Commerce Dept."
  | "Parks & Horticulture Authority"
  | "Local Government Dept.";

export type PPPModel =
  | "Build-Operate-Transfer (BOT)"
  | "Rehabilitate-Operate-Transfer (ROT)"
  | "Lease Agreement"
  | "Management Contract"
  | "Revenue Sharing";

export interface Asset {
  id: string;
  name: string;
  type: string;
  category: AssetCategory;
  district: string;
  city: string;
  authority: Authority;
  status: AssetStatus;
  pppModel: PPPModel;
  utilization: string;
  area: string;
  potentialPKR: number;
  curatorId: string;
  lat: number;
  lng: number;
}

export const districts = [
  "Karachi South", "Karachi East", "Karachi West", "Karachi Central",
  "Malir", "Korangi", "Keamari",
];

export const authorities: Authority[] = [
  "Karachi Metropolitan Corp.",
  "Board of Revenue, Sindh",
  "Industries & Commerce Dept.",
  "Parks & Horticulture Authority",
  "Local Government Dept.",
];

export const statuses: AssetStatus[] = [
  "Available", "Under Review", "EOI Open", "Adopted", "Operational",
];

export const categories: AssetCategory[] = ["Energy", "Tourism", "Commerce", "Agriculture", "Technology", "Industrial", "Infrastructure"];

export const assets: Asset[] = [
  { id: "WMI-KHI-001", name: "Benazir Bhutto Park", category: "Tourism", type: "Eco-Park / Recreation", district: "Karachi South", city: "Karachi", authority: "Parks & Horticulture Authority", status: "Available", pppModel: "Build-Operate-Transfer (BOT)", utilization: "Underutilized Green Space", area: "18 Acres", potentialPKR: 1800, curatorId: "gov-1", lat: 24.8138, lng: 67.0300 },
  { id: "WMI-KHI-002", name: "Old SITE Municipal Facility", category: "Industrial", type: "Tech Hub / Co-Working", district: "Karachi West", city: "Karachi", authority: "Industries & Commerce Dept.", status: "Available", pppModel: "Rehabilitate-Operate-Transfer (ROT)", utilization: "Vacant Heritage Building", area: "12,000 Sq Ft", potentialPKR: 1450, curatorId: "gov-3", lat: 24.8750, lng: 67.0100 },
  { id: "WMI-KHI-003", name: "Korangi Industrial Plot 45-B", category: "Industrial", type: "Light Manufacturing / Logistics", district: "Korangi", city: "Karachi", authority: "Industries & Commerce Dept.", status: "EOI Open", pppModel: "Lease Agreement", utilization: "Vacant Industrial Plot", area: "7 Acres", potentialPKR: 2100, curatorId: "gov-3", lat: 24.8300, lng: 67.1300 },
  { id: "WMI-KHI-004", name: "Saddar Colonial Library", category: "Technology", type: "Cultural Center / Boutique Hotel", district: "Karachi South", city: "Karachi", authority: "Local Government Dept.", status: "Under Review", pppModel: "Rehabilitate-Operate-Transfer (ROT)", utilization: "Heritage – Partially Vacant", area: "8,000 Sq Ft", potentialPKR: 980, curatorId: "gov-1", lat: 24.8607, lng: 67.0100 },
  { id: "WMI-KHI-005", name: "Malir Riverfront Plot", category: "Infrastructure", type: "Eco-Tourism / Riverside Park", district: "Malir", city: "Karachi", authority: "Board of Revenue, Sindh", status: "Available", pppModel: "Build-Operate-Transfer (BOT)", utilization: "Vacant Land", area: "25 Acres", potentialPKR: 3400, curatorId: "gov-1", lat: 24.8900, lng: 67.1800 },
  { id: "WMI-KHI-006", name: "Nazimabad Sports Ground", category: "Infrastructure", type: "Multi-Sport Complex", district: "Karachi Central", city: "Karachi", authority: "Karachi Metropolitan Corp.", status: "EOI Open", pppModel: "Build-Operate-Transfer (BOT)", utilization: "Deteriorated Sports Facility", area: "10 Acres", potentialPKR: 1600, curatorId: "gov-2", lat: 24.9150, lng: 67.0350 },
  { id: "WMI-KHI-007", name: "SITE Sector 16 Warehouse", category: "Energy", type: "Cold Storage / Distribution", district: "Karachi West", city: "Karachi", authority: "Industries & Commerce Dept.", status: "Adopted", pppModel: "Lease Agreement", utilization: "Active PPP", area: "15,000 Sq Ft", potentialPKR: 2700, curatorId: "gov-3", lat: 24.8800, lng: 66.9900 },
  { id: "WMI-KHI-008", name: "Gulshan Sector 4 Clinic", category: "Agriculture", type: "Diagnostic Center / Pharmacy", district: "Karachi East", city: "Karachi", authority: "Local Government Dept.", status: "Adopted", pppModel: "Management Contract", utilization: "Active Operator", area: "5,000 Sq Ft", potentialPKR: 720, curatorId: "gov-1", lat: 24.9200, lng: 67.0900 },
  { id: "WMI-KHI-009", name: "Lyari Community Center", category: "Tourism", type: "Vocational / Youth Hub", district: "Karachi South", city: "Karachi", authority: "Local Government Dept.", status: "Under Review", pppModel: "Management Contract", utilization: "Underutilized", area: "6,000 Sq Ft", potentialPKR: 540, curatorId: "gov-2", lat: 24.8500, lng: 66.9800 },
  { id: "WMI-KHI-010", name: "Keamari Port Warehouse", category: "Tourism", type: "Cold Chain / Marine Storage", district: "Keamari", city: "Karachi", authority: "Karachi Metropolitan Corp.", status: "EOI Open", pppModel: "Lease Agreement", utilization: "Idle Storage", area: "30,000 Sq Ft", potentialPKR: 4100, curatorId: "gov-2", lat: 24.8400, lng: 66.9500 },
  { id: "WMI-KHI-011", name: "Landhi Industrial Plot", category: "Industrial", type: "Food Processing / Packaging", district: "Korangi", city: "Karachi", authority: "Industries & Commerce Dept.", status: "Available", pppModel: "Lease Agreement", utilization: "Vacant Land", area: "4 Acres", potentialPKR: 1180, curatorId: "gov-3", lat: 24.8500, lng: 67.1600 },
  { id: "WMI-KHI-012", name: "Tariq Road Parking Plaza", category: "Infrastructure", type: "Smart Parking + Retail", district: "Karachi East", city: "Karachi", authority: "Karachi Metropolitan Corp.", status: "Available", pppModel: "Revenue Sharing", utilization: "Underutilized Parking", area: "45,000 Sq Ft", potentialPKR: 1340, curatorId: "gov-2", lat: 24.8700, lng: 67.0600 },
];

export const platformUsers = {
  superAdmins: 1,
  curators: 3,
  investors: 47,
};

export const eois = [
  { id: "EOI-2026-0142", investor: "Green Ventures Capital", asset: "WMI-KHI-005", submitted: "2026-03-12", status: "Under Evaluation", value: 1800 },
  { id: "EOI-2026-0156", investor: "Ali Industrial Group", asset: "WMI-KHI-003", submitted: "2026-03-18", status: "Shortlisted", value: 2100 },
  { id: "EOI-2026-0163", investor: "China-Pak Investment Corp", asset: "WMI-KHI-010", submitted: "2026-03-22", status: "Awaiting Documents", value: 3900 },
  { id: "EOI-2026-0171", investor: "Habib Construction Pvt Ltd", asset: "WMI-KHI-007", submitted: "2026-04-02", status: "Awarded", value: 2700 },
  { id: "EOI-2026-0188", investor: "Engro Infrastructure", asset: "WMI-KHI-006", submitted: "2026-04-09", status: "Under Evaluation", value: 1500 },
];

export const queriesMockData = [
  { id: "QRY-2025-0044", topic: "Site visit request — WMI-KHI-001", status: "Resolved", date: "2025-04-15" },
  { id: "QRY-2025-0051", topic: "Title clearance documentation", status: "In Progress", date: "2025-04-20" },
  { id: "QRY-2025-0058", topic: "Financial bid format clarification", status: "Pending", date: "2025-04-26" },
];

export const pipeline = [
  { stage: "Available (Listed)", count: assets.filter((a) => a.status === "Available").length },
  { stage: "Under Review", count: assets.filter((a) => a.status === "Under Review").length },
  { stage: "EOI Open", count: assets.filter((a) => a.status === "EOI Open").length },
  { stage: "Adopted", count: assets.filter((a) => a.status === "Adopted").length },
  { stage: "Operational", count: assets.filter((a) => a.status === "Operational").length },
];

// Pin colors as plain hex (used inside SVG / style)
export const statusPinHex: Record<AssetStatus, string> = {
  "Available": "#3b82f6",
  "Under Review": "#f59e0b",
  "EOI Open": "#10b981",
  "Adopted": "#22c55e",
  "Operational": "#c49a45",
};

export const statusColor: Record<AssetStatus, string> = {
  "Available": "bg-info/10 text-info border-info/30",
  "Under Review": "bg-warning/10 text-warning border-warning/30",
  "EOI Open": "bg-primary/10 text-primary border-primary/30",
  "Adopted": "bg-success/10 text-success border-success/30",
  "Operational": "bg-navy/10 text-navy border-navy/30",
};

