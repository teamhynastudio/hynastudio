# PROJECT_ANALYSIS.md — Complete Application Architecture Summary

**Audit date:** 2026-12-18  
**Workspace audited:** `C:\Users\Dharshan\OneDrive\Desktop\hynastudio\office`  
**Scope:** All repository files were inventoried. Static analysis was applied to all source/config/SQL/assets; runtime behavior was NOT tested because no authorized local/test deployment, browser automation harness, or test suite was available. No production data was read from or written to Supabase.

---

## 1. Executive architecture summary

This is a **client-side static web application** (no backend application server in the repository) with three large single-page HTML portals and a shared Supabase REST client. Business data is primarily held in the browser `localStorage` key `hyna_office_db_v1`, then reconciled to Supabase PostgREST tables using a public/publishable key embedded in JavaScript. Authentication and role checks are implemented entirely in browser JavaScript and browser storage. There is no server-side application code, no server-validated session, no server-side RBAC, and no server-side business-rule enforcement in this repository.

The application appears to be an employee management suite covering projects, tasks/modules, attendance, leave, payroll/salary, employee directory, role/workflow approvals, reports, messaging, broadcasts, meetings, file storage, CEO profile/settings, and IDE telemetry.

### Detected stack

| Layer | Technology / implementation |
|---|---|
| Frontend | Plain HTML, CSS, vanilla JavaScript; no build system found |
| Pages | `index.html`, `admin.html`, `admin-portal.html`, `employee.html`, `onboarding-email-template.html` |
| Backend | None in repository; Supabase REST/PostgREST used directly from browser |
| Database | Supabase/PostgreSQL; schema file only for IDE tables provided |
| Auth | Hardcoded CEO/admin credentials + employee records in `localStorage`; client `sessionStorage` flags |
| Authorization | Client-side checks only (`hyna_role`, email allowlists, `isAdmin()`) |
| Data storage | `localStorage` (`hyna_office_db_v1`, files/meetings/messages/email config), Supabase REST |
| External integrations | Supabase REST, EmailJS, Gmail-style invite links, VS Code/Cursor/Antigravity extension |
| File upload | Browser `FileReader.readAsDataURL`; base64/data URLs stored in local DB/Supabase text columns |
| Payments | No payment gateway integration found |
| Background jobs | Browser timers / sync queue in extension; no server jobs found |
| Deployment config | No Dockerfile/CI/server config found; paths assume a static host serving `/office/*` |
| Tests | No test framework, test script, or test files found |

---

## 2. Complete file inventory

| File | Size | Purpose / observation |
|---|---:|---|
| `.env` | 375 B | Contains SUPABASE_URL, SUPABASE_ANON_KEY, PORTAL_URL, SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS variable names. Values were not disclosed. |
| `.gitignore` | 16 B | Minimal ignore file. |
| `index.html` | 53,822 B | Login page, first-time password setup, role-based redirect. |
| `admin.html` | 923,336 B | CEO/admin portal SPA (full management suite). |
| `admin-portal.html` | 923,202 B | Near-duplicate admin portal variant with admin-specific labels. |
| `employee.html` | 716,015 B | Employee portal SPA. |
| `hyna_supabase.js` | 64,370 B | Shared Supabase REST client, full DB sync, password sync, IDE refresh helpers. |
| `supabase_ide_schema.sql` | 9,580 B | IDE telemetry table definitions and permissive RLS policies. |
| `onboarding-email-template.html` | 11,807 B | Email template for invitations/onboarding. |
| `add_delete_project.js` | 6,934 B | Legacy local HTML patch script targeting an absolute macOS path. |
| `remove_hardcoded_employees.js` | 7,519 B | Legacy local HTML patch script targeting an absolute macOS path. |
| `restore_version1_dashboard.js` | 13,292 B | Legacy local HTML patch script targeting an absolute macOS path. |
| `assets/*` | 6 images | Logo, splash/background, transition images. |
| `hyna-ide-extension/extension.js` | 22,772 B | VS Code/Cursor/Antigravity metadata telemetry extension. |
| `hyna-ide-extension/package.json` | 2,949 B | Extension manifest and default Supabase config. |
| `hyna-ide-extension/README.md` | 2,574 B | Extension usage documentation. |

---

## 3. Application architecture

### 3.1 Request/data flow

```text
Browser
  ├── index.html (login; hardcoded creds + localStorage directory)
  │     └── sets sessionStorage auth/role/user keys
  ├── admin.html / admin-portal.html / employee.html
  │     └── client-side sessionStorage gate
  │     └── localStorage "database" as source of truth
  │     └── UI CRUD/mutations in JavaScript
  │     └── HynaSupabase.pushFullDB / pullFromCloud / sync helpers
  └── hyna_supabase.js
        └── fetch(SUPABASE_URL + /rest/v1/<table>, apikey: public key)
              └── Supabase/Postgres tables
                    └── RLS policies (IDE tables explicitly permissive)

IDE extension
  └── reads config (supabaseUrl, anonKey, employeeId, apiToken)
  └── posts metadata to ide_* tables directly via REST
```

### 3.2 Authentication mechanisms

- Hardcoded CEO/admin email/password pairs in `index.html:1559-1563`.
- Employee credentials stored as plaintext `password` / `temp_password` fields in the browser DB (`index.html:1777-1807`, `index.html:1891-1901`).
- Optional cloud login directory sync (`index.html:1750-1759`, `hyna_supabase.js:1275-1308`).
- First-time temporary-password flow requires new password but writes it back in plaintext to `localStorage` and Supabase (`index.html:1885-1901`, `hyna_supabase.js:1310-1330`).
- Session is represented only by `sessionStorage` keys (`hyna_auth_verified`, `hyna_role`, `hyna_user_email`, `hyna_user_id`, `hyna_user_name`).
- No server-side auth, JWT validation, refresh tokens, expiration, MFA, lockout, rate limiting, or logout invalidation found.

### 3.3 Authorization mechanisms and roles

Observed roles/claims:

- `ceo` — full admin portal access; delete projects; CEO profile/settings; IDE admin functions.
- `admin` — admin/admin-portal access.
- `employee` — employee portal access.
- Internal role badges/designations: manager, HR, intern, lead, reviewer, tester, staff.

Observed enforcement:

- `admin.html:11-17`, `admin-portal.html:11-16`, `employee.html:11-18` redirect based on `sessionStorage`.
- `admin.html:6560-6573`, `admin.html:6606-6616` derive actor and call `isAdmin()` client-side.
- `employee.html:4381-4417` derives actor client-side.
- Workflow checks such as `canActorManageKanban`, `isTaskAssignedToActor`, `isActorTaskReviewer`, `isActorTaskTester` are client-side functions.

No server-side authorization evidence exists in this repository.

### 3.4 API architecture

Supabase PostgREST is called directly from browser code in `hyna_supabase.js`:

- Generic REST calls: `GET/POST/DELETE` against `/rest/v1/<table>` with `apikey` header.
- Full snapshot upsert: `pushSingleSnapshot()` / `pushFullDBImmediate()` (`hyna_supabase.js:653-761`).
- Reconciliation deletes: `deleteRemovedRows()` builds `id=in.(...)` DELETE requests (`hyna_supabase.js:130-145`).
- Table sync helpers: `syncFiles`, `syncMeetings`, `syncMessages`, `syncLoginDirectory`, `saveEmployeePassword`, `refreshIdeData`, `deleteAttendance`, `upsert/fetchModuleFile`, `upsert/fetchCompletionFile`.

Identified tables from code/schema:

`employees`, `projects`, `project_members`, `project_modules`, `module_assignments`, `project_tasks`, `project_milestones`, `project_risks`, `project_audit_trail`, `project_doc_files`, `workspace_files`, `meetings`, `messages`, `attendance`, `leave_requests`, `xp_transactions`, `broadcasts`, `company_settings`, `ceo_profile`, `ide_connections`, `ide_devices`, `ide_heartbeats`, `ide_working_sessions`, `ide_activity_events`, `ide_project_task_associations`, `ide_working_hour_summaries`, `ide_time_corrections`, `ide_settings`, `ide_audit_logs`.

### 3.5 Database schema observations

Only IDE schema DDL is present. It defines 10 tables with foreign keys to `employees(id)`, check constraints on status fields, indexes, and RLS policies. The policy pattern explicitly grants `FOR ALL TO anon, authenticated USING (true) WITH CHECK (true)` for every IDE table (`supabase_ide_schema.sql:195-220`). No restrictive policies for core business tables are present in the repository.

### 3.6 Third-party integrations

- **Supabase** — REST database, public key in client and extension defaults.
- **EmailJS** — `https://api.emailjs.com/api/v1.0/email/send`; config stored in `localStorage` (`admin.html:13755-13790`, `employee.html:8168-8200`).
- **VS Code / Cursor / Antigravity extension** — metadata-only presence tracking; sends employee ID/API token and workspace metadata to Supabase IDE tables.
- **Gmail/mailto invites** — invite templates and copied HTML/text messages.
- **Browser `window.open` / object URLs** — document/attachment preview and download.

### 3.7 File upload functionality

- Files are read as data URLs via `FileReader.readAsDataURL` and persisted in `localStorage` and Supabase text columns.
- Examples: `admin.html:10666-10671`, `admin.html:15004-15008`, `employee.html:9416-9420`, `employee.html:9529-9533`.
- Some inputs have `accept` filters; many do not; client checks rely on browser-provided `file.type`/extension and 5 MB size thresholds.
- No server-side malware scanning, content-type verification, size enforcement, or storage bucket isolation found.

### 3.8 Payment integrations

No payment gateway, checkout, billing, subscription, or card handling code found. Payroll/salary fields exist (`ctc`, `monthly`, `isPaid`) but are data-management features only.

### 3.9 Environment/deployment configuration

- `.env` includes Supabase/SMTP variable names but application code does not read it; values are hardcoded in source.
- No HTTPS enforcement, CSP, HSTS, X-Frame-Options, Referrer-Policy, SameSite, or server security headers found in repository.
- No CI/CD, container, or reverse-proxy configuration found.
- Absolute path assumptions exist in legacy scripts (`/Users/mac/...`) and admin UI messaging (`admin.html:8882`).

### 3.10 Background jobs

- Supabase sync debounce timer in `hyna_supabase.js:764-771`.
- IDE extension heartbeat interval with offline retry queue (`extension.js:107-115`, `extension.js:169-197`, `extension.js:414-421`).
- No server-side scheduler/worker found.

---

## 4. Feature / module inventory

### 4.1 Pages/routes

| Route/page | Purpose | Observed gate |
|---|---|---|
| `/office/` (`index.html`) | Login + first-password setup | None |
| `/office/admin.html` | CEO/admin dashboard and management suite | `sessionStorage` role/email check only |
| `/office/admin-portal.html` | Admin variant of same suite | `sessionStorage` role/email check only |
| `/office/employee.html` | Employee workspace | `sessionStorage` role/email check only |
| `/office/onboarding-email-template.html` | Invitation email template | Static asset |

### 4.2 Functional modules

| Module | Observed locations | Features |
|---|---|---|
| Authentication | `index.html:1559-1911` | Login, hardcoded admin creds, employee lookup, temp password, remember email |
| Session/role routing | `index.html:1828-1843`; portal headers | sessionStorage flags, redirects |
| Dashboard | admin/employee `initDashboardView`, `vDash.innerHTML` | KPIs, charts, activity/monitor panels |
| Projects | `openNewProjectModal`, `getFilteredAndSortedProjects`, `filterProjectsBy*` | Create/edit/delete, health/status/type filters, keyword search, views |
| Project workspace | `openProjectWorkspace`, `renderProjectDetail` | Tasks, milestones, risks, docs, members, modules |
| Kanban/workflow | `onKanbanStatusChange`, `onKanbanRoleChange`, workflow history | Status changes, reviewer/tester roles, submissions |
| Tasks/modules | `saveModuleCreatorDraft`, `uploadKanbanCompletionFile`, `renderEmployeeModule` | Task/module CRUD, file attachments |
| Employees/payroll | `addEmployee`, `deleteEmp`, `renderPayroll`, salary fields | Directory, payroll, invitations |
| Attendance | `openVerifyAttendanceSwipe`, `resetTodayAttendanceAll`, `HynaSupabase.deleteAttendance` | Check-in, shift policy, attendance table/delete |
| Leaves | `openLeaveModal`, `decideLeaveRequest`, `filterLeaveRequests` | Apply/log leave, approve/reject/filter |
| Messages | `sendCurrentMessage`, `admin_messages` sync | Chat-like channels, attachments |
| Broadcasts/notifications | `postBroadcast`, `toast` | Announcements, toasts |
| Meetings | `openMeetModal`, `syncMeetings` | Meeting CRUD |
| Files/workspace | `handleSelectedFiles`, `syncFiles`, `openAdminFile` | Upload/preview/download/file folders |
| Reports/export | `downloadIdeCsvReport`, `build*ChartSvg`, print report | IDE reports, CSV, print |
| Profile/settings | CEO profile editor, employee profile, `saveEmailConfig` | Profile, email config, IDE settings |
| IDE integration | admin IDE section, extension, schema | Pairing, telemetry, corrections, audit logs, settings |
| XP/achievements | `openXPLeaderboardModal`, `xp_transactions` | XP leaderboard/rewards |

---

## 5. Testing checklist (derived from identified features)

- **Functional:** login variants, logout, first-password setup, role redirects, CRUD for each module, search/filter/sort, file upload/download, messaging, broadcast, meetings, attendance, leave, payroll, reports, profile/settings, IDE pairing/corrections.
- **Input classes:** valid, invalid, empty, missing fields, duplicate data, boundary values, wrong types, unexpected JSON/query params, concurrent updates.
- **Security:** auth bypass, role escalation, IDOR/BOLA, BFLA, plaintext credentials, RLS/anon access, XSS, unsafe URLs, CSRF, SSRF, path traversal, insecure deserialization, headers/CORS, mass assignment, excessive data exposure.
- **Database:** schema constraints, duplicate IDs, FK validity, transaction/race behavior, missing indexes, sensitive storage, backup config.
- **Frontend:** navigation, rendering, loading/empty/error states, responsiveness, accessibility, keyboard navigation, browser compatibility.
- **Performance:** page load, bundle/page size, sync volume, large datasets, pagination behavior, concurrent users.
- **Code quality:** syntax, duplicate/dead code, error handling, hardcoded secrets, maintainability.

---

## 6. Limitations

- No runtime environment was provided; no browser automation was available.
- No test suite or package manifest for the web app exists.
- Supabase schema beyond IDE tables was not available in the repository.
- No authorized permission to query live Supabase data; no production data was accessed.
- No dependency lockfile/package manifest for the web app; dependency CVE scanning was not applicable. Extension manifest only.
- `admin-portal.html` is a near-duplicate of `admin.html`; the same architecture/auth model applies, but line numbers differ.

**Architecture conclusion:** The system is a browser-centric management suite whose security boundary currently resides in the client. Any deployment without a separate backend authorization layer must be treated as untrusted and unsuitable for sensitive employee/payroll/credential data.
