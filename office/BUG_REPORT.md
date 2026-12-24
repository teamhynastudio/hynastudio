# BUG_REPORT.md — Consolidated Issue Register

**Audit date:** 2026-12-18  
**Status meanings:**  
- **CONFIRMED_BY_STATIC_ANALYSIS** — deterministic evidence in source/config; no runtime exploit executed.  
- **CONFIRMED_BY_EXECUTED_CHECK** — reproducible regression check was executed.  
- **NOT_TESTED** — no runtime environment/data available.  
- **POTENTIAL** — suspicious pattern requiring runtime confirmation.  
- **NOT APPLICABLE** — feature not implemented.

Secrets/passwords/key values are intentionally not reproduced.

---

## A. Critical issues

### BUG-001 — Client-only authentication/authorization bypass
- **Issue ID:** BUG-001
- **Title:** Authentication and authorization enforced only in browser storage
- **Category:** Authentication / Access Control
- **Severity:** CRITICAL
- **Affected file:** `index.html`, `admin.html`, `admin-portal.html`, `employee.html`
- **File path:** `C:\Users\Dharshan\OneDrive\Desktop\hynastudio\office\...`
- **Line numbers:** `index.html:1559-1563`, `1828-1843`; `admin.html:11-17`; `admin-portal.html:11-16`; `employee.html:11-18`
- **Affected endpoint/functionality:** Login, portal access
- **Description:** Credentials and roles are handled in client JS; portals trust `sessionStorage`.
- **Steps to reproduce safely:** In disposable local profile, set sessionStorage role keys and open admin portal. (Not executed against production.)
- **Expected:** Server rejects unauthenticated/incorrect role.
- **Actual:** Client renders privileged portal.
- **Evidence:** `sessionStorage.setItem('hyna_auth_verified','1')`; portal gate checks `hyna_role`.
- **Security impact:** Full auth/authz bypass.
- **Recommended fix:** Server-side auth/JWT + RLS; remove hardcoded credentials/client trust.
- **Verification status:** CONFIRMED_BY_STATIC_ANALYSIS + executed check SEC-003 FAIL.

### BUG-002 — Hardcoded CEO/admin credentials
- **Issue ID:** BUG-002
- **Title:** Privileged credentials embedded in frontend source
- **Category:** Secrets / Authentication
- **Severity:** CRITICAL
- **Affected file:** `index.html`
- **Line numbers:** `1559-1563`
- **Description:** CEO/admin email/password pairs are in public source.
- **Expected:** No credentials in code.
- **Actual:** Credentials available to anyone with asset access.
- **Impact:** Immediate privileged access; unsafe rotation.
- **Recommended fix:** Remove and rotate; use identity provider.
- **Verification status:** CONFIRMED_BY_EXECUTED_CHECK SEC-001 FAIL.

### BUG-003 — Plaintext password storage and sync
- **Issue ID:** BUG-003
- **Title:** Passwords stored/compared in plaintext
- **Category:** Cryptographic failure
- **Severity:** CRITICAL
- **Affected file:** `index.html`, `hyna_supabase.js`
- **Line numbers:** `index.html:1777-1801`, `1891-1901`; `hyna_supabase.js:1302-1330`
- **Description:** Password fields persist in localStorage and Supabase JSON.
- **Expected:** Salted hashes by auth provider.
- **Actual:** Plaintext.
- **Impact:** Credential disclosure via XSS/DB/device access.
- **Recommended fix:** Supabase Auth; remove password fields; rotate credentials.
- **Verification status:** CONFIRMED_BY_EXECUTED_CHECK SEC-002 FAIL.

### BUG-004 — Permissive RLS on IDE tables
- **Issue ID:** BUG-004
- **Title:** Anonymous full CRUD on all IDE telemetry tables
- **Category:** Database security / Access control
- **Severity:** CRITICAL
- **Affected file:** `supabase_ide_schema.sql`
- **Line numbers:** `195-220`
- **Description:** RLS policy grants anon/authenticated full access.
- **Expected:** Identity-scoped policies.
- **Actual:** `USING(true) WITH CHECK(true)`.
- **Impact:** Cross-user data access, token exposure, audit tampering/deletion.
- **Recommended fix:** Replace policies; revoke anon; use server RPC.
- **Verification status:** CONFIRMED_BY_EXECUTED_CHECK SEC-004 FAIL.

### BUG-005 — Unvalidated attachment URL enables stored XSS
- **Issue ID:** BUG-005
- **Title:** Unsanitized URL rendered in iframe/image
- **Category:** XSS
- **Severity:** CRITICAL
- **Affected file:** `employee.html`
- **Line numbers:** `9488-9505`, especially `9500`
- **Description:** `att.url` interpolated directly into iframe/image DOM.
- **Expected:** Scheme/origin allowlist + encoding.
- **Actual:** Direct interpolation.
- **Impact:** Script execution in portal origin; session/data theft.
- **Recommended fix:** Allowlist https/trusted origins; sandbox; DOM APIs; CSP.
- **Verification status:** CONFIRMED_BY_STATIC_ANALYSIS + executed check SEC-006 FAIL.

---

## B. High-severity issues

### BUG-006 — Full-snapshot sync destructive race
- **Category:** Data integrity / Concurrency
- **Severity:** HIGH
- **Affected file:** `hyna_supabase.js`
- **Line numbers:** `130-145`, `653-761`
- **Description:** Client deletes rows absent from stale snapshot.
- **Expected:** Versioned delta sync.
- **Actual:** Last client wins.
- **Impact:** Data loss.
- **Recommended fix:** Timestamps/ETags/soft deletes/server deltas.
- **Verification status:** CONFIRMED_BY_STATIC_ANALYSIS.

### BUG-007 — Non-transactional multi-table sync
- **Severity:** HIGH
- **Affected file:** `hyna_supabase.js`
- **Line numbers:** `694-761`
- **Description:** Sequential upserts/deletes without transaction.
- **Impact:** Partial/inconsistent state.
- **Recommended fix:** Server transaction RPC.
- **Verification status:** CONFIRMED_BY_STATIC_ANALYSIS.

### BUG-008 — Excessive data exposure via `select=*`
- **Severity:** HIGH
- **Affected file:** `hyna_supabase.js`
- **Line numbers:** `813-842`
- **Description:** Full tables including sensitive fields pulled to browser.
- **Impact:** PII/payroll/credential exposure.
- **Recommended fix:** Column-level policies/projections.
- **Verification status:** CONFIRMED_BY_STATIC_ANALYSIS.

### BUG-009 — Mass assignment through client upserts
- **Severity:** HIGH
- **Affected file:** `hyna_supabase.js`
- **Line numbers:** `84-128`
- **Description:** Client sends full row objects and strips unknown columns on error.
- **Impact:** Unauthorized field changes possible.
- **Recommended fix:** Server DTO allowlists.
- **Verification status:** CONFIRMED_BY_STATIC_ANALYSIS.

### BUG-010 — Public Supabase key embedded in source/extension
- **Severity:** HIGH
- **Affected files:** `hyna_supabase.js`, `hyna-ide-extension/package.json`
- **Line numbers:** `hyna_supabase.js:3-4`; `package.json:39-59`
- **Description:** Key literal present in client assets.
- **Impact:** Abuse bounded only by RLS; IDE RLS is permissive.
- **Recommended fix:** Injected public config; strict RLS; rotate if required.
- **Verification status:** CONFIRMED_BY_EXECUTED_CHECK SEC-005 FAIL (value redacted).

### BUG-011 — IDE token in URL query parameter
- **Severity:** HIGH
- **Affected file:** `hyna-ide-extension/extension.js`
- **Line numbers:** `212-222`
- **Description:** Pairing token used in REST filter.
- **Impact:** Token leakage via logs/history.
- **Recommended fix:** Server-side pairing RPC/header token.
- **Verification status:** CONFIRMED_BY_STATIC_ANALYSIS.

### BUG-012 — Unsafe file upload/storage model
- **Severity:** HIGH
- **Affected files:** `employee.html`, `admin.html`, `hyna_supabase.js`
- **Line numbers:** `employee.html:9416-9420`; `admin.html:10666-10671`, `15004-15008`; `hyna_supabase.js:274-279`
- **Description:** Files stored as data URLs in client/DB; no server validation.
- **Impact:** XSS/malicious content/storage bloat.
- **Recommended fix:** Object storage + validation.
- **Verification status:** CONFIRMED_BY_STATIC_ANALYSIS.

### BUG-013 — Client-supplied employee_id for IDE writes
- **Severity:** HIGH
- **Affected file:** `hyna-ide-extension/extension.js`
- **Line numbers:** `230-330`
- **Description:** Employee identity not derived server-side.
- **Impact:** Cross-employee data injection.
- **Recommended fix:** Backend derives identity from verified token.
- **Verification status:** CONFIRMED_BY_STATIC_ANALYSIS.

### BUG-014 — No session expiry/MFA/lockout/rate limiting
- **Severity:** HIGH
- **Affected files:** `index.html`, portals
- **Description:** Browser session never expires; no brute-force defense.
- **Impact:** Indefinite unauthorized access/guessing.
- **Recommended fix:** Server sessions, MFA, throttling.
- **Verification status:** CONFIRMED_BY_STATIC_ANALYSIS.

### BUG-015 — Widespread `innerHTML` XSS surface
- **Severity:** HIGH
- **Affected files:** `admin.html`, `admin-portal.html`, `employee.html`
- **Description:** Many dynamic HTML strings; manual escaping inconsistent.
- **Impact:** Stored/reflected XSS potential.
- **Recommended fix:** DOM APIs, sanitizer, CSP, lint.
- **Verification status:** CONFIRMED sink pattern; exploitable flow POTENTIAL.

### BUG-016 — No server-side business-rule enforcement
- **Severity:** HIGH
- **Affected:** All workflows
- **Description:** Role/workflow checks are client functions only.
- **Impact:** Workflow bypass.
- **Recommended fix:** Server-side authorization/state machine.
- **Verification status:** CONFIRMED_BY_STATIC_ANALYSIS.

### BUG-017 — No automated tests/CI quality gates
- **Severity:** HIGH
- **Affected:** Repository-wide
- **Description:** No tests/lint/CI found.
- **Impact:** Regressions and vulnerabilities undetected.
- **Recommended fix:** Add test suites and gates.
- **Verification status:** CONFIRMED_BY_STATIC_ANALYSIS.

### BUG-018 — Monolithic/portal duplication maintainability risk
- **Severity:** HIGH
- **Affected:** `admin.html`, `admin-portal.html`, `employee.html`
- **Description:** ~0.7–0.9 MB single-file SPAs; duplicate admin variants.
- **Impact:** High bug risk, slow load.
- **Recommended fix:** Modular split and shared components.
- **Verification status:** CONFIRMED_BY_FILE_MEASUREMENT.

---

## C. Medium-severity issues

### BUG-019 — Logout does not clear auth state
- **Severity:** MEDIUM
- **Affected files:** `admin.html:5383`, `admin-portal.html:5363`, `employee.html:3487`
- **Expected:** Clear session + invalidate token.
- **Actual:** Redirect only.
- **Verification status:** CONFIRMED_BY_EXECUTED_CHECK CFG-002 FAIL.

### BUG-020 — Forgot-password not implemented
- **Severity:** MEDIUM
- **Affected file:** `index.html:1445-1452`
- **Description:** Only help text; no secure reset flow.
- **Verification status:** CONFIRMED_BY_STATIC_ANALYSIS.

### BUG-021 — Silent failures in sync/auth flows
- **Severity:** MEDIUM
- **Affected:** Multiple files
- **Description:** Empty catches and `.catch(()=>{})`.
- **Verification status:** CONFIRMED_BY_STATIC_ANALYSIS.

### BUG-022 — Selective attendance delete tracker inconsistency
- **Severity:** MEDIUM
- **Affected file:** `hyna_supabase.js:1364-1391`
- **Verification status:** CONFIRMED_BY_STATIC_ANALYSIS.

### BUG-023 — IDE token stored in plaintext editor settings
- **Severity:** MEDIUM
- **Affected files:** `hyna-ide-extension/package.json`, `extension.js`
- **Verification status:** CONFIRMED_BY_STATIC_ANALYSIS.

### BUG-024 — Verbose API/error logging
- **Severity:** MEDIUM
- **Affected file:** `hyna_supabase.js:35-74`
- **Description:** Logs paths/details/hints/exceptions; possible identifiers/tokens.
- **Verification status:** CONFIRMED_BY_STATIC_ANALYSIS.

### BUG-025 — Core-table schema/grants/backups unavailable
- **Severity:** MEDIUM
- **Description:** Cannot verify constraints/policies/backups.
- **Verification status:** NOT_TESTED (evidence unavailable).

### BUG-026 — Missing security headers/CSP
- **Severity:** MEDIUM (defense-in-depth)
- **Affected:** All HTML portals
- **Verification status:** CONFIRMED_BY_EXECUTED_CHECK CFG-001 FAIL.

### BUG-027 — Data model coercion/encoding artifacts
- **Severity:** MEDIUM
- **Affected file:** `hyna_supabase.js`
- **Description:** Silent defaults/coercions and visible mojibake placeholders.
- **Verification status:** CONFIRMED_BY_STATIC_ANALYSIS.

---

## D. Low/informational issues

### BUG-028 — Stale absolute-path maintenance scripts
- **Severity:** LOW
- **Affected:** Three helper `.js` files
- **Verification status:** CONFIRMED_BY_EXECUTED_CHECK QUAL-002 FAIL.

### BUG-029 — Duplicate admin portals
- **Severity:** LOW
- **Verification status:** CONFIRMED.

### BUG-030 — No pagination implemented
- **Severity:** LOW
- **Verification status:** NOT APPLICABLE / feature gap.

### BUG-031 — No import functionality
- **Severity:** INFORMATIONAL
- **Verification status:** NOT APPLICABLE.

### BUG-032 — Unused imports/variables unknown
- **Severity:** INFORMATIONAL
- **Verification status:** NOT TESTED (no linter).

---

## E. Not-tested functionality (do not interpret as pass)

Login runtime, employee CRUD, role management, dashboard interactions, search/filter/sort, file upload/download runtime, notifications, reports, export, profile/settings, database live queries, frontend responsiveness/accessibility/browser compatibility, API live behavior, performance/rate limits, concurrency, XSS payload execution, CSRF, SSRF, path traversal, command injection, NoSQL injection, insecure deserialization.

---

## F. Prioritized remediation order

1. Replace client auth with server auth; remove hardcoded credentials; rotate exposed credentials.
2. Fix Supabase RLS; revoke anon writes; derive identity server-side.
3. Remove plaintext passwords from client/DB; migrate to hashed auth.
4. Remove unsafe URL sinks; implement CSP; sanitize DOM rendering.
5. Replace full-snapshot delete sync with transactional delta sync.
6. Move files to object storage with signed URLs.
7. Implement logout/session expiry/MFA/rate limiting.
8. Add tests, lint, CI gates, and modularize portals.
