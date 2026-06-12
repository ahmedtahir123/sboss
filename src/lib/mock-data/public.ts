// Mock Public Dashboard Data

import {
  buildLicenseMatrix,
  selectLicenseCounts,
  LICENSE_TYPES,
  TYPE_YOY,
  type LicenseType,
} from '../licenseData';

export interface PublicKPI {
  label: string;
  value: string | number;
  icon: string;
}

export interface CensusDataRecord {
  id: string;
  district: string;
  population: number;
  households: number;
  literacyRate: number;
  avgHouseholdSize: number;
}

export interface Establishment {
  id: string;
  name: string;
  category: string;
  district: string;
  registrationDate: string;
  status: string;
  employees?: number;
}

export interface LicenseData {
  category: string;
  count: number;
  percentage: number;
}

export interface TrendingSector {
  name: string;
  growth: number;
  establishments: number;
  trend: 'up' | 'down' | 'stable';
}

export const publicKPIsMockData: PublicKPI[] = [
  {
    label: 'Total Establishments',
    value: '12,817,508',
    icon: 'building',
  },
  {
    label: 'Registered Licenses',
    value: '12,817,508',
    icon: 'license',
  },
  {
    label: 'Employment Generated',
    value: '234,567',
    icon: 'users',
  },
  {
    label: 'Economic Activity',
    value: 'PKR 2.3T',
    icon: 'trending-up',
  },
];

export const censusMockData: CensusDataRecord[] = [
  {
    id: 'district-01',
    district: 'Karachi',
    population: 15000000,
    households: 2800000,
    literacyRate: 78.5,
    avgHouseholdSize: 5.2,
  },
  {
    id: 'district-02',
    district: 'Hyderabad',
    population: 2200000,
    households: 420000,
    literacyRate: 62.3,
    avgHouseholdSize: 5.4,
  },
  {
    id: 'district-03',
    district: 'Shaheed Benazirabad',
    population: 1950000,
    households: 380000,
    literacyRate: 58.1,
    avgHouseholdSize: 5.3,
  },
  {
    id: 'district-04',
    district: 'Thatta',
    population: 980000,
    households: 185000,
    literacyRate: 51.2,
    avgHouseholdSize: 5.5,
  },
  {
    id: 'district-05',
    district: 'Badin',
    population: 1450000,
    households: 275000,
    literacyRate: 48.9,
    avgHouseholdSize: 5.6,
  },
  {
    id: 'district-06',
    district: 'Larkana',
    population: 1560000,
    households: 295000,
    literacyRate: 52.7,
    avgHouseholdSize: 5.4,
  },
  {
    id: 'district-07',
    district: 'Nawabshah',
    population: 1680000,
    households: 320000,
    literacyRate: 55.8,
    avgHouseholdSize: 5.3,
  },
  {
    id: 'district-08',
    district: 'Sukkur',
    population: 1340000,
    households: 255000,
    literacyRate: 63.4,
    avgHouseholdSize: 5.2,
  },
];

export const establishmentsMockData: Establishment[] = [
  {
    id: 'est-001',
    name: 'Tech Innovation Labs',
    category: 'Technology',
    district: 'Karachi',
    registrationDate: '2023-03-15',
    status: 'Active',
    employees: 250,
  },
  {
    id: 'est-002',
    name: 'Sindh Trading Corporation',
    category: 'Commerce',
    district: 'Karachi',
    registrationDate: '2022-06-20',
    status: 'Active',
    employees: 150,
  },
  {
    id: 'est-003',
    name: 'Agricultural Processing Hub',
    category: 'Agriculture',
    district: 'Nawabshah',
    registrationDate: '2023-01-10',
    status: 'Active',
    employees: 180,
  },
  {
    id: 'est-004',
    name: 'Textile Manufacturing Unit',
    category: 'Manufacturing',
    district: 'Hyderabad',
    registrationDate: '2021-11-05',
    status: 'Active',
    employees: 320,
  },
  {
    id: 'est-005',
    name: 'Logistics & Supply Chain',
    category: 'Logistics',
    district: 'Karachi',
    registrationDate: '2023-02-28',
    status: 'Active',
    employees: 85,
  },
  {
    id: 'est-006',
    name: 'Healthcare Services Ltd',
    category: 'Healthcare',
    district: 'Karachi',
    registrationDate: '2022-08-12',
    status: 'Active',
    employees: 420,
  },
  {
    id: 'est-007',
    name: 'Education & Training Center',
    category: 'Education',
    district: 'Hyderabad',
    registrationDate: '2023-04-01',
    status: 'Active',
    employees: 95,
  },
  {
    id: 'est-008',
    name: 'Tourism Development Corp',
    category: 'Tourism',
    district: 'Thatta',
    registrationDate: '2023-05-15',
    status: 'Active',
    employees: 60,
  },
];

export const licenseCategoryMockData: LicenseData[] = [
  { category: 'Retail Trade', count: 18234, percentage: 23 },
  { category: 'Services', count: 15678, percentage: 20 },
  { category: 'Manufacturing', count: 12345, percentage: 16 },
  { category: 'Healthcare', count: 8956, percentage: 11 },
  { category: 'Education', count: 7234, percentage: 9 },
  { category: 'Technology', count: 6891, percentage: 9 },
  { category: 'Others', count: 8607, percentage: 12 },
];

export const trendingSectorsMockData: TrendingSector[] = [
  {
    name: 'Technology & IT',
    growth: 35.2,
    establishments: 5432,
    trend: 'up',
  },
  {
    name: 'Healthcare Services',
    growth: 28.5,
    establishments: 3421,
    trend: 'up',
  },
  {
    name: 'E-Commerce & Logistics',
    growth: 42.1,
    establishments: 2893,
    trend: 'up',
  },
  {
    name: 'Renewable Energy',
    growth: 31.7,
    establishments: 1256,
    trend: 'up',
  },
  {
    name: 'Digital Marketing',
    growth: 25.3,
    establishments: 2145,
    trend: 'up',
  },
  {
    name: 'Traditional Manufacturing',
    growth: -8.2,
    establishments: 4231,
    trend: 'down',
  },
];

export interface PublicDistrict {
  id: string;
  division: string;
  district: string;
  city: string;
  population: number;
  area_km2: number;
  yoy_growth: number;
}

export interface EstablishmentCount {
  district_id: string;
  category: string;
  count: number;
}

export const districtsMockData: PublicDistrict[] = [
  {
    id: 'e7e65d79-5173-4feb-b497-c61ff5e7b3f2',
    division: 'Karachi',
    district: 'Karachi East',
    city: 'Karachi',
    population: 3909000,
    area_km2: 139.0,
    yoy_growth: 4.2,
  },
  {
    id: 'de238530-3c1d-467f-bb4c-2fd4e870a5fb',
    division: 'Karachi',
    district: 'Karachi West',
    city: 'Karachi',
    population: 3914000,
    area_km2: 906.0,
    yoy_growth: 3.8,
  },
  {
    id: 'a44562bf-4f98-494b-88de-78ce7de4c881',
    division: 'Karachi',
    district: 'Karachi South',
    city: 'Karachi',
    population: 1769000,
    area_km2: 122.0,
    yoy_growth: 3.1,
  },
  {
    id: '43667505-b300-4929-80a2-97c5c23ba443',
    division: 'Karachi',
    district: 'Karachi Central',
    city: 'Karachi',
    population: 2972000,
    area_km2: 71.0,
    yoy_growth: 3.5,
  },
  {
    id: 'c2e5de33-29d9-4b59-a8e7-5e250a133903',
    division: 'Karachi',
    district: 'Korangi',
    city: 'Karachi',
    population: 2577000,
    area_km2: 116.0,
    yoy_growth: 4.0,
  },
  {
    id: '8159cb1d-2b1e-408a-b5fa-00ee0a3abfd4',
    division: 'Karachi',
    district: 'Malir',
    city: 'Karachi',
    population: 2419000,
    area_km2: 2160.0,
    yoy_growth: 5.2,
  },
  {
    id: 'eaf9e2fb-eedc-4f84-81c0-5a38a0fa84eb',
    division: 'Karachi',
    district: 'Kemari',
    city: 'Karachi',
    population: 1825000,
    area_km2: 478.0,
    yoy_growth: 4.6,
  },
  {
    id: '21ef2f5d-2fcc-4a13-acf7-d4152d64ee0d',
    division: 'Hyderabad',
    district: 'Hyderabad',
    city: 'Hyderabad',
    population: 2400000,
    area_km2: 993.0,
    yoy_growth: 2.8,
  },
  {
    id: '0de234e9-d3e8-4b9f-ae67-a0c68fce6cbc',
    division: 'Hyderabad',
    district: 'Jamshoro',
    city: 'Jamshoro',
    population: 1062000,
    area_km2: 11250.0,
    yoy_growth: 3.2,
  },
  {
    id: '3e1f213b-5b3a-49ee-a87b-5dd73b9698da',
    division: 'Hyderabad',
    district: 'Matiari',
    city: 'Matiari',
    population: 870000,
    area_km2: 1417.0,
    yoy_growth: 2.1,
  },
  {
    id: '978b570c-7072-4b2a-a016-80f16e2f6eee',
    division: 'Hyderabad',
    district: 'Tando Allahyar',
    city: 'Tando Allahyar',
    population: 880000,
    area_km2: 1554.0,
    yoy_growth: 2.4,
  },
  {
    id: '7f80aba4-390d-4d3e-833b-a090716414e2',
    division: 'Hyderabad',
    district: 'Tando Muhammad Khan',
    city: 'Tando Muhammad Khan',
    population: 678000,
    area_km2: 1813.0,
    yoy_growth: 1.9,
  },
  {
    id: '65561234-be37-4c87-9f43-05bbe7ccf6c1',
    division: 'Hyderabad',
    district: 'Badin',
    city: 'Badin',
    population: 1934000,
    area_km2: 6726.0,
    yoy_growth: 2.0,
  },
  {
    id: '34eac2fb-9e7b-4d68-a024-61962a8a3868',
    division: 'Hyderabad',
    district: 'Thatta',
    city: 'Thatta',
    population: 1041000,
    area_km2: 7333.0,
    yoy_growth: 1.7,
  },
  {
    id: 'de80f7ed-ce57-45e9-ae21-cd7f3537343e',
    division: 'Hyderabad',
    district: 'Sujawal',
    city: 'Sujawal',
    population: 879000,
    area_km2: 8669.0,
    yoy_growth: 1.6,
  },
  {
    id: '5f069472-fcd4-41b2-b8b3-25487fe2408d',
    division: 'Sukkur',
    district: 'Sukkur',
    city: 'Sukkur',
    population: 1488000,
    area_km2: 5165.0,
    yoy_growth: 2.6,
  },
  {
    id: '6c276cbe-6e83-41be-8e0a-09e2e61099d0',
    division: 'Sukkur',
    district: 'Khairpur',
    city: 'Khairpur',
    population: 2599000,
    area_km2: 15910.0,
    yoy_growth: 2.3,
  },
  {
    id: '1ce7d40b-d169-4d9b-b5c5-94e700858590',
    division: 'Sukkur',
    district: 'Ghotki',
    city: 'Ghotki',
    population: 1965000,
    area_km2: 6506.0,
    yoy_growth: 2.5,
  },
  {
    id: '80860949-4777-45bf-bef6-7c7d5fdbd6c9',
    division: 'Larkana',
    district: 'Larkana',
    city: 'Larkana',
    population: 1524000,
    area_km2: 1906.0,
    yoy_growth: 2.2,
  },
  {
    id: 'bb19fb88-e35c-4548-9633-ed91ad4806d8',
    division: 'Larkana',
    district: 'Shikarpur',
    city: 'Shikarpur',
    population: 1318000,
    area_km2: 2512.0,
    yoy_growth: 2.0,
  },
  {
    id: '64fd9bde-46d3-4de4-8975-e1f9c8a43a88',
    division: 'Larkana',
    district: 'Jacobabad',
    city: 'Jacobabad',
    population: 1097000,
    area_km2: 2698.0,
    yoy_growth: 1.8,
  },
  {
    id: '8745d901-95de-4fce-a05d-60ae6a75ed3d',
    division: 'Larkana',
    district: 'Kashmore',
    city: 'Kashmore',
    population: 1208000,
    area_km2: 2551.0,
    yoy_growth: 1.7,
  },
  {
    id: '550a887b-7ac8-45b7-9323-33b3cdc40e0f',
    division: 'Larkana',
    district: 'Kambar Shahdadkot',
    city: 'Kambar',
    population: 1539000,
    area_km2: 5475.0,
    yoy_growth: 2.1,
  },
  {
    id: '9fa3ae64-0f13-43e7-8e0c-6fd5debb906a',
    division: 'Mirpurkhas',
    district: 'Mirpurkhas',
    city: 'Mirpurkhas',
    population: 1505000,
    area_km2: 3319.0,
    yoy_growth: 2.4,
  },
  {
    id: '5ef906cd-a529-4491-9068-af797731b54d',
    division: 'Mirpurkhas',
    district: 'Umerkot',
    city: 'Umerkot',
    population: 1228000,
    area_km2: 5503.0,
    yoy_growth: 2.2,
  },
  {
    id: 'bdc9dee5-5f0d-404a-bf9b-bdd8de0125d4',
    division: 'Mirpurkhas',
    district: 'Tharparkar',
    city: 'Mithi',
    population: 1798000,
    area_km2: 19637.0,
    yoy_growth: 1.9,
  },
  {
    id: '569ef481-5ecf-432a-a881-865292a07dcc',
    division: 'Shaheed Benazirabad',
    district: 'Shaheed Benazirabad',
    city: 'Nawabshah',
    population: 1612000,
    area_km2: 4502.0,
    yoy_growth: 2.5,
  },
  {
    id: 'b7257f7f-a14d-4583-92c4-6c052d835893',
    division: 'Shaheed Benazirabad',
    district: 'Naushahro Feroze',
    city: 'Naushahro Feroze',
    population: 1612000,
    area_km2: 2945.0,
    yoy_growth: 2.3,
  },
  {
    id: 'e2c6cebb-81db-404a-ad44-9f65569e7726',
    division: 'Shaheed Benazirabad',
    district: 'Sanghar',
    city: 'Sanghar',
    population: 2057000,
    area_km2: 10728.0,
    yoy_growth: 2.4,
  },
];

export const establishmentCountsMockData: EstablishmentCount[] = [
  {
    district_id: 'e7e65d79-5173-4feb-b497-c61ff5e7b3f2',
    category: 'Home',
    count: 1026271,
  },
  {
    district_id: 'e7e65d79-5173-4feb-b497-c61ff5e7b3f2',
    category: 'Orphan/Old Home',
    count: 234,
  },
  {
    district_id: 'e7e65d79-5173-4feb-b497-c61ff5e7b3f2',
    category: 'Hostel',
    count: 2041,
  },
  {
    district_id: 'e7e65d79-5173-4feb-b497-c61ff5e7b3f2',
    category: 'Hospital',
    count: 1505,
  },
  {
    district_id: 'e7e65d79-5173-4feb-b497-c61ff5e7b3f2',
    category: 'School',
    count: 14652,
  },
  {
    district_id: 'e7e65d79-5173-4feb-b497-c61ff5e7b3f2',
    category: 'College',
    count: 864,
  },
  {
    district_id: 'e7e65d79-5173-4feb-b497-c61ff5e7b3f2',
    category: 'University/Campus',
    count: 122,
  },
  {
    district_id: 'e7e65d79-5173-4feb-b497-c61ff5e7b3f2',
    category: 'Govt. Office',
    count: 1917,
  },
  {
    district_id: 'e7e65d79-5173-4feb-b497-c61ff5e7b3f2',
    category: 'Police Station',
    count: 427,
  },
  {
    district_id: 'e7e65d79-5173-4feb-b497-c61ff5e7b3f2',
    category: 'Post Office',
    count: 470,
  },
  {
    district_id: 'e7e65d79-5173-4feb-b497-c61ff5e7b3f2',
    category: 'Jail',
    count: 50,
  },
  {
    district_id: 'e7e65d79-5173-4feb-b497-c61ff5e7b3f2',
    category: 'Retail Shop',
    count: 65776,
  },
  {
    district_id: 'e7e65d79-5173-4feb-b497-c61ff5e7b3f2',
    category: 'Wholesale Shop',
    count: 5634,
  },
  {
    district_id: 'e7e65d79-5173-4feb-b497-c61ff5e7b3f2',
    category: 'Service Shop',
    count: 19912,
  },
  {
    district_id: 'e7e65d79-5173-4feb-b497-c61ff5e7b3f2',
    category: 'Production Shop',
    count: 4574,
  },
  {
    district_id: 'e7e65d79-5173-4feb-b497-c61ff5e7b3f2',
    category: 'Factory',
    count: 831,
  },
  {
    district_id: 'e7e65d79-5173-4feb-b497-c61ff5e7b3f2',
    category: 'Bank',
    count: 1253,
  },
  {
    district_id: 'e7e65d79-5173-4feb-b497-c61ff5e7b3f2',
    category: 'Mosque',
    count: 10114,
  },
  {
    district_id: 'e7e65d79-5173-4feb-b497-c61ff5e7b3f2',
    category: 'Madrisah',
    count: 3588,
  },
  {
    district_id: 'e7e65d79-5173-4feb-b497-c61ff5e7b3f2',
    category: 'Hotel',
    count: 1398,
  },
  {
    district_id: 'e7e65d79-5173-4feb-b497-c61ff5e7b3f2',
    category: 'Bara',
    count: 2987,
  },
  {
    district_id: 'e7e65d79-5173-4feb-b497-c61ff5e7b3f2',
    category: 'Otaq/Dera',
    count: 4058,
  },
  {
    district_id: 'e7e65d79-5173-4feb-b497-c61ff5e7b3f2',
    category: 'Private Office',
    count: 7815,
  },
  {
    district_id: 'e7e65d79-5173-4feb-b497-c61ff5e7b3f2',
    category: 'Other',
    count: 4416,
  },
  {
    district_id: 'de238530-3c1d-467f-bb4c-2fd4e870a5fb',
    category: 'Home',
    count: 1121616,
  },
  {
    district_id: 'de238530-3c1d-467f-bb4c-2fd4e870a5fb',
    category: 'Orphan/Old Home',
    count: 260,
  },
  {
    district_id: 'de238530-3c1d-467f-bb4c-2fd4e870a5fb',
    category: 'Hostel',
    count: 1924,
  },
  {
    district_id: 'de238530-3c1d-467f-bb4c-2fd4e870a5fb',
    category: 'Hospital',
    count: 1444,
  },
  {
    district_id: 'de238530-3c1d-467f-bb4c-2fd4e870a5fb',
    category: 'School',
    count: 15127,
  },
  {
    district_id: 'de238530-3c1d-467f-bb4c-2fd4e870a5fb',
    category: 'College',
    count: 847,
  },
  {
    district_id: 'de238530-3c1d-467f-bb4c-2fd4e870a5fb',
    category: 'University/Campus',
    count: 119,
  },
  {
    district_id: 'de238530-3c1d-467f-bb4c-2fd4e870a5fb',
    category: 'Govt. Office',
    count: 2342,
  },
  {
    district_id: 'de238530-3c1d-467f-bb4c-2fd4e870a5fb',
    category: 'Police Station',
    count: 443,
  },
  {
    district_id: 'de238530-3c1d-467f-bb4c-2fd4e870a5fb',
    category: 'Post Office',
    count: 625,
  },
  {
    district_id: 'de238530-3c1d-467f-bb4c-2fd4e870a5fb',
    category: 'Jail',
    count: 52,
  },
  {
    district_id: 'de238530-3c1d-467f-bb4c-2fd4e870a5fb',
    category: 'Retail Shop',
    count: 66781,
  },
  {
    district_id: 'de238530-3c1d-467f-bb4c-2fd4e870a5fb',
    category: 'Wholesale Shop',
    count: 7225,
  },
  {
    district_id: 'de238530-3c1d-467f-bb4c-2fd4e870a5fb',
    category: 'Service Shop',
    count: 22697,
  },
  {
    district_id: 'de238530-3c1d-467f-bb4c-2fd4e870a5fb',
    category: 'Production Shop',
    count: 4859,
  },
  {
    district_id: 'de238530-3c1d-467f-bb4c-2fd4e870a5fb',
    category: 'Factory',
    count: 841,
  },
  {
    district_id: 'de238530-3c1d-467f-bb4c-2fd4e870a5fb',
    category: 'Bank',
    count: 1453,
  },
  {
    district_id: 'de238530-3c1d-467f-bb4c-2fd4e870a5fb',
    category: 'Mosque',
    count: 8519,
  },
  {
    district_id: 'de238530-3c1d-467f-bb4c-2fd4e870a5fb',
    category: 'Madrisah',
    count: 3019,
  },
  {
    district_id: 'de238530-3c1d-467f-bb4c-2fd4e870a5fb',
    category: 'Hotel',
    count: 1540,
  },
  {
    district_id: 'de238530-3c1d-467f-bb4c-2fd4e870a5fb',
    category: 'Bara',
    count: 2394,
  },
  {
    district_id: 'de238530-3c1d-467f-bb4c-2fd4e870a5fb',
    category: 'Otaq/Dera',
    count: 3528,
  },
  {
    district_id: 'de238530-3c1d-467f-bb4c-2fd4e870a5fb',
    category: 'Private Office',
    count: 7235,
  },
  {
    district_id: 'de238530-3c1d-467f-bb4c-2fd4e870a5fb',
    category: 'Other',
    count: 4603,
  },
  {
    district_id: 'a44562bf-4f98-494b-88de-78ce7de4c881',
    category: 'Home',
    count: 463933,
  },
  {
    district_id: 'a44562bf-4f98-494b-88de-78ce7de4c881',
    category: 'Orphan/Old Home',
    count: 118,
  },
  {
    district_id: 'a44562bf-4f98-494b-88de-78ce7de4c881',
    category: 'Hostel',
    count: 952,
  },
  {
    district_id: 'a44562bf-4f98-494b-88de-78ce7de4c881',
    category: 'Hospital',
    count: 678,
  },
  {
    district_id: 'a44562bf-4f98-494b-88de-78ce7de4c881',
    category: 'School',
    count: 5758,
  },
  {
    district_id: 'a44562bf-4f98-494b-88de-78ce7de4c881',
    category: 'College',
    count: 420,
  },
  {
    district_id: 'a44562bf-4f98-494b-88de-78ce7de4c881',
    category: 'University/Campus',
    count: 51,
  },
  {
    district_id: 'a44562bf-4f98-494b-88de-78ce7de4c881',
    category: 'Govt. Office',
    count: 1023,
  },
  {
    district_id: 'a44562bf-4f98-494b-88de-78ce7de4c881',
    category: 'Police Station',
    count: 178,
  },
  {
    district_id: 'a44562bf-4f98-494b-88de-78ce7de4c881',
    category: 'Post Office',
    count: 264,
  },
  {
    district_id: 'a44562bf-4f98-494b-88de-78ce7de4c881',
    category: 'Jail',
    count: 22,
  },
  {
    district_id: 'a44562bf-4f98-494b-88de-78ce7de4c881',
    category: 'Retail Shop',
    count: 28644,
  },
  {
    district_id: 'a44562bf-4f98-494b-88de-78ce7de4c881',
    category: 'Wholesale Shop',
    count: 3408,
  },
  {
    district_id: 'a44562bf-4f98-494b-88de-78ce7de4c881',
    category: 'Service Shop',
    count: 10322,
  },
  {
    district_id: 'a44562bf-4f98-494b-88de-78ce7de4c881',
    category: 'Production Shop',
    count: 2015,
  },
  {
    district_id: 'a44562bf-4f98-494b-88de-78ce7de4c881',
    category: 'Factory',
    count: 392,
  },
  {
    district_id: 'a44562bf-4f98-494b-88de-78ce7de4c881',
    category: 'Bank',
    count: 682,
  },
  {
    district_id: 'a44562bf-4f98-494b-88de-78ce7de4c881',
    category: 'Mosque',
    count: 4826,
  },
  {
    district_id: 'a44562bf-4f98-494b-88de-78ce7de4c881',
    category: 'Madrisah',
    count: 1365,
  },
  {
    district_id: 'a44562bf-4f98-494b-88de-78ce7de4c881',
    category: 'Hotel',
    count: 638,
  },
  {
    district_id: 'a44562bf-4f98-494b-88de-78ce7de4c881',
    category: 'Bara',
    count: 1169,
  },
  {
    district_id: 'a44562bf-4f98-494b-88de-78ce7de4c881',
    category: 'Otaq/Dera',
    count: 1612,
  },
  {
    district_id: 'a44562bf-4f98-494b-88de-78ce7de4c881',
    category: 'Private Office',
    count: 3392,
  },
  {
    district_id: 'a44562bf-4f98-494b-88de-78ce7de4c881',
    category: 'Other',
    count: 2525,
  },
  {
    district_id: '43667505-b300-4929-80a2-97c5c23ba443',
    category: 'Home',
    count: 833507,
  },
  {
    district_id: '43667505-b300-4929-80a2-97c5c23ba443',
    category: 'Orphan/Old Home',
    count: 196,
  },
  {
    district_id: '43667505-b300-4929-80a2-97c5c23ba443',
    category: 'Hostel',
    count: 1741,
  },
  {
    district_id: '43667505-b300-4929-80a2-97c5c23ba443',
    category: 'Hospital',
    count: 1209,
  },
  {
    district_id: '43667505-b300-4929-80a2-97c5c23ba443',
    category: 'School',
    count: 11695,
  },
  {
    district_id: '43667505-b300-4929-80a2-97c5c23ba443',
    category: 'College',
    count: 616,
  },
  {
    district_id: '43667505-b300-4929-80a2-97c5c23ba443',
    category: 'University/Campus',
    count: 77,
  },
  {
    district_id: '43667505-b300-4929-80a2-97c5c23ba443',
    category: 'Govt. Office',
    count: 1537,
  },
  {
    district_id: '43667505-b300-4929-80a2-97c5c23ba443',
    category: 'Police Station',
    count: 338,
  },
  {
    district_id: '43667505-b300-4929-80a2-97c5c23ba443',
    category: 'Post Office',
    count: 386,
  },
  {
    district_id: '43667505-b300-4929-80a2-97c5c23ba443',
    category: 'Jail',
    count: 42,
  },
  {
    district_id: '43667505-b300-4929-80a2-97c5c23ba443',
    category: 'Retail Shop',
    count: 55888,
  },
  {
    district_id: '43667505-b300-4929-80a2-97c5c23ba443',
    category: 'Wholesale Shop',
    count: 4842,
  },
  {
    district_id: '43667505-b300-4929-80a2-97c5c23ba443',
    category: 'Service Shop',
    count: 15241,
  },
  {
    district_id: '43667505-b300-4929-80a2-97c5c23ba443',
    category: 'Production Shop',
    count: 3825,
  },
  {
    district_id: '43667505-b300-4929-80a2-97c5c23ba443',
    category: 'Factory',
    count: 625,
  },
  {
    district_id: '43667505-b300-4929-80a2-97c5c23ba443',
    category: 'Bank',
    count: 912,
  },
  {
    district_id: '43667505-b300-4929-80a2-97c5c23ba443',
    category: 'Mosque',
    count: 6471,
  },
  {
    district_id: '43667505-b300-4929-80a2-97c5c23ba443',
    category: 'Madrisah',
    count: 2204,
  },
  {
    district_id: '43667505-b300-4929-80a2-97c5c23ba443',
    category: 'Hotel',
    count: 1295,
  },
  {
    district_id: '43667505-b300-4929-80a2-97c5c23ba443',
    category: 'Bara',
    count: 2262,
  },
  {
    district_id: '43667505-b300-4929-80a2-97c5c23ba443',
    category: 'Otaq/Dera',
    count: 2844,
  },
  {
    district_id: '43667505-b300-4929-80a2-97c5c23ba443',
    category: 'Private Office',
    count: 5423,
  },
  {
    district_id: '43667505-b300-4929-80a2-97c5c23ba443',
    category: 'Other',
    count: 3611,
  },
  {
    district_id: 'c2e5de33-29d9-4b59-a8e7-5e250a133903',
    category: 'Home',
    count: 746058,
  },
  {
    district_id: 'c2e5de33-29d9-4b59-a8e7-5e250a133903',
    category: 'Orphan/Old Home',
    count: 181,
  },
  {
    district_id: 'c2e5de33-29d9-4b59-a8e7-5e250a133903',
    category: 'Hostel',
    count: 1647,
  },
  {
    district_id: 'c2e5de33-29d9-4b59-a8e7-5e250a133903',
    category: 'Hospital',
    count: 1199,
  },
  {
    district_id: 'c2e5de33-29d9-4b59-a8e7-5e250a133903',
    category: 'School',
    count: 7697,
  },
  {
    district_id: 'c2e5de33-29d9-4b59-a8e7-5e250a133903',
    category: 'College',
    count: 577,
  },
  {
    district_id: 'c2e5de33-29d9-4b59-a8e7-5e250a133903',
    category: 'University/Campus',
    count: 76,
  },
  {
    district_id: 'c2e5de33-29d9-4b59-a8e7-5e250a133903',
    category: 'Govt. Office',
    count: 1459,
  },
  {
    district_id: 'c2e5de33-29d9-4b59-a8e7-5e250a133903',
    category: 'Police Station',
    count: 268,
  },
  {
    district_id: 'c2e5de33-29d9-4b59-a8e7-5e250a133903',
    category: 'Post Office',
    count: 376,
  },
  {
    district_id: 'c2e5de33-29d9-4b59-a8e7-5e250a133903',
    category: 'Jail',
    count: 31,
  },
  {
    district_id: 'c2e5de33-29d9-4b59-a8e7-5e250a133903',
    category: 'Retail Shop',
    count: 42446,
  },
  {
    district_id: 'c2e5de33-29d9-4b59-a8e7-5e250a133903',
    category: 'Wholesale Shop',
    count: 4269,
  },
  {
    district_id: 'c2e5de33-29d9-4b59-a8e7-5e250a133903',
    category: 'Service Shop',
    count: 16395,
  },
  {
    district_id: 'c2e5de33-29d9-4b59-a8e7-5e250a133903',
    category: 'Production Shop',
    count: 3211,
  },
  {
    district_id: 'c2e5de33-29d9-4b59-a8e7-5e250a133903',
    category: 'Factory',
    count: 502,
  },
  {
    district_id: 'c2e5de33-29d9-4b59-a8e7-5e250a133903',
    category: 'Bank',
    count: 902,
  },
  {
    district_id: 'c2e5de33-29d9-4b59-a8e7-5e250a133903',
    category: 'Mosque',
    count: 5867,
  },
  {
    district_id: 'c2e5de33-29d9-4b59-a8e7-5e250a133903',
    category: 'Madrisah',
    count: 2432,
  },
  {
    district_id: 'c2e5de33-29d9-4b59-a8e7-5e250a133903',
    category: 'Hotel',
    count: 1202,
  },
  {
    district_id: 'c2e5de33-29d9-4b59-a8e7-5e250a133903',
    category: 'Bara',
    count: 1694,
  },
  {
    district_id: 'c2e5de33-29d9-4b59-a8e7-5e250a133903',
    category: 'Otaq/Dera',
    count: 2630,
  },
  {
    district_id: 'c2e5de33-29d9-4b59-a8e7-5e250a133903',
    category: 'Private Office',
    count: 5588,
  },
  {
    district_id: 'c2e5de33-29d9-4b59-a8e7-5e250a133903',
    category: 'Other',
    count: 2908,
  },
  {
    district_id: '8159cb1d-2b1e-408a-b5fa-00ee0a3abfd4',
    category: 'Home',
    count: 657595,
  },
  {
    district_id: '8159cb1d-2b1e-408a-b5fa-00ee0a3abfd4',
    category: 'Orphan/Old Home',
    count: 171,
  },
  {
    district_id: '8159cb1d-2b1e-408a-b5fa-00ee0a3abfd4',
    category: 'Hostel',
    count: 1467,
  },
  {
    district_id: '8159cb1d-2b1e-408a-b5fa-00ee0a3abfd4',
    category: 'Hospital',
    count: 1025,
  },
  {
    district_id: '8159cb1d-2b1e-408a-b5fa-00ee0a3abfd4',
    category: 'School',
    count: 7197,
  },
  {
    district_id: '8159cb1d-2b1e-408a-b5fa-00ee0a3abfd4',
    category: 'College',
    count: 481,
  },
  {
    district_id: '8159cb1d-2b1e-408a-b5fa-00ee0a3abfd4',
    category: 'University/Campus',
    count: 57,
  },
  {
    district_id: '8159cb1d-2b1e-408a-b5fa-00ee0a3abfd4',
    category: 'Govt. Office',
    count: 1529,
  },
  {
    district_id: '8159cb1d-2b1e-408a-b5fa-00ee0a3abfd4',
    category: 'Police Station',
    count: 301,
  },
  {
    district_id: '8159cb1d-2b1e-408a-b5fa-00ee0a3abfd4',
    category: 'Post Office',
    count: 372,
  },
  {
    district_id: '8159cb1d-2b1e-408a-b5fa-00ee0a3abfd4',
    category: 'Jail',
    count: 31,
  },
  {
    district_id: '8159cb1d-2b1e-408a-b5fa-00ee0a3abfd4',
    category: 'Retail Shop',
    count: 35249,
  },
  {
    district_id: '8159cb1d-2b1e-408a-b5fa-00ee0a3abfd4',
    category: 'Wholesale Shop',
    count: 4524,
  },
  {
    district_id: '8159cb1d-2b1e-408a-b5fa-00ee0a3abfd4',
    category: 'Service Shop',
    count: 15362,
  },
  {
    district_id: '8159cb1d-2b1e-408a-b5fa-00ee0a3abfd4',
    category: 'Production Shop',
    count: 2372,
  },
  {
    district_id: '8159cb1d-2b1e-408a-b5fa-00ee0a3abfd4',
    category: 'Factory',
    count: 505,
  },
  {
    district_id: '8159cb1d-2b1e-408a-b5fa-00ee0a3abfd4',
    category: 'Bank',
    count: 737,
  },
  {
    district_id: '8159cb1d-2b1e-408a-b5fa-00ee0a3abfd4',
    category: 'Mosque',
    count: 6572,
  },
  {
    district_id: '8159cb1d-2b1e-408a-b5fa-00ee0a3abfd4',
    category: 'Madrisah',
    count: 2194,
  },
  {
    district_id: '8159cb1d-2b1e-408a-b5fa-00ee0a3abfd4',
    category: 'Hotel',
    count: 902,
  },
  {
    district_id: '8159cb1d-2b1e-408a-b5fa-00ee0a3abfd4',
    category: 'Bara',
    count: 1680,
  },
  {
    district_id: '8159cb1d-2b1e-408a-b5fa-00ee0a3abfd4',
    category: 'Otaq/Dera',
    count: 2406,
  },
  {
    district_id: '8159cb1d-2b1e-408a-b5fa-00ee0a3abfd4',
    category: 'Private Office',
    count: 4721,
  },
  {
    district_id: '8159cb1d-2b1e-408a-b5fa-00ee0a3abfd4',
    category: 'Other',
    count: 3388,
  },
  {
    district_id: 'eaf9e2fb-eedc-4f84-81c0-5a38a0fa84eb',
    category: 'Home',
    count: 449295,
  },
  {
    district_id: 'eaf9e2fb-eedc-4f84-81c0-5a38a0fa84eb',
    category: 'Orphan/Old Home',
    count: 116,
  },
  {
    district_id: 'eaf9e2fb-eedc-4f84-81c0-5a38a0fa84eb',
    category: 'Hostel',
    count: 1034,
  },
  {
    district_id: 'eaf9e2fb-eedc-4f84-81c0-5a38a0fa84eb',
    category: 'Hospital',
    count: 819,
  },
  {
    district_id: 'eaf9e2fb-eedc-4f84-81c0-5a38a0fa84eb',
    category: 'School',
    count: 5814,
  },
  {
    district_id: 'eaf9e2fb-eedc-4f84-81c0-5a38a0fa84eb',
    category: 'College',
    count: 361,
  },
  {
    district_id: 'eaf9e2fb-eedc-4f84-81c0-5a38a0fa84eb',
    category: 'University/Campus',
    count: 58,
  },
  {
    district_id: 'eaf9e2fb-eedc-4f84-81c0-5a38a0fa84eb',
    category: 'Govt. Office',
    count: 1067,
  },
  {
    district_id: 'eaf9e2fb-eedc-4f84-81c0-5a38a0fa84eb',
    category: 'Police Station',
    count: 200,
  },
  {
    district_id: 'eaf9e2fb-eedc-4f84-81c0-5a38a0fa84eb',
    category: 'Post Office',
    count: 256,
  },
  {
    district_id: 'eaf9e2fb-eedc-4f84-81c0-5a38a0fa84eb',
    category: 'Jail',
    count: 22,
  },
  {
    district_id: 'eaf9e2fb-eedc-4f84-81c0-5a38a0fa84eb',
    category: 'Retail Shop',
    count: 28127,
  },
  {
    district_id: 'eaf9e2fb-eedc-4f84-81c0-5a38a0fa84eb',
    category: 'Wholesale Shop',
    count: 2917,
  },
  {
    district_id: 'eaf9e2fb-eedc-4f84-81c0-5a38a0fa84eb',
    category: 'Service Shop',
    count: 10490,
  },
  {
    district_id: 'eaf9e2fb-eedc-4f84-81c0-5a38a0fa84eb',
    category: 'Production Shop',
    count: 1878,
  },
  {
    district_id: 'eaf9e2fb-eedc-4f84-81c0-5a38a0fa84eb',
    category: 'Factory',
    count: 351,
  },
  {
    district_id: 'eaf9e2fb-eedc-4f84-81c0-5a38a0fa84eb',
    category: 'Bank',
    count: 556,
  },
  {
    district_id: 'eaf9e2fb-eedc-4f84-81c0-5a38a0fa84eb',
    category: 'Mosque',
    count: 4779,
  },
  {
    district_id: 'eaf9e2fb-eedc-4f84-81c0-5a38a0fa84eb',
    category: 'Madrisah',
    count: 1408,
  },
  {
    district_id: 'eaf9e2fb-eedc-4f84-81c0-5a38a0fa84eb',
    category: 'Hotel',
    count: 859,
  },
  {
    district_id: 'eaf9e2fb-eedc-4f84-81c0-5a38a0fa84eb',
    category: 'Bara',
    count: 1415,
  },
  {
    district_id: 'eaf9e2fb-eedc-4f84-81c0-5a38a0fa84eb',
    category: 'Otaq/Dera',
    count: 1558,
  },
  {
    district_id: 'eaf9e2fb-eedc-4f84-81c0-5a38a0fa84eb',
    category: 'Private Office',
    count: 3531,
  },
  {
    district_id: 'eaf9e2fb-eedc-4f84-81c0-5a38a0fa84eb',
    category: 'Other',
    count: 2416,
  },
  {
    district_id: '21ef2f5d-2fcc-4a13-acf7-d4152d64ee0d',
    category: 'Home',
    count: 434461,
  },
  {
    district_id: '21ef2f5d-2fcc-4a13-acf7-d4152d64ee0d',
    category: 'Orphan/Old Home',
    count: 117,
  },
  {
    district_id: '21ef2f5d-2fcc-4a13-acf7-d4152d64ee0d',
    category: 'Hostel',
    count: 1193,
  },
  {
    district_id: '21ef2f5d-2fcc-4a13-acf7-d4152d64ee0d',
    category: 'Hospital',
    count: 808,
  },
  {
    district_id: '21ef2f5d-2fcc-4a13-acf7-d4152d64ee0d',
    category: 'School',
    count: 6545,
  },
  {
    district_id: '21ef2f5d-2fcc-4a13-acf7-d4152d64ee0d',
    category: 'College',
    count: 429,
  },
  {
    district_id: '21ef2f5d-2fcc-4a13-acf7-d4152d64ee0d',
    category: 'University/Campus',
    count: 57,
  },
  {
    district_id: '21ef2f5d-2fcc-4a13-acf7-d4152d64ee0d',
    category: 'Govt. Office',
    count: 957,
  },
  {
    district_id: '21ef2f5d-2fcc-4a13-acf7-d4152d64ee0d',
    category: 'Police Station',
    count: 185,
  },
  {
    district_id: '21ef2f5d-2fcc-4a13-acf7-d4152d64ee0d',
    category: 'Post Office',
    count: 258,
  },
  {
    district_id: '21ef2f5d-2fcc-4a13-acf7-d4152d64ee0d',
    category: 'Jail',
    count: 25,
  },
  {
    district_id: '21ef2f5d-2fcc-4a13-acf7-d4152d64ee0d',
    category: 'Retail Shop',
    count: 31366,
  },
  {
    district_id: '21ef2f5d-2fcc-4a13-acf7-d4152d64ee0d',
    category: 'Wholesale Shop',
    count: 3385,
  },
  {
    district_id: '21ef2f5d-2fcc-4a13-acf7-d4152d64ee0d',
    category: 'Service Shop',
    count: 11109,
  },
  {
    district_id: '21ef2f5d-2fcc-4a13-acf7-d4152d64ee0d',
    category: 'Production Shop',
    count: 2418,
  },
  {
    district_id: '21ef2f5d-2fcc-4a13-acf7-d4152d64ee0d',
    category: 'Factory',
    count: 348,
  },
  {
    district_id: '21ef2f5d-2fcc-4a13-acf7-d4152d64ee0d',
    category: 'Bank',
    count: 640,
  },
  {
    district_id: '21ef2f5d-2fcc-4a13-acf7-d4152d64ee0d',
    category: 'Mosque',
    count: 4522,
  },
  {
    district_id: '21ef2f5d-2fcc-4a13-acf7-d4152d64ee0d',
    category: 'Madrisah',
    count: 1755,
  },
  {
    district_id: '21ef2f5d-2fcc-4a13-acf7-d4152d64ee0d',
    category: 'Hotel',
    count: 732,
  },
  {
    district_id: '21ef2f5d-2fcc-4a13-acf7-d4152d64ee0d',
    category: 'Bara',
    count: 1197,
  },
  {
    district_id: '21ef2f5d-2fcc-4a13-acf7-d4152d64ee0d',
    category: 'Otaq/Dera',
    count: 1819,
  },
  {
    district_id: '21ef2f5d-2fcc-4a13-acf7-d4152d64ee0d',
    category: 'Private Office',
    count: 3867,
  },
  {
    district_id: '21ef2f5d-2fcc-4a13-acf7-d4152d64ee0d',
    category: 'Other',
    count: 2218,
  },
  {
    district_id: '0de234e9-d3e8-4b9f-ae67-a0c68fce6cbc',
    category: 'Home',
    count: 176811,
  },
  {
    district_id: '0de234e9-d3e8-4b9f-ae67-a0c68fce6cbc',
    category: 'Orphan/Old Home',
    count: 59,
  },
  {
    district_id: '0de234e9-d3e8-4b9f-ae67-a0c68fce6cbc',
    category: 'Hostel',
    count: 417,
  },
  {
    district_id: '0de234e9-d3e8-4b9f-ae67-a0c68fce6cbc',
    category: 'Hospital',
    count: 353,
  },
  {
    district_id: '0de234e9-d3e8-4b9f-ae67-a0c68fce6cbc',
    category: 'School',
    count: 2695,
  },
  {
    district_id: '0de234e9-d3e8-4b9f-ae67-a0c68fce6cbc',
    category: 'College',
    count: 137,
  },
  {
    district_id: '0de234e9-d3e8-4b9f-ae67-a0c68fce6cbc',
    category: 'University/Campus',
    count: 24,
  },
  {
    district_id: '0de234e9-d3e8-4b9f-ae67-a0c68fce6cbc',
    category: 'Govt. Office',
    count: 467,
  },
  {
    district_id: '0de234e9-d3e8-4b9f-ae67-a0c68fce6cbc',
    category: 'Police Station',
    count: 96,
  },
  {
    district_id: '0de234e9-d3e8-4b9f-ae67-a0c68fce6cbc',
    category: 'Post Office',
    count: 119,
  },
  {
    district_id: '0de234e9-d3e8-4b9f-ae67-a0c68fce6cbc',
    category: 'Jail',
    count: 11,
  },
  {
    district_id: '0de234e9-d3e8-4b9f-ae67-a0c68fce6cbc',
    category: 'Retail Shop',
    count: 11468,
  },
  {
    district_id: '0de234e9-d3e8-4b9f-ae67-a0c68fce6cbc',
    category: 'Wholesale Shop',
    count: 1268,
  },
  {
    district_id: '0de234e9-d3e8-4b9f-ae67-a0c68fce6cbc',
    category: 'Service Shop',
    count: 3883,
  },
  {
    district_id: '0de234e9-d3e8-4b9f-ae67-a0c68fce6cbc',
    category: 'Production Shop',
    count: 824,
  },
  {
    district_id: '0de234e9-d3e8-4b9f-ae67-a0c68fce6cbc',
    category: 'Factory',
    count: 138,
  },
  {
    district_id: '0de234e9-d3e8-4b9f-ae67-a0c68fce6cbc',
    category: 'Bank',
    count: 255,
  },
  {
    district_id: '0de234e9-d3e8-4b9f-ae67-a0c68fce6cbc',
    category: 'Mosque',
    count: 2189,
  },
  {
    district_id: '0de234e9-d3e8-4b9f-ae67-a0c68fce6cbc',
    category: 'Madrisah',
    count: 592,
  },
  {
    district_id: '0de234e9-d3e8-4b9f-ae67-a0c68fce6cbc',
    category: 'Hotel',
    count: 345,
  },
  {
    district_id: '0de234e9-d3e8-4b9f-ae67-a0c68fce6cbc',
    category: 'Bara',
    count: 523,
  },
  {
    district_id: '0de234e9-d3e8-4b9f-ae67-a0c68fce6cbc',
    category: 'Otaq/Dera',
    count: 726,
  },
  {
    district_id: '0de234e9-d3e8-4b9f-ae67-a0c68fce6cbc',
    category: 'Private Office',
    count: 1811,
  },
  {
    district_id: '0de234e9-d3e8-4b9f-ae67-a0c68fce6cbc',
    category: 'Other',
    count: 1097,
  },
  {
    district_id: '3e1f213b-5b3a-49ee-a87b-5dd73b9698da',
    category: 'Home',
    count: 159219,
  },
  {
    district_id: '3e1f213b-5b3a-49ee-a87b-5dd73b9698da',
    category: 'Orphan/Old Home',
    count: 46,
  },
  {
    district_id: '3e1f213b-5b3a-49ee-a87b-5dd73b9698da',
    category: 'Hostel',
    count: 311,
  },
  {
    district_id: '3e1f213b-5b3a-49ee-a87b-5dd73b9698da',
    category: 'Hospital',
    count: 245,
  },
  {
    district_id: '3e1f213b-5b3a-49ee-a87b-5dd73b9698da',
    category: 'School',
    count: 2480,
  },
  {
    district_id: '3e1f213b-5b3a-49ee-a87b-5dd73b9698da',
    category: 'College',
    count: 133,
  },
  {
    district_id: '3e1f213b-5b3a-49ee-a87b-5dd73b9698da',
    category: 'University/Campus',
    count: 17,
  },
  {
    district_id: '3e1f213b-5b3a-49ee-a87b-5dd73b9698da',
    category: 'Govt. Office',
    count: 373,
  },
  {
    district_id: '3e1f213b-5b3a-49ee-a87b-5dd73b9698da',
    category: 'Police Station',
    count: 60,
  },
  {
    district_id: '3e1f213b-5b3a-49ee-a87b-5dd73b9698da',
    category: 'Post Office',
    count: 89,
  },
  {
    district_id: '3e1f213b-5b3a-49ee-a87b-5dd73b9698da',
    category: 'Jail',
    count: 8,
  },
  {
    district_id: '3e1f213b-5b3a-49ee-a87b-5dd73b9698da',
    category: 'Retail Shop',
    count: 11544,
  },
  {
    district_id: '3e1f213b-5b3a-49ee-a87b-5dd73b9698da',
    category: 'Wholesale Shop',
    count: 936,
  },
  {
    district_id: '3e1f213b-5b3a-49ee-a87b-5dd73b9698da',
    category: 'Service Shop',
    count: 3961,
  },
  {
    district_id: '3e1f213b-5b3a-49ee-a87b-5dd73b9698da',
    category: 'Production Shop',
    count: 608,
  },
  {
    district_id: '3e1f213b-5b3a-49ee-a87b-5dd73b9698da',
    category: 'Factory',
    count: 118,
  },
  {
    district_id: '3e1f213b-5b3a-49ee-a87b-5dd73b9698da',
    category: 'Bank',
    count: 223,
  },
  {
    district_id: '3e1f213b-5b3a-49ee-a87b-5dd73b9698da',
    category: 'Mosque',
    count: 1648,
  },
  {
    district_id: '3e1f213b-5b3a-49ee-a87b-5dd73b9698da',
    category: 'Madrisah',
    count: 480,
  },
  {
    district_id: '3e1f213b-5b3a-49ee-a87b-5dd73b9698da',
    category: 'Hotel',
    count: 231,
  },
  {
    district_id: '3e1f213b-5b3a-49ee-a87b-5dd73b9698da',
    category: 'Bara',
    count: 485,
  },
  {
    district_id: '3e1f213b-5b3a-49ee-a87b-5dd73b9698da',
    category: 'Otaq/Dera',
    count: 562,
  },
  {
    district_id: '3e1f213b-5b3a-49ee-a87b-5dd73b9698da',
    category: 'Private Office',
    count: 1342,
  },
  {
    district_id: '3e1f213b-5b3a-49ee-a87b-5dd73b9698da',
    category: 'Other',
    count: 811,
  },
  {
    district_id: '978b570c-7072-4b2a-a016-80f16e2f6eee',
    category: 'Home',
    count: 154561,
  },
  {
    district_id: '978b570c-7072-4b2a-a016-80f16e2f6eee',
    category: 'Orphan/Old Home',
    count: 45,
  },
  {
    district_id: '978b570c-7072-4b2a-a016-80f16e2f6eee',
    category: 'Hostel',
    count: 354,
  },
  {
    district_id: '978b570c-7072-4b2a-a016-80f16e2f6eee',
    category: 'Hospital',
    count: 298,
  },
  {
    district_id: '978b570c-7072-4b2a-a016-80f16e2f6eee',
    category: 'School',
    count: 2004,
  },
  {
    district_id: '978b570c-7072-4b2a-a016-80f16e2f6eee',
    category: 'College',
    count: 140,
  },
  {
    district_id: '978b570c-7072-4b2a-a016-80f16e2f6eee',
    category: 'University/Campus',
    count: 16,
  },
  {
    district_id: '978b570c-7072-4b2a-a016-80f16e2f6eee',
    category: 'Govt. Office',
    count: 340,
  },
  {
    district_id: '978b570c-7072-4b2a-a016-80f16e2f6eee',
    category: 'Police Station',
    count: 74,
  },
  {
    district_id: '978b570c-7072-4b2a-a016-80f16e2f6eee',
    category: 'Post Office',
    count: 82,
  },
  {
    district_id: '978b570c-7072-4b2a-a016-80f16e2f6eee',
    category: 'Jail',
    count: 8,
  },
  {
    district_id: '978b570c-7072-4b2a-a016-80f16e2f6eee',
    category: 'Retail Shop',
    count: 11357,
  },
  {
    district_id: '978b570c-7072-4b2a-a016-80f16e2f6eee',
    category: 'Wholesale Shop',
    count: 920,
  },
  {
    district_id: '978b570c-7072-4b2a-a016-80f16e2f6eee',
    category: 'Service Shop',
    count: 3475,
  },
  {
    district_id: '978b570c-7072-4b2a-a016-80f16e2f6eee',
    category: 'Production Shop',
    count: 809,
  },
  {
    district_id: '978b570c-7072-4b2a-a016-80f16e2f6eee',
    category: 'Factory',
    count: 151,
  },
  {
    district_id: '978b570c-7072-4b2a-a016-80f16e2f6eee',
    category: 'Bank',
    count: 191,
  },
  {
    district_id: '978b570c-7072-4b2a-a016-80f16e2f6eee',
    category: 'Mosque',
    count: 1447,
  },
  {
    district_id: '978b570c-7072-4b2a-a016-80f16e2f6eee',
    category: 'Madrisah',
    count: 490,
  },
  {
    district_id: '978b570c-7072-4b2a-a016-80f16e2f6eee',
    category: 'Hotel',
    count: 298,
  },
  {
    district_id: '978b570c-7072-4b2a-a016-80f16e2f6eee',
    category: 'Bara',
    count: 490,
  },
  {
    district_id: '978b570c-7072-4b2a-a016-80f16e2f6eee',
    category: 'Otaq/Dera',
    count: 686,
  },
  {
    district_id: '978b570c-7072-4b2a-a016-80f16e2f6eee',
    category: 'Private Office',
    count: 1268,
  },
  {
    district_id: '978b570c-7072-4b2a-a016-80f16e2f6eee',
    category: 'Other',
    count: 710,
  },
  {
    district_id: '7f80aba4-390d-4d3e-833b-a090716414e2',
    category: 'Home',
    count: 134259,
  },
  {
    district_id: '7f80aba4-390d-4d3e-833b-a090716414e2',
    category: 'Orphan/Old Home',
    count: 35,
  },
  {
    district_id: '7f80aba4-390d-4d3e-833b-a090716414e2',
    category: 'Hostel',
    count: 280,
  },
  {
    district_id: '7f80aba4-390d-4d3e-833b-a090716414e2',
    category: 'Hospital',
    count: 233,
  },
  {
    district_id: '7f80aba4-390d-4d3e-833b-a090716414e2',
    category: 'School',
    count: 1773,
  },
  {
    district_id: '7f80aba4-390d-4d3e-833b-a090716414e2',
    category: 'College',
    count: 86,
  },
  {
    district_id: '7f80aba4-390d-4d3e-833b-a090716414e2',
    category: 'University/Campus',
    count: 14,
  },
  {
    district_id: '7f80aba4-390d-4d3e-833b-a090716414e2',
    category: 'Govt. Office',
    count: 254,
  },
  {
    district_id: '7f80aba4-390d-4d3e-833b-a090716414e2',
    category: 'Police Station',
    count: 56,
  },
  {
    district_id: '7f80aba4-390d-4d3e-833b-a090716414e2',
    category: 'Post Office',
    count: 76,
  },
  {
    district_id: '7f80aba4-390d-4d3e-833b-a090716414e2',
    category: 'Jail',
    count: 6,
  },
  {
    district_id: '7f80aba4-390d-4d3e-833b-a090716414e2',
    category: 'Retail Shop',
    count: 7197,
  },
  {
    district_id: '7f80aba4-390d-4d3e-833b-a090716414e2',
    category: 'Wholesale Shop',
    count: 717,
  },
  {
    district_id: '7f80aba4-390d-4d3e-833b-a090716414e2',
    category: 'Service Shop',
    count: 2755,
  },
  {
    district_id: '7f80aba4-390d-4d3e-833b-a090716414e2',
    category: 'Production Shop',
    count: 505,
  },
  {
    district_id: '7f80aba4-390d-4d3e-833b-a090716414e2',
    category: 'Factory',
    count: 104,
  },
  {
    district_id: '7f80aba4-390d-4d3e-833b-a090716414e2',
    category: 'Bank',
    count: 180,
  },
  {
    district_id: '7f80aba4-390d-4d3e-833b-a090716414e2',
    category: 'Mosque',
    count: 1111,
  },
  {
    district_id: '7f80aba4-390d-4d3e-833b-a090716414e2',
    category: 'Madrisah',
    count: 423,
  },
  {
    district_id: '7f80aba4-390d-4d3e-833b-a090716414e2',
    category: 'Hotel',
    count: 188,
  },
  {
    district_id: '7f80aba4-390d-4d3e-833b-a090716414e2',
    category: 'Bara',
    count: 337,
  },
  {
    district_id: '7f80aba4-390d-4d3e-833b-a090716414e2',
    category: 'Otaq/Dera',
    count: 532,
  },
  {
    district_id: '7f80aba4-390d-4d3e-833b-a090716414e2',
    category: 'Private Office',
    count: 1122,
  },
  {
    district_id: '7f80aba4-390d-4d3e-833b-a090716414e2',
    category: 'Other',
    count: 535,
  },
  {
    district_id: '65561234-be37-4c87-9f43-05bbe7ccf6c1',
    category: 'Home',
    count: 340138,
  },
  {
    district_id: '65561234-be37-4c87-9f43-05bbe7ccf6c1',
    category: 'Orphan/Old Home',
    count: 90,
  },
  {
    district_id: '65561234-be37-4c87-9f43-05bbe7ccf6c1',
    category: 'Hostel',
    count: 658,
  },
  {
    district_id: '65561234-be37-4c87-9f43-05bbe7ccf6c1',
    category: 'Hospital',
    count: 627,
  },
  {
    district_id: '65561234-be37-4c87-9f43-05bbe7ccf6c1',
    category: 'School',
    count: 5033,
  },
  {
    district_id: '65561234-be37-4c87-9f43-05bbe7ccf6c1',
    category: 'College',
    count: 269,
  },
  {
    district_id: '65561234-be37-4c87-9f43-05bbe7ccf6c1',
    category: 'University/Campus',
    count: 41,
  },
  {
    district_id: '65561234-be37-4c87-9f43-05bbe7ccf6c1',
    category: 'Govt. Office',
    count: 785,
  },
  {
    district_id: '65561234-be37-4c87-9f43-05bbe7ccf6c1',
    category: 'Police Station',
    count: 151,
  },
  {
    district_id: '65561234-be37-4c87-9f43-05bbe7ccf6c1',
    category: 'Post Office',
    count: 164,
  },
  {
    district_id: '65561234-be37-4c87-9f43-05bbe7ccf6c1',
    category: 'Jail',
    count: 16,
  },
  {
    district_id: '65561234-be37-4c87-9f43-05bbe7ccf6c1',
    category: 'Retail Shop',
    count: 25875,
  },
  {
    district_id: '65561234-be37-4c87-9f43-05bbe7ccf6c1',
    category: 'Wholesale Shop',
    count: 2602,
  },
  {
    district_id: '65561234-be37-4c87-9f43-05bbe7ccf6c1',
    category: 'Service Shop',
    count: 7841,
  },
  {
    district_id: '65561234-be37-4c87-9f43-05bbe7ccf6c1',
    category: 'Production Shop',
    count: 1702,
  },
  {
    district_id: '65561234-be37-4c87-9f43-05bbe7ccf6c1',
    category: 'Factory',
    count: 297,
  },
  {
    district_id: '65561234-be37-4c87-9f43-05bbe7ccf6c1',
    category: 'Bank',
    count: 432,
  },
  {
    district_id: '65561234-be37-4c87-9f43-05bbe7ccf6c1',
    category: 'Mosque',
    count: 3092,
  },
  {
    district_id: '65561234-be37-4c87-9f43-05bbe7ccf6c1',
    category: 'Madrisah',
    count: 1093,
  },
  {
    district_id: '65561234-be37-4c87-9f43-05bbe7ccf6c1',
    category: 'Hotel',
    count: 649,
  },
  {
    district_id: '65561234-be37-4c87-9f43-05bbe7ccf6c1',
    category: 'Bara',
    count: 1052,
  },
  {
    district_id: '65561234-be37-4c87-9f43-05bbe7ccf6c1',
    category: 'Otaq/Dera',
    count: 1500,
  },
  {
    district_id: '65561234-be37-4c87-9f43-05bbe7ccf6c1',
    category: 'Private Office',
    count: 3248,
  },
  {
    district_id: '65561234-be37-4c87-9f43-05bbe7ccf6c1',
    category: 'Other',
    count: 1589,
  },
  {
    district_id: '34eac2fb-9e7b-4d68-a024-61962a8a3868',
    category: 'Home',
    count: 173300,
  },
  {
    district_id: '34eac2fb-9e7b-4d68-a024-61962a8a3868',
    category: 'Orphan/Old Home',
    count: 45,
  },
  {
    district_id: '34eac2fb-9e7b-4d68-a024-61962a8a3868',
    category: 'Hostel',
    count: 451,
  },
  {
    district_id: '34eac2fb-9e7b-4d68-a024-61962a8a3868',
    category: 'Hospital',
    count: 348,
  },
  {
    district_id: '34eac2fb-9e7b-4d68-a024-61962a8a3868',
    category: 'School',
    count: 2529,
  },
  {
    district_id: '34eac2fb-9e7b-4d68-a024-61962a8a3868',
    category: 'College',
    count: 161,
  },
  {
    district_id: '34eac2fb-9e7b-4d68-a024-61962a8a3868',
    category: 'University/Campus',
    count: 18,
  },
  {
    district_id: '34eac2fb-9e7b-4d68-a024-61962a8a3868',
    category: 'Govt. Office',
    count: 470,
  },
  {
    district_id: '34eac2fb-9e7b-4d68-a024-61962a8a3868',
    category: 'Police Station',
    count: 92,
  },
  {
    district_id: '34eac2fb-9e7b-4d68-a024-61962a8a3868',
    category: 'Post Office',
    count: 118,
  },
  {
    district_id: '34eac2fb-9e7b-4d68-a024-61962a8a3868',
    category: 'Jail',
    count: 11,
  },
  {
    district_id: '34eac2fb-9e7b-4d68-a024-61962a8a3868',
    category: 'Retail Shop',
    count: 13921,
  },
  {
    district_id: '34eac2fb-9e7b-4d68-a024-61962a8a3868',
    category: 'Wholesale Shop',
    count: 1071,
  },
  {
    district_id: '34eac2fb-9e7b-4d68-a024-61962a8a3868',
    category: 'Service Shop',
    count: 4459,
  },
  {
    district_id: '34eac2fb-9e7b-4d68-a024-61962a8a3868',
    category: 'Production Shop',
    count: 790,
  },
  {
    district_id: '34eac2fb-9e7b-4d68-a024-61962a8a3868',
    category: 'Factory',
    count: 176,
  },
  {
    district_id: '34eac2fb-9e7b-4d68-a024-61962a8a3868',
    category: 'Bank',
    count: 283,
  },
  {
    district_id: '34eac2fb-9e7b-4d68-a024-61962a8a3868',
    category: 'Mosque',
    count: 2078,
  },
  {
    district_id: '34eac2fb-9e7b-4d68-a024-61962a8a3868',
    category: 'Madrisah',
    count: 682,
  },
  {
    district_id: '34eac2fb-9e7b-4d68-a024-61962a8a3868',
    category: 'Hotel',
    count: 290,
  },
  {
    district_id: '34eac2fb-9e7b-4d68-a024-61962a8a3868',
    category: 'Bara',
    count: 565,
  },
  {
    district_id: '34eac2fb-9e7b-4d68-a024-61962a8a3868',
    category: 'Otaq/Dera',
    count: 643,
  },
  {
    district_id: '34eac2fb-9e7b-4d68-a024-61962a8a3868',
    category: 'Private Office',
    count: 1735,
  },
  {
    district_id: '34eac2fb-9e7b-4d68-a024-61962a8a3868',
    category: 'Other',
    count: 1037,
  },
  {
    district_id: 'de80f7ed-ce57-45e9-ae21-cd7f3537343e',
    category: 'Home',
    count: 145045,
  },
  {
    district_id: 'de80f7ed-ce57-45e9-ae21-cd7f3537343e',
    category: 'Orphan/Old Home',
    count: 48,
  },
  {
    district_id: 'de80f7ed-ce57-45e9-ae21-cd7f3537343e',
    category: 'Hostel',
    count: 347,
  },
  {
    district_id: 'de80f7ed-ce57-45e9-ae21-cd7f3537343e',
    category: 'Hospital',
    count: 248,
  },
  {
    district_id: 'de80f7ed-ce57-45e9-ae21-cd7f3537343e',
    category: 'School',
    count: 2392,
  },
  {
    district_id: 'de80f7ed-ce57-45e9-ae21-cd7f3537343e',
    category: 'College',
    count: 121,
  },
  {
    district_id: 'de80f7ed-ce57-45e9-ae21-cd7f3537343e',
    category: 'University/Campus',
    count: 15,
  },
  {
    district_id: 'de80f7ed-ce57-45e9-ae21-cd7f3537343e',
    category: 'Govt. Office',
    count: 319,
  },
  {
    district_id: 'de80f7ed-ce57-45e9-ae21-cd7f3537343e',
    category: 'Police Station',
    count: 66,
  },
  {
    district_id: 'de80f7ed-ce57-45e9-ae21-cd7f3537343e',
    category: 'Post Office',
    count: 97,
  },
  {
    district_id: 'de80f7ed-ce57-45e9-ae21-cd7f3537343e',
    category: 'Jail',
    count: 10,
  },
  {
    district_id: 'de80f7ed-ce57-45e9-ae21-cd7f3537343e',
    category: 'Retail Shop',
    count: 9849,
  },
  {
    district_id: 'de80f7ed-ce57-45e9-ae21-cd7f3537343e',
    category: 'Wholesale Shop',
    count: 1099,
  },
  {
    district_id: 'de80f7ed-ce57-45e9-ae21-cd7f3537343e',
    category: 'Service Shop',
    count: 3410,
  },
  {
    district_id: 'de80f7ed-ce57-45e9-ae21-cd7f3537343e',
    category: 'Production Shop',
    count: 804,
  },
  {
    district_id: 'de80f7ed-ce57-45e9-ae21-cd7f3537343e',
    category: 'Factory',
    count: 133,
  },
  {
    district_id: 'de80f7ed-ce57-45e9-ae21-cd7f3537343e',
    category: 'Bank',
    count: 248,
  },
  {
    district_id: 'de80f7ed-ce57-45e9-ae21-cd7f3537343e',
    category: 'Mosque',
    count: 1399,
  },
  {
    district_id: 'de80f7ed-ce57-45e9-ae21-cd7f3537343e',
    category: 'Madrisah',
    count: 601,
  },
  {
    district_id: 'de80f7ed-ce57-45e9-ae21-cd7f3537343e',
    category: 'Hotel',
    count: 238,
  },
  {
    district_id: 'de80f7ed-ce57-45e9-ae21-cd7f3537343e',
    category: 'Bara',
    count: 500,
  },
  {
    district_id: 'de80f7ed-ce57-45e9-ae21-cd7f3537343e',
    category: 'Otaq/Dera',
    count: 572,
  },
  {
    district_id: 'de80f7ed-ce57-45e9-ae21-cd7f3537343e',
    category: 'Private Office',
    count: 1163,
  },
  {
    district_id: 'de80f7ed-ce57-45e9-ae21-cd7f3537343e',
    category: 'Other',
    count: 775,
  },
  {
    district_id: '5f069472-fcd4-41b2-b8b3-25487fe2408d',
    category: 'Home',
    count: 314824,
  },
  {
    district_id: '5f069472-fcd4-41b2-b8b3-25487fe2408d',
    category: 'Orphan/Old Home',
    count: 77,
  },
  {
    district_id: '5f069472-fcd4-41b2-b8b3-25487fe2408d',
    category: 'Hostel',
    count: 675,
  },
  {
    district_id: '5f069472-fcd4-41b2-b8b3-25487fe2408d',
    category: 'Hospital',
    count: 492,
  },
  {
    district_id: '5f069472-fcd4-41b2-b8b3-25487fe2408d',
    category: 'School',
    count: 3951,
  },
  {
    district_id: '5f069472-fcd4-41b2-b8b3-25487fe2408d',
    category: 'College',
    count: 251,
  },
  {
    district_id: '5f069472-fcd4-41b2-b8b3-25487fe2408d',
    category: 'University/Campus',
    count: 30,
  },
  {
    district_id: '5f069472-fcd4-41b2-b8b3-25487fe2408d',
    category: 'Govt. Office',
    count: 695,
  },
  {
    district_id: '5f069472-fcd4-41b2-b8b3-25487fe2408d',
    category: 'Police Station',
    count: 111,
  },
  {
    district_id: '5f069472-fcd4-41b2-b8b3-25487fe2408d',
    category: 'Post Office',
    count: 184,
  },
  {
    district_id: '5f069472-fcd4-41b2-b8b3-25487fe2408d',
    category: 'Jail',
    count: 16,
  },
  {
    district_id: '5f069472-fcd4-41b2-b8b3-25487fe2408d',
    category: 'Retail Shop',
    count: 20934,
  },
  {
    district_id: '5f069472-fcd4-41b2-b8b3-25487fe2408d',
    category: 'Wholesale Shop',
    count: 2106,
  },
  {
    district_id: '5f069472-fcd4-41b2-b8b3-25487fe2408d',
    category: 'Service Shop',
    count: 6882,
  },
  {
    district_id: '5f069472-fcd4-41b2-b8b3-25487fe2408d',
    category: 'Production Shop',
    count: 1256,
  },
  {
    district_id: '5f069472-fcd4-41b2-b8b3-25487fe2408d',
    category: 'Factory',
    count: 213,
  },
  {
    district_id: '5f069472-fcd4-41b2-b8b3-25487fe2408d',
    category: 'Bank',
    count: 429,
  },
  {
    district_id: '5f069472-fcd4-41b2-b8b3-25487fe2408d',
    category: 'Mosque',
    count: 2796,
  },
  {
    district_id: '5f069472-fcd4-41b2-b8b3-25487fe2408d',
    category: 'Madrisah',
    count: 927,
  },
  {
    district_id: '5f069472-fcd4-41b2-b8b3-25487fe2408d',
    category: 'Hotel',
    count: 542,
  },
  {
    district_id: '5f069472-fcd4-41b2-b8b3-25487fe2408d',
    category: 'Bara',
    count: 872,
  },
  {
    district_id: '5f069472-fcd4-41b2-b8b3-25487fe2408d',
    category: 'Otaq/Dera',
    count: 1077,
  },
  {
    district_id: '5f069472-fcd4-41b2-b8b3-25487fe2408d',
    category: 'Private Office',
    count: 2314,
  },
  {
    district_id: '5f069472-fcd4-41b2-b8b3-25487fe2408d',
    category: 'Other',
    count: 1432,
  },
  {
    district_id: '6c276cbe-6e83-41be-8e0a-09e2e61099d0',
    category: 'Home',
    count: 454122,
  },
  {
    district_id: '6c276cbe-6e83-41be-8e0a-09e2e61099d0',
    category: 'Orphan/Old Home',
    count: 121,
  },
  {
    district_id: '6c276cbe-6e83-41be-8e0a-09e2e61099d0',
    category: 'Hostel',
    count: 923,
  },
  {
    district_id: '6c276cbe-6e83-41be-8e0a-09e2e61099d0',
    category: 'Hospital',
    count: 761,
  },
  {
    district_id: '6c276cbe-6e83-41be-8e0a-09e2e61099d0',
    category: 'School',
    count: 7355,
  },
  {
    district_id: '6c276cbe-6e83-41be-8e0a-09e2e61099d0',
    category: 'College',
    count: 410,
  },
  {
    district_id: '6c276cbe-6e83-41be-8e0a-09e2e61099d0',
    category: 'University/Campus',
    count: 58,
  },
  {
    district_id: '6c276cbe-6e83-41be-8e0a-09e2e61099d0',
    category: 'Govt. Office',
    count: 1075,
  },
  {
    district_id: '6c276cbe-6e83-41be-8e0a-09e2e61099d0',
    category: 'Police Station',
    count: 195,
  },
  {
    district_id: '6c276cbe-6e83-41be-8e0a-09e2e61099d0',
    category: 'Post Office',
    count: 263,
  },
  {
    district_id: '6c276cbe-6e83-41be-8e0a-09e2e61099d0',
    category: 'Jail',
    count: 22,
  },
  {
    district_id: '6c276cbe-6e83-41be-8e0a-09e2e61099d0',
    category: 'Retail Shop',
    count: 29194,
  },
  {
    district_id: '6c276cbe-6e83-41be-8e0a-09e2e61099d0',
    category: 'Wholesale Shop',
    count: 3053,
  },
  {
    district_id: '6c276cbe-6e83-41be-8e0a-09e2e61099d0',
    category: 'Service Shop',
    count: 10645,
  },
  {
    district_id: '6c276cbe-6e83-41be-8e0a-09e2e61099d0',
    category: 'Production Shop',
    count: 2175,
  },
  {
    district_id: '6c276cbe-6e83-41be-8e0a-09e2e61099d0',
    category: 'Factory',
    count: 385,
  },
  {
    district_id: '6c276cbe-6e83-41be-8e0a-09e2e61099d0',
    category: 'Bank',
    count: 638,
  },
  {
    district_id: '6c276cbe-6e83-41be-8e0a-09e2e61099d0',
    category: 'Mosque',
    count: 4276,
  },
  {
    district_id: '6c276cbe-6e83-41be-8e0a-09e2e61099d0',
    category: 'Madrisah',
    count: 1546,
  },
  {
    district_id: '6c276cbe-6e83-41be-8e0a-09e2e61099d0',
    category: 'Hotel',
    count: 873,
  },
  {
    district_id: '6c276cbe-6e83-41be-8e0a-09e2e61099d0',
    category: 'Bara',
    count: 1414,
  },
  {
    district_id: '6c276cbe-6e83-41be-8e0a-09e2e61099d0',
    category: 'Otaq/Dera',
    count: 1639,
  },
  {
    district_id: '6c276cbe-6e83-41be-8e0a-09e2e61099d0',
    category: 'Private Office',
    count: 3412,
  },
  {
    district_id: '6c276cbe-6e83-41be-8e0a-09e2e61099d0',
    category: 'Other',
    count: 2349,
  },
  {
    district_id: '1ce7d40b-d169-4d9b-b5c5-94e700858590',
    category: 'Home',
    count: 367806,
  },
  {
    district_id: '1ce7d40b-d169-4d9b-b5c5-94e700858590',
    category: 'Orphan/Old Home',
    count: 93,
  },
  {
    district_id: '1ce7d40b-d169-4d9b-b5c5-94e700858590',
    category: 'Hostel',
    count: 861,
  },
  {
    district_id: '1ce7d40b-d169-4d9b-b5c5-94e700858590',
    category: 'Hospital',
    count: 633,
  },
  {
    district_id: '1ce7d40b-d169-4d9b-b5c5-94e700858590',
    category: 'School',
    count: 5167,
  },
  {
    district_id: '1ce7d40b-d169-4d9b-b5c5-94e700858590',
    category: 'College',
    count: 270,
  },
  {
    district_id: '1ce7d40b-d169-4d9b-b5c5-94e700858590',
    category: 'University/Campus',
    count: 35,
  },
  {
    district_id: '1ce7d40b-d169-4d9b-b5c5-94e700858590',
    category: 'Govt. Office',
    count: 673,
  },
  {
    district_id: '1ce7d40b-d169-4d9b-b5c5-94e700858590',
    category: 'Police Station',
    count: 145,
  },
  {
    district_id: '1ce7d40b-d169-4d9b-b5c5-94e700858590',
    category: 'Post Office',
    count: 195,
  },
  {
    district_id: '1ce7d40b-d169-4d9b-b5c5-94e700858590',
    category: 'Jail',
    count: 21,
  },
  {
    district_id: '1ce7d40b-d169-4d9b-b5c5-94e700858590',
    category: 'Retail Shop',
    count: 20558,
  },
  {
    district_id: '1ce7d40b-d169-4d9b-b5c5-94e700858590',
    category: 'Wholesale Shop',
    count: 2297,
  },
  {
    district_id: '1ce7d40b-d169-4d9b-b5c5-94e700858590',
    category: 'Service Shop',
    count: 8165,
  },
  {
    district_id: '1ce7d40b-d169-4d9b-b5c5-94e700858590',
    category: 'Production Shop',
    count: 1427,
  },
  {
    district_id: '1ce7d40b-d169-4d9b-b5c5-94e700858590',
    category: 'Factory',
    count: 312,
  },
  {
    district_id: '1ce7d40b-d169-4d9b-b5c5-94e700858590',
    category: 'Bank',
    count: 490,
  },
  {
    district_id: '1ce7d40b-d169-4d9b-b5c5-94e700858590',
    category: 'Mosque',
    count: 3265,
  },
  {
    district_id: '1ce7d40b-d169-4d9b-b5c5-94e700858590',
    category: 'Madrisah',
    count: 1234,
  },
  {
    district_id: '1ce7d40b-d169-4d9b-b5c5-94e700858590',
    category: 'Hotel',
    count: 502,
  },
  {
    district_id: '1ce7d40b-d169-4d9b-b5c5-94e700858590',
    category: 'Bara',
    count: 1056,
  },
  {
    district_id: '1ce7d40b-d169-4d9b-b5c5-94e700858590',
    category: 'Otaq/Dera',
    count: 1486,
  },
  {
    district_id: '1ce7d40b-d169-4d9b-b5c5-94e700858590',
    category: 'Private Office',
    count: 2599,
  },
  {
    district_id: '1ce7d40b-d169-4d9b-b5c5-94e700858590',
    category: 'Other',
    count: 1728,
  },
  {
    district_id: '80860949-4777-45bf-bef6-7c7d5fdbd6c9',
    category: 'Home',
    count: 272411,
  },
  {
    district_id: '80860949-4777-45bf-bef6-7c7d5fdbd6c9',
    category: 'Orphan/Old Home',
    count: 95,
  },
  {
    district_id: '80860949-4777-45bf-bef6-7c7d5fdbd6c9',
    category: 'Hostel',
    count: 674,
  },
  {
    district_id: '80860949-4777-45bf-bef6-7c7d5fdbd6c9',
    category: 'Hospital',
    count: 435,
  },
  {
    district_id: '80860949-4777-45bf-bef6-7c7d5fdbd6c9',
    category: 'School',
    count: 3875,
  },
  {
    district_id: '80860949-4777-45bf-bef6-7c7d5fdbd6c9',
    category: 'College',
    count: 277,
  },
  {
    district_id: '80860949-4777-45bf-bef6-7c7d5fdbd6c9',
    category: 'University/Campus',
    count: 33,
  },
  {
    district_id: '80860949-4777-45bf-bef6-7c7d5fdbd6c9',
    category: 'Govt. Office',
    count: 731,
  },
  {
    district_id: '80860949-4777-45bf-bef6-7c7d5fdbd6c9',
    category: 'Police Station',
    count: 140,
  },
  {
    district_id: '80860949-4777-45bf-bef6-7c7d5fdbd6c9',
    category: 'Post Office',
    count: 192,
  },
  {
    district_id: '80860949-4777-45bf-bef6-7c7d5fdbd6c9',
    category: 'Jail',
    count: 17,
  },
  {
    district_id: '80860949-4777-45bf-bef6-7c7d5fdbd6c9',
    category: 'Retail Shop',
    count: 22832,
  },
  {
    district_id: '80860949-4777-45bf-bef6-7c7d5fdbd6c9',
    category: 'Wholesale Shop',
    count: 2247,
  },
  {
    district_id: '80860949-4777-45bf-bef6-7c7d5fdbd6c9',
    category: 'Service Shop',
    count: 6932,
  },
  {
    district_id: '80860949-4777-45bf-bef6-7c7d5fdbd6c9',
    category: 'Production Shop',
    count: 1429,
  },
  {
    district_id: '80860949-4777-45bf-bef6-7c7d5fdbd6c9',
    category: 'Factory',
    count: 251,
  },
  {
    district_id: '80860949-4777-45bf-bef6-7c7d5fdbd6c9',
    category: 'Bank',
    count: 460,
  },
  {
    district_id: '80860949-4777-45bf-bef6-7c7d5fdbd6c9',
    category: 'Mosque',
    count: 3060,
  },
  {
    district_id: '80860949-4777-45bf-bef6-7c7d5fdbd6c9',
    category: 'Madrisah',
    count: 1125,
  },
  {
    district_id: '80860949-4777-45bf-bef6-7c7d5fdbd6c9',
    category: 'Hotel',
    count: 539,
  },
  {
    district_id: '80860949-4777-45bf-bef6-7c7d5fdbd6c9',
    category: 'Bara',
    count: 831,
  },
  {
    district_id: '80860949-4777-45bf-bef6-7c7d5fdbd6c9',
    category: 'Otaq/Dera',
    count: 1088,
  },
  {
    district_id: '80860949-4777-45bf-bef6-7c7d5fdbd6c9',
    category: 'Private Office',
    count: 2323,
  },
  {
    district_id: '80860949-4777-45bf-bef6-7c7d5fdbd6c9',
    category: 'Other',
    count: 1571,
  },
  {
    district_id: 'bb19fb88-e35c-4548-9633-ed91ad4806d8',
    category: 'Home',
    count: 256158,
  },
  {
    district_id: 'bb19fb88-e35c-4548-9633-ed91ad4806d8',
    category: 'Orphan/Old Home',
    count: 66,
  },
  {
    district_id: 'bb19fb88-e35c-4548-9633-ed91ad4806d8',
    category: 'Hostel',
    count: 547,
  },
  {
    district_id: 'bb19fb88-e35c-4548-9633-ed91ad4806d8',
    category: 'Hospital',
    count: 368,
  },
  {
    district_id: 'bb19fb88-e35c-4548-9633-ed91ad4806d8',
    category: 'School',
    count: 2877,
  },
  {
    district_id: 'bb19fb88-e35c-4548-9633-ed91ad4806d8',
    category: 'College',
    count: 184,
  },
  {
    district_id: 'bb19fb88-e35c-4548-9633-ed91ad4806d8',
    category: 'University/Campus',
    count: 24,
  },
  {
    district_id: 'bb19fb88-e35c-4548-9633-ed91ad4806d8',
    category: 'Govt. Office',
    count: 498,
  },
  {
    district_id: 'bb19fb88-e35c-4548-9633-ed91ad4806d8',
    category: 'Police Station',
    count: 106,
  },
  {
    district_id: 'bb19fb88-e35c-4548-9633-ed91ad4806d8',
    category: 'Post Office',
    count: 117,
  },
  {
    district_id: 'bb19fb88-e35c-4548-9633-ed91ad4806d8',
    category: 'Jail',
    count: 12,
  },
  {
    district_id: 'bb19fb88-e35c-4548-9633-ed91ad4806d8',
    category: 'Retail Shop',
    count: 16736,
  },
  {
    district_id: 'bb19fb88-e35c-4548-9633-ed91ad4806d8',
    category: 'Wholesale Shop',
    count: 1679,
  },
  {
    district_id: 'bb19fb88-e35c-4548-9633-ed91ad4806d8',
    category: 'Service Shop',
    count: 4582,
  },
  {
    district_id: 'bb19fb88-e35c-4548-9633-ed91ad4806d8',
    category: 'Production Shop',
    count: 1025,
  },
  {
    district_id: 'bb19fb88-e35c-4548-9633-ed91ad4806d8',
    category: 'Factory',
    count: 200,
  },
  {
    district_id: 'bb19fb88-e35c-4548-9633-ed91ad4806d8',
    category: 'Bank',
    count: 321,
  },
  {
    district_id: 'bb19fb88-e35c-4548-9633-ed91ad4806d8',
    category: 'Mosque',
    count: 2163,
  },
  {
    district_id: 'bb19fb88-e35c-4548-9633-ed91ad4806d8',
    category: 'Madrisah',
    count: 771,
  },
  {
    district_id: 'bb19fb88-e35c-4548-9633-ed91ad4806d8',
    category: 'Hotel',
    count: 443,
  },
  {
    district_id: 'bb19fb88-e35c-4548-9633-ed91ad4806d8',
    category: 'Bara',
    count: 675,
  },
  {
    district_id: 'bb19fb88-e35c-4548-9633-ed91ad4806d8',
    category: 'Otaq/Dera',
    count: 976,
  },
  {
    district_id: 'bb19fb88-e35c-4548-9633-ed91ad4806d8',
    category: 'Private Office',
    count: 2188,
  },
  {
    district_id: 'bb19fb88-e35c-4548-9633-ed91ad4806d8',
    category: 'Other',
    count: 1280,
  },
  {
    district_id: '64fd9bde-46d3-4de4-8975-e1f9c8a43a88',
    category: 'Home',
    count: 190374,
  },
  {
    district_id: '64fd9bde-46d3-4de4-8975-e1f9c8a43a88',
    category: 'Orphan/Old Home',
    count: 46,
  },
  {
    district_id: '64fd9bde-46d3-4de4-8975-e1f9c8a43a88',
    category: 'Hostel',
    count: 419,
  },
  {
    district_id: '64fd9bde-46d3-4de4-8975-e1f9c8a43a88',
    category: 'Hospital',
    count: 354,
  },
  {
    district_id: '64fd9bde-46d3-4de4-8975-e1f9c8a43a88',
    category: 'School',
    count: 3033,
  },
  {
    district_id: '64fd9bde-46d3-4de4-8975-e1f9c8a43a88',
    category: 'College',
    count: 186,
  },
  {
    district_id: '64fd9bde-46d3-4de4-8975-e1f9c8a43a88',
    category: 'University/Campus',
    count: 21,
  },
  {
    district_id: '64fd9bde-46d3-4de4-8975-e1f9c8a43a88',
    category: 'Govt. Office',
    count: 471,
  },
  {
    district_id: '64fd9bde-46d3-4de4-8975-e1f9c8a43a88',
    category: 'Police Station',
    count: 88,
  },
  {
    district_id: '64fd9bde-46d3-4de4-8975-e1f9c8a43a88',
    category: 'Post Office',
    count: 113,
  },
  {
    district_id: '64fd9bde-46d3-4de4-8975-e1f9c8a43a88',
    category: 'Jail',
    count: 10,
  },
  {
    district_id: '64fd9bde-46d3-4de4-8975-e1f9c8a43a88',
    category: 'Retail Shop',
    count: 12055,
  },
  {
    district_id: '64fd9bde-46d3-4de4-8975-e1f9c8a43a88',
    category: 'Wholesale Shop',
    count: 1291,
  },
  {
    district_id: '64fd9bde-46d3-4de4-8975-e1f9c8a43a88',
    category: 'Service Shop',
    count: 3768,
  },
  {
    district_id: '64fd9bde-46d3-4de4-8975-e1f9c8a43a88',
    category: 'Production Shop',
    count: 834,
  },
  {
    district_id: '64fd9bde-46d3-4de4-8975-e1f9c8a43a88',
    category: 'Factory',
    count: 173,
  },
  {
    district_id: '64fd9bde-46d3-4de4-8975-e1f9c8a43a88',
    category: 'Bank',
    count: 266,
  },
  {
    district_id: '64fd9bde-46d3-4de4-8975-e1f9c8a43a88',
    category: 'Mosque',
    count: 1776,
  },
  {
    district_id: '64fd9bde-46d3-4de4-8975-e1f9c8a43a88',
    category: 'Madrisah',
    count: 651,
  },
  {
    district_id: '64fd9bde-46d3-4de4-8975-e1f9c8a43a88',
    category: 'Hotel',
    count: 292,
  },
  {
    district_id: '64fd9bde-46d3-4de4-8975-e1f9c8a43a88',
    category: 'Bara',
    count: 568,
  },
  {
    district_id: '64fd9bde-46d3-4de4-8975-e1f9c8a43a88',
    category: 'Otaq/Dera',
    count: 658,
  },
  {
    district_id: '64fd9bde-46d3-4de4-8975-e1f9c8a43a88',
    category: 'Private Office',
    count: 1593,
  },
  {
    district_id: '64fd9bde-46d3-4de4-8975-e1f9c8a43a88',
    category: 'Other',
    count: 1006,
  },
  {
    district_id: '8745d901-95de-4fce-a05d-60ae6a75ed3d',
    category: 'Home',
    count: 186591,
  },
  {
    district_id: '8745d901-95de-4fce-a05d-60ae6a75ed3d',
    category: 'Orphan/Old Home',
    count: 62,
  },
  {
    district_id: '8745d901-95de-4fce-a05d-60ae6a75ed3d',
    category: 'Hostel',
    count: 430,
  },
  {
    district_id: '8745d901-95de-4fce-a05d-60ae6a75ed3d',
    category: 'Hospital',
    count: 358,
  },
  {
    district_id: '8745d901-95de-4fce-a05d-60ae6a75ed3d',
    category: 'School',
    count: 2612,
  },
  {
    district_id: '8745d901-95de-4fce-a05d-60ae6a75ed3d',
    category: 'College',
    count: 174,
  },
  {
    district_id: '8745d901-95de-4fce-a05d-60ae6a75ed3d',
    category: 'University/Campus',
    count: 22,
  },
  {
    district_id: '8745d901-95de-4fce-a05d-60ae6a75ed3d',
    category: 'Govt. Office',
    count: 458,
  },
  {
    district_id: '8745d901-95de-4fce-a05d-60ae6a75ed3d',
    category: 'Police Station',
    count: 104,
  },
  {
    district_id: '8745d901-95de-4fce-a05d-60ae6a75ed3d',
    category: 'Post Office',
    count: 116,
  },
  {
    district_id: '8745d901-95de-4fce-a05d-60ae6a75ed3d',
    category: 'Jail',
    count: 12,
  },
  {
    district_id: '8745d901-95de-4fce-a05d-60ae6a75ed3d',
    category: 'Retail Shop',
    count: 15939,
  },
  {
    district_id: '8745d901-95de-4fce-a05d-60ae6a75ed3d',
    category: 'Wholesale Shop',
    count: 1341,
  },
  {
    district_id: '8745d901-95de-4fce-a05d-60ae6a75ed3d',
    category: 'Service Shop',
    count: 4225,
  },
  {
    district_id: '8745d901-95de-4fce-a05d-60ae6a75ed3d',
    category: 'Production Shop',
    count: 827,
  },
  {
    district_id: '8745d901-95de-4fce-a05d-60ae6a75ed3d',
    category: 'Factory',
    count: 183,
  },
  {
    district_id: '8745d901-95de-4fce-a05d-60ae6a75ed3d',
    category: 'Bank',
    count: 347,
  },
  {
    district_id: '8745d901-95de-4fce-a05d-60ae6a75ed3d',
    category: 'Mosque',
    count: 2076,
  },
  {
    district_id: '8745d901-95de-4fce-a05d-60ae6a75ed3d',
    category: 'Madrisah',
    count: 757,
  },
  {
    district_id: '8745d901-95de-4fce-a05d-60ae6a75ed3d',
    category: 'Hotel',
    count: 392,
  },
  {
    district_id: '8745d901-95de-4fce-a05d-60ae6a75ed3d',
    category: 'Bara',
    count: 631,
  },
  {
    district_id: '8745d901-95de-4fce-a05d-60ae6a75ed3d',
    category: 'Otaq/Dera',
    count: 910,
  },
  {
    district_id: '8745d901-95de-4fce-a05d-60ae6a75ed3d',
    category: 'Private Office',
    count: 2056,
  },
  {
    district_id: '8745d901-95de-4fce-a05d-60ae6a75ed3d',
    category: 'Other',
    count: 989,
  },
  {
    district_id: '550a887b-7ac8-45b7-9323-33b3cdc40e0f',
    category: 'Home',
    count: 237160,
  },
  {
    district_id: '550a887b-7ac8-45b7-9323-33b3cdc40e0f',
    category: 'Orphan/Old Home',
    count: 68,
  },
  {
    district_id: '550a887b-7ac8-45b7-9323-33b3cdc40e0f',
    category: 'Hostel',
    count: 546,
  },
  {
    district_id: '550a887b-7ac8-45b7-9323-33b3cdc40e0f',
    category: 'Hospital',
    count: 485,
  },
  {
    district_id: '550a887b-7ac8-45b7-9323-33b3cdc40e0f',
    category: 'School',
    count: 3921,
  },
  {
    district_id: '550a887b-7ac8-45b7-9323-33b3cdc40e0f',
    category: 'College',
    count: 211,
  },
  {
    district_id: '550a887b-7ac8-45b7-9323-33b3cdc40e0f',
    category: 'University/Campus',
    count: 32,
  },
  {
    district_id: '550a887b-7ac8-45b7-9323-33b3cdc40e0f',
    category: 'Govt. Office',
    count: 664,
  },
  {
    district_id: '550a887b-7ac8-45b7-9323-33b3cdc40e0f',
    category: 'Police Station',
    count: 110,
  },
  {
    district_id: '550a887b-7ac8-45b7-9323-33b3cdc40e0f',
    category: 'Post Office',
    count: 158,
  },
  {
    district_id: '550a887b-7ac8-45b7-9323-33b3cdc40e0f',
    category: 'Jail',
    count: 16,
  },
  {
    district_id: '550a887b-7ac8-45b7-9323-33b3cdc40e0f',
    category: 'Retail Shop',
    count: 16332,
  },
  {
    district_id: '550a887b-7ac8-45b7-9323-33b3cdc40e0f',
    category: 'Wholesale Shop',
    count: 2023,
  },
  {
    district_id: '550a887b-7ac8-45b7-9323-33b3cdc40e0f',
    category: 'Service Shop',
    count: 7014,
  },
  {
    district_id: '550a887b-7ac8-45b7-9323-33b3cdc40e0f',
    category: 'Production Shop',
    count: 1086,
  },
  {
    district_id: '550a887b-7ac8-45b7-9323-33b3cdc40e0f',
    category: 'Factory',
    count: 198,
  },
  {
    district_id: '550a887b-7ac8-45b7-9323-33b3cdc40e0f',
    category: 'Bank',
    count: 363,
  },
  {
    district_id: '550a887b-7ac8-45b7-9323-33b3cdc40e0f',
    category: 'Mosque',
    count: 2917,
  },
  {
    district_id: '550a887b-7ac8-45b7-9323-33b3cdc40e0f',
    category: 'Madrisah',
    count: 1050,
  },
  {
    district_id: '550a887b-7ac8-45b7-9323-33b3cdc40e0f',
    category: 'Hotel',
    count: 447,
  },
  {
    district_id: '550a887b-7ac8-45b7-9323-33b3cdc40e0f',
    category: 'Bara',
    count: 819,
  },
  {
    district_id: '550a887b-7ac8-45b7-9323-33b3cdc40e0f',
    category: 'Otaq/Dera',
    count: 940,
  },
  {
    district_id: '550a887b-7ac8-45b7-9323-33b3cdc40e0f',
    category: 'Private Office',
    count: 2440,
  },
  {
    district_id: '550a887b-7ac8-45b7-9323-33b3cdc40e0f',
    category: 'Other',
    count: 1437,
  },
  {
    district_id: '9fa3ae64-0f13-43e7-8e0c-6fd5debb906a',
    category: 'Home',
    count: 262401,
  },
  {
    district_id: '9fa3ae64-0f13-43e7-8e0c-6fd5debb906a',
    category: 'Orphan/Old Home',
    count: 89,
  },
  {
    district_id: '9fa3ae64-0f13-43e7-8e0c-6fd5debb906a',
    category: 'Hostel',
    count: 731,
  },
  {
    district_id: '9fa3ae64-0f13-43e7-8e0c-6fd5debb906a',
    category: 'Hospital',
    count: 511,
  },
  {
    district_id: '9fa3ae64-0f13-43e7-8e0c-6fd5debb906a',
    category: 'School',
    count: 3668,
  },
  {
    district_id: '9fa3ae64-0f13-43e7-8e0c-6fd5debb906a',
    category: 'College',
    count: 284,
  },
  {
    district_id: '9fa3ae64-0f13-43e7-8e0c-6fd5debb906a',
    category: 'University/Campus',
    count: 35,
  },
  {
    district_id: '9fa3ae64-0f13-43e7-8e0c-6fd5debb906a',
    category: 'Govt. Office',
    count: 631,
  },
  {
    district_id: '9fa3ae64-0f13-43e7-8e0c-6fd5debb906a',
    category: 'Police Station',
    count: 129,
  },
  {
    district_id: '9fa3ae64-0f13-43e7-8e0c-6fd5debb906a',
    category: 'Post Office',
    count: 159,
  },
  {
    district_id: '9fa3ae64-0f13-43e7-8e0c-6fd5debb906a',
    category: 'Jail',
    count: 16,
  },
  {
    district_id: '9fa3ae64-0f13-43e7-8e0c-6fd5debb906a',
    category: 'Retail Shop',
    count: 18919,
  },
  {
    district_id: '9fa3ae64-0f13-43e7-8e0c-6fd5debb906a',
    category: 'Wholesale Shop',
    count: 2194,
  },
  {
    district_id: '9fa3ae64-0f13-43e7-8e0c-6fd5debb906a',
    category: 'Service Shop',
    count: 7262,
  },
  {
    district_id: '9fa3ae64-0f13-43e7-8e0c-6fd5debb906a',
    category: 'Production Shop',
    count: 1167,
  },
  {
    district_id: '9fa3ae64-0f13-43e7-8e0c-6fd5debb906a',
    category: 'Factory',
    count: 282,
  },
  {
    district_id: '9fa3ae64-0f13-43e7-8e0c-6fd5debb906a',
    category: 'Bank',
    count: 430,
  },
  {
    district_id: '9fa3ae64-0f13-43e7-8e0c-6fd5debb906a',
    category: 'Mosque',
    count: 3273,
  },
  {
    district_id: '9fa3ae64-0f13-43e7-8e0c-6fd5debb906a',
    category: 'Madrisah',
    count: 1055,
  },
  {
    district_id: '9fa3ae64-0f13-43e7-8e0c-6fd5debb906a',
    category: 'Hotel',
    count: 487,
  },
  {
    district_id: '9fa3ae64-0f13-43e7-8e0c-6fd5debb906a',
    category: 'Bara',
    count: 885,
  },
  {
    district_id: '9fa3ae64-0f13-43e7-8e0c-6fd5debb906a',
    category: 'Otaq/Dera',
    count: 1320,
  },
  {
    district_id: '9fa3ae64-0f13-43e7-8e0c-6fd5debb906a',
    category: 'Private Office',
    count: 2311,
  },
  {
    district_id: '9fa3ae64-0f13-43e7-8e0c-6fd5debb906a',
    category: 'Other',
    count: 1627,
  },
  {
    district_id: '5ef906cd-a529-4491-9068-af797731b54d',
    category: 'Home',
    count: 223571,
  },
  {
    district_id: '5ef906cd-a529-4491-9068-af797731b54d',
    category: 'Orphan/Old Home',
    count: 61,
  },
  {
    district_id: '5ef906cd-a529-4491-9068-af797731b54d',
    category: 'Hostel',
    count: 481,
  },
  {
    district_id: '5ef906cd-a529-4491-9068-af797731b54d',
    category: 'Hospital',
    count: 393,
  },
  {
    district_id: '5ef906cd-a529-4491-9068-af797731b54d',
    category: 'School',
    count: 2856,
  },
  {
    district_id: '5ef906cd-a529-4491-9068-af797731b54d',
    category: 'College',
    count: 203,
  },
  {
    district_id: '5ef906cd-a529-4491-9068-af797731b54d',
    category: 'University/Campus',
    count: 26,
  },
  {
    district_id: '5ef906cd-a529-4491-9068-af797731b54d',
    category: 'Govt. Office',
    count: 430,
  },
  {
    district_id: '5ef906cd-a529-4491-9068-af797731b54d',
    category: 'Police Station',
    count: 109,
  },
  {
    district_id: '5ef906cd-a529-4491-9068-af797731b54d',
    category: 'Post Office',
    count: 113,
  },
  {
    district_id: '5ef906cd-a529-4491-9068-af797731b54d',
    category: 'Jail',
    count: 12,
  },
  {
    district_id: '5ef906cd-a529-4491-9068-af797731b54d',
    category: 'Retail Shop',
    count: 15223,
  },
  {
    district_id: '5ef906cd-a529-4491-9068-af797731b54d',
    category: 'Wholesale Shop',
    count: 1420,
  },
  {
    district_id: '5ef906cd-a529-4491-9068-af797731b54d',
    category: 'Service Shop',
    count: 4217,
  },
  {
    district_id: '5ef906cd-a529-4491-9068-af797731b54d',
    category: 'Production Shop',
    count: 1085,
  },
  {
    district_id: '5ef906cd-a529-4491-9068-af797731b54d',
    category: 'Factory',
    count: 166,
  },
  {
    district_id: '5ef906cd-a529-4491-9068-af797731b54d',
    category: 'Bank',
    count: 280,
  },
  {
    district_id: '5ef906cd-a529-4491-9068-af797731b54d',
    category: 'Mosque',
    count: 2407,
  },
  {
    district_id: '5ef906cd-a529-4491-9068-af797731b54d',
    category: 'Madrisah',
    count: 701,
  },
  {
    district_id: '5ef906cd-a529-4491-9068-af797731b54d',
    category: 'Hotel',
    count: 410,
  },
  {
    district_id: '5ef906cd-a529-4491-9068-af797731b54d',
    category: 'Bara',
    count: 651,
  },
  {
    district_id: '5ef906cd-a529-4491-9068-af797731b54d',
    category: 'Otaq/Dera',
    count: 801,
  },
  {
    district_id: '5ef906cd-a529-4491-9068-af797731b54d',
    category: 'Private Office',
    count: 1571,
  },
  {
    district_id: '5ef906cd-a529-4491-9068-af797731b54d',
    category: 'Other',
    count: 1253,
  },
  {
    district_id: 'bdc9dee5-5f0d-404a-bf9b-bdd8de0125d4',
    category: 'Home',
    count: 283406,
  },
  {
    district_id: 'bdc9dee5-5f0d-404a-bf9b-bdd8de0125d4',
    category: 'Orphan/Old Home',
    count: 95,
  },
  {
    district_id: 'bdc9dee5-5f0d-404a-bf9b-bdd8de0125d4',
    category: 'Hostel',
    count: 716,
  },
  {
    district_id: 'bdc9dee5-5f0d-404a-bf9b-bdd8de0125d4',
    category: 'Hospital',
    count: 581,
  },
  {
    district_id: 'bdc9dee5-5f0d-404a-bf9b-bdd8de0125d4',
    category: 'School',
    count: 4752,
  },
  {
    district_id: 'bdc9dee5-5f0d-404a-bf9b-bdd8de0125d4',
    category: 'College',
    count: 281,
  },
  {
    district_id: 'bdc9dee5-5f0d-404a-bf9b-bdd8de0125d4',
    category: 'University/Campus',
    count: 35,
  },
  {
    district_id: 'bdc9dee5-5f0d-404a-bf9b-bdd8de0125d4',
    category: 'Govt. Office',
    count: 782,
  },
  {
    district_id: 'bdc9dee5-5f0d-404a-bf9b-bdd8de0125d4',
    category: 'Police Station',
    count: 126,
  },
  {
    district_id: 'bdc9dee5-5f0d-404a-bf9b-bdd8de0125d4',
    category: 'Post Office',
    count: 164,
  },
  {
    district_id: 'bdc9dee5-5f0d-404a-bf9b-bdd8de0125d4',
    category: 'Jail',
    count: 19,
  },
  {
    district_id: 'bdc9dee5-5f0d-404a-bf9b-bdd8de0125d4',
    category: 'Retail Shop',
    count: 20321,
  },
  {
    district_id: 'bdc9dee5-5f0d-404a-bf9b-bdd8de0125d4',
    category: 'Wholesale Shop',
    count: 2210,
  },
  {
    district_id: 'bdc9dee5-5f0d-404a-bf9b-bdd8de0125d4',
    category: 'Service Shop',
    count: 7134,
  },
  {
    district_id: 'bdc9dee5-5f0d-404a-bf9b-bdd8de0125d4',
    category: 'Production Shop',
    count: 1451,
  },
  {
    district_id: 'bdc9dee5-5f0d-404a-bf9b-bdd8de0125d4',
    category: 'Factory',
    count: 263,
  },
  {
    district_id: 'bdc9dee5-5f0d-404a-bf9b-bdd8de0125d4',
    category: 'Bank',
    count: 482,
  },
  {
    district_id: 'bdc9dee5-5f0d-404a-bf9b-bdd8de0125d4',
    category: 'Mosque',
    count: 3072,
  },
  {
    district_id: 'bdc9dee5-5f0d-404a-bf9b-bdd8de0125d4',
    category: 'Madrisah',
    count: 1144,
  },
  {
    district_id: 'bdc9dee5-5f0d-404a-bf9b-bdd8de0125d4',
    category: 'Hotel',
    count: 502,
  },
  {
    district_id: 'bdc9dee5-5f0d-404a-bf9b-bdd8de0125d4',
    category: 'Bara',
    count: 831,
  },
  {
    district_id: 'bdc9dee5-5f0d-404a-bf9b-bdd8de0125d4',
    category: 'Otaq/Dera',
    count: 1115,
  },
  {
    district_id: 'bdc9dee5-5f0d-404a-bf9b-bdd8de0125d4',
    category: 'Private Office',
    count: 2448,
  },
  {
    district_id: 'bdc9dee5-5f0d-404a-bf9b-bdd8de0125d4',
    category: 'Other',
    count: 1433,
  },
  {
    district_id: '569ef481-5ecf-432a-a881-865292a07dcc',
    category: 'Home',
    count: 322610,
  },
  {
    district_id: '569ef481-5ecf-432a-a881-865292a07dcc',
    category: 'Orphan/Old Home',
    count: 95,
  },
  {
    district_id: '569ef481-5ecf-432a-a881-865292a07dcc',
    category: 'Hostel',
    count: 642,
  },
  {
    district_id: '569ef481-5ecf-432a-a881-865292a07dcc',
    category: 'Hospital',
    count: 486,
  },
  {
    district_id: '569ef481-5ecf-432a-a881-865292a07dcc',
    category: 'School',
    count: 4411,
  },
  {
    district_id: '569ef481-5ecf-432a-a881-865292a07dcc',
    category: 'College',
    count: 283,
  },
  {
    district_id: '569ef481-5ecf-432a-a881-865292a07dcc',
    category: 'University/Campus',
    count: 40,
  },
  {
    district_id: '569ef481-5ecf-432a-a881-865292a07dcc',
    category: 'Govt. Office',
    count: 714,
  },
  {
    district_id: '569ef481-5ecf-432a-a881-865292a07dcc',
    category: 'Police Station',
    count: 132,
  },
  {
    district_id: '569ef481-5ecf-432a-a881-865292a07dcc',
    category: 'Post Office',
    count: 156,
  },
  {
    district_id: '569ef481-5ecf-432a-a881-865292a07dcc',
    category: 'Jail',
    count: 16,
  },
  {
    district_id: '569ef481-5ecf-432a-a881-865292a07dcc',
    category: 'Retail Shop',
    count: 19538,
  },
  {
    district_id: '569ef481-5ecf-432a-a881-865292a07dcc',
    category: 'Wholesale Shop',
    count: 1923,
  },
  {
    district_id: '569ef481-5ecf-432a-a881-865292a07dcc',
    category: 'Service Shop',
    count: 6058,
  },
  {
    district_id: '569ef481-5ecf-432a-a881-865292a07dcc',
    category: 'Production Shop',
    count: 1433,
  },
  {
    district_id: '569ef481-5ecf-432a-a881-865292a07dcc',
    category: 'Factory',
    count: 247,
  },
  {
    district_id: '569ef481-5ecf-432a-a881-865292a07dcc',
    category: 'Bank',
    count: 506,
  },
  {
    district_id: '569ef481-5ecf-432a-a881-865292a07dcc',
    category: 'Mosque',
    count: 3242,
  },
  {
    district_id: '569ef481-5ecf-432a-a881-865292a07dcc',
    category: 'Madrisah',
    count: 1126,
  },
  {
    district_id: '569ef481-5ecf-432a-a881-865292a07dcc',
    category: 'Hotel',
    count: 472,
  },
  {
    district_id: '569ef481-5ecf-432a-a881-865292a07dcc',
    category: 'Bara',
    count: 984,
  },
  {
    district_id: '569ef481-5ecf-432a-a881-865292a07dcc',
    category: 'Otaq/Dera',
    count: 1237,
  },
  {
    district_id: '569ef481-5ecf-432a-a881-865292a07dcc',
    category: 'Private Office',
    count: 2957,
  },
  {
    district_id: '569ef481-5ecf-432a-a881-865292a07dcc',
    category: 'Other',
    count: 1631,
  },
  {
    district_id: 'b7257f7f-a14d-4583-92c4-6c052d835893',
    category: 'Home',
    count: 287496,
  },
  {
    district_id: 'b7257f7f-a14d-4583-92c4-6c052d835893',
    category: 'Orphan/Old Home',
    count: 79,
  },
  {
    district_id: 'b7257f7f-a14d-4583-92c4-6c052d835893',
    category: 'Hostel',
    count: 583,
  },
  {
    district_id: 'b7257f7f-a14d-4583-92c4-6c052d835893',
    category: 'Hospital',
    count: 418,
  },
  {
    district_id: 'b7257f7f-a14d-4583-92c4-6c052d835893',
    category: 'School',
    count: 4563,
  },
  {
    district_id: 'b7257f7f-a14d-4583-92c4-6c052d835893',
    category: 'College',
    count: 240,
  },
  {
    district_id: 'b7257f7f-a14d-4583-92c4-6c052d835893',
    category: 'University/Campus',
    count: 35,
  },
  {
    district_id: 'b7257f7f-a14d-4583-92c4-6c052d835893',
    category: 'Govt. Office',
    count: 625,
  },
  {
    district_id: 'b7257f7f-a14d-4583-92c4-6c052d835893',
    category: 'Police Station',
    count: 112,
  },
  {
    district_id: 'b7257f7f-a14d-4583-92c4-6c052d835893',
    category: 'Post Office',
    count: 167,
  },
  {
    district_id: 'b7257f7f-a14d-4583-92c4-6c052d835893',
    category: 'Jail',
    count: 13,
  },
  {
    district_id: 'b7257f7f-a14d-4583-92c4-6c052d835893',
    category: 'Retail Shop',
    count: 17308,
  },
  {
    district_id: 'b7257f7f-a14d-4583-92c4-6c052d835893',
    category: 'Wholesale Shop',
    count: 1970,
  },
  {
    district_id: 'b7257f7f-a14d-4583-92c4-6c052d835893',
    category: 'Service Shop',
    count: 6068,
  },
  {
    district_id: 'b7257f7f-a14d-4583-92c4-6c052d835893',
    category: 'Production Shop',
    count: 1480,
  },
  {
    district_id: 'b7257f7f-a14d-4583-92c4-6c052d835893',
    category: 'Factory',
    count: 214,
  },
  {
    district_id: 'b7257f7f-a14d-4583-92c4-6c052d835893',
    category: 'Bank',
    count: 434,
  },
  {
    district_id: 'b7257f7f-a14d-4583-92c4-6c052d835893',
    category: 'Mosque',
    count: 2994,
  },
  {
    district_id: 'b7257f7f-a14d-4583-92c4-6c052d835893',
    category: 'Madrisah',
    count: 1051,
  },
  {
    district_id: 'b7257f7f-a14d-4583-92c4-6c052d835893',
    category: 'Hotel',
    count: 443,
  },
  {
    district_id: 'b7257f7f-a14d-4583-92c4-6c052d835893',
    category: 'Bara',
    count: 811,
  },
  {
    district_id: 'b7257f7f-a14d-4583-92c4-6c052d835893',
    category: 'Otaq/Dera',
    count: 1111,
  },
  {
    district_id: 'b7257f7f-a14d-4583-92c4-6c052d835893',
    category: 'Private Office',
    count: 2376,
  },
  {
    district_id: 'b7257f7f-a14d-4583-92c4-6c052d835893',
    category: 'Other',
    count: 1607,
  },
  {
    district_id: 'e2c6cebb-81db-404a-ad44-9f65569e7726',
    category: 'Home',
    count: 424691,
  },
  {
    district_id: 'e2c6cebb-81db-404a-ad44-9f65569e7726',
    category: 'Orphan/Old Home',
    count: 96,
  },
  {
    district_id: 'e2c6cebb-81db-404a-ad44-9f65569e7726',
    category: 'Hostel',
    count: 852,
  },
  {
    district_id: 'e2c6cebb-81db-404a-ad44-9f65569e7726',
    category: 'Hospital',
    count: 637,
  },
  {
    district_id: 'e2c6cebb-81db-404a-ad44-9f65569e7726',
    category: 'School',
    count: 5512,
  },
  {
    district_id: 'e2c6cebb-81db-404a-ad44-9f65569e7726',
    category: 'College',
    count: 349,
  },
  {
    district_id: 'e2c6cebb-81db-404a-ad44-9f65569e7726',
    category: 'University/Campus',
    count: 37,
  },
  {
    district_id: 'e2c6cebb-81db-404a-ad44-9f65569e7726',
    category: 'Govt. Office',
    count: 751,
  },
  {
    district_id: 'e2c6cebb-81db-404a-ad44-9f65569e7726',
    category: 'Police Station',
    count: 172,
  },
  {
    district_id: 'e2c6cebb-81db-404a-ad44-9f65569e7726',
    category: 'Post Office',
    count: 184,
  },
  {
    district_id: 'e2c6cebb-81db-404a-ad44-9f65569e7726',
    category: 'Jail',
    count: 18,
  },
  {
    district_id: 'e2c6cebb-81db-404a-ad44-9f65569e7726',
    category: 'Retail Shop',
    count: 21537,
  },
  {
    district_id: 'e2c6cebb-81db-404a-ad44-9f65569e7726',
    category: 'Wholesale Shop',
    count: 2100,
  },
  {
    district_id: 'e2c6cebb-81db-404a-ad44-9f65569e7726',
    category: 'Service Shop',
    count: 8105,
  },
  {
    district_id: 'e2c6cebb-81db-404a-ad44-9f65569e7726',
    category: 'Production Shop',
    count: 1691,
  },
  {
    district_id: 'e2c6cebb-81db-404a-ad44-9f65569e7726',
    category: 'Factory',
    count: 289,
  },
  {
    district_id: 'e2c6cebb-81db-404a-ad44-9f65569e7726',
    category: 'Bank',
    count: 472,
  },
  {
    district_id: 'e2c6cebb-81db-404a-ad44-9f65569e7726',
    category: 'Mosque',
    count: 3932,
  },
  {
    district_id: 'e2c6cebb-81db-404a-ad44-9f65569e7726',
    category: 'Madrisah',
    count: 1309,
  },
  {
    district_id: 'e2c6cebb-81db-404a-ad44-9f65569e7726',
    category: 'Hotel',
    count: 608,
  },
  {
    district_id: 'e2c6cebb-81db-404a-ad44-9f65569e7726',
    category: 'Bara',
    count: 1086,
  },
  {
    district_id: 'e2c6cebb-81db-404a-ad44-9f65569e7726',
    category: 'Otaq/Dera',
    count: 1623,
  },
  {
    district_id: 'e2c6cebb-81db-404a-ad44-9f65569e7726',
    category: 'Private Office',
    count: 3351,
  },
  {
    district_id: 'e2c6cebb-81db-404a-ad44-9f65569e7726',
    category: 'Other',
    count: 1920,
  },
];

// Form metadata for Access Gate
export const accessGateFormMetadata = {
  occupations: [
    'Government Analyst',
    'Investor / VC',
    'Researcher / Academic',
    'Journalist / Press',
    'Civil Society / NGO',
    'Student',
    'Entrepreneur',
    'Other',
  ],
  referralSources: [
    'Word of mouth',
    'Government announcement',
    'LinkedIn',
    'News / Press',
    'Search engine',
    'Conference / Event',
    'Other',
  ],
};

export interface AccessGateSubmission {
  email: string;
  gender: 'Male' | 'Female' | 'Prefer not to say';
  occupation: string;
  referral: string;
}

export interface AccessGateSubmissionResult {
  id: string;
  submittedAt: string;
}

// In-memory store of submitted access-gate leads (mock backend ingest)
export const accessGateSubmissionsStore: (AccessGateSubmission & AccessGateSubmissionResult)[] = [];

export function recordAccessGateSubmission(
  submission: AccessGateSubmission,
  submittedAt: string,
): AccessGateSubmissionResult {
  const record = {
    ...submission,
    id: `lead-${accessGateSubmissionsStore.length + 1}`,
    submittedAt,
  };
  accessGateSubmissionsStore.push(record);
  return { id: record.id, submittedAt: record.submittedAt };
}

// Report-download analytics is tracked only for the public Market Intelligence dashboard.
export interface ReportDownloadEvent {
  // Email of the lead captured at the access gate, when available
  email?: string;
}

export interface ReportDownloadResult {
  id: string;
  downloadedAt: string;
}

// In-memory store of report-download analytics events (mock backend ingest)
export const reportDownloadsStore: (ReportDownloadEvent & ReportDownloadResult)[] = [];

export function recordReportDownload(
  event: ReportDownloadEvent,
  downloadedAt: string,
): ReportDownloadResult {
  const record = {
    ...event,
    id: `dl-${reportDownloadsStore.length + 1}`,
    downloadedAt,
  };
  reportDownloadsStore.push(record);
  return { id: record.id, downloadedAt: record.downloadedAt };
}

/* -------------------------------------------------------------------------- */
/* Consolidated public dashboard APIs                                          */
/* The Market Intelligence dashboard is served by three endpoints:            */
/*   1. getFilters     — dropdown options for the global filter bar            */
/*   2. getCensusData  — scoped category totals (Sector Intelligence panel)    */
/*   3. getSbossData   — full district + establishment dataset (map, KPIs,     */
/*                       trending departments, license distribution)           */
/* The geographic filter is passed to both census and sboss as a parameter.   */
/* -------------------------------------------------------------------------- */

// Geographic filter accepted by the census and sboss endpoints. Each field is
// either "all" (or omitted) or a concrete division / district / city name.
export interface PublicDashboardFilters {
  division?: string;
  district?: string;
  city?: string;
}

export interface PublicFilterDistrict {
  division: string;
  district: string;
  city: string;
}

export interface PublicFilterOptions {
  divisions: string[];
  districts: PublicFilterDistrict[];
  licenseTypes: string[];
}

export interface CategoryTotal {
  category: string;
  count: number;
}

export interface SectorGroupItem {
  name: string; // establishment category name
  icon: string; // lucide icon key resolved on the client
}

// Sector Intelligence grouping — which establishment categories belong to each
// group. Purely the data; presentational styling (colours, gradients) lives in
// the frontend component.
export interface SectorGroup {
  title: string;
  short: string;
  items: SectorGroupItem[];
}

// Response of getCensusData — drives the Sector Intelligence panel.
export interface PublicCensusData {
  scope: PublicDashboardFilters;
  categoryTotals: CategoryTotal[];
  sectorGroups: SectorGroup[];
}

// Query accepted by getSbossData — the geographic filter plus the active
// license type (which selects the column of the license matrix shown on the
// map / leaderboard and drives the license-scoped KPI cards).
export interface SbossQuery extends PublicDashboardFilters {
  licenseType?: string;
}

export interface DistrictLicenseCount {
  district: string;
  count: number;
}

export interface LicenseTypeTotal {
  type: string;
  total: number;
}

export interface LicenseTypeYoY {
  type: string;
  yoy: number;
}

// A single trending-department row for the "Trending Departments" panel.
export interface TrendingDepartment {
  name: string; // short label, e.g. SBCA
  fullName: string; // full department name
  total: number; // scoped license volume attributed to the department
  growth: number; // YoY % growth signal
}

// A single hero KPI card, fully computed server-side.
export interface HeroKpiCard {
  label: string;
  value: string;
  subtext: string;
  change: string;
  positive: boolean;
  icon: string; // icon key resolved to a lucide icon on the client
  seed: number; // magnitude used to render the decorative sparkline
  growth: number; // growth used to render the decorative sparkline
}

// Response of getSbossData — drives the heatmap, hero KPIs, trending
// departments and license distribution. The geographic + license arrays are
// returned in full so the choropleth can render every district and dim the
// ones outside the active scope on the client. License counts, per-type
// totals, YoY growth and the KPI cards are all computed here (the "backend"),
// so the frontend no longer synthesises any of this.
export interface PublicSbossData {
  districts: PublicDistrict[];
  establishmentCounts: EstablishmentCount[];
  licenseType: string;
  // Approved-license count per district for the selected license type (all
  // districts — the map dims the ones outside the active scope).
  licenseByDistrict: DistrictLicenseCount[];
  // Province-wide total for the selected license type.
  provinceLicenseTotal: number;
  // Total per license type, scoped to the active geographic filter.
  licenseTotalsByType: LicenseTypeTotal[];
  // Year-on-year growth signal per license type.
  licenseYoY: LicenseTypeYoY[];
  // Trending licensing departments, attributed from the scoped license volume.
  trendingDepartments: TrendingDepartment[];
  // Hero KPI cards, scoped to the active filter + license type.
  kpis: HeroKpiCard[];
}

const PUBLIC_LICENSE_TYPES = [
  'All Types',
  'Trade License',
  'Industrial License',
  'Health & Sanitation',
  'Construction Permit',
  'Signage / Outdoor Ad',
  'Food & Hospitality',
];

const isWildcard = (v?: string) => !v || v === 'all';

export function getPublicFilterOptions(): PublicFilterOptions {
  const divisions = Array.from(new Set(districtsMockData.map((d) => d.division))).sort();
  const districts: PublicFilterDistrict[] = districtsMockData.map((d) => ({
    division: d.division,
    district: d.district,
    city: d.city,
  }));
  return { divisions, districts, licenseTypes: PUBLIC_LICENSE_TYPES };
}

function scopedDistrictIds(filters?: PublicDashboardFilters): Set<string> {
  return new Set(
    districtsMockData
      .filter((d) => {
        if (!isWildcard(filters?.division) && d.division !== filters!.division) return false;
        if (!isWildcard(filters?.district) && d.district !== filters!.district) return false;
        if (!isWildcard(filters?.city) && d.city !== filters!.city) return false;
        return true;
      })
      .map((d) => d.id),
  );
}

// Sector Intelligence grouping configuration — which establishment categories
// belong to each group, plus the icon key for each. Static (filter-independent).
const SECTOR_GROUPS: SectorGroup[] = [
  {
    title: 'Education & Health',
    short: 'EDU · HEALTH',
    items: [
      { name: 'School', icon: 'School' },
      { name: 'College', icon: 'GraduationCap' },
      { name: 'Madrisah', icon: 'BookOpen' },
      { name: 'University/Campus', icon: 'Library' },
      { name: 'Hospital', icon: 'Stethoscope' },
    ],
  },
  {
    title: 'Commercial & Retail',
    short: 'COMMERCE',
    items: [
      { name: 'Retail Shop', icon: 'Store' },
      { name: 'Wholesale Shop', icon: 'Warehouse' },
      { name: 'Service Shop', icon: 'Wrench' },
      { name: 'Production Shop', icon: 'Hammer' },
      { name: 'Factory', icon: 'Factory' },
      { name: 'Hotel', icon: 'Hotel' },
      { name: 'Bank', icon: 'Banknote' },
    ],
  },
  {
    title: 'Public & Social',
    short: 'PUBLIC',
    items: [
      { name: 'Govt. Office', icon: 'Landmark' },
      { name: 'Post Office', icon: 'Mail' },
      { name: 'Police Station', icon: 'Shield' },
      { name: 'Jail', icon: 'Lock' },
      { name: 'Mosque', icon: 'MoonStar' },
      { name: 'Bara', icon: 'Tent' },
      { name: 'Otaq/Dera', icon: 'Users' },
    ],
  },
  {
    title: 'Residential & Other',
    short: 'RESIDENTIAL',
    items: [
      { name: 'Home', icon: 'Home' },
      { name: 'Orphan/Old Home', icon: 'Heart' },
      { name: 'Hostel', icon: 'BedDouble' },
      { name: 'Private Office', icon: 'Briefcase' },
      { name: 'Other', icon: 'MoreHorizontal' },
    ],
  },
];

export function getCensusDataForFilters(filters?: PublicDashboardFilters): PublicCensusData {
  const ids = scopedDistrictIds(filters);
  const totals: Record<string, number> = {};
  for (const c of establishmentCountsMockData) {
    if (ids.has(c.district_id)) {
      totals[c.category] = (totals[c.category] ?? 0) + c.count;
    }
  }
  const categoryTotals: CategoryTotal[] = Object.entries(totals).map(([category, count]) => ({
    category,
    count,
  }));
  return {
    scope: {
      division: filters?.division ?? 'all',
      district: filters?.district ?? 'all',
      city: filters?.city ?? 'all',
    },
    categoryTotals,
    sectorGroups: SECTOR_GROUPS,
  };
}

function fmtMagnitude(n: number): string {
  if (n >= 1_000_000) return (n / 1_000_000).toFixed(2) + 'M';
  if (n >= 1_000) return (n / 1_000).toFixed(1) + 'K';
  return Math.round(n).toLocaleString();
}

// Total establishments per district (full province) — the basis for the
// synthesised license matrix.
function densityByDistrictName(): Record<string, number> {
  const idToName = Object.fromEntries(districtsMockData.map((d) => [d.id, d.district]));
  const map: Record<string, number> = {};
  for (const c of establishmentCountsMockData) {
    const name = idToName[c.district_id];
    if (!name) continue;
    map[name] = (map[name] ?? 0) + c.count;
  }
  return map;
}

function buildHeroKpis(args: {
  query: SbossQuery | undefined;
  licenseType: LicenseType;
  selectedByDistrict: Record<string, number>;
  provinceLicenseTotal: number;
  licenseTotalsByType: LicenseTypeTotal[];
  scopedDistrictNames: Set<string>;
  scopedIds: Set<string>;
}): HeroKpiCard[] {
  const {
    query,
    licenseType,
    selectedByDistrict,
    provinceLicenseTotal,
    licenseTotalsByType,
    scopedDistrictNames,
    scopedIds,
  } = args;

  // Scoped establishment category totals.
  const catTotals: Record<string, number> = {};
  for (const c of establishmentCountsMockData) {
    if (scopedIds.has(c.district_id)) catTotals[c.category] = (catTotals[c.category] ?? 0) + c.count;
  }
  const topCategory = Object.entries(catTotals)
    .filter(([, v]) => v > 0)
    .sort((a, b) => b[1] - a[1])[0];

  // Selected-license-type rows within the active geographic scope.
  const scopedDistrictRows = Object.entries(selectedByDistrict)
    .filter(([name]) => scopedDistrictNames.size === 0 || scopedDistrictNames.has(name))
    .sort((a, b) => b[1] - a[1]);
  const topDistrict = scopedDistrictRows[0];
  const scopedLicenseTotal = scopedDistrictRows.reduce((s, [, v]) => s + v, 0);

  // Top license type by scoped total.
  const topType = [...licenseTotalsByType].sort((a, b) => b.total - a.total)[0];

  // Average YoY growth of the scoped districts.
  const scopedDistricts = districtsMockData.filter((d) => scopedIds.has(d.id));
  const avgGrowth = scopedDistricts.length
    ? scopedDistricts.reduce((s, d) => s + d.yoy_growth, 0) / scopedDistricts.length
    : 0;

  const scope =
    query?.district && query.district !== 'all'
      ? query.district
      : query?.division && query.division !== 'all'
      ? `${query.division} Division`
      : 'Sindh Province';

  // ~30-day new licenses as a monthly share of the scoped license volume.
  const newLicenses30D = Math.round((scopedLicenseTotal || provinceLicenseTotal) * 0.456);

  return [
    {
      label: 'New Licenses · 30D',
      value: fmtMagnitude(newLicenses30D),
      subtext: `${licenseType} · ${scope}`,
      change: `+${(TYPE_YOY[licenseType] ?? avgGrowth).toFixed(1)}% vs prev period`,
      positive: true,
      icon: 'trending-up',
      seed: newLicenses30D,
      growth: Math.max(2, avgGrowth),
    },
    {
      label: 'Top District',
      value: topDistrict ? topDistrict[0] : '—',
      subtext: topDistrict ? `${fmtMagnitude(topDistrict[1])} ${licenseType.toLowerCase()}` : 'No data in scope',
      change: `+${(avgGrowth + 4).toFixed(1)}% vs prev period`,
      positive: true,
      icon: 'map-pin',
      seed: topDistrict?.[1] ?? 0,
      growth: avgGrowth + 4,
    },
    {
      label: 'Most Active Department',
      value: topCategory ? topCategory[0] : '—',
      subtext: topCategory ? `${topCategory[0]} · ${scope}` : 'No data in scope',
      change: `+${(avgGrowth + 1.2).toFixed(1)}% vs prev period`,
      positive: true,
      icon: 'layers',
      seed: topCategory?.[1] ?? 0,
      growth: avgGrowth + 1.2,
    },
    {
      label: 'Top Performing License',
      value: topType ? topType.type : 'Trade License',
      subtext: `${fmtMagnitude(topType?.total ?? 0)} approved`,
      change: `+${(TYPE_YOY[(topType?.type as LicenseType) ?? 'Trade License'] ?? 0).toFixed(1)}% YoY`,
      positive: true,
      icon: 'activity',
      seed: topType?.total ?? 0,
      growth: avgGrowth,
    },
  ];
}

// Sindh government departments that issue / process licenses, with their share
// of total provincial licensing volume and YoY growth signals. The trending
// panel attributes the scoped license volume across these departments by share.
const LICENSE_DEPARTMENTS: Array<{ name: string; short: string; share: number; yoy: number }> = [
  { name: 'Sindh Building Control Authority', short: 'SBCA', share: 0.28, yoy: 18.2 },
  { name: 'Karachi Metropolitan Corporation', short: 'KMC', share: 0.22, yoy: 14.6 },
  { name: 'Sindh Excise & Taxation Dept.', short: 'Excise & Taxation', share: 0.16, yoy: 12.1 },
  { name: 'Sindh Food Authority', short: 'SFA', share: 0.12, yoy: 23.9 },
  { name: 'Sindh Environmental Protection Agency', short: 'SEPA', share: 0.1, yoy: 9.4 },
  { name: 'Sindh Labour & Human Resources Dept.', short: 'Labour Dept.', share: 0.07, yoy: 6.8 },
  { name: 'Sindh Industries Dept.', short: 'Industries Dept.', share: 0.05, yoy: 11.3 },
];

// Attribute the scoped license volume across the licensing departments by
// share and sort by attributed volume, descending. Returns all departments;
// the client renders the top few. Mirrors the share-based math the panel
// previously did on the client.
function buildTrendingDepartments(licenseTotalsByType: LicenseTypeTotal[]): TrendingDepartment[] {
  const scopeTotal = licenseTotalsByType.reduce((s, t) => s + t.total, 0);
  return LICENSE_DEPARTMENTS.map((d) => ({
    name: d.short,
    fullName: d.name,
    total: Math.round(scopeTotal * d.share),
    growth: +d.yoy.toFixed(1),
  })).sort((a, b) => b.total - a.total);
}

export function getSbossDataForFilters(query?: SbossQuery): PublicSbossData {
  // The map + leaderboard require the complete geographic dataset, so the
  // geographic filter does not narrow the returned district/license arrays —
  // the client applies scope highlighting. The filter DOES scope the per-type
  // totals and the KPI cards.
  const licenseType = (LICENSE_TYPES.includes(query?.licenseType as LicenseType)
    ? (query!.licenseType as LicenseType)
    : 'All Types');

  const scopedIds = scopedDistrictIds(query);
  const scopedDistrictNames = new Set(
    districtsMockData.filter((d) => scopedIds.has(d.id)).map((d) => d.district),
  );

  // Province-wide license matrix synthesised from establishment density.
  const matrix = buildLicenseMatrix(densityByDistrictName());

  // Selected license type, all districts (for the choropleth + leaderboard).
  const selectedByDistrict = selectLicenseCounts(matrix.byDistrict, licenseType);
  const licenseByDistrict: DistrictLicenseCount[] = Object.entries(selectedByDistrict).map(
    ([district, count]) => ({ district, count }),
  );
  const provinceLicenseTotal = Object.values(selectedByDistrict).reduce((a, b) => a + b, 0);

  // Per-type totals scoped to the active geographic filter (drives the
  // Trending Departments + License Distribution panels).
  const totalsByType: Record<string, number> = {};
  for (const t of LICENSE_TYPES) {
    if (t === 'All Types') continue;
    totalsByType[t] = 0;
  }
  for (const [district, row] of Object.entries(matrix.byDistrict)) {
    if (!scopedDistrictNames.has(district)) continue;
    for (const t of Object.keys(totalsByType)) {
      totalsByType[t] += row[t as LicenseType] ?? 0;
    }
  }
  const licenseTotalsByType: LicenseTypeTotal[] = Object.entries(totalsByType).map(
    ([type, total]) => ({ type, total }),
  );

  const licenseYoY: LicenseTypeYoY[] = LICENSE_TYPES.map((type) => ({
    type,
    yoy: TYPE_YOY[type],
  }));

  const kpis = buildHeroKpis({
    query,
    licenseType,
    selectedByDistrict,
    provinceLicenseTotal,
    licenseTotalsByType,
    scopedDistrictNames,
    scopedIds,
  });

  return {
    districts: districtsMockData,
    establishmentCounts: establishmentCountsMockData,
    licenseType,
    licenseByDistrict,
    provinceLicenseTotal,
    licenseTotalsByType,
    licenseYoY,
    trendingDepartments: buildTrendingDepartments(licenseTotalsByType),
    kpis,
  };
}

