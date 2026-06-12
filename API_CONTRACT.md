# Backend API Contract for CLICK Dashboard

## Overview
This project is a multi-view dashboard with the following functional areas:
- Authentication / user session
- Public Market Intelligence (`/market-intelligence`)
- Operations Hub (`/operations`)
- Investment Opportunity Connector (`/ioc`)
- Wider Markets Initiative (`/wmi`)

Current frontend wiring:
- `src/hooks/useAuth.tsx` uses `authApi` mock service
- `src/hooks/useEstablishments.tsx` currently fetches direct Supabase tables
- Most Operations / IOC / WMI components still use in-file static mock arrays or static `@/lib/wmi-data.ts`

This contract defines the backend endpoints needed to support the full frontend once integration is added.

---

## Common response wrapper
All API endpoints should return JSON with the common wrapper:

```json
{
  "success": true,
  "data": ...,
  "message": "optional informational message"
}
```

On failure:

```json
{
  "success": false,
  "error": "Description of failure"
}
```

---

## 1. Authentication API
### 1.1 POST /auth/login
Request body:
```json
{
  "email": "string",
  "password": "string"
}
```
Success response:
```json
{
  "success": true,
  "data": {
    "token": "string",
    "user": {
      "id": "string",
      "email": "string",
      "name": "string",
      "role": "wmi_admin|ioc_admin|operations_admin|public"
    }
  }
}
```
Failure response:
```json
{
  "success": false,
  "error": "Invalid email or password"
}
```

### 1.2 POST /auth/signup
Request body:
```json
{
  "email": "string",
  "password": "string",
  "name": "string"
}
```
Success response:
```json
{
  "success": true,
  "message": "Account created successfully. Check your email to verify."
}
```

### 1.3 POST /auth/logout
Request body:
```json
{
  "token": "string"
}
```
Success response:
```json
{
  "success": true,
  "message": "Logged out successfully"
}
```

### 1.4 GET /auth/me
Headers:
- `Authorization: Bearer <token>`

Success response:
```json
{
  "success": true,
  "data": {
    "id": "string",
    "email": "string",
    "name": "string",
    "role": "wmi_admin|ioc_admin|operations_admin|public"
  }
}
```
Failure response:
```json
{
  "success": false,
  "error": "Invalid or expired token"
}
```

### 1.5 POST /auth/refresh
Request body:
```json
{
  "token": "string"
}
```
Success response:
```json
{
  "success": true,
  "data": {
    "token": "string"
  }
}
```

---

## 2. Public Market Intelligence API
### 2.1 GET /public/districts
Used by `src/hooks/useEstablishments.tsx` and public dashboard filtering.

Success response:
```json
{
  "success": true,
  "data": [
    {
      "id": "string",
      "division": "string",
      "district": "string",
      "city": "string",
      "population": number,
      "area_km2": number,
      "yoy_growth": number
    }
  ]
}
```

### 2.2 GET /public/establishment-counts
Used by `src/hooks/useEstablishments.tsx` to compute category totals, heatmaps, and license density.

Success response:
```json
{
  "success": true,
  "data": [
    {
      "district_id": "string",
      "category": "string",
      "count": number
    }
  ]
}
```

### 2.3 GET /public/kpis
Potential future data for the public hero cards.

Success response:
```json
{
  "success": true,
  "data": [
    {
      "label": "string",
      "value": "string|number",
      "icon": "string"
    }
  ]
}
```

### 2.4 GET /public/census
Success response:
```json
{
  "success": true,
  "data": [
    {
      "id": "string",
      "district": "string",
      "population": number,
      "households": number,
      "literacyRate": number,
      "avgHouseholdSize": number
    }
  ]
}
```

### 2.5 GET /public/establishments
Current mock shape in `src/lib/api-client.ts`.

Success response:
```json
{
  "success": true,
  "data": [
    {
      "id": "string",
      "name": "string",
      "category": "string",
      "district": "string",
      "registrationDate": "string",
      "status": "string",
      "employees": number?
    }
  ]
}
```

### 2.6 GET /public/licenses
Success response:
```json
{
  "success": true,
  "data": [
    {
      "category": "string",
      "count": number,
      "percentage": number
    }
  ]
}
```

### 2.7 GET /public/trending-sectors
Success response:
```json
{
  "success": true,
  "data": [
    {
      "name": "string",
      "growth": number,
      "establishments": number,
      "trend": "up" | "down" | "stable"
    }
  ]
}
```

> Note: the current public page derives most values from district metadata + establishment count data.

---

## 3. Operations Hub API
The current operations UI uses internal static arrays, but these backend endpoints should support future dynamic integration.

### 3.1 GET /operations/kpis
Success response:
```json
{
  "success": true,
  "data": [
    {
      "label": "string",
      "value": "string|number",
      "change": number,
      "changeType": "positive" | "negative" | "neutral"
    }
  ]
}
```

### 3.2 GET /operations/traffic-detail
Success response:
```json
{
  "success": true,
  "data": [
    {
      "date": "string",
      "visitors": number,
      "sessions": number,
      "engagements": number
    }
  ]
}
```

### 3.3 GET /operations/user-mix
Success response:
```json
{
  "success": true,
  "data": [
    {
      "category": "string",
      "value": number,
      "percentage": number
    }
  ]
}
```

### 3.4 GET /operations/interaction-trends
Success response:
```json
{
  "success": true,
  "data": [
    {
      "date": "string",
      "clicks": number,
      "reports": number,
      "downloads": number
    }
  ]
}
```

### 3.5 GET /operations/geographies
Success response:
```json
{
  "success": true,
  "data": [
    {
      "district": "string",
      "visitors": number,
      "engagement": number,
      "percentage": number
    }
  ]
}
```

---

## 4. Investment Opportunity Connector (IOC) API
The IOC UI is also still static; these endpoints allow the future frontend to be wired to backend data.

### 4.1 GET /ioc/oversight
Success response:
```json
{
  "success": true,
  "data": [
    {
      "label": "string",
      "value": "string|number",
      "change": number,
      "status": "up" | "down" | "stable"
    }
  ]
}
```

### 4.2 GET /ioc/funnel
Success response:
```json
{
  "success": true,
  "data": [
    {
      "stage": "string",
      "count": number,
      "percentage": number,
      "conversionRate": number
    }
  ]
}
```

### 4.3 GET /ioc/marketplace-trends
Success response:
```json
{
  "success": true,
  "data": [
    {
      "date": "string",
      "inquiries": number,
      "leads": number,
      "opportunities": number,
      "closedDeals": number
    }
  ]
}
```

### 4.4 GET /ioc/admin-operations
Success response:
```json
{
  "success": true,
  "data": [
    {
      "id": "string",
      "type": "string",
      "status": "pending" | "approved" | "rejected",
      "date": "string",
      "operator": "string"
    }
  ]
}
```

---

## 5. Wider Markets Initiative (WMI) API
The WMI pages currently import static data from `src/lib/wmi-data.ts`.
The backend should provide these data payloads instead.

### 5.1 GET /wmi/summary
Success response:
```json
{
  "success": true,
  "data": {
    "totalAssets": number,
    "curators": number,
    "investors": number,
    "superAdmins": number,
    "totalEOIs": number,
    "pipeline": [
      {
        "stage": "string",
        "count": number
      }
    ]
  }
}
```

### 5.2 GET /wmi/assets
Success response:
```json
{
  "success": true,
  "data": [
    {
      "id": "string",
      "name": "string",
      "type": "string",
      "category": "Land" | "Building" | "Facility",
      "district": "string",
      "city": "string",
      "authority": "string",
      "status": "Available" | "Under Review" | "EOI Open" | "Adopted" | "Operational",
      "pppModel": "Build-Operate-Transfer (BOT)" | "Rehabilitate-Operate-Transfer (ROT)" | "Lease Agreement" | "Management Contract" | "Revenue Sharing",
      "utilization": "string",
      "area": "string",
      "potentialPKR": number,
      "curatorId": "string",
      "lat": number,
      "lng": number
    }
  ]
}
```

### 5.3 GET /wmi/eois
Success response:
```json
{
  "success": true,
  "data": [
    {
      "id": "string",
      "investor": "string",
      "asset": "string",
      "submitted": "string",
      "status": "Under Evaluation" | "Shortlisted" | "Awaiting Documents" | "Awarded",
 "value": number
    }
  ]
}
```

### 5.4 GET /wmi/queries
This endpoint supports the operations hub query status list.

Success response:
```json
{
  "success": true,
  "data": [
    {
      "id": "string",
      "topic": "string",
      "status": "Resolved" | "In Progress" | "Pending",
      "date": "string"
    }
  ]
}
```

### 5.5 GET /wmi/click-ops
Success response:
```json
{
  "success": true,
  "data": [
    {
      "date": "string",
      "clicks": number,
      "uniqueUsers": number,
      "avgClickDepth": number,
      "conversionRate": number
    }
  ]
}
```

### 5.6 Supporting dictionaries
The frontend currently derives filter options from static lists; backend can provide them or frontend can derive them from `assets`.
Optionally expose:
- `GET /wmi/authorities`
- `GET /wmi/districts`
- `GET /wmi/statuses`
- `GET /wmi/categories`

Response format:
```json
{
  "success": true,
  "data": ["string"]
}
```

---

## 6. Special note: static front-end-only data
These values are currently hard-coded in component files and not yet fetched from any internal backend:
- `src/components/operations/HubKPIs.tsx`
- `src/components/operations/TrafficDetail.tsx`
- `src/components/operations/UserMix.tsx`
- `src/components/operations/InteractionTrends.tsx`
- `src/components/operations/FilteredGeographies.tsx`
- `src/components/ioc/*` (ExecutiveOversight, ConversionFunnel, MarketplaceTrends)
- `src/components/wmi/*` (WMIExecutiveSummary, WMIAssetDirectory, WMIClickOpsHub)

The endpoints above should serve those screens once the frontend is updated.

---

## 7. Existing mismatch to resolve before frontend integration
### 7.1 Public establishment model
The current table-level data used by `src/hooks/useEstablishments.tsx` is:
- `sindh_districts`
- `establishment_counts`

Frontend code expects:
- district row objects
- establishment count records by district and category

This differs from the existing `publicApi.getEstablishments()` mock definition, which returns a flat list of establishments.

### 7.2 WMI data sources
Frontend currently imports `src/lib/wmi-data.ts` for WMI pages. That file contains a richer asset model than the mock API definitions in `src/lib/mock-data/wmi.ts`.
Backend implementation should return the full WMI asset schema and related EOI/query data.

---

## 8. Implementation recommendations
- Use `Authorization: Bearer <token>` for protected routes.
- For public market intelligence, prefer separate `districts` and `establishment-counts` endpoints to preserve current UI logic.
- For WMI, returning `assets`, `eois`, and `queries` is sufficient; front-end filters / summaries can be computed client-side.
- Keep the response wrapper consistent across all endpoints.

---

## 9. Route summary for backend team
| Endpoint | Purpose | Primary consumer |
|---|---|---|
| `POST /auth/login` | User login | `src/hooks/useAuth.tsx` |
| `POST /auth/signup` | Demo account creation | `src/pages/Login.tsx` |
| `POST /auth/logout` | Log out user | `src/hooks/useAuth.tsx` |
| `GET /auth/me` | Validate current token | `src/hooks/useAuth.tsx` |
| `POST /auth/refresh` | Refresh session token | `src/lib/api-client.ts` |
| `GET /public/districts` | District metadata | `src/hooks/useEstablishments.tsx` |
| `GET /public/establishment-counts` | Counts by district/category | `src/hooks/useEstablishments.tsx` |
| `GET /public/kpis` | Public hero KPIs | future public page |
| `GET /public/census` | Census table | future public page |
| `GET /public/licenses` | License distribution metrics | future public page |
| `GET /public/trending-sectors` | Sector trends | future public page |
| `GET /operations/kpis` | Operations KPI cards | future operations page |
| `GET /operations/traffic-detail` | Traffic trends | future operations page |
| `GET /operations/user-mix` | User mix composition | future operations page |
| `GET /operations/interaction-trends` | Interaction trend series | future operations page |
| `GET /operations/geographies` | Geo engagement ranking | future operations page |
| `GET /ioc/oversight` | Oversight dashboard cards | future IOC page |
| `GET /ioc/funnel` | Conversion funnel | future IOC page |
| `GET /ioc/marketplace-trends` | Marketplace trend series | future IOC page |
| `GET /ioc/admin-operations` | Admin operation log | future IOC page |
| `GET /wmi/summary` | WMI overview metrics | future WMI page |
| `GET /wmi/assets` | WMI asset registry | future WMI page |
| `GET /wmi/eois` | EOI table | future WMI page |
| `GET /wmi/queries` | Investor query status | future WMI page |
| `GET /wmi/click-ops` | Click operations series | future WMI page |

---

## 10. Notes for frontend integration later
When the backend is available, the frontend should:
- replace direct Supabase queries in `src/hooks/useEstablishments.tsx`
- wire `src/hooks/useAuth.tsx` to real auth endpoints
- replace static arrays in the Operations/IOC/WMI components with remote API data
- continue using `src/lib/api-client.ts` as a reference contract during integration
