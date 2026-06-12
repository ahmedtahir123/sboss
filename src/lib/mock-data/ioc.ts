// Mock IOC Dashboard Data

export interface IOCMetric {
  label: string;
  value: string | number;
  change: number;
  status: 'up' | 'down' | 'stable';
}

export type FunnelStageId =
  | 'registered'
  | 'submitted'
  | 'live'
  | 'queries'
  | 'interest'
  | 'accepted';

export interface FunnelStage {
  id: FunnelStageId;
  label: string;
  value: number;
  note: string;
}

export interface FunnelStageRecord {
  id: string;
  applicant: string;
  type: 'Startup' | 'Pitch' | 'Investor';
  status: string;
}

export interface FunnelSummaryCard {
  label: string;
  value: string;
  delta: string;
  deltaTone?: 'up' | 'down';
  accent?: boolean;
}

export interface ConversionFunnel {
  summary: FunnelSummaryCard[];
  stages: FunnelStage[];
  // records: Record<FunnelStageId, FunnelStageRecord[]>;
}

export interface SectorEngagementRow {
  sector: string;
  pitches: number;
  views: number;
  queries: number;
  accepted: number;
  conv: string;
}

export interface MarketTrendPoint {
  month: string;
  startups: number;
  investors: number;
}

export interface AdminOperation {
  id: string;
  type: string;
  status: 'pending' | 'approved' | 'rejected';
  date: string;
  operator: string;
}

export interface SectorHeatmapEntry {
  name: string;
  size: number;
  fill: string;
  [key: string]: string | number;
}

export interface SectorMatchmakingRow {
  category: string;
  eoi: number;
  qa: number;
  trend: string;
}

export interface SectorActivity {
  heatmap: SectorHeatmapEntry[];
  matchmaking: SectorMatchmakingRow[];
}

export const iocOversightMetrics: IOCMetric[] = [
  {
    label: 'Live Pitches',
    value: '2,341',
    change: 15.3,
    status: 'up',
  },
  {
    label: 'Registered Startups',
    value: '856',
    change: 22.1,
    status: 'up',
  },
  {
    label: 'Registered Investors',
    value: '342',
    change: 8.7,
    status: 'up',
  },
  {
    label: 'Interests Accepted',
    value: '45',
    change: -5.2,
    status: 'down',
  },
];

export const conversionFunnelData: ConversionFunnel = {
  summary: [
    { label: 'Registered → Accepted', value: '15.1%', delta: 'Industry avg: 8%', accent: true },
    { label: 'Unanswered Queries', value: '14', delta: '↑ 4 this week', deltaTone: 'down' },
    { label: 'Stale Live Pitches >14d', value: '9', delta: 'Needs follow-up', deltaTone: 'down' },
  ],
  stages: [
    { id: 'registered', label: 'Startup Registered', value: 312, note: 'Founder accounts created' },
    { id: 'submitted', label: 'Submitted for Review', value: 221, note: 'status = Submitted' },
    { id: 'live', label: 'Live on Pitch Board', value: 184, note: 'status = Live' },
    { id: 'queries', label: 'Queries Raised', value: 132, note: 'Investor queries against live pitches' },
    { id: 'interest', label: 'Interest Registered', value: 96, note: 'Investor expressed interest' },
    { id: 'accepted', label: 'Interest Accepted', value: 47, note: 'Founder accepted intro' },
  ],
};

export const marketplaceTrendsMockData: MarketTrendPoint[] = [
  { month: "Nov", startups: 142, investors: 38 },
  { month: "Dec", startups: 168, investors: 47 },
  { month: "Jan", startups: 201, investors: 56 },
  { month: "Feb", startups: 238, investors: 64 },
  { month: "Mar", startups: 275, investors: 78 },
  { month: "Apr", startups: 298, investors: 88 },
  { month: "May", startups: 312, investors: 96 },
];

export const sectorEngagementMockData: SectorEngagementRow[] = [
  { sector: 'FinTech', pitches: 38, views: 12420, queries: 218, accepted: 14, conv: '36.8%' },
  { sector: 'AgriTech', pitches: 32, views: 9810, queries: 174, accepted: 9, conv: '28.1%' },
  { sector: 'HealthTech', pitches: 24, views: 8640, queries: 142, accepted: 7, conv: '29.2%' },
  { sector: 'EdTech', pitches: 22, views: 6210, queries: 108, accepted: 5, conv: '22.7%' },
  { sector: 'CleanTech', pitches: 20, views: 5840, queries: 96, accepted: 4, conv: '20.0%' },
  { sector: 'E-Commerce', pitches: 18, views: 5210, queries: 81, accepted: 4, conv: '22.2%' },
  { sector: 'Logistics', pitches: 14, views: 3920, queries: 62, accepted: 2, conv: '14.3%' },
  { sector: 'Technology', pitches: 12, views: 3140, queries: 48, accepted: 2, conv: '16.7%' },
];

export const adminOperationsMockData: AdminOperation[] = [
  {
    id: 'op-001',
    type: 'Lead Qualification',
    status: 'approved',
    date: '2024-05-16T10:30:00Z',
    operator: 'Admin User 1',
  },
  {
    id: 'op-002',
    type: 'Opportunity Creation',
    status: 'approved',
    date: '2024-05-16T09:15:00Z',
    operator: 'Admin User 2',
  },
  {
    id: 'op-003',
    type: 'Deal Closure',
    status: 'pending',
    date: '2024-05-16T14:45:00Z',
    operator: 'Admin User 1',
  },
  {
    id: 'op-004',
    type: 'Lead Rejection',
    status: 'approved',
    date: '2024-05-15T16:20:00Z',
    operator: 'Admin User 3',
  },
  {
    id: 'op-005',
    type: 'Data Correction',
    status: 'approved',
    date: '2024-05-15T13:00:00Z',
    operator: 'Admin User 2',
  },
];

export const sectorActivityMockData: SectorActivity = {
  heatmap: [
    { name: 'FinTech', size: 38, fill: 'hsl(var(--chart-1))' },
    { name: 'AgriTech', size: 32, fill: 'hsl(var(--chart-6))' },
    { name: 'HealthTech', size: 24, fill: 'hsl(var(--chart-3))' },
    { name: 'EdTech', size: 22, fill: 'hsl(var(--chart-2))' },
    { name: 'CleanTech', size: 20, fill: 'hsl(var(--chart-4))' },
    { name: 'E-Commerce', size: 18, fill: 'hsl(var(--chart-5))' },
    { name: 'Logistics', size: 14, fill: 'hsl(var(--chart-1))' },
    { name: 'Technology', size: 12, fill: 'hsl(var(--chart-6))' },
  ],
  matchmaking: [
    { category: 'AgriTech', eoi: 92, qa: 85, trend: '+12%' },
    { category: 'FinTech', eoi: 88, qa: 72, trend: '+18%' },
    { category: 'EdTech', eoi: 42, qa: 38, trend: '+6%' },
    { category: 'HealthTech', eoi: 55, qa: 60, trend: '+9%' },
    { category: 'Clean Energy', eoi: 68, qa: 45, trend: '+15%' },
    { category: 'E-Commerce', eoi: 50, qa: 55, trend: '+8%' },
  ],
};
