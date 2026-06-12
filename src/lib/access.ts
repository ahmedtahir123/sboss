/**
 * Role-based access control — single source of truth.
 *
 * Three authenticated roles, plus the unauthenticated public view:
 *   - operations_admin → full portal (Operations, WMI, IOC) + public
 *   - wmi_admin        → WMI only + public
 *   - ioc_admin        → IOC only + public
 *
 * Public routes (e.g. /market-intelligence) require no auth and are open to all.
 */

export type Role = 'operations_admin' | 'wmi_admin' | 'ioc_admin' | 'public';

// The auth-gated areas of the portal.
export type ProtectedSection = 'operations' | 'wmi' | 'ioc';

// Which protected sections each role may access. operations_admin is the
// super-user with full access; wmi/ioc admins are scoped to their own area.
const ROLE_ACCESS: Record<Role, ProtectedSection[]> = {
  operations_admin: ['operations', 'wmi', 'ioc'],
  wmi_admin: ['wmi'],
  ioc_admin: ['ioc'],
  public: [],
};

export function canAccess(role: Role | undefined, section: ProtectedSection): boolean {
  if (!role) return false;
  return ROLE_ACCESS[role]?.includes(section) ?? false;
}

// Default landing route after login, and where to send a user who hits a route
// outside their access.
export function landingPathForRole(role: Role | undefined): string {
  switch (role) {
    case 'operations_admin':
      return '/operations';
    case 'wmi_admin':
      return '/wmi';
    case 'ioc_admin':
      return '/ioc';
    default:
      return '/market-intelligence';
  }
}
