## 2025-06-01 - Update Hono dependency to fix CSS Injection and Cache leakage vulnerabilities
**Vulnerability:** The 'hono' dependency in the backend had moderate security vulnerabilities including CSS Declaration Injection via Style Object Values in JSX SSR, Cache Middleware cross-user cache leakage, bodyLimit bypass, and HTML Injection vulnerabilities.
**Learning:** These vulnerabilities exist in older versions of 'hono' (<4.12.18).
**Prevention:** Regularly audit packages, including in sub-workspaces, using `pnpm audit` and keep dependencies up to date.
## 2025-06-04 - Fix DoS vulnerability via unbounded date range in Horizons API
**Vulnerability:** The `/api/moon` endpoint allowed unbounded date ranges, creating a resource exhaustion (DoS) vulnerability via the external NASA Horizons API and our backend cache.
**Learning:** Endpoints that accept date ranges for data fetching must strictly validate logical order (start <= stop) and enforce reasonable maximum limits (e.g. 30 days) to prevent abuse.
**Prevention:** Implement bounds checking on all date range parameters, calculate the duration in days, and return 400 Bad Request if bounds are exceeded, prior to expensive operations.
## $(date +%Y-%m-%d) - Guard Against NaN Date Bypasses

**Vulnerability:** In JavaScript, when a string is parsed into an invalid `Date`, its timestamp becomes `NaN`. Relational comparisons (e.g., `>`, `<`, `>=`, `<=`) involving `NaN` silently evaluate to `false`. This allowed attackers to pass invalid date strings (which bypassed naive regex checks) to evade numeric date-bounds validation and maximum-duration checks, creating a potential Denial of Service (DoS) risk through resource exhaustion.
**Learning:** Naive string or regex validation is insufficient for dates. You must explicitly verify the parsed Date object itself by checking if its underlying numeric timestamp is `NaN`.
**Prevention:** Always explicitly check `Number.isNaN(date.getTime())` after constructing a `Date` object from user input, before performing any logical bound or duration checks.
