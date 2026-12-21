# TEST_COVERAGE_REPORT.md — Coverage and Execution Evidence

**Audit date:** 2026-12-18  
**Important:** Coverage figures below are based on **actual executed checks only**. Runtime browser/API coverage is 0% because no authorized runtime environment was supplied.

---

## 1. Available test assets

| Asset | Status |
|---|---|
| Existing test files | None found |
| Test framework config | None found |
| `package.json` for web app | None found |
| Extension `package.json` | Present; no test script |
| CI config | None found |
| Browser automation | Not available |
| Authorized test environment | Not available |

---

## 2. Executed static regression checks

Script location (temporary, outside production workspace):  
`C:\Users\Dharshan\AppData\Local\Temp\opencode\audit_regression_checks.js`

Command executed from workspace:

```powershell
node "C:\Users\Dharshan\AppData\Local\Temp\opencode\audit_regression_checks.js" "C:\Users\Dharshan\OneDrive\Desktop\hynastudio\office"
```

Actual output summary:

| Check ID | Name | Actual status |
|---|---|---|
| SEC-001 | Hardcoded credentials absent | FAIL |
| SEC-002 | No plaintext password fields | FAIL |
| SEC-003 | Auth enforced outside browser storage | FAIL |
| SEC-004 | No permissive anon RLS | FAIL |
| SEC-005 | No publishable key literal | FAIL |
| SEC-006 | No unvalidated URL/iframe sink | FAIL |
| CFG-001 | CSP/security headers present | FAIL |
| CFG-002 | Logout clears auth state | FAIL |
| QUAL-001 | JS files pass `node --check` | PASS |
| QUAL-002 | No stale absolute paths | FAIL |

**Executed:** 10. **Passed:** 1. **Failed:** 9. **Blocked:** 0. **Unexecuted:** 0.

---

## 3. Coverage by test type

| Test type | Tests defined | Executed | Passed | Failed | Not tested | Coverage |
|---|---:|---:|---:|---:|---:|---:|
| Static security regression | 10 | 10 | 1 | 9 | 0 | 100% |
| Syntax validation | 5 files | 5 | 5 | 0 | 0 | 100% |
| Unit tests (production code) | 0 | 0 | 0 | 0 | 0 | 0% |
| Integration tests | 0 | 0 | 0 | 0 | 0 | 0% |
| API runtime tests | 0 | 0 | 0 | 0 | 0 | 0% |
| E2E browser tests | 0 | 0 | 0 | 0 | 0 | 0% |
| Auth runtime tests | 0 | 0 | 0 | 0 | 0 | 0% |
| Authorization runtime tests | 0 | 0 | 0 | 0 | 0 | 0% |
| Database live tests | 0 | 0 | 0 | 0 | 0 | 0% |
| Security active tests | 0 | 0 | 0 | 0 | 0 | 0% |
| Accessibility/E2E UI | 0 | 0 | 0 | 0 | 0 | 0% |
| Performance/load | 0 | 0 | 0 | 0 | 0 | 0% |

Syntax validation is included inside QUAL-001 above and listed separately for clarity.

---

## 4. Feature coverage matrix summary

From `QA_TEST_REPORT.md`:

| Metric | Count |
|---|---:|
| Feature rows in matrix | 34 |
| Runtime PASS | 0 |
| Static FAIL | 3 |
| N/A / not implemented | 3 |
| NOT TESTED / BLOCKED | 28 |

Feature execution coverage: **0/34 runtime tests (0%)**.

---

## 5. Source coverage of static analysis

| File/module | Static review coverage |
|---|---|
| `index.html` | Full read/review of auth/password section; full file searched |
| `hyna_supabase.js` | Full file reviewed in sections/searched |
| `supabase_ide_schema.sql` | Full file reviewed |
| `hyna-ide-extension/extension.js` | Full file reviewed |
| `hyna-ide-extension/package.json` | Full file reviewed |
| `admin.html` | Searched + key sections reviewed; 17,806 lines — exhaustive line-by-line data-flow not claimed |
| `admin-portal.html` | Compared with admin.html; key sections searched |
| `employee.html` | Searched + key sections reviewed; 12,663 lines — exhaustive line-by-line data-flow not claimed |
| Helper scripts | Reviewed/searched; syntax checked |
| `.env` | Variable names only; values not printed |
| Assets | Inventoried; no binary analysis |

---

## 6. Coverage limitations

- No browser automation means no runtime proof for login, CRUD, UI, accessibility, or responsiveness.
- No test database means no proof of RLS enforcement, constraint behavior, race conditions, or backup/recovery.
- No live API calls were made; active vulnerability validation was prohibited.
- No linter/typechecker for HTML/JS means unused code and subtle type issues remain unknown.
- No dependency lockfile for web app means CVE scanning was not applicable.

---

## 7. Coverage conclusion

Automated regression coverage exists only for the 10 checks created during this audit, of which 9 fail. Production test coverage is effectively **0%** because no automated test suite existed. This is a major release blocker.
