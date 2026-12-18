# DATABASE_AUDIT_REPORT.md — Supabase/PostgreSQL and Local Storage

**Audit date:** 2026-12-18  
**Method:** Static inspection of `supabase_ide_schema.sql`, `hyna_supabase.js`, and persistence code in HTML portals. Read-only by design; no live database connection was used.

---

## 1. Database inventory

### 1.1 Local browser database
- **Key:** `hyna_office_db_v1`
- **Contents:** employees (including passwords/temp passwords), projects, tasks, modules, assignments, attendance, leave, broadcasts, IDE tables, settings.
- **Other keys:** `hyna_admin_files`, `hyna_admin_meetings`, `hyna_admin_messages`, `hyna_email_config`, `hyna_remember_email`.
- **Session keys:** `sessionStorage.hyna_auth_verified`, `hyna_role`, `hyna_user_email`, `hyna_user_id`, `hyna_user_name`.

### 1.2 Supabase tables referenced by code
Core: `employees`, `projects`, `project_members`, `project_modules`, `module_assignments`, `project_tasks`, `project_milestones`, `project_risks`, `project_audit_trail`, `project_doc_files`, `workspace_files`, `meetings`, `messages`, `attendance`, `leave_requests`, `xp_transactions`, `broadcasts`, `company_settings`, `ceo_profile`.

IDE: `ide_connections`, `ide_devices`, `ide_heartbeats`, `ide_working_sessions`, `ide_activity_events`, `ide_project_task_associations`, `ide_working_hour_summaries`, `ide_time_corrections`, `ide_settings`, `ide_audit_logs`.

Only IDE table DDL is present in the repository. Core table DDL, indexes, constraints, grants, backups, and policies are **NOT AVAILABLE / NOT TESTED**.

---

## 2. Schema analysis (available DDL)

The IDE schema defines:

- Primary keys (`TEXT PRIMARY KEY`) on all 10 IDE tables.
- FKs from IDE tables to `employees(id)` with `ON DELETE CASCADE`.
- Check constraints for status/activity/period/status fields.
- Indexes on employee/time/project columns.
- RLS enabled on all 10 tables.
- Policy `Allow full IDE portal access ... FOR ALL TO anon, authenticated USING (true) WITH CHECK (true)` on all 10 tables.

### Positive observations
- Foreign keys and cascade deletes are defined for IDE tables.
- Status fields are constrained with `CHECK`.
- Useful indexes exist for employee/time queries.

### Confirmed problems
See findings below.

---

## 3. Findings

### DB-FIND-001 — RLS grants anonymous full access to all IDE tables
- **Severity:** CRITICAL
- **Category:** Database access control
- **File path:** `supabase_ide_schema.sql`
- **Line numbers:** `195-220`
- **Affected:** All IDE tables
- **Description:** `USING (true) WITH CHECK (true)` for `anon, authenticated` allows unrestricted SELECT/INSERT/UPDATE/DELETE.
- **Steps to reproduce safely:** Run the DDL in an isolated database and inspect `pg_policies`; do not run against production. No live execution was performed.
- **Expected:** Deny anon; restrict employees to own rows; admins scoped.
- **Actual:** Full access by design in SQL.
- **Evidence:** Permissive CREATE POLICY loop.
- **Impact:** Cross-user telemetry access, audit-log tampering, token exposure, data deletion.
- **Recommended fix:** Replace with policies based on authenticated identity and role; revoke anon writes; use server RPC.
- **Verification status:** CONFIRMED BY STATIC ANALYSIS; live RLS enforcement NOT TESTED.

### DB-FIND-002 — Plaintext credentials stored in database/local JSON
- **Severity:** CRITICAL
- **Category:** Sensitive data storage
- **File path:** `index.html`, `hyna_supabase.js`
- **Line numbers:** `index.html:1891-1901`; `hyna_supabase.js:410-467`, `1302-1330`
- **Affected:** `company_settings.extra._employee_auth`, local DB
- **Description:** Passwords/temp passwords are stored as plaintext JSON values.
- **Expected:** Salted adaptive hashes managed by auth provider.
- **Actual:** Plaintext in browser storage and Supabase column.
- **Impact:** Credential compromise from DB read, backup, XSS, or device access.
- **Recommended fix:** Remove all password fields; migrate to Supabase Auth; rotate credentials.
- **Verification status:** CONFIRMED BY STATIC ANALYSIS.

### DB-FIND-003 — Destructive full-snapshot reconciliation
- **Severity:** HIGH
- **Category:** Data integrity / concurrency
- **File path:** `hyna_supabase.js`
- **Line numbers:** `130-145`, `653-761`
- **Affected:** All synchronized tables
- **Description:** Client computes a full snapshot and deletes tracked IDs absent from it. There is no version/timestamp conflict check.
- **Expected:** Row-level delta sync with optimistic locking.
- **Actual:** Stale client can delete newer server rows.
- **Impact:** Data loss, inconsistent cross-device state.
- **Recommended fix:** `updated_at`/version checks, soft deletes, server-side deltas, transactions.
- **Verification status:** CONFIRMED BY STATIC ANALYSIS; race NOT TESTED live.

### DB-FIND-004 — No transaction boundary around multi-table snapshot
- **Severity:** HIGH
- **Category:** Transaction handling
- **File path:** `hyna_supabase.js`
- **Line numbers:** `694-761`
- **Affected:** Full DB sync
- **Description:** Tables are upserted sequentially; deletes occur after partial success. There is no atomic transaction across tables.
- **Expected:** All-or-nothing sync or explicit compensation.
- **Actual:** Partial writes and inconsistent `upsertOk` gating possible.
- **Impact:** Orphaned/missing child rows if failure mid-sync.
- **Recommended fix:** Server-side transactional RPC; staging tables; idempotent delta operations.
- **Verification status:** CONFIRMED BY STATIC ANALYSIS.

### DB-FIND-005 — Attendance selective delete does not update tracker
- **Severity:** MEDIUM
- **Category:** Data consistency
- **File path:** `hyna_supabase.js`
- **Line numbers:** `1364-1391`
- **Affected:** `deleteAttendance`
- **Description:** `trackedIds.attendance.clear()` only occurs when deleting all rows by date; employee/date-specific deletes do not update tracked IDs.
- **Expected:** Tracker reflects all deletions.
- **Actual:** Stale IDs remain tracked.
- **Impact:** Redundant deletes or reconciliation inconsistency.
- **Recommended fix:** Remove deleted IDs from `trackedIds` after selective deletes.
- **Verification status:** CONFIRMED BY STATIC ANALYSIS.

### DB-FIND-006 — Files stored as data URLs in database text columns
- **Severity:** HIGH
- **Category:** Data design / sensitive storage
- **File path:** `hyna_supabase.js`, `employee.html`, `admin.html`
- **Line numbers:** `hyna_supabase.js:274-279`, `653-704`; `employee.html:9416-9420`; `admin.html:15004-15008`
- **Affected:** `project_doc_files.url`, `workspace_files.url`, messages, profile photos
- **Description:** Base64 data URLs up to large size thresholds are stored directly in DB rows/localStorage.
- **Expected:** Object storage with references and metadata.
- **Actual:** Large blobs embedded in text fields and browser storage.
- **Impact:** DB bloat, quota failures, slow sync, unsafe content serving, difficult access control.
- **Recommended fix:** Use private object storage + signed URLs; store only object keys.
- **Verification status:** CONFIRMED BY STATIC ANALYSIS.

### DB-FIND-007 — Employee IDs can be supplied by client for IDE writes
- **Severity:** HIGH
- **Category:** BOLA / referential integrity
- **File path:** `hyna-ide-extension/extension.js`
- **Line numbers:** `212-222`, `230-330`
- **Affected:** IDE tables
- **Description:** Extension writes `employee_id` from local config into IDE rows after matching token in a client query. With permissive RLS, any client can write rows for arbitrary employee IDs.
- **Expected:** Server derives employee identity from authenticated token.
- **Actual:** Client-supplied identity.
- **Impact:** Cross-employee telemetry injection/forgery.
- **Recommended fix:** Backend pairing token service; derive `employee_id` server-side; RLS by identity.
- **Verification status:** CONFIRMED BY STATIC ANALYSIS.

### DB-FIND-008 — No evidence of core-table schema/constraints
- **Severity:** MEDIUM
- **Category:** Database configuration
- **File path:** Repository-wide
- **Line numbers:** N/A
- **Affected:** Core business tables
- **Description:** No DDL for core tables exists in the repository. Uniqueness, FK, check constraints, grants, RLS, and indexes cannot be verified.
- **Expected:** Reviewed schema under version control.
- **Actual:** Unknown.
- **Impact:** Cannot establish data integrity or access-control baseline.
- **Recommended fix:** Add reviewed migrations for all tables and policies.
- **Verification status:** NOT TESTED — evidence unavailable.

### DB-FIND-009 — No backup configuration found
- **Severity:** MEDIUM
- **Category:** Backup/recovery
- **File path:** Repository-wide
- **Line numbers:** N/A
- **Description:** No backup schedule, PITR config, or restore procedure found. Supabase defaults may exist externally but are not verifiable here.
- **Expected:** Documented automated backups and restore tests.
- **Actual:** Not evidenced.
- **Recommended fix:** Configure and document backups; test restore.
- **Verification status:** NOT TESTED — evidence unavailable.

---

## 4. Constraint/index/data-integrity matrix

| Area | Result | Notes |
|---|---|---|
| PK constraints (IDE) | PASS (static) | Defined in SQL |
| FK validation (IDE) | PASS (static) | References `employees(id)` |
| Check constraints (IDE) | PASS (static) | Status/activity fields constrained |
| Missing indexes (IDE) | PASS (static) | Indexes on common query columns |
| RLS (IDE) | **FAIL** | Permissive anon policy |
| RLS (core tables) | NOT TESTED | No DDL |
| Duplicate records | NOT TESTED | No live data |
| Transaction handling | **FAIL** | Client sequential sync |
| Race conditions | **FAIL (static design)** | Full snapshot overwrites |
| Sensitive data storage | **FAIL** | Plaintext passwords, data URLs |
| Backup configuration | NOT TESTED | Not in repo |
| DB permissions/grants | NOT TESTED | Policies only partially available |
| Unauthorized modification/deletion | **FAIL** | Anon full IDE access + public REST writes |

---

## 5. Read-only verification status

No Supabase credentials/tokens were used to query data. No SQL was executed against any live database. All "PASS" items are static evidence from DDL only, not runtime verification.

---

## 6. Database conclusion

Database posture is **CRITICAL RISK**. The only available schema explicitly permits anonymous full access to IDE telemetry, and application design stores credentials and file blobs in client-accessible data. Core-table integrity remains unverified. Remediation and migration review are required before production use.
