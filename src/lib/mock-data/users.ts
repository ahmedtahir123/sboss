// Mock Users Database
export interface MockUser {
  id: string;
  email: string;
  password: string; // In real app, this would be hashed
  name: string;
  role: 'wmi_admin' | 'ioc_admin' | 'operations_admin' | 'public';
  created_at: string;
}

export const MOCK_USERS: MockUser[] = [
  {
    id: 'user-001',
    email: 'wmi@sindh.gov.pk',
    password: 'password123',
    name: 'WMI Administrator',
    role: 'wmi_admin',
    created_at: '2024-01-15T10:30:00Z',
  },
  {
    id: 'user-002',
    email: 'ioc@sindh.gov.pk',
    password: 'password123',
    name: 'IOC Administrator',
    role: 'ioc_admin',
    created_at: '2024-01-15T10:30:00Z',
  },
  {
    id: 'user-003',
    email: 'operations@sindh.gov.pk',
    password: 'password123',
    name: 'Operations Administrator',
    role: 'operations_admin',
    created_at: '2024-01-15T10:30:00Z',
  },
  {
    id: 'user-004',
    email: 'admin@sindh.gov.pk',
    password: 'password123',
    name: 'Super Administrator',
    role: 'operations_admin',
    created_at: '2024-01-15T10:30:00Z',
  },
];

export function findUserByEmail(email: string): MockUser | undefined {
  return MOCK_USERS.find((u) => u.email.toLowerCase() === email.toLowerCase());
}

export function findUserById(id: string): MockUser | undefined {
  return MOCK_USERS.find((u) => u.id === id);
}

export function validatePassword(user: MockUser, password: string): boolean {
  return user.password === password;
}
