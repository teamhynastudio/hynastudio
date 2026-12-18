# SECURITY_AUDIT_REPORT.md — Web Application Security

**Audit date:** 2026-12-18  
**Frameworks referenced:** OWASP Top 10, OWASP Web Security Testing Guide, OWASP ASVS, OWASP API Security Top 10.  
**Method:** Static source/config analysis and 6 executable security regression checks. No active exploitation was performed against any external system. No live Supabase data was accessed.

---

## 1. Confirmed vs potential findings

- **Confirmed (static evidence):** SEC-AUTH-001..004, SEC-WEB-001..005, SEC-API-001..003, SEC-CFG-001..002.
- **Potential (requires runtime data-flow confirmation):** SEC-POT-001 (additional XSS sinks), SEC-POT-002 (CSRF if cookies introduced), SEC-POT-003 (SMTP secret exposure risk in `.env` if mishandled).

---

## 2. Confirmed findings

### SEC-AUTH-001 — Authentication and authorization are client-side only
- **Severity:** CRITICAL
- **Category:** Authentication bypass / Broken access control (OWASP A01/A07, API1/API5)
- **Affected:** Login and all portals
- **File path:** `index.html`, `admin.html`, `admin-portal.html`, `employee.html`
- **Line numbers:** `index.html:1559-1563`, `index.html:1828-1843`; `admin.html:11-17`; `admin-portal.html:11-16`; `employee.html:11-18`
- **Endpoint/functionality:** Login, admin/employee portal access
- **Description:** Login validates credentials in browser JavaScript against hardcoded accounts and a local DB. Portals gate access by checking browser `sessionStorage` values. There is no server-side session validation.
- **Steps to reproduce safely:** In a disposable local browser profile, set `sessionStorage.hyna_role='ceo'`, `hyna_user_email='ceo@hynastudio.com'`, `hyna_user_id='ceo'`, then open `admin.html`. This was not executed against production; the code path is deterministic from source.
- **Expected:** Server rejects unauthenticated access.
- **Actual:** Portal renders admin UI based on browser-controlled values.
- **Evidence:** `sessionStorage.setItem('hyna_auth_verified','1')`, `if (!isAdm ...) redirect`.
- **Security impact:** Full authentication/authorization bypass; privileged UI and client-side actions accessible.
- **Recommended fix:** Use Supabase Auth or a backend; validate JWT/session on every request; move role claims to server-issued tokens; enforce RLS by user/role; never trust client storage for auth.
- **Verification status:** CONFIRMED BY STATIC ANALYSIS; automated check SEC-003 FAIL. Runtime exploit NOT TESTED.

### SEC-AUTH-002 — Hardcoded CEO/admin credentials in source
- **Severity:** CRITICAL
- **Category:** Sensitive data exposure / Use of hardcoded credentials
- **Affected:** Login
- **File path:** `index.html`
- **Line numbers:** `1559-1563`
- **Description:** CEO/admin email/password pairs are embedded in public client source. Values are intentionally not reproduced in this report.
- **Expected:** No credentials in source.
- **Actual:** Credentials are readable by anyone with the static asset.
- **Security impact:** Direct privileged login; credential rotation requires code deployment.
- **Recommended fix:** Remove credentials; use server identity provider; rotate exposed passwords.
- **Verification status:** CONFIRMED BY STATIC ANALYSIS; automated check SEC-001 FAIL.

### SEC-AUTH-003 — Plaintext password storage and comparison
- **Severity:** CRITICAL
- **Category:** Cryptographic failure (OWASP A02)
- **Affected:** Employee login, first-password setup, cloud password sync
- **File path:** `index.html`, `hyna_supabase.js`
- **Line numbers:** `index.html:1777-1801`, `index.html:1891-1901`; `hyna_supabase.js:1302-1330`
- **Description:** Passwords/temp passwords are compared as plaintext, saved to `localStorage`, and written into `company_settings.extra._employee_auth` via REST. No salting/hashing/KDF is used.
- **Expected:** Passwords stored only as salted, adaptive hashes by an identity provider.
- **Actual:** Plaintext values in browser storage and cloud JSON.
- **Security impact:** Credential theft via XSS, shared machine, browser backup, DB read access, or logs.
- **Recommended fix:** Migrate to Supabase Auth; delete plaintext fields; server-side reset flows; rotate all existing passwords.
- **Verification status:** CONFIRMED BY STATIC ANALYSIS; automated check SEC-002 FAIL.

### SEC-AUTH-004 — No session expiration, token expiry, MFA, lockout, or rate limiting
- **Severity:** HIGH
- **Category:** Authentication security
- **Affected:** Login/session lifecycle
- **File path:** `index.html`, `admin.html`, `employee.html`
- **Line numbers:** `index.html:1559-1911`; `admin.html:11-17`; `employee.html:11-18`
- **Description:** No code implements session TTL, JWT validation/expiry, MFA, failed-login throttling, brute-force protection, or server-side logout invalidation.
- **Expected:** Enforced session lifetime, MFA for privileged roles, rate limiting.
- **Actual:** Infinite browser-storage session with no expiry.
- **Security impact:** Stolen/shared browser state grants indefinite access; online guessing possible.
- **Recommended fix:** Implement server sessions with expiry, MFA, rate limiting, and logout revocation.
- **Verification status:** CONFIRMED BY STATIC ANALYSIS.

### SEC-WEB-001 — Permissive RLS on IDE tables grants anon full access
- **Severity:** CRITICAL
- **Category:** Broken access control / database security (OWASP A01, API1/API3)
- **Affected:** All 10 IDE tables
- **File path:** `supabase_ide_schema.sql`
- **Line numbers:** `195-220`
- **Description:** RLS is enabled but every IDE table receives `CREATE POLICY ... FOR ALL TO anon, authenticated USING (true) WITH CHECK (true)`.
- **Expected:** Anonymous users denied; employees restricted to own rows; admins scoped to permitted rows.
- **Actual:** Any holder of the public key can read, insert, update, and delete all IDE connection/session/audit/token rows.
- **Security impact:** Cross-user data access, telemetry tampering, audit-log deletion, possible pairing-token exposure via `ide_connections.api_token`.
- **Recommended fix:** Replace policy with role-scoped policies using `auth.uid()` or server-side RPC; revoke anon write; separate admin read policies; rotate any exposed tokens.
- **Verification status:** CONFIRMED BY STATIC ANALYSIS; automated check SEC-004 FAIL. Live policy behavior NOT TESTED.

### SEC-WEB-002 — Stored XSS via unsanitized attachment URL rendering
- **Severity:** HIGH
- **Category:** XSS (OWASP A03)
- **Affected:** Workflow attachment viewer
- **File path:** `employee.html`
- **Line numbers:** `9477-9505`, especially `9500`
- **Description:** `att.url` from local/synced records is inserted directly into `<iframe src="${att.url}">` and `<img src="${att.url}">` while only `att.name` is escaped. A stored `data:text/html` or attacker-controlled URL can render active content in the portal origin.
- **Expected:** URL scheme/origin allowlist and attribute encoding before rendering.
- **Actual:** Direct interpolation of URL into DOM string.
- **Security impact:** Session/data theft, privileged action execution, credential exposure via XSS.
- **Recommended fix:** Allowlist `https:` and trusted origins; block `data:`/`javascript:` for HTML; use DOM APIs and sandbox attributes; add CSP.
- **Verification status:** CONFIRMED BY STATIC ANALYSIS; automated check SEC-006 FAIL. Payload execution NOT TESTED.

### SEC-WEB-003 — Broad unsanitized `innerHTML` rendering pattern
- **Severity:** HIGH
- **Category:** XSS surface (OWASP A03)
- **Affected:** Admin/admin-portal/employee portals
- **File path:** `admin.html`, `admin-portal.html`, `employee.html`
- **Line numbers examples:** `admin.html:8915`, `9280`, `9413`, `9927`, `10033`, `10346`, `10797`; `employee.html:9488-9500`, multiple renderers. `esc()` exists but is applied manually.
- **Description:** Large numbers of `innerHTML` assignments build HTML from application data. Not every interpolation was proven escaped.
- **Expected:** Context-aware output encoding everywhere.
- **Actual:** Manual escaping with inconsistent coverage.
- **Security impact:** Potential stored/reflected XSS when untrusted fields (names, messages, file names, URLs) reach sinks.
- **Recommended fix:** Replace with DOM APIs/`textContent`; central sanitizer; CSP; enforce escaping lint.
- **Verification status:** CONFIRMED sink pattern by static analysis; exploitable data flow POTENTIAL.

### SEC-WEB-004 — Unsafe file upload model and URL handling
- **Severity:** HIGH
- **Category:** Unsafe file upload / content injection
- **Affected:** Workspace/module/completion/profile/message uploads
- **File path:** `admin.html`, `employee.html`, `hyna_supabase.js`
- **Line numbers:** `admin.html:10666-10671`, `15004-15008`; `employee.html:9416-9420`, `9529-9533`; `hyna_supabase.js:274-279`, `653-704`
- **Description:** Files are converted to data URLs and stored in browser DB / Supabase text columns. No server-side type, size, malware, or content validation. Several file inputs lack `accept`; `window.open(item.url)` and iframe rendering lack scheme allowlists.
- **Expected:** Server-side validated uploads to isolated storage with content-type enforcement.
- **Actual:** Client-controlled file metadata and payloads persisted and rendered directly.
- **Security impact:** Stored XSS via SVG/HTML payloads, malicious downloads, storage exhaustion, unsafe content distribution.
- **Recommended fix:** Upload to object storage via backend; validate MIME/magic bytes; random object names; private buckets; signed URLs; strict rendering allowlist.
- **Verification status:** CONFIRMED BY STATIC ANALYSIS; active upload NOT TESTED.

### SEC-WEB-005 — Logout does not clear session state
- **Severity:** MEDIUM
- **Category:** Session handling
- **Affected:** All portals
- **File path:** `admin.html`, `admin-portal.html`, `employee.html`
- **Line numbers:** `admin.html:5383`, `admin-portal.html:5363`, `employee.html:3487`
- **Description:** Logout button navigates to `/office` without clearing `sessionStorage` auth keys.
- **Impact:** Shared-device access remains possible; no server invalidation exists.
- **Recommended fix:** Clear session/server token on logout.
- **Verification status:** CONFIRMED BY STATIC ANALYSIS; automated check CFG-002 FAIL.

### SEC-API-001 — Public Supabase key and direct client CRUD
- **Severity:** HIGH
- **Category:** API security / excessive client privilege
- **Affected:** All Supabase REST operations
- **File path:** `hyna_supabase.js`, `hyna-ide-extension/package.json`
- **Line numbers:** `hyna_supabase.js:3-4`, `19-29`, `46-82`, `130-145`, `653-761`; `package.json:39-59`
- **Description:** Publishable key is hardcoded in web/extension source; browser builds REST paths dynamically and performs GET/POST/DELETE directly.
- **Expected:** Public key may be used only with strict RLS; privileged writes go through authorized backend functions.
- **Actual:** Broad client-side data access dependent on database policies.
- **Security impact:** Data theft/tampering/deletion if policies are permissive (confirmed for IDE tables).
- **Recommended fix:** Least-privilege RLS; backend RPC for sensitive actions; rotate exposed key if necessary.
- **Verification status:** CONFIRMED BY STATIC ANALYSIS; automated check SEC-005 FAIL (key value redacted).

### SEC-API-002 — Full-table delete reconciliation from client snapshots
- **Severity:** HIGH
- **Category:** API/database integrity, race condition
- **Affected:** `HynaSupabase.pushFullDB`
- **File path:** `hyna_supabase.js`
- **Line numbers:** `130-145`, `653-761`, `764-797`
- **Description:** Client upserts full snapshot then deletes IDs previously tracked but absent from the snapshot. A stale tab can delete newer rows.
- **Expected:** Server-side conflict detection/delta sync.
- **Actual:** Last writer wins; destructive DELETE issued by client.
- **Security impact:** Data loss/denial of integrity; cross-device destructive overwrite.
- **Recommended fix:** Use version/timestamp checks, soft deletes, server-side deltas and transactions.
- **Verification status:** CONFIRMED BY STATIC ANALYSIS. Runtime race NOT TESTED.

### SEC-API-003 — Sensitive fields exposed to client data model
- **Severity:** HIGH
- **Category:** Excessive data exposure (API8)
- **Affected:** Employee/password/IDE data sync
- **File path:** `hyna_supabase.js`, `index.html`
- **Line numbers:** `hyna_supabase.js:410-467`, `644-704`, `1275-1330`; `index.html:1777-1807`
- **Description:** Full DB payloads include employee salaries, personal emails, password fields, attendance, documents, and IDE telemetry. Client selects `*` on many tables.
- **Expected:** Need-to-know field-level access.
- **Actual:** Broad `select=*` and full local mirror.
- **Security impact:** PII/payroll/credential exposure to any client with access.
- **Recommended fix:** Column-level RLS/grants, scoped queries, remove secrets/password fields, minimize local cache.
- **Verification status:** CONFIRMED BY STATIC ANALYSIS.

### SEC-CFG-001 — Missing browser security headers/CSP
- **Severity:** LOW
- **Category:** Security misconfiguration (OWASP A05)
- **Affected:** All HTML portals
- **File path:** `index.html`, `admin.html`, `admin-portal.html`, `employee.html`
- **Line numbers:** document head / static source
- **Description:** No CSP, frame-ancestors, X-Content-Type-Options, Referrer-Policy, or HSTS configuration found in repository.
- **Impact:** Increases XSS/clickjacking impact; no defense in depth.
- **Recommended fix:** Configure at hosting layer: strict CSP with nonces, `frame-ancestors 'none'`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, HSTS over HTTPS.
- **Verification status:** CONFIRMED BY STATIC ANALYSIS; automated check CFG-001 FAIL.

### SEC-CFG-002 — IDE extension stores pairing token in plaintext settings
- **Severity:** MEDIUM
- **Category:** Secret management
- **Affected:** IDE extension
- **File path:** `hyna-ide-extension/package.json`, `hyna-ide-extension/extension.js`
- **Line numbers:** `package.json:39-59`; `extension.js:107-115`, `189-214`
- **Description:** Employee ID and API token are read from plain VS Code configuration; Supabase URL/key are shipped as defaults. Extension uses token to query/write IDE tables.
- **Impact:** Token leakage via settings sync/backups; long-lived credential misuse.
- **Recommended fix:** Use VS Code `SecretStorage`; short-lived scoped tokens; device revocation enforcement server-side; remove hardcoded key defaults.
- **Verification status:** CONFIRMED BY STATIC ANALYSIS.

---

## 3. Potential findings (require runtime confirmation)

### SEC-POT-001 — Additional DOM XSS sinks
Untraced `innerHTML` flows in admin/employee renderers could be exploitable if untrusted data reaches them. No payload execution was performed.

### SEC-POT-002 — CSRF exposure after auth redesign
No anti-CSRF tokens found. Current auth is not cookie-based, so classic CSRF impact is limited; if server sessions/cookies are added without SameSite/tokens, risk becomes material.

### SEC-POT-003 — SMTP secret handling
`.env` contains SMTP variable names. Values were not inspected or disclosed. If deployed as a static client bundle, any server-side SMTP secret must never be exposed; verify hosting/build configuration.

---

## 4. OWASP coverage matrix

| Category | Result |
|---|---|
| A01 Broken Access Control | **FAIL** — client auth, permissive RLS, IDOR/BFLA surface |
| A02 Cryptographic Failures | **FAIL** — plaintext passwords |
| A03 Injection/XSS | **FAIL (static)** — confirmed unsafe URL sink; broad innerHTML |
| A04 Insecure Design | **FAIL** — client as authority, full snapshot sync |
| A05 Security Misconfiguration | **FAIL** — headers, permissive policies |
| A06 Vulnerable Components | **NOT TESTED** — no web app manifest/lockfile |
| A07 Auth Failures | **FAIL** — hardcoded creds, no expiry/lockout |
| A08 Data Integrity Failures | **FAIL** — stale snapshot deletes |
| A09 Logging/Monitoring Failures | **PARTIAL** — console logs only; IDE audit logs publicly writable |
| A10 SSRF | **NOT TESTED / N/A** — no server-side fetch logic found |
| API1 BOLA | **FAIL** — permissive IDE RLS, client object IDs |
| API2 Broken Auth | **FAIL** |
| API3 BOPLA | **FAIL** — `select=*` and sensitive fields |
| API4 Unrestricted Resource Consumption | **NOT TESTED** — no DoS testing performed |
| API5 BFLA | **FAIL** — client role checks |
| API6 SSRF | N/A in web app |
| API7 Misconfig | **FAIL** |
| API8 Injection | **FAIL (static XSS)** |
| API9 Improper Asset Management | **PARTIAL** — duplicate admin portals |
| API10 Unsafe Consumption | **NOT TESTED** |

---

## 5. Active test limitations

No active exploitation, fuzzing, DoS, third-party attacks, or live Supabase mutation was performed. All confirmed issues are based on deterministic source/config evidence. Runtime exploitation requires an explicitly authorized isolated environment.

---

## 6. Security conclusion

Overall security posture is **CRITICAL RISK**. Authentication, authorization, credential storage, database policies, and client-side privilege boundaries are fundamentally unsafe for production use with employee/payroll data. Remediation must precede release.
