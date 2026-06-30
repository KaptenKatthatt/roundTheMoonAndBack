## 2025-06-01 - Update Hono dependency to fix CSS Injection and Cache leakage vulnerabilities
**Vulnerability:** The 'hono' dependency in the backend had moderate security vulnerabilities including CSS Declaration Injection via Style Object Values in JSX SSR, Cache Middleware cross-user cache leakage, bodyLimit bypass, and HTML Injection vulnerabilities.
**Learning:** These vulnerabilities exist in older versions of 'hono' (<4.12.18).
**Prevention:** Regularly audit packages, including in sub-workspaces, using `pnpm audit` and keep dependencies up to date.
## 2025-06-04 - Fix DoS vulnerability via unbounded date range in Horizons API
**Vulnerability:** The `/api/moon` endpoint allowed unbounded date ranges, creating a resource exhaustion (DoS) vulnerability via the external NASA Horizons API and our backend cache.
**Learning:** Endpoints that accept date ranges for data fetching must strictly validate logical order (start <= stop) and enforce reasonable maximum limits (e.g. 30 days) to prevent abuse.
**Prevention:** Implement bounds checking on all date range parameters, calculate the duration in days, and return 400 Bad Request if bounds are exceeded, prior to expensive operations.
## 2025-06-05 - Fix DoS validation bypass via NaN evaluation in Javascript comparisons
**Vulnerability:** A date input formatted correctly (YYYY-MM-DD) but with invalid components (e.g. 2026-99-99) parsed as an invalid date, causing `getTime()` to return `NaN`. Any numeric bound checks or logical comparisons with `NaN` (such as `>=`, `>`, `<`, `<=`) evaluate to `false`, effectively bypassing the DoS protections against long or invalid queries.
**Learning:** Checking the formatting of a date string does not guarantee the parsed date is valid. JavaScript numeric comparisons with `NaN` fail silently without throwing exceptions, enabling bypasses of validation checks.
**Prevention:** Explicitly verify that dates are valid and do not result in `NaN` via methods like `isNaN(date.getTime())` before relying on them for logical bounds checks.
