/**
 * API Client — implementation selector
 *
 * Consumers import from `@/lib/api-client` and get either the mock or the real
 * backend client based on the `VITE_USE_REAL_API` env flag. Both implementations
 * expose the identical surface, so nothing downstream needs to change.
 *
 *   VITE_USE_REAL_API=true   → real HTTP backend  (./api-client.real)
 *   (anything else / unset)  → in-memory mock     (./api-client.mock)
 *
 * The real client's base URL comes from `VITE_API_BASE_URL`.
 */

import * as mock from './api-client.mock';
import * as real from './api-client.real';

const impl = import.meta.env.VITE_USE_REAL_API === 'true' ? real : mock;

export type { ApiResponse } from './api-client.real';

export const authApi = impl.authApi;
export const operationsApi = impl.operationsApi;
export const wmiApi = impl.wmiApi;
export const iocApi = impl.iocApi;
export const publicApi = impl.publicApi;
