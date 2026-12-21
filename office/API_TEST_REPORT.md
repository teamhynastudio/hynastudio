# API_TEST_REPORT.md — Endpoint and Supabase REST Audit

**Audit date:** 2026-12-18  
**Method:** Static analysis of all API call construction in `hyna_supabase.js` and `hyna-ide-extension/extension.js`; no live requests issued.

---

## 1. API inventory

All API traffic originates from browser/extension JavaScript to Supabase PostgREST and EmailJS.

| ID | Method(s) | REST path / operation | Caller | Auth mechanism | Purpose |
|---|---|---|---|---|---|
| API-001 | GET | `/rest/v1/employees?select=...` | `syncLoginDirectory` | `apikey` public key | Login directory |
| API-002 | GET | `/rest/v1/company_settings?select=extra&id=eq.default` | `syncLoginDirectory`, password sync | public key | Auth map/storage |
| API-003 | POST upsert | `/rest/v1/<table>?on_conflict=id` | `upsertRows` | public key | Generic upsert for all tables |
| API-004 | DELETE | `/rest/v1/<table>?id=in.(...)` | `deleteRemovedRows` | public key | Reconciliation deletes |
| API-005 | GET | 19 core table queries with `select=*` | `pullFromCloud` | public key | Full DB pull |
| API-006 | POST upsert | `company_settings` | `saveEmployeePassword` | public key | Plaintext password save |
| API-007 | GET | `/rest/v1/project_doc_files?id=eq...&select=url,name,size_label` | module/completion file fetch | public key | File URL retrieval |
| API-008 | DELETE | `/rest/v1/attendance?att_date=eq...` | `deleteAttendance` | public key | Attendance deletion |
| API-009 | GET/POST | IDE table queries/upserts | extension | public key + `apiToken` param | IDE telemetry |
| API-010 | POST | `https://api.emailjs.com/api/v1.0/email/send` | email helpers | public EmailJS key | Notification/invite email |

Core tables exposed through generic helpers: `employees`, `projects`, `project_members`, `project_modules`, `module_assignments`, `project_tasks`, `project_milestones`, `project_risks`, `project_audit_trail`, `project_doc_files`, `workspace_files`, `meetings`, `messages`, `attendance`, `leave_requests`, `xp_transactions`, `broadcasts`, `company_settings`, `ceo_profile`, plus all `ide_*` tables.

---

## 2. HTTP method / auth / enforcement matrix

| Endpoint pattern | GET | POST | PUT | PATCH | DELETE | Auth enforced server-side? | Result |
|---|---|---|---|---|---|---|---|
| Core tables | Used | Used (upsert) | Not used | Not used | Used | Not evidenced | **FAIL** |
| IDE tables | Used | Used (upsert) | Not used | Not used | No direct delete helper | Permissive anon policy | **FAIL** |
| attendance | Used | Used | Not used | Not used | Used | Not evidenced | **FAIL** |
| project_doc_files | Used | Used | Not used | Not used | Via reconciliation | Not evidenced | **FAIL** |
| EmailJS send | N/A | Used | N/A | N/A | N/A | Public key only | **NOT TESTED** |

PUT/PATCH were not observed in code; N/A for implemented features.

---

## 3. Confirmed API findings

### API-FIND-001 — No server-side authentication on API calls
- **Severity:** CRITICAL
- **Category:** API2 Broken Authentication / API5 BFLA
- **Affected:** All Supabase REST operations
- **File path:** `hyna_supabase.js`
- **Line numbers:** `19-29`, `46-82`
- **Description:** Requests include only a public `apikey`; no user JWT/session is sent or validated. Authorization depends on RLS, which is permissive for IDE tables and not defined for core tables in this repo.
- **Steps to reproduce safely:** Inspect network-call construction in source; no live request sent.
- **Expected:** Authenticated user token and server authorization per request.
- **Actual:** Public key only.
- **Impact:** Unauthenticated data access is possible within key/RLS scope.
- **Recommended fix:** Supabase Auth JWT or backend proxy; strict RLS.
- **Verification status:** CONFIRMED BY STATIC ANALYSIS.

### API-FIND-002 — Excessive data exposure via `select=*`
- **Severity:** HIGH
- **Category:** API3 BOPLA
- **Affected:** `pullFromCloud`
- **File path:** `hyna_supabase.js`
- **Line numbers:** `813-842`
- **Description:** 19 tables are fetched with `select=*`, including employees, attendance, settings, docs, messages, and salary-bearing records.
- **Expected:** Field-level least privilege and scoped queries.
- **Actual:** Entire tables returned to client.
- **Impact:** PII, salary, credentials in `company_settings.extra`, and internal metadata exposed to any client.
- **Recommended fix:** Explicit column lists; column-level policies; remove sensitive fields from client-accessible tables.
- **Verification status:** CONFIRMED BY STATIC ANALYSIS.

### API-FIND-003 — Invalid JSON handling is verbose
- **Severity:** LOW
- **Category:** Error handling / information disclosure
- **Affected:** `supaReq`, `supaReq` in extension
- **File path:** `hyna_supabase.js`, `hyna-ide-extension/extension.js`
- **Line numbers:** `hyna_supabase.js:56-74`; `extension.js:146-161`
- **Description:** Response parse errors and Supabase error messages (message/details/hint/code) are logged to console and passed to UI error handler. Parse fallback returns raw text.
- **Expected:** Sanitized user message; details only server-side.
- **Actual:** Potential internal error details surfaced in browser console/UI.
- **Impact:** Information disclosure aiding attackers.
- **Recommended fix:** Generic client errors; structured server-side logging.
- **Verification status:** CONFIRMED BY STATIC ANALYSIS.

### API-FIND-004 — Mass assignment via full-row client upserts
- **Severity:** HIGH
- **Category:** API6 Mass Assignment
- **Affected:** Generic `upsertRows`
- **File path:** `hyna_supabase.js`
- **Line numbers:** `84-128`
- **Description:** Client sends complete row objects. On column errors it strips unknown columns and retries, effectively adapting to schema rather than enforcing an allowlist.
- **Expected:** Server-defined writable field allowlist per role.
- **Actual:** Client determines fields written.
- **Impact:** Privileged fields could be modified if present in RLS-permitted tables.
- **Recommended fix:** Backend RPC with explicit DTOs and validation; column-level grants.
- **Verification status:** CONFIRMED BY STATIC ANALYSIS.

### API-FIND-005 — Incorrect/inconsistent status handling
- **Severity:** MEDIUM
- **Category:** API error handling
- **Affected:** `pullFromCloud`, `refreshIdeData`, `upsertRows`
- **File path:** `hyna_supabase.js`
- **Line numbers:** `877-894`, `1338-1344`, `84-128`
- **Description:** Some failures produce `{ok:false}` with console errors; others silently degrade to local data or retry after stripping columns. UI may continue with mixed local/cloud state.
- **Expected:** Deterministic error status and user-visible failure.
- **Actual:** Partial success states possible.
- **Impact:** Data inconsistency and misleading UI.
- **Recommended fix:** Centralized typed errors and transactional fetch strategy.
- **Verification status:** CONFIRMED BY STATIC ANALYSIS.

### API-FIND-006 — Sensitive information in error logs
- **Severity:** MEDIUM
- **Category:** API8 / information disclosure
- **Affected:** `notifyError`
- **File path:** `hyna_supabase.js`
- **Line numbers:** `35-43`, `60-74`
- **Description:** Logs method, path, status, code, details, hint, and exceptions. Paths may include filter values such as employee IDs/emails/tokens in IDE queries.
- **Expected:** Redact identifiers/secrets.
- **Actual:** Raw metadata logged.
- **Impact:** Log-based disclosure of tokens/PII.
- **Recommended fix:** Redact query values and secrets; log correlation IDs only.
- **Verification status:** CONFIRMED BY STATIC ANALYSIS.

### API-FIND-007 — IDE token used as query parameter
- **Severity:** HIGH
- **Category:** Authentication/sensitive data in URL
- **Affected:** IDE extension pairing verification
- **File path:** `hyna-ide-extension/extension.js`
- **Line numbers:** `212-222`
- **Description:** Extension queries `ide_connections?employee_id=...&api_token=eq.<token>`. Tokens in URLs can leak through proxy/server logs/referrers/error messages.
- **Expected:** Token sent in header or verified server-side.
- **Actual:** Token embedded in REST filter.
- **Impact:** Pairing-token disclosure and impersonation.
- **Recommended fix:** Server-side pairing RPC; short-lived tokens; never place secrets in URLs.
- **Verification status:** CONFIRMED BY STATIC ANALYSIS.

---

## 4. Parameter and response validation

| Area | Result | Evidence |
|---|---|---|
| Correct HTTP methods | PARTIAL | GET/POST/DELETE only; no PUT/PATCH implemented |
| Authentication requirements | FAIL | Public key only |
| Authorization requirements | FAIL | Client-side checks / permissive RLS |
| Input validation | NOT TESTED runtime; FAIL static | No server schema/DTO validation |
| Request validation | FAIL | Dynamic path construction from client data |
| Response validation | FAIL | Assumes array shapes; silent fallbacks |
| Rate limiting | NOT TESTED | No evidence |
| Sensitive exposure | FAIL | password fields, `select=*`, salary/PII |
| Mass assignment | FAIL | Full-row upsert + col stripping |
| Excessive data exposure | FAIL | Full table pulls |
| API versioning | N/A | Supabase REST v1 fixed |
| HTTP status codes | PARTIAL | Raw passthrough; inconsistent UI mapping |
| Missing permission checks | FAIL | No server checks |
| Invalid JSON handling | FAIL | Raw parse fallback + verbose logs |
| Unexpected params | NOT TESTED | No runtime fuzzing |

---

## 5. Live API test status

| Test | Status | Reason |
|---|---|---|
| GET table without auth | NOT TESTED | No authorization to query live Supabase |
| POST malformed JSON | NOT TESTED | Would modify/probe live service |
| DELETE filter behavior | NOT TESTED | Destructive; prohibited |
| Rate-limit behavior | NOT TESTED | No test environment |
| JWT/signature validation | NOT APPLICABLE | No JWT auth implemented |
| CORS behavior | NOT TESTED | Requires live deployment |
| Response secret scan | NOT TESTED | No live responses collected |

---

## 6. API conclusion

The API surface is not safe for production: public-key REST calls, direct full-table writes/deletes, permissive policies, and sensitive field exposure create critical risk. Runtime tests remain unexecuted by design.
