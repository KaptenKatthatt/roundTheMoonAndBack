## 2025-06-01 - Update Hono dependency to fix CSS Injection and Cache leakage vulnerabilities
**Vulnerability:** The 'hono' dependency in the backend had moderate security vulnerabilities including CSS Declaration Injection via Style Object Values in JSX SSR, Cache Middleware cross-user cache leakage, bodyLimit bypass, and HTML Injection vulnerabilities.
**Learning:** These vulnerabilities exist in older versions of 'hono' (<4.12.18).
**Prevention:** Regularly audit packages, including in sub-workspaces, using `pnpm audit` and keep dependencies up to date.
## 2025-06-04 - Fix DoS vulnerability via unbounded date range in Horizons API
**Vulnerability:** The `/api/moon` endpoint allowed unbounded date ranges, creating a resource exhaustion (DoS) vulnerability via the external NASA Horizons API and our backend cache.
**Learning:** Endpoints that accept date ranges for data fetching must strictly validate logical order (start <= stop) and enforce reasonable maximum limits (e.g. 30 days) to prevent abuse.
**Prevention:** Implement bounds checking on all date range parameters, calculate the duration in days, and return 400 Bad Request if bounds are exceeded, prior to expensive operations.
## 2025-06-05 - Fix Date Validation Bypass in Date Range Checking
**Vulnerability:** The `/api/moon` endpoint checked for logical bounds using `startDate >= stopDate` but did not verify if the dates were valid numbers. Invalid date strings create a `Date` object wrapping `NaN`. In JavaScript, `NaN >= <anything>` and `NaN <= <anything>` evaluate to `false`, allowing malicious or malformed inputs to bypass the duration limits.
**Learning:** Checking bounds using `<` or `>=` on `Date` objects silently fails if the date is `Invalid Date` (`NaN`), bypassing numeric limits and enabling DoS or unhandled exceptions further down the request.
**Prevention:** Always explicitly validate that instantiated `Date` objects are valid by checking `!isNaN(date.getTime())` before using them in numeric comparisons or bounds checks.
