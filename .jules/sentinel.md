## 2025-06-01 - Update Hono dependency to fix CSS Injection and Cache leakage vulnerabilities
**Vulnerability:** The 'hono' dependency in the backend had moderate security vulnerabilities including CSS Declaration Injection via Style Object Values in JSX SSR, Cache Middleware cross-user cache leakage, bodyLimit bypass, and HTML Injection vulnerabilities.
**Learning:** These vulnerabilities exist in older versions of 'hono' (<4.12.18).
**Prevention:** Regularly audit packages, including in sub-workspaces, using `pnpm audit` and keep dependencies up to date.
## 2025-06-04 - Fix DoS vulnerability via unbounded date range in Horizons API
**Vulnerability:** The `/api/moon` endpoint allowed unbounded date ranges, creating a resource exhaustion (DoS) vulnerability via the external NASA Horizons API and our backend cache.
**Learning:** Endpoints that accept date ranges for data fetching must strictly validate logical order (start <= stop) and enforce reasonable maximum limits (e.g. 30 days) to prevent abuse.
**Prevention:** Implement bounds checking on all date range parameters, calculate the duration in days, and return 400 Bad Request if bounds are exceeded, prior to expensive operations.
## 2025-06-15 - NaN bypass in date bounds checking
**Vulnerability:** The `/api/moon` endpoint failed to explicitly check if parsed dates were valid (i.e., not `NaN`). A user could supply a date like `2026-99-99` which passed regex validation, parsed into `NaN`, and then silently bypassed the duration checks (`<` and `>` with `NaN` evaluate to false).
**Learning:** In JavaScript, numeric bounds checks can be silently bypassed if the input parses to `NaN` (such as `Date.getTime()` for invalid dates).
**Prevention:** Always explicitly check for invalid dates via `isNaN(date.getTime())` before performing duration or logical bound checks on date ranges.
