## 2025-06-01 - Update Hono dependency to fix CSS Injection and Cache leakage vulnerabilities
**Vulnerability:** The 'hono' dependency in the backend had moderate security vulnerabilities including CSS Declaration Injection via Style Object Values in JSX SSR, Cache Middleware cross-user cache leakage, bodyLimit bypass, and HTML Injection vulnerabilities.
**Learning:** These vulnerabilities exist in older versions of 'hono' (<4.12.18).
**Prevention:** Regularly audit packages, including in sub-workspaces, using `pnpm audit` and keep dependencies up to date.
## 2025-06-04 - Fix DoS vulnerability via unbounded date range in Horizons API
**Vulnerability:** The `/api/moon` endpoint allowed unbounded date ranges, creating a resource exhaustion (DoS) vulnerability via the external NASA Horizons API and our backend cache.
**Learning:** Endpoints that accept date ranges for data fetching must strictly validate logical order (start <= stop) and enforce reasonable maximum limits (e.g. 30 days) to prevent abuse.
**Prevention:** Implement bounds checking on all date range parameters, calculate the duration in days, and return 400 Bad Request if bounds are exceeded, prior to expensive operations.
\n## 2026-06-22 - Fix DoS vulnerability via Invalid Date inputs bypassing maximum bounds
**Vulnerability:** The `/api/moon` endpoint allowed invalid date formats that parse to `NaN` in `new Date()`, bypassing logical order checks and maximum limit checks. JavaScript comparisons `<, >, <=, >=` evaluate to false for `NaN`. This creates a resource exhaustion vulnerability as the external Horizons API call is permitted to execute using unbounded dates.
**Learning:** Checking maximum limits and order limits on Dates requires checking `isNaN(date.getTime())` first.
**Prevention:** Implement strict explicit checks on `isNaN(date.getTime())` before checking duration or order on Date inputs.
