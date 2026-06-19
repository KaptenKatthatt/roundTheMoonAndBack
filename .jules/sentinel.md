## 2025-06-01 - Update Hono dependency to fix CSS Injection and Cache leakage vulnerabilities
**Vulnerability:** The 'hono' dependency in the backend had moderate security vulnerabilities including CSS Declaration Injection via Style Object Values in JSX SSR, Cache Middleware cross-user cache leakage, bodyLimit bypass, and HTML Injection vulnerabilities.
**Learning:** These vulnerabilities exist in older versions of 'hono' (<4.12.18).
**Prevention:** Regularly audit packages, including in sub-workspaces, using `pnpm audit` and keep dependencies up to date.
## 2025-06-04 - Fix DoS vulnerability via unbounded date range in Horizons API
**Vulnerability:** The `/api/moon` endpoint allowed unbounded date ranges, creating a resource exhaustion (DoS) vulnerability via the external NASA Horizons API and our backend cache.
**Learning:** Endpoints that accept date ranges for data fetching must strictly validate logical order (start <= stop) and enforce reasonable maximum limits (e.g. 30 days) to prevent abuse.
**Prevention:** Implement bounds checking on all date range parameters, calculate the duration in days, and return 400 Bad Request if bounds are exceeded, prior to expensive operations.
## 2025-02-24 - [Date parsing vulnerability via NaN in JavaScript]
**Vulnerability:** A DoS vulnerability where invalid date strings evaluate to `NaN`, allowing requests to bypass maximum duration and boundary checks, leading to downstream resource exhaustion.
**Learning:** In JavaScript, comparison operators (like `<`, `>`, `<=`, `>=`) involving `NaN` will evaluate to `false`. If a parsed string is evaluated as an `Invalid Date`, its `.getTime()` is `NaN`, causing checks like `startDate >= stopDate` or `durationDays > 30` to fail open.
**Prevention:** Explicitly guard against invalid dates before logical checks using `isNaN(date.getTime())`.
