## 2025-06-01 - Update Hono dependency to fix CSS Injection and Cache leakage vulnerabilities
**Vulnerability:** The 'hono' dependency in the backend had moderate security vulnerabilities including CSS Declaration Injection via Style Object Values in JSX SSR, Cache Middleware cross-user cache leakage, bodyLimit bypass, and HTML Injection vulnerabilities.
**Learning:** These vulnerabilities exist in older versions of 'hono' (<4.12.18).
**Prevention:** Regularly audit packages, including in sub-workspaces, using `pnpm audit` and keep dependencies up to date.
## 2025-06-04 - Fix DoS vulnerability via unbounded date range in Horizons API
**Vulnerability:** The `/api/moon` endpoint allowed unbounded date ranges, creating a resource exhaustion (DoS) vulnerability via the external NASA Horizons API and our backend cache.
**Learning:** Endpoints that accept date ranges for data fetching must strictly validate logical order (start <= stop) and enforce reasonable maximum limits (e.g. 30 days) to prevent abuse.
**Prevention:** Implement bounds checking on all date range parameters, calculate the duration in days, and return 400 Bad Request if bounds are exceeded, prior to expensive operations.

## 2026-06-29 - Prevent NaN Bypass in Date Validation
**Vulnerability:** Even when dates match a basic regex format, invalid logical dates (like 9999-99-99) evaluate to `NaN` in JavaScript's `Date` object. Comparisons involving `NaN` (like `>=` or `>`) silently evaluate to `false`, bypassing important bounds checks like `startDate >= stopDate` and max duration limits.
**Learning:** Relying solely on comparison operators with parsed dates is insecure because invalid dates become `NaN` and bypass the checks, potentially re-opening DoS vulnerabilities.
**Prevention:** Always explicitly check for `NaN` using `isNaN(date.getTime())` after instantiating a Date object and before running numerical bound checks.
