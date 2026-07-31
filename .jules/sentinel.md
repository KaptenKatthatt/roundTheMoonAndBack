## 2025-06-01 - Update Hono dependency to fix CSS Injection and Cache leakage vulnerabilities
**Vulnerability:** The 'hono' dependency in the backend had moderate security vulnerabilities including CSS Declaration Injection via Style Object Values in JSX SSR, Cache Middleware cross-user cache leakage, bodyLimit bypass, and HTML Injection vulnerabilities.
**Learning:** These vulnerabilities exist in older versions of 'hono' (<4.12.18).
**Prevention:** Regularly audit packages, including in sub-workspaces, using `pnpm audit` and keep dependencies up to date.
## 2025-06-04 - Fix DoS vulnerability via unbounded date range in Horizons API
**Vulnerability:** The `/api/moon` endpoint allowed unbounded date ranges, creating a resource exhaustion (DoS) vulnerability via the external NASA Horizons API and our backend cache.
**Learning:** Endpoints that accept date ranges for data fetching must strictly validate logical order (start <= stop) and enforce reasonable maximum limits (e.g. 30 days) to prevent abuse.
**Prevention:** Implement bounds checking on all date range parameters, calculate the duration in days, and return 400 Bad Request if bounds are exceeded, prior to expensive operations.
## 2025-06-16 - Add check for NaN in date bounds to prevent bypassing DoS limits
**Vulnerability:** The `/api/moon` endpoint did not check if the parsed date strings for `start` and `stop` dates resulted in `NaN`. Because JavaScript comparisons with `NaN` always evaluate to `false`, a malformed date like "9999-99-99" would result in `NaN` and bypass the maximum duration check (`durationDays > 30`), leading to potential resource exhaustion/DoS.
**Learning:** Checking for logical date bounds (e.g., `start <= stop` and `duration <= max`) is insufficient if the dates themselves evaluate to `NaN` due to malformed input, as all numeric comparisons (`<`, `>`, `<=`, `>=`) will fail open (evaluate to `false`).
**Prevention:** Always check if a parsed date is valid by verifying `!Number.isNaN(date.getTime())` before using it in logical bounds or duration comparisons to prevent bypassing these security boundaries.
