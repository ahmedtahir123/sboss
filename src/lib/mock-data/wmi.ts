// Mock WMI Dashboard Data

export interface WMIAsset {
  id: string;
  name: string;
  category: string;
  value: number;
  authority: string;
  status: "Available" | "Under Review" | "EOI Open" | "Adopted" | "Operational";
  progress: number;
  district: string;
  lat: number;
  lng: number;
  lastUpdated: string;
}

export interface WMISummary {
  totalAssets: number;
  activeInvestments: number;
  completedProjects: number;
  totalValue: number;
  avgCompletion: number;
}

export interface ClickOpsData {
  date: string;
  clicks: number;
  uniqueUsers: number;
  avgClickDepth: number;
  conversionRate: number;
}

export const wmiSummaryMockData: WMISummary = {
  totalAssets: 234,
  activeInvestments: 45,
  completedProjects: 78,
  totalValue: 2450000000, // 2.45 billion
  avgCompletion: 73,
};


export const wmiAssetsMockData: WMIAsset[] = [
  {
    id: 'asset-001',
    name: 'Knowledge Park Development',
    authority: 'Parks & Horticulture Authority',
    category: 'Technology',
    value: 150000000,
    status: 'EOI Open',
    progress: 65,
    district: 'Karachi',
    lat: 24.8607,
    lng: 67.0011,
    lastUpdated: '2024-05-15T14:30:00Z',
  },
  {
    id: 'asset-002',
    name: 'Special Economic Zone',
    authority: 'Industries & Commerce Dept.',
    category: 'Industrial',
    value: 250000000,
    status: 'Under Review',
    progress: 45,
    district: 'Hyderabad',
    lat: 24.8607,
    lng: 67.0011,
    lastUpdated: '2024-05-14T10:15:00Z',
  },
  {
    id: 'asset-003',
    name: 'Logistics Hub',
    authority: 'Board of Revenue, Sindh',
    category: 'Infrastructure',
    value: 120000000,
    status: 'Available',
    progress: 25,
    district: 'Port Qasim',
    lat: 24.8607,
    lng: 67.0011,
    lastUpdated: '2024-05-10T09:00:00Z',
  },
  {
    id: 'asset-004',
    name: 'IT Services Center',
    authority: 'Local Government Dept.',
    category: 'Technology',
    value: 80000000,
    status: 'EOI Open',
    progress: 80,
    district: 'Karachi',
    lat: 24.8607,
    lng: 67.0011,
    lastUpdated: '2024-05-16T11:45:00Z',
  },
  {
    id: 'asset-005',
    name: 'Manufacturing Complex',
    authority: 'Industries & Commerce Dept.',
    category: 'Industrial',
    value: 200000000,
    status: 'Adopted',
    progress: 100,
    district: 'Larkana',
    lat: 24.8607,
    lng: 67.0011,
    lastUpdated: '2024-04-20T15:30:00Z',
  },
  {
    id: 'asset-006',
    name: 'Research & Development Hub',
    authority: 'Board of Revenue, Sindh',
    category: 'Technology',
    value: 95000000,
    status: 'EOI Open',
    progress: 55,
    district: 'Karachi',
    lat: 24.8607,
    lng: 67.0011,
    lastUpdated: '2024-05-16T13:20:00Z',
  },
  {
    id: 'asset-007',
    name: 'Agricultural Processing Unit',
    authority: 'Local Government Dept.',
    category: 'Agriculture',
    value: 75000000,
    status: 'Available',
    progress: 15,
    district: 'Nawabshah',
    lat: 24.8607,
    lng: 67.0011,
    lastUpdated: '2024-05-12T08:45:00Z',
  },
  {
    id: 'asset-008',
    name: 'Export Trade Center',
    authority: 'Karachi Metropolitan Corp.',
    category: 'Commerce',
    value: 110000000,
    status: 'EOI Open',
    progress: 70,
    district: 'Karachi',
    lat: 24.8607,
    lng: 67.0011,
    lastUpdated: '2024-05-15T16:00:00Z',
  },
  {
    id: 'asset-009',
    authority: 'Parks & Horticulture Authority',
    name: 'Tourism Development Zone',
    category: 'Tourism',
    value: 130000000,
    status: 'Adopted',
    progress: 100,
    district: 'Thatta',
    lat: 24.8607,
    lng: 67.0011,

    lastUpdated: '2024-03-15T12:30:00Z',
  },
  {
    id: 'asset-010',
    name: 'Energy Generation Facility',
    authority: 'Board of Revenue, Sindh',
    category: 'Energy',
    value: 300000000,
    status: 'Available',
    progress: 35,
    district: 'Sukkur',
    lat: 24.8607,
    lng: 67.0011,
    lastUpdated: '2024-05-08T10:20:00Z',
  },
];

export const clickOpsMockData: ClickOpsData[] = [
  { date: 'Jan 1', clicks: 1200, uniqueUsers: 340, avgClickDepth: 4.2, conversionRate: 3.5 },
  { date: 'Jan 2', clicks: 1890, uniqueUsers: 410, avgClickDepth: 4.5, conversionRate: 3.8 },
  { date: 'Jan 3', clicks: 1500, uniqueUsers: 380, avgClickDepth: 3.8, conversionRate: 3.2 },
  { date: 'Jan 4', clicks: 2200, uniqueUsers: 520, avgClickDepth: 4.9, conversionRate: 4.1 },
  { date: 'Jan 5', clicks: 2290, uniqueUsers: 580, avgClickDepth: 5.1, conversionRate: 4.3 },
  { date: 'Jan 6', clicks: 2000, uniqueUsers: 490, avgClickDepth: 4.7, conversionRate: 3.9 },
  { date: 'Jan 7', clicks: 2181, uniqueUsers: 520, avgClickDepth: 5.0, conversionRate: 4.2 },
  { date: 'Jan 8', clicks: 2500, uniqueUsers: 600, avgClickDepth: 5.3, conversionRate: 4.5 },
];
