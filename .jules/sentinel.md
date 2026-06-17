## 2025-06-01 - Update Hono dependency to fix CSS Injection and Cache leakage vulnerabilities
**Vulnerability:** The 'hono' dependency in the backend had moderate security vulnerabilities including CSS Declaration Injection via Style Object Values in JSX SSR, Cache Middleware cross-user cache leakage, bodyLimit bypass, and HTML Injection vulnerabilities.
**Learning:** These vulnerabilities exist in older versions of 'hono' (<4.12.18).
**Prevention:** Regularly audit packages, including in sub-workspaces, using `pnpm audit` and keep dependencies up to date.
## 2025-06-04 - Fix DoS vulnerability via unbounded date range in Horizons API
**Vulnerability:** The `/api/moon` endpoint allowed unbounded date ranges, creating a resource exhaustion (DoS) vulnerability via the external NASA Horizons API and our backend cache.
**Learning:** Endpoints that accept date ranges for data fetching must strictly validate logical order (start <= stop) and enforce reasonable maximum limits (e.g. 30 days) to prevent abuse.
**Prevention:** Implement bounds checking on all date range parameters, calculate the duration in days, and return 400 Bad Request if bounds are exceeded, prior to expensive operations.

## 2024-06-17 - [NaN Bypass in JavaScript Date Validation]
**Vulnerability:** The `/api/moon` endpoint was vulnerable to Resource Exhaustion/DoS. The endpoint enforced logical date range checks (`startDate >= stopDate` and `durationDays > 30`), but a malicious actor could bypass these bounds by sending invalid dates (e.g., `9999-99-99`). In JavaScript, `new Date("invalid")` returns an "Invalid Date" object whose `.getTime()` evaluates to `NaN`. All relational comparisons (`>`, `<`, `>=`, `<=`) involving `NaN` evaluate to `false`, causing the bounds check to be silently bypassed.
**Learning:** Checking the regex format of a date string is insufficient to guarantee it is a mathematically valid date. Comparisons against numerical limits will fail open if the input silently coerces to `NaN`.
**Prevention:** Always validate that instantiated Date objects resolve to valid numerical timestamps using `isNaN(date.getTime())` before using them in numeric limit/bounds checks.
