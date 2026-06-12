/**
 * Real API Service
 * Replaces the mock in-memory client (`./api-client`) with actual HTTP calls to
 * the CLICK Dashboard Backend (see `openapi.yaml`). Every export name, interface
 * and return shape matches the mock so the rest of the frontend requires zero
 * changes — swap the import path and you're done.
 *
 * Difference from a throw-style client (e.g. the ioc-ey one): the sboss backend
 * wraps every response as `{ success, data?, error?, message? }` and the existing
 * consumers branch on `res.success` rather than try/catch, so `request<T>` returns
 * that envelope verbatim instead of throwing + unwrapping `data`.
 *
 * Base URL comes from `VITE_API_BASE_URL` (e.g. https://api.click.sindh.gov.pk);
 * it defaults to `/api`, matching the Vite dev server proxy.
 *
 * Types are reused (type-only, erased at runtime — no mock data is bundled) from
 * the mock-data modules so signatures stay byte-for-byte compatible.
 */

import type * as operationsData from './mock-data/operations';
import type * as wmiSource from './wmi-data';
import type * as iocData from './mock-data/ioc';
import type * as publicData from './mock-data/public';

// ─────────────────────────────────────────────────────────────────────────────
// Config & Helpers
// ─────────────────────────────────────────────────────────────────────────────

const BASE = (
  (import.meta.env.VITE_API_BASE_URL as string | undefined) || '/api'
).replace(/\/+$/, '');

// API Response wrapper — identical to the mock client.
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

/* ── Token helper (read localStorage) ────────────────────────────────────── */
function getToken(): string | null {
  if (typeof localStorage === 'undefined') return null;
  return localStorage.getItem('auth_token');
}

/* ── Build a `?a=b` string, skipping empty values ────────────────────────── */
function buildQuery(params?: Record<string, string | number | undefined | null>): string {
  if (!params) return '';
  const qs = new URLSearchParams();
  for (const [key, value] of Object.entries(params)) {
    if (value === undefined || value === null || value === '') continue;
    qs.append(key, String(value));
  }
  const str = qs.toString();
  return str ? `?${str}` : '';
}

/* ── Generic fetch wrapper ───────────────────────────────────────────────── */
// `auth: 'user'` attaches the stored Bearer token. Returns the backend envelope
// (`ApiResponse<T>`) and never throws — network/parse failures become
// `{ success: false, error }` so callers can keep branching on `res.success`.
async function request<T>(
  endpoint: string,
  options: RequestInit & {
    query?: Record<string, string | number | undefined | null>;
  } = {},
  auth: 'user' | 'none' = 'none',
): Promise<ApiResponse<T>> {
  const { query, ...init } = options;
  const headers: Record<string, string> = {};

  // Don't set Content-Type for FormData — browser sets the multipart boundary.
  if (init.body !== undefined && !(init.body instanceof FormData)) {
    headers['Content-Type'] = 'application/json';
  }

  // Attach Bearer token
  if (auth === 'user') {
    const t = getToken();
    if (t) headers['Authorization'] = `Bearer ${t}`;
  }

  try {
    const res = await fetch(`${BASE}${endpoint}${buildQuery(query)}`, {
      ...init,
      headers: { ...headers, ...(init.headers as Record<string, string>) },
    });

    // The backend wraps every response (including errors) — pass it through when
    // it already looks like an ApiResponse, otherwise wrap the raw body.
    const payload = await res.json().catch(() => null);
    if (payload && typeof payload === 'object' && 'success' in payload) {
      return payload as ApiResponse<T>;
    }
    if (!res.ok) {
      return { success: false, error: `Request failed with status ${res.status}` };
    }
    return { success: true, data: payload as T };
  } catch (err) {
    return { success: false, error: err instanceof Error ? err.message : 'Network error' };
  }
}

// ─────────────────────────────────────────────────────────────────────────────
// Auth API
// ─────────────────────────────────────────────────────────────────────────────

export const authApi = {
  async login(email: string, password: string): Promise<ApiResponse<{ token: string; user: any }>> {
    const res = await request<{ token: string; user: any }>('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
    // Persist token so subsequent requests can use it.
    if (res.success && res.data?.token) {
      localStorage.setItem('auth_token', res.data.token);
    }
    return res;
  },

  async signup(email: string, password: string, name: string): Promise<ApiResponse<null>> {
    return request('/auth/signup', {
      method: 'POST',
      body: JSON.stringify({ email, password, name }),
    });
  },

  async logout(): Promise<ApiResponse<null>> {
    const token = getToken() ?? undefined;
    try {
      return await request('/auth/logout', {
        method: 'POST',
        body: JSON.stringify({ token }),
      });
    } finally {
      // Logout should always proceed client-side.
      localStorage.removeItem('auth_token');
    }
  },

  async getCurrentUser(token: string): Promise<ApiResponse<any>> {
    // /auth/me is the only Bearer-protected route; use the token passed in.
    return request('/auth/me', { headers: { Authorization: `Bearer ${token}` } });
  },

  async refreshToken(token: string): Promise<ApiResponse<{ token: string }>> {
    const res = await request<{ token: string }>('/auth/refresh', {
      method: 'POST',
      body: JSON.stringify({ token }),
    });
    if (res.success && res.data?.token) {
      localStorage.setItem('auth_token', res.data.token);
    }
    return res;
  },
};

// ─────────────────────────────────────────────────────────────────────────────
// Operations Hub API
// ─────────────────────────────────────────────────────────────────────────────

export const operationsApi = {
  async getKPIs(): Promise<ApiResponse<typeof operationsData.operationsKPIsMockData>> {
    return request('/operations/kpis', {}, 'user');
  },

  async getTrafficDetail(): Promise<ApiResponse<typeof operationsData.trafficDetailMockData>> {
    return request('/operations/traffic-detail', {}, 'user');
  },

  async getUserMix(): Promise<ApiResponse<typeof operationsData.userMixMockData>> {
    return request('/operations/user-mix', {}, 'user');
  },

  async getInteractionTrends(): Promise<ApiResponse<typeof operationsData.interactionTrendsMockData>> {
    return request('/operations/interaction-trends', {}, 'user');
  },

  async getGeographies(): Promise<ApiResponse<typeof operationsData.geographiesMockData>> {
    return request('/operations/geographies', {}, 'user');
  },
};

// ─────────────────────────────────────────────────────────────────────────────
// Wider Markets Initiative (WMI) API
// ─────────────────────────────────────────────────────────────────────────────

export const wmiApi = {
  async getAssets(): Promise<ApiResponse<typeof wmiSource.assets>> {
    return request('/wmi/assets', {}, 'user');
  },

  async getEOIs(): Promise<ApiResponse<typeof wmiSource.eois>> {
    return request('/wmi/eois', {}, 'user');
  },

  async getQueries(): Promise<ApiResponse<typeof wmiSource.queriesMockData>> {
    return request('/wmi/queries', {}, 'user');
  },

  async getPlatformUsers(): Promise<ApiResponse<typeof wmiSource.platformUsers>> {
    return request('/wmi/platform-users', {}, 'user');
  },

  async getPipeline(): Promise<ApiResponse<typeof wmiSource.pipeline>> {
    return request('/wmi/pipeline', {}, 'user');
  },

  async getAuthorities(): Promise<ApiResponse<typeof wmiSource.authorities>> {
    return request('/wmi/authorities', {}, 'user');
  },

  async getCategories(): Promise<ApiResponse<typeof wmiSource.categories>> {
    return request('/wmi/categories', {}, 'user');
  },
};

// ─────────────────────────────────────────────────────────────────────────────
// Investment Opportunity Connector (IOC) API
// ─────────────────────────────────────────────────────────────────────────────

export const iocApi = {
  async getOversight(): Promise<ApiResponse<typeof iocData.iocOversightMetrics>> {
    return request('/ioc/oversight', {}, 'user');
  },

  async getFunnel(): Promise<ApiResponse<typeof iocData.conversionFunnelData>> {
    return request('/ioc/funnel', {}, 'user');
  },

  async getTrends(): Promise<ApiResponse<typeof iocData.marketplaceTrendsMockData>> {
    return request('/ioc/marketplace-trends', {}, 'user');
  },

  async getSectorEngagement(): Promise<ApiResponse<typeof iocData.sectorEngagementMockData>> {
    return request('/ioc/sector-engagement', {}, 'user');
  },

  // NOTE: there is no `/ioc/admin-operations` route in openapi.yaml (v1.2.0).
  // The Admin Operations section is otherwise served by `/ioc/funnel` +
  // `/ioc/sector-engagement`. Kept for drop-in parity with the mock; it will
  // 404 until the backend adds the endpoint.
  async getAdminOperations(): Promise<ApiResponse<typeof iocData.adminOperationsMockData>> {
    return request('/ioc/admin-operations', {}, 'user');
  },

  async getSectorActivity(): Promise<ApiResponse<typeof iocData.sectorActivityMockData>> {
    return request('/ioc/sector-activity', {}, 'user');
  },
};

// ─────────────────────────────────────────────────────────────────────────────
// Public Market Intelligence API (no auth)
// ─────────────────────────────────────────────────────────────────────────────
//
// Served by three consolidated endpoints:
//   1. getFilters    — GET /public/filters
//   2. getCensusData — GET /public/census  (geographic scope via query params)
//   3. getSbossData  — GET /public/sboss   (geographic scope + licenseType)
export const publicApi = {
  async getFilters(): Promise<ApiResponse<publicData.PublicFilterOptions>> {
    return request('/public/filters');
  },

  async getCensusData(
    filters?: publicData.PublicDashboardFilters,
  ): Promise<ApiResponse<publicData.PublicCensusData>> {
    return request('/public/census', {
      query: {
        division: filters?.division,
        district: filters?.district,
        city: filters?.city,
      },
    });
  },

  async getSbossData(
    query?: publicData.SbossQuery,
  ): Promise<ApiResponse<publicData.PublicSbossData>> {
    return request('/public/sboss', {
      query: {
        division: query?.division,
        district: query?.district,
        city: query?.city,
        licenseType: query?.licenseType,
      },
    });
  },

  async getAccessGateFormMetadata(): Promise<ApiResponse<typeof publicData.accessGateFormMetadata>> {
    return request('/public/access-gate-form-metadata');
  },

  async submitAccessGate(
    submission: publicData.AccessGateSubmission,
  ): Promise<ApiResponse<publicData.AccessGateSubmissionResult>> {
    return request('/public/access-gate', {
      method: 'POST',
      body: JSON.stringify(submission),
    });
  },

  // Analytics: record a Market Intelligence report-download event.
  async logReportDownload(
    event: publicData.ReportDownloadEvent = {},
  ): Promise<ApiResponse<publicData.ReportDownloadResult>> {
    return request('/public/report-download', {
      method: 'POST',
      body: JSON.stringify(event),
    });
  },
};
