## 2025-06-01 - Update Hono dependency to fix CSS Injection and Cache leakage vulnerabilities
**Vulnerability:** The 'hono' dependency in the backend had moderate security vulnerabilities including CSS Declaration Injection via Style Object Values in JSX SSR, Cache Middleware cross-user cache leakage, bodyLimit bypass, and HTML Injection vulnerabilities.
**Learning:** These vulnerabilities exist in older versions of 'hono' (<4.12.18).
**Prevention:** Regularly audit packages, including in sub-workspaces, using `pnpm audit` and keep dependencies up to date.
## 2025-06-04 - Fix DoS vulnerability via unbounded date range in Horizons API
**Vulnerability:** The `/api/moon` endpoint allowed unbounded date ranges, creating a resource exhaustion (DoS) vulnerability via the external NASA Horizons API and our backend cache.
**Learning:** Endpoints that accept date ranges for data fetching must strictly validate logical order (start <= stop) and enforce reasonable maximum limits (e.g. 30 days) to prevent abuse.
**Prevention:** Implement bounds checking on all date range parameters, calculate the duration in days, and return 400 Bad Request if bounds are exceeded, prior to expensive operations.
## 2025-06-05 - Fix DoS vulnerability via NaN date bypass
**Vulnerability:** The backend route `apps/backend/src/routes/moon.ts` was vulnerable to a Denial of Service (DoS) attack where attackers could provide invalid date strings that evaluated to `NaN` when parsed by `new Date()`. Because javascript evaluates `NaN >= <any_number>` to `false`, the invalid date would bypass the explicit bounds checks intended to restrict data fetches to a 30 day max interval.
**Learning:** Checking for bounds is insufficient if inputs can evaluate to `NaN`, since comparison operators do not catch them and silently allow logic bypass.
**Prevention:** Always explicitly check for `NaN` (e.g. `isNaN(date.getTime())`) in addition to range checks when handling numeric or date inputs.
