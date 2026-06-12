// Mock Operations Dashboard Data

export interface KPI {
  label: string;
  subtext: string;
  value: string | number;
  change: number;
  changeType: 'positive' | 'negative' | 'neutral';
}

export interface TrafficDataPoint {
  date: string;
  visitors: number;
  sessions: number;
  engagements: number;
}

export interface UserDemographic {
  category: string;
  value: number;
  percentage: number;
}

export interface InteractionTrendPoint {
  week: string;
  [category: string]: string | number;
}

export interface GeographicData {
  district: string;
  visitors: number;
  engagement: number;
  percentage: number;
}

const interactionCategories = [
  { key: "Trade License", seed: 230 },
  { key: "Construction Permit", seed: 160 },
  { key: "Health & Sanitation", seed: 70 },
  { key: "Industrial License", seed: 60 },
  { key: "Signage / Outdoor Ad", seed: 40 },
  { key: "Food & Hospitality", seed: 150 },
] as const;

export const interactionTrendsMockData: InteractionTrendPoint[] = Array.from({ length: 12 }, (_, i) => {
  const row: InteractionTrendPoint = {
    week: `W${i + 1}`,
    "Trade License": 0,
    "Construction Permit": 0,
    "Health & Sanitation": 0,
    "Industrial License": 0,
    "Signage / Outdoor Ad": 0,
    "Food & Hospitality": 0,
  } as InteractionTrendPoint;

  interactionCategories.forEach((category) => {
    const base = category.seed;
    const drift = Math.sin(i / 2 + base) * (base * 0.12) + i * (base * 0.015);
    row[category.key] = Math.max(0, Math.round(base + drift));
  });

  return row;
});

export const operationsKPIsMockData: KPI[] = [
  {
    label: 'Total Traffic',
    subtext: 'Visitors · last 30 days',
    value: '45,231',
    change: 12.5,
    changeType: 'positive',
  },
  {
    label: 'Total Interaction',
    subtext: 'Engagement events · 30D',
    value: '8,942',
    change: 8.2,
    changeType: 'positive',
  },
  {
    label: 'PDF Downloads',
    subtext: 'Report exports · 30D',
    value: '4m 32s',
    change: -2.1,
    changeType: 'negative',
  },
  // {
  //   label: 'Report Exports',
  //   value: '1,245',
  //   change: 23.8,
  //   changeType: 'positive',
  // },
];

export const trafficDetailMockData: TrafficDataPoint[] = [
  { date: 'Jan 1', visitors: 2400, sessions: 1200, engagements: 950 },
  { date: 'Jan 2', visitors: 2210, sessions: 1290, engagements: 1050 },
  { date: 'Jan 3', visitors: 2290, sessions: 1000, engagements: 820 },
  { date: 'Jan 4', visitors: 2000, sessions: 1108, engagements: 900 },
  { date: 'Jan 5', visitors: 2181, sessions: 1100, engagements: 1100 },
  { date: 'Jan 6', visitors: 2500, sessions: 1200, engagements: 1250 },
  { date: 'Jan 7', visitors: 2100, sessions: 800, engagements: 750 },
  { date: 'Jan 8', visitors: 2200, sessions: 920, engagements: 850 },
  { date: 'Jan 9', visitors: 2300, sessions: 1100, engagements: 950 },
  { date: 'Jan 10', visitors: 2400, sessions: 1200, engagements: 1100 },
];

// export const userMixMockData: UserDemographic[] = [
//   { category: 'WMI Users', value: 3245, percentage: 36 },
//   { category: 'IOC Users', value: 2890, percentage: 32 },
//   { category: 'Operations Users', value: 1560, percentage: 17 },
//   { category: 'Public Users', value: 1247, percentage: 15 },
// ];


interface Group {
  title: string;
  rows: { label: string; pct: number }[];
}


export const userMixMockData: Group[] = [
  {
    title: "Email Domain",
    rows: [
      { label: "gov.pk", pct: 38 },
      { label: "gmail.com", pct: 31 },
      { label: "outlook.com", pct: 14 },
      { label: "Corporate", pct: 17 },
    ],
  },
  {
    title: "Gender",
    rows: [
      { label: "Male", pct: 64 },
      { label: "Female", pct: 33 },
      { label: "Undisclosed", pct: 3 },
    ],
  },
  {
    title: "Occupation",
    rows: [
      { label: "Govt. Analyst", pct: 28 },
      { label: "Investor", pct: 24 },
      { label: "Researcher", pct: 18 },
      { label: "Press / Media", pct: 12 },
      { label: "Student", pct: 10 },
      { label: "Other", pct: 8 },
    ],
  },
  {
    title: "Referral Source",
    rows: [
      { label: "Direct link", pct: 41 },
      { label: "LinkedIn", pct: 22 },
      { label: "Word of mouth", pct: 18 },
      { label: "News / Press", pct: 12 },
      { label: "Search", pct: 7 },
    ],
  },
];






// export const interactionTrendsMockData: InteractionTrendPoint[] = [
//   { date: 'Week 1', clicks: 4000, reports: 2400, downloads: 1200 },
//   { date: 'Week 2', clicks: 3000, reports: 1398, downloads: 1221 },
//   { date: 'Week 3', clicks: 2000, reports: 9800, downloads: 2290 },
//   { date: 'Week 4', clicks: 2780, reports: 3908, downloads: 2000 },
//   { date: 'Week 5', clicks: 1890, reports: 4800, downloads: 2181 },
//   { date: 'Week 6', clicks: 2390, reports: 3800, downloads: 2500 },
//   { date: 'Week 7', clicks: 3490, reports: 4300, downloads: 2100 },
// ];

export const geographiesMockData: GeographicData[] = [
  { district: 'Karachi', visitors: 15234, engagement: 8234, percentage: 34 },
  { district: 'Hyderabad', visitors: 8923, engagement: 4521, percentage: 20 },
  { district: 'Shaheed Benazirabad', visitors: 5234, engagement: 2891, percentage: 12 },
  { district: 'Larkana', visitors: 4123, engagement: 2145, percentage: 9 },
  { district: 'Nawabshah', visitors: 3456, engagement: 1823, percentage: 8 },
  { district: 'Others', visitors: 8261, engagement: 3625, percentage: 17 },
];
