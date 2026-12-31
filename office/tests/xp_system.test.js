"use strict";

const { describe, it } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const { execFileSync } = require("node:child_process");

const OFFICE_DIR = path.resolve(__dirname, "..");
const SQL_DIR = path.join(OFFICE_DIR, "sql");

function readSql(name) {
  return fs.readFileSync(path.join(SQL_DIR, name), "utf8");
}

function makeStorage(seed = {}) {
  const store = Object.assign({}, seed);
  return {
    getItem: (k) => (Object.prototype.hasOwnProperty.call(store, k) ? store[k] : null),
    setItem: (k, v) => { store[k] = String(v); },
    removeItem: (k) => { delete store[k]; },
    _dump: () => Object.assign({}, store)
  };
}

function makePortalDom() {
  const noop = () => {};
  const makeEl = () => ({
    style: {},
    classList: { add: noop, remove: noop, toggle: noop, contains: () => false },
    setAttribute: noop,
    getAttribute: () => "",
    addEventListener: noop,
    appendChild: noop,
    remove: noop,
    querySelector: () => null,
    querySelectorAll: () => [],
    scrollTo: noop,
    innerHTML: "",
    textContent: "",
    value: "",
    dataset: {},
    options: []
  });
  return {
    documentElement: makeEl(),
    head: makeEl(),
    body: makeEl(),
    getElementById: () => makeEl(),
    querySelector: () => makeEl(),
    querySelectorAll: () => [],
    createElement: () => makeEl(),
    addEventListener: noop,
    write: noop
  };
}

describe("BUG 02-07 — XP SQL Migrations & Security Hardening", () => {
  it("BUG 02: Older migrations (02, 04, 06) guard against overwriting hardened 06/07 functions", () => {
    const sql02 = readSql("02_award_xp.sql");
    const sql04 = readSql("04_xp_triggers.sql");
    const sql06 = readSql("06_xp_audit_and_validation.sql");
    assert.match(sql02, /to_regprocedure\('public\.hyna_is_xp_approver\(text\)'\)/);
    assert.match(sql04, /to_regclass\('public\.xp_audit_log'\)/);
    assert.match(sql06, /to_regprocedure\('public\.hyna_xp_ledger_no_truncate\(\)'\)/);
  });

  it("BUG 03: 07_xp_fixes.sql revokes TRUNCATE on all XP tables and guards xp_ledger with BEFORE TRUNCATE", () => {
    const sql07 = readSql("07_xp_fixes.sql");
    for (const tbl of ["xp_rules", "levels", "xp_ledger", "employee_xp"]) {
      assert.match(sql07, new RegExp(`REVOKE TRUNCATE ON public\\.${tbl} FROM PUBLIC, anon, authenticated`));
    }
    assert.match(sql07, /CREATE TRIGGER trg_hyna_xp_ledger_no_truncate[\s\S]*BEFORE TRUNCATE ON public\.xp_ledger/);
  });

  it("BUG 04: reverse_xp and manual_adjust_xp derive actor from session, block self-adjust, and bound points (-100..100)", () => {
    const sql07 = readSql("07_xp_fixes.sql");
    assert.match(sql07, /v_actor\s*:=\s*public\.hyna_current_employee_id\(\)/);
    assert.match(sql07, /cannot_reverse_own_xp/);
    assert.match(sql07, /cannot_adjust_own_xp/);
    assert.match(sql07, /points_out_of_range/);
    assert.match(sql07, /GRANT EXECUTE ON FUNCTION public\.reverse_xp\(BIGINT, TEXT, TEXT\)\s+TO authenticated/);
    assert.match(sql07, /GRANT EXECUTE ON FUNCTION public\.manual_adjust_xp\(TEXT, INT, TEXT, TEXT\)\s+TO authenticated/);
    assert.match(sql07, /REVOKE ALL ON FUNCTION public\.award_xp\(TEXT, TEXT, TEXT, TEXT, TEXT, TEXT\)\s+FROM PUBLIC, anon, authenticated/);
    assert.equal(/SECURITY DEFINER\s+SET search_path\s*=\s*public(?!\s*,\s*pg_temp)/i.test(sql07), false, "All SECURITY DEFINER functions in 07 must use search_path = public, pg_temp");
  });

  it("BUG 05 & BUG 06: Triggers use server IST time, prevent duplicates, support trusted worker, and log failures to xp_audit_log", () => {
    const sql07 = readSql("07_xp_fixes.sql");
    assert.match(sql07, /CREATE TABLE IF NOT EXISTS public\.xp_audit_log/);
    assert.match(sql07, /v_now_ist\s*:=\s*NOW\(\) AT TIME ZONE 'Asia\/Kolkata'/);
    assert.match(sql07, /rule_code IN \('LOGIN_EARLY', 'LATE_LOGIN'\)/);
    assert.match(sql07, /CREATE OR REPLACE FUNCTION public\.hyna_is_trusted_xp_worker\(\)/);
    assert.match(sql07, /self_completion_blocked/);
    assert.match(sql07, /CREATE TRIGGER trg_hyna_module_assignments_guard/);
    assert.match(sql07, /CREATE TRIGGER trg_hyna_module_assignments_xp/);
  });

  it("BUG 07: Monthly reset snapshots ending IST month, logs idempotently, and configures pg_cron", () => {
    const sql07 = readSql("07_xp_fixes.sql");
    assert.match(sql07, /CREATE TABLE IF NOT EXISTS public\.monthly_xp_snapshots/);
    assert.match(sql07, /CREATE TABLE IF NOT EXISTS public\.xp_reset_log/);
    assert.match(sql07, /to_char\(\(NOW\(\) AT TIME ZONE 'Asia\/Kolkata'\) - INTERVAL '1 day', 'YYYY-MM'\)/);
    assert.match(sql07, /cron\.schedule\(/);
    assert.match(sql07, /'30 18 28-31 \* \*'/);
  });

  it("Salary & employee lock migrations (08, 09, 09b) isolate pay data and drop legacy RPC", () => {
    const sql08 = readSql("08_lock_employees.sql");
    const sql09 = readSql("09_protect_salary.sql");
    const sql09b = readSql("09b_drop_old_employee_pay_cols.sql");
    assert.match(sql08, /CREATE TRIGGER trg_hyna_employees_protect_columns/);
    assert.match(sql09, /CREATE TABLE IF NOT EXISTS public\.employee_compensation/);
    assert.match(sql09, /ON CONFLICT \(employee_id\) DO NOTHING/);
    assert.match(sql09, /DROP FUNCTION IF EXISTS public\.hyna_get_employee_compensation\(\)/);
    assert.match(sql09b, /DROP COLUMN IF EXISTS ctc/);
  });
});

describe("BUG 01 & Sync — HynaSupabase & Portal SQL XP Integration", () => {
  it("HynaSupabase hydrates SQL XP views/tables, skips xp_transactions writes, and updates _sync_version after push", async () => {
    const supaCode = fs.readFileSync(path.join(OFFICE_DIR, "hyna_supabase.js"), "utf8");
    const ls = makeStorage({
      hyna_role: "ceo",
      hyna_user_email: "ceo@hynastudio.com",
      hyna_auth_session: JSON.stringify({ access_token: "tok_test", expires_at: Date.now() + 60000 }),
      hyna_office_db_v1: JSON.stringify({
        _sync_version: 1,
        employees: [{ id: "emp_1", name: "Alice", email: "alice@hynastudio.com" }],
        projects: [{ id: "proj_1", key: "PRJ", name: "Alpha", tasks: [{ id: "PRJ-101", summary: "Do work", assignee: "emp_1", status: "To Do" }] }],
        project_members: [], project_modules: [], module_assignments: [],
        attendance: [], leave_requests: [], broadcasts: []
      })
    });
    const ss = makeStorage();
    const postedPaths = [];
    const fetchMock = async (url, opts = {}) => {
      const rel = String(url).split("/rest/v1/")[1] || "";
      const method = (opts.method || "GET").toUpperCase();
      if (method === "POST") {
        postedPaths.push({ rel, body: opts.body ? JSON.parse(opts.body) : null });
        if (rel.startsWith("rpc/manual_adjust_xp")) return { ok: true, status: 200, text: async () => JSON.stringify({ status: "adjusted", points: 25 }) };
        if (rel.startsWith("rpc/reverse_xp")) return { ok: true, status: 200, text: async () => JSON.stringify({ status: "reversed", points: -25 }) };
        if (rel.startsWith("rpc/hyna_save_project_task")) {
          const b = opts.body ? JSON.parse(opts.body) : {};
          return {
            ok: true,
            status: 200,
            text: async () => JSON.stringify({
              ok: true,
              conflict: false,
              action: "updated",
              row: {
                id: b.p_id || "proj_1__PRJ-101",
                project_id: b.p_project_id || "proj_1",
                summary: b.p_summary || "Do work",
                type: b.p_type || "Task",
                priority: b.p_priority || "Medium",
                assignee: b.p_assignee || "emp_1",
                status: b.p_status || "Completed",
                version: (Number(b.p_expected_version) || 1) + 1
              }
            })
          };
        }
        return { ok: true, status: 201, text: async () => "" };
      }
      if (rel.startsWith("employees?")) return { ok: true, status: 200, text: async () => JSON.stringify([{ id: "emp_1", name: "Alice", email: "alice@hynastudio.com" }]) };
      if (rel.startsWith("projects?")) return { ok: true, status: 200, text: async () => JSON.stringify([{ id: "proj_1", key: "PRJ", name: "Alpha" }]) };
      if (rel.startsWith("project_tasks?")) return { ok: true, status: 200, text: async () => JSON.stringify([{ id: "proj_1__PRJ-101", project_id: "proj_1", summary: "Do work", assignee: "emp_1", status: "To Do" }]) };
      if (rel.startsWith("company_settings")) return { ok: true, status: 200, text: async () => JSON.stringify([{ id: "default", extra: { _sync_version: 1 } }]) };
      if (rel.startsWith("employee_xp")) return { ok: true, status: 200, text: async () => JSON.stringify([{ employee_id: "emp_1", lifetime_xp: 120, monthly_xp: 70, level: 1 }]) };
      if (rel.startsWith("levels")) return { ok: true, status: 200, text: async () => JSON.stringify([{ level: 1, xp_required: 0, rank: "Trainee" }, { level: 2, xp_required: 250, rank: "Junior Developer" }]) };
      if (rel.startsWith("xp_leaderboard")) return { ok: true, status: 200, text: async () => JSON.stringify([{ employee_id: "emp_1", name: "Alice", lifetime_xp: 120, monthly_xp: 70, level: 1, rank: "Trainee" }]) };
      if (rel.startsWith("xp_history")) return { ok: true, status: 200, text: async () => JSON.stringify([{ id: 10, employee_id: "emp_1", rule_label: "Task Completed", points: 50, source_type: "task" }]) };
      return { ok: true, status: 200, text: async () => "[]" };
    };
    const ctx = vm.createContext({
      window: null,
      localStorage: ls,
      sessionStorage: ss,
      fetch: fetchMock,
      console, Date, Math, JSON, Array, Object, String, Number, Boolean, Set, Map, RegExp, Error, Promise, setTimeout, clearTimeout
    });
    ctx.window = ctx;
    vm.runInContext(supaCode, ctx);

    const pullRes = await ctx.HynaSupabase.pullFromCloud();
    assert.equal(pullRes.ok, true);
    const hydrated = JSON.parse(ls.getItem("hyna_office_db_v1"));
    assert.equal(hydrated.employee_xp[0].lifetime_xp, 120);
    assert.equal(hydrated.xp_leaderboard[0].rank, "Trainee");
    assert.equal(hydrated.xp_history[0].id, 10);

    // Push snapshot: must NOT post xp_transactions, and must advance _sync_version after push
    hydrated.projects[0].tasks[0].status = "Completed";
    const pushRes = await ctx.HynaSupabase.pushFullDB(hydrated, true);
    assert.equal(pushRes.ok, true);
    assert.equal(pushRes.syncVersion, 2);
    assert.equal(postedPaths.some(p => p.rel.startsWith("xp_transactions")), false, "Must never push xp_transactions from client");
    assert.equal(JSON.parse(ls.getItem("hyna_office_db_v1"))._sync_version, 2);

    // Conflict simulation: server has newer version (2) with different status -> surfaces task conflict
    const fetchConflict = async (url, opts = {}) => {
      const rel = String(url).split("/rest/v1/")[1] || "";
      if ((opts.method || "GET").toUpperCase() === "GET" && rel.startsWith("project_tasks")) {
        return {
          ok: true, status: 200,
          text: async () => JSON.stringify([{
            id: "proj_1__PRJ-101", project_id: "proj_1", summary: "Do work",
            type: "Task", priority: "Medium", assignee: "emp_1", status: "In Progress", version: 3
          }])
        };
      }
      return fetchMock(url, opts);
    };
    ctx.fetch = fetchConflict;
    hydrated.projects[0].tasks[0].status = "In Review";
    const conflictRes = await ctx.HynaSupabase.pushFullDB(hydrated, true);
    assert.equal(Array.isArray(conflictRes.conflicts) && conflictRes.conflicts.length === 1, true);
    assert.equal(conflictRes.conflicts[0].conflicts[0].field, "status");

    // Restore normal fetch and test RPC helpers
    ctx.fetch = fetchMock;
    postedPaths.length = 0;
    await ctx.HynaSupabase.manualAdjustXp("emp_1", 25, "Sprint bonus");
    await ctx.HynaSupabase.reverseXp(10, "Mistake");
    assert.equal(postedPaths.some(p => p.rel === "rpc/manual_adjust_xp" && p.body.p_actor === null), true);
    assert.equal(postedPaths.some(p => p.rel === "rpc/reverse_xp" && p.body.p_actor === null), true);
  });

  it("Portals read XP from employee_xp/xp_leaderboard/levels and contain no legacy client XP writers", () => {
    for (const file of ["employee.html", "admin.html", "admin-portal.html"]) {
      const html = fs.readFileSync(path.join(OFFICE_DIR, file), "utf8");
      assert.equal(html.includes('reason: "Daily Attendance Check-In'), false, `${file} must not write 5 XP check-in`);
      assert.equal(html.includes('type: "MODULE_COMPLETION"'), false, `${file} must not write MODULE_COMPLETION`);
      assert.equal(html.includes('type: "ADMIN_RESET_REVERSAL"'), false, `${file} must not write ADMIN_RESET_REVERSAL`);
    }

    // Execute employee.html HynaDB.computeXP & getLeaderboard against SQL-hydrated data
    const empHtml = fs.readFileSync(path.join(OFFICE_DIR, "employee.html"), "utf8");
    const scripts = [...empHtml.matchAll(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/gi)];
    const ls = makeStorage({
      hyna_office_db_v1: JSON.stringify({
        employees: [{ id: "emp_1", name: "Alice", email: "alice@hynastudio.com", initials: "AL", avatarBg: "#e0e7ff", avatarColor: "#4f46e5" }],
        projects: [], project_members: [], project_modules: [], module_assignments: [],
        employee_xp: [{ employee_id: "emp_1", lifetime_xp: 650, monthly_xp: 120, level: 3 }],
        levels: [
          { level: 1, xp_required: 0, rank: "Trainee" },
          { level: 2, xp_required: 250, rank: "Junior Developer" },
          { level: 3, xp_required: 600, rank: "Developer" }
        ],
        xp_leaderboard: [{ employee_id: "emp_1", name: "Alice", initials: "AL", lifetime_xp: 650, monthly_xp: 120, level: 3, rank: "Developer" }],
        xp_history: [],
        xp_transactions: [{ id: "legacy", employee_id: "emp_1", amount: 9999 }]
      })
    });
    const ss = makeStorage({
      hyna_role: "employee",
      hyna_user_email: "alice@hynastudio.com",
      hyna_auth_session: JSON.stringify({ access_token: "tok", expires_at: Date.now() + 60000 })
    });
    const ctx = vm.createContext({
      window: null,
      document: makePortalDom(),
      navigator: { userAgent: "" },
      location: { href: "https://www.hynastudio.com/office/employee.html", pathname: "/office/employee.html", search: "", replace: () => {} },
      localStorage: ls,
      sessionStorage: ss,
      matchMedia: () => ({ matches: false }),
      addEventListener: () => {},
      requestAnimationFrame: () => {},
      setTimeout: () => {},
      setInterval: () => {},
      clearInterval: () => {},
      console, Date, Math, JSON, Array, Object, String, Number, Boolean, Set, Map, RegExp, Error, Promise
    });
    ctx.window = ctx;
    vm.runInContext(fs.readFileSync(path.join(OFFICE_DIR, "hyna_security.js"), "utf8"), ctx);
    for (const m of scripts) {
      const code = m[1].trim();
      if (code) vm.runInContext(code, ctx);
    }
    const HynaDB = vm.runInContext("HynaDB", ctx);
    const db = HynaDB.load();
    assert.equal(HynaDB.computeXP(db, "emp_1"), 650, "Must read from employee_xp, ignoring legacy xp_transactions 9999");
    const board = HynaDB.getLeaderboard();
    assert.equal(board[0].xp, 650);
    assert.equal(board[0].rank.title, "Developer");
    assert.equal(board[0].rank.level, 3);
  });

  it("Optional live test-DB verification (runs when TEST_DATABASE_URL is set)", (t) => {
    const dbUrl = process.env.TEST_DATABASE_URL;
    if (!dbUrl) {
      t.skip("Set TEST_DATABASE_URL to a test Postgres/Supabase DB to execute live SQL assertions");
      return;
    }
    const out = execFileSync("psql", [dbUrl, "-v", "ON_ERROR_STOP=1", "-c", "SELECT COUNT(*) FROM public.xp_rules;"], { encoding: "utf8" });
    assert.match(out, /\d+/);
  });
});
