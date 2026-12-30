"use strict";

const { describe, it } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const OFFICE_DIR = path.resolve(__dirname, "..");
const ROOT_DIR = path.resolve(OFFICE_DIR, "..");

const HynaSecurity = require(path.join(OFFICE_DIR, "hyna_security.js"));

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
    addEventListener: noop
  };
}

describe("Phase 2 — Critical Security Tests", () => {
  it("BUG-002: index.html contains no hardcoded admin/CEO passwords", () => {
    const indexHtml = fs.readFileSync(path.join(OFFICE_DIR, "index.html"), "utf8");
    assert.equal(indexHtml.includes("adminCreds"), false, "adminCreds map must be removed");
    assert.equal(indexHtml.includes("ceo@2026"), false, "Hardcoded CEO password must be removed");
    assert.equal(indexHtml.includes("admin@2026"), false, "Hardcoded Admin password must be removed");
  });

  it("BUG-001 & BUG-014 & BUG-019: unauthenticated/tampered localStorage cannot bypass portal guards", async () => {
    const empHtml = fs.readFileSync(path.join(OFFICE_DIR, "employee.html"), "utf8");
    const adminHtml = fs.readFileSync(path.join(OFFICE_DIR, "admin.html"), "utf8");
    const scripts = [...empHtml.matchAll(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/gi)];
    let redirectedTo = null;
    const ls = makeStorage({
      hyna_auth_verified: "1",
      hyna_role: "ceo",
      hyna_user_email: "attacker@example.com"
    });
    const ss = makeStorage();
    const ctx = vm.createContext({
      window: null,
      document: makePortalDom(),
      navigator: { userAgent: "" },
      location: { href: "https://www.hynastudio.com/office/employee.html", pathname: "/office/employee.html", search: "", replace: (u) => { redirectedTo = u; } },
      localStorage: ls,
      sessionStorage: ss,
      HynaSecurity,
      matchMedia: () => ({ matches: false }),
      addEventListener: () => {},
      requestAnimationFrame: () => {},
      setTimeout: () => {},
      setInterval: () => {},
      clearInterval: () => {},
      console, Date, Math, JSON, Array, Object, String, Number, Boolean, Set, Map, RegExp, Error, Promise
    });
    ctx.window = ctx;
    // Inject HynaSecurity bound to this localStorage
    const secCode = fs.readFileSync(path.join(OFFICE_DIR, "hyna_security.js"), "utf8");
    vm.runInContext(secCode, ctx);
    for (const m of scripts) {
      const code = m[1].trim();
      if (code) vm.runInContext(code, ctx);
    }
    assert.equal(redirectedTo, "/office/index.html", "Missing access_token must redirect to login even if hyna_auth_verified=1");
    assert.equal(ls.getItem("hyna_role"), null, "Tampered localStorage role must be cleared");
    assert.match(adminHtml, /verifyServerSession\(\["ceo", "admin"\]\)/, "Admin portal must verify server role");
  });

  it("Persistent session: refreshes expired token, preserves on network error, clears on rejected refresh", async () => {
    const ls = makeStorage();
    let fetchMode = "refresh_ok";
    const ctx = vm.createContext({
      window: null,
      location: { pathname: "/office/admin.html", replace: () => {} },
      localStorage: ls,
      sessionStorage: makeStorage(),
      addEventListener: () => {},
      fetch: async (url) => {
        const u = String(url);
        if (fetchMode === "network_error") throw new Error("Failed to fetch");
        if (u.includes("grant_type=refresh_token")) {
          if (fetchMode === "refresh_rejected") {
            return { ok: false, status: 400, async json() { return { error: "invalid_grant" }; } };
          }
          return {
            ok: true, status: 200,
            async json() {
              return {
                access_token: "new_tok",
                refresh_token: "new_ref",
                expires_in: 3600,
                user: { id: "u1", email: "ceo@hynastudio.com", app_metadata: { role: "ceo" } }
              };
            }
          };
        }
        return {
          ok: true, status: 200,
          async json() { return { id: "u1", email: "ceo@hynastudio.com", app_metadata: { role: "ceo" } }; }
        };
      },
      console, Date, Math, JSON, Array, Object, String, Number, Boolean, Set, Map, RegExp, Error, Promise
    });
    ctx.window = ctx;
    vm.runInContext(fs.readFileSync(path.join(OFFICE_DIR, "hyna_security.js"), "utf8"), ctx);

    // 1. Expired access_token refreshes and saves new tokens in localStorage
    ls.setItem("hyna_auth_session", JSON.stringify({
      access_token: "old_tok", refresh_token: "old_ref", expires_at: Date.now() - 10000, email: "ceo@hynastudio.com"
    }));
    ls.setItem("hyna_last_activity_at", String(Date.now()));
    const r1 = await ctx.HynaSecurity.verifyServerSession(["ceo", "admin"]);
    assert.equal(r1.ok, true);
    assert.equal(r1.role, "ceo");
    assert.equal(JSON.parse(ls.getItem("hyna_auth_session")).access_token, "new_tok");

    // 2. Temporary network error must NOT delete the session
    fetchMode = "network_error";
    ls.setItem("hyna_auth_session", JSON.stringify({
      access_token: "new_tok", refresh_token: "new_ref", expires_at: Date.now() - 10000, email: "ceo@hynastudio.com"
    }));
    const r2 = await ctx.HynaSecurity.verifyServerSession(["ceo", "admin"]);
    assert.equal(r2.ok, false);
    assert.equal(r2.networkError, true);
    assert.ok(ls.getItem("hyna_auth_session"), "Session must remain after temporary network error");

    // 3. Rejected refresh clears auth keys
    fetchMode = "refresh_rejected";
    const r3 = await ctx.HynaSecurity.verifyServerSession(["ceo", "admin"]);
    assert.equal(r3.ok, false);
    assert.equal(r3.reason, "expired");
    assert.equal(ls.getItem("hyna_auth_session"), null);

    // 4. Idle timeout is completely removed from HynaSecurity and portals
    assert.equal(ctx.HynaSecurity.initIdleMonitor, undefined);
    assert.equal(ctx.HynaSecurity.isSessionIdleExpired, undefined);
    assert.equal(ctx.HynaSecurity.recordActivity, undefined);
    for (const rel of ["hyna_security.js", "index.html", "admin.html", "admin-portal.html", "employee.html"]) {
      const txt = fs.readFileSync(path.join(OFFICE_DIR, rel), "utf8");
      assert.equal(/initIdleMonitor|isSessionIdleExpired|recordActivity|hyna_last_activity_at/.test(txt), false, `${rel} must not contain idle timeout logic`);
    }

    // 5. Cross-tab refresh coordination: re-reads latest token from localStorage & avoids duplicate refresh
    let refreshCalls = 0;
    const sharedLs = makeStorage();
    const mkTab = () => {
      let redir = null;
      const listeners = [];
      const tCtx = vm.createContext({
        window: null,
        location: { pathname: "/office/admin.html", replace: (u) => { redir = u; } },
        localStorage: sharedLs,
        sessionStorage: makeStorage(),
        setTimeout,
        clearTimeout,
        addEventListener: (ev, fn) => { if (ev === "storage") listeners.push(fn); },
        fetch: async (url) => {
          if (String(url).includes("grant_type=refresh_token")) {
            refreshCalls++;
            return {
              ok: true, status: 200,
              async json() {
                return {
                  access_token: "coord_tok_" + refreshCalls,
                  refresh_token: "coord_ref_" + refreshCalls,
                  expires_in: 3600,
                  user: { id: "u1", email: "ceo@hynastudio.com", app_metadata: { role: "ceo" } }
                };
              }
            };
          }
          return { ok: true, status: 200, async json() { return { id: "u1", email: "ceo@hynastudio.com" }; } };
        },
        console, Date, Math, JSON, Array, Object, String, Number, Boolean, Set, Map, RegExp, Error, Promise
      });
      tCtx.window = tCtx;
      vm.runInContext(fs.readFileSync(path.join(OFFICE_DIR, "hyna_security.js"), "utf8"), tCtx);
      return { ctx: tCtx, getRedir: () => redir, fireStorage: (e) => listeners.forEach(fn => fn(e)) };
    };

    const tab1 = mkTab();
    const tab2 = mkTab();
    tab1.ctx.HynaSecurity.initCrossTabAuthSync("/office/index.html");
    tab2.ctx.HynaSecurity.initCrossTabAuthSync("/office/index.html");

    sharedLs.setItem("hyna_auth_session", JSON.stringify({
      access_token: "exp_tok", refresh_token: "exp_ref", expires_at: Date.now() - 5000, email: "ceo@hynastudio.com"
    }));
    const [resT1, resT2] = await Promise.all([
      tab1.ctx.HynaSecurity.refreshAuthSession(),
      tab2.ctx.HynaSecurity.refreshAuthSession()
    ]);
    assert.equal(resT1.ok, true);
    assert.equal(resT2.ok, true);
    assert.equal(refreshCalls, 1, "Only one tab should call /token when refreshing concurrently");

    // 6. Cross-tab logout redirects other open tabs
    tab2.fireStorage({ key: "hyna_auth_session", newValue: null });
    assert.equal(tab2.getRedir(), "/office/index.html");

    // 7. Bug 1: 401 on /auth/v1/user forces refresh even when expires_at is in the future
    let forceRefreshCalls = 0;
    let userCalls = 0;
    const lsForce = makeStorage({
      hyna_auth_session: JSON.stringify({
        access_token: "revoked_early",
        refresh_token: "ref_valid",
        expires_at: Date.now() + 3600000,
        email: "ceo@hynastudio.com"
      })
    });
    let forceRefreshReject = false;
    const ctxForce = vm.createContext({
      window: null,
      location: { pathname: "/office/admin.html", replace: () => {} },
      localStorage: lsForce,
      sessionStorage: makeStorage(),
      setTimeout, clearTimeout,
      addEventListener: () => {},
      fetch: async (url, opts) => {
        const u = String(url);
        if (u.includes("grant_type=refresh_token")) {
          forceRefreshCalls++;
          if (forceRefreshReject) return { ok: false, status: 400, async json() { return { error: "invalid_grant" }; } };
          return {
            ok: true, status: 200,
            async json() {
              return { access_token: "fresh_after_401", refresh_token: "ref_2", expires_in: 3600, user: { id: "u1", email: "ceo@hynastudio.com", app_metadata: { role: "ceo" } } };
            }
          };
        }
        userCalls++;
        const authHdr = (opts && opts.headers && opts.headers.Authorization) || "";
        if (authHdr === "Bearer revoked_early") {
          return { ok: false, status: 401, async json() { return { msg: "Invalid JWT" }; } };
        }
        return { ok: true, status: 200, async json() { return { id: "u1", email: "ceo@hynastudio.com", app_metadata: { role: "ceo" } }; } };
      },
      console, Date, Math, JSON, Array, Object, String, Number, Boolean, Set, Map, RegExp, Error, Promise
    });
    ctxForce.window = ctxForce;
    vm.runInContext(fs.readFileSync(path.join(OFFICE_DIR, "hyna_security.js"), "utf8"), ctxForce);
    const rForceOk = await ctxForce.HynaSecurity.verifyServerSession(["ceo", "admin"]);
    assert.equal(rForceOk.ok, true);
    assert.equal(forceRefreshCalls, 1);
    assert.equal(userCalls, 2);
    assert.equal(JSON.parse(lsForce.getItem("hyna_auth_session")).access_token, "fresh_after_401");

    // When forced refresh is rejected, session is cleared
    forceRefreshReject = true;
    lsForce.setItem("hyna_auth_session", JSON.stringify({
      access_token: "revoked_early", refresh_token: "bad_ref", expires_at: Date.now() + 3600000, email: "ceo@hynastudio.com"
    }));
    const rForceFail = await ctxForce.HynaSecurity.verifyServerSession(["ceo", "admin"]);
    assert.equal(rForceFail.ok, false);
    assert.equal(lsForce.getItem("hyna_auth_session"), null);

    // 8. Bug 2: Web Locks (navigator.locks) serializes slow refreshes & timeout releases stuck lock
    let lockChain = Promise.resolve();
    let lockCalls = 0;
    let slowRefreshCalls = 0;
    let hangFetch = false;
    const lsLock = makeStorage({
      hyna_auth_session: JSON.stringify({
        access_token: "old_tok", refresh_token: "old_ref", expires_at: Date.now() - 5000, email: "ceo@hynastudio.com"
      })
    });
    const mkWebLockTab = () => {
      const c = vm.createContext({
        window: null,
        navigator: {
          locks: {
            request: async (_name, fn) => {
              lockCalls++;
              const prev = lockChain;
              let release;
              lockChain = new Promise(r => { release = r; });
              await prev;
              try { return await fn(); } finally { release(); }
            }
          }
        },
        AbortController,
        location: { pathname: "/office/admin.html", replace: () => {} },
        localStorage: lsLock,
        sessionStorage: makeStorage(),
        setTimeout: (fn, ms) => setTimeout(fn, hangFetch ? Math.min(ms, 40) : ms),
        clearTimeout,
        addEventListener: () => {},
        fetch: async (_url, opts) => {
          slowRefreshCalls++;
          if (hangFetch) {
            return new Promise((_res, rej) => {
              if (opts && opts.signal) opts.signal.addEventListener("abort", () => rej(new Error("Aborted")));
            });
          }
          await new Promise(r => setTimeout(r, 40));
          return {
            ok: true, status: 200,
            async json() { return { access_token: "wl_tok_" + slowRefreshCalls, refresh_token: "wl_ref", expires_in: 3600 }; }
          };
        },
        console, Date, Math, JSON, Array, Object, String, Number, Boolean, Set, Map, RegExp, Error, Promise
      });
      c.window = c;
      vm.runInContext(fs.readFileSync(path.join(OFFICE_DIR, "hyna_security.js"), "utf8"), c);
      return c;
    };

    const wlTab1 = mkWebLockTab();
    const wlTab2 = mkWebLockTab();
    const [w1, w2] = await Promise.all([
      wlTab1.HynaSecurity.refreshAuthSession(),
      wlTab2.HynaSecurity.refreshAuthSession()
    ]);
    assert.equal(w1.ok, true);
    assert.equal(w2.ok, true);
    assert.equal(lockCalls, 2);
    assert.equal(slowRefreshCalls, 1, "Web Lock must prevent duplicate /token call across slow tabs");

    // Stuck/hung fetch times out cleanly, keeps session, and releases lock for next refresh
    hangFetch = true;
    lsLock.setItem("hyna_auth_session", JSON.stringify({
      access_token: "old_tok", refresh_token: "old_ref", expires_at: Date.now() - 5000, email: "ceo@hynastudio.com"
    }));
    const hungRes = await wlTab1.HynaSecurity.refreshAuthSession();
    assert.equal(hungRes.ok, false);
    assert.equal(hungRes.networkError, true);
    assert.ok(lsLock.getItem("hyna_auth_session"), "Timed-out refresh must not delete session");

    hangFetch = false;
    const afterHungRes = await wlTab2.HynaSecurity.refreshAuthSession();
    assert.equal(afterHungRes.ok, true, "Lock must be released after timeout so next refresh succeeds");
  });

  it("BUG-003: hyna_supabase.js never stores plaintext passwords in _employee_auth", () => {
    const supaCode = fs.readFileSync(path.join(OFFICE_DIR, "hyna_supabase.js"), "utf8");
    assert.equal(/password:\s*newPassword/.test(supaCode), false, "saveEmployeePassword must not write plaintext password");
    assert.equal(/authRec\.password\b/.test(supaCode), false, "pullFromCloud/syncLoginDirectory must not read plaintext password");
  });

  it("BUG-004: SQL migration revokes anon access and removes USING(true) policies", () => {
    const ideSql = fs.readFileSync(path.join(OFFICE_DIR, "supabase_ide_schema.sql"), "utf8");
    const secSql = fs.readFileSync(path.join(OFFICE_DIR, "supabase_security_migration.sql"), "utf8");
    assert.equal(/USING\s*\(true\)/i.test(ideSql), false, "supabase_ide_schema.sql must not create USING(true) policy");
    assert.equal(/WITH CHECK\s*\(true\)/i.test(ideSql), false, "supabase_ide_schema.sql must not create WITH CHECK(true) policy");
    assert.match(secSql, /REVOKE ALL ON public\.%I FROM anon/i);
    assert.match(secSql, /hyna_is_admin\(\)/);
    assert.match(secSql, /hyna_current_employee_id\(\)/);
  });

  it("BUG-005 & BUG-012: Attachment URL validation & upload file signature checks", async () => {
    assert.equal(HynaSecurity.isSafeAttachmentUrl("javascript:alert(1)"), false);
    assert.equal(HynaSecurity.isSafeAttachmentUrl("vbscript:msgbox(1)"), false);
    assert.equal(HynaSecurity.isSafeAttachmentUrl("data:text/html,<script>alert(1)</script>"), false);
    assert.equal(HynaSecurity.isSafeAttachmentUrl("data:image/svg+xml;base64,PHN2Zz4="), false);
    assert.equal(HynaSecurity.isSafeAttachmentUrl("https://evil.example.com/payload.pdf"), false);
    assert.equal(HynaSecurity.isSafeAttachmentUrl("https://dswfycotgaqcxmzhvfkg.supabase.co/storage/v1/object/sign/hyna-attachments/doc.pdf"), true);
    assert.equal(HynaSecurity.isSafeAttachmentUrl("data:application/pdf;base64,JVBERi0xLjQ="), true);
    assert.equal(HynaSecurity.isSafeAttachmentUrl("data:image/png;base64,iVBORw0KGgo="), true);

    assert.equal(HynaSecurity.validateUploadFile({ name: "shell.sh", size: 100 }).ok, false);
    assert.equal(HynaSecurity.validateUploadFile({ name: "xss.svg", size: 100 }).ok, false);
    assert.equal(HynaSecurity.validateUploadFile({ name: "huge.pdf", size: 10 * 1024 * 1024 }).ok, false);
    assert.equal(HynaSecurity.validateUploadFile({ name: "spec.pdf", size: 1024 }).ok, true);

    const fakePdf = {
      name: "evil.pdf",
      size: 16,
      slice: () => ({ arrayBuffer: async () => new Uint8Array([0x3C, 0x73, 0x63, 0x72]).buffer })
    };
    const badMagic = await HynaSecurity.verifyFileMagicBytes(fakePdf);
    assert.equal(badMagic.ok, false, "Mismatched PDF magic bytes must be rejected");
  });
});

describe("Phase 3 & 4 — Sync, DTOs, IDE Extension, Headers & Regression", () => {
  it("BUG-008 & BUG-009: hyna_supabase.js uses explicit column projections and DTO allowlisting", () => {
    const supaCode = fs.readFileSync(path.join(OFFICE_DIR, "hyna_supabase.js"), "utf8");
    const pullBlock = supaCode.slice(supaCode.indexOf("async pullFromCloud()"), supaCode.indexOf("const [results, ideResults]"));
    assert.equal(/select=\*/.test(pullBlock), false, "pullFromCloud must not use SELECT *");

    const HynaSupabase = require(path.join(OFFICE_DIR, "hyna_supabase.js"));
    const cleanEmp = HynaSupabase.sanitizeDto("employees", {
      id: "emp1",
      name: "Test User",
      role: "ceo",
      ctc: 9999999,
      is_paid: true,
      injectedField: "bad"
    });
    assert.equal(cleanEmp.id, "emp1");
    assert.equal(cleanEmp.injectedField, undefined, "Unknown fields must be stripped");
    assert.equal(cleanEmp.role, undefined, "Non-admin must not mass-assign role");
    assert.equal(cleanEmp.ctc, undefined, "Non-admin must not mass-assign ctc");

    const cleanComp = HynaSupabase.sanitizeDto("employee_compensation", {
      employee_id: "emp1",
      ctc: 500000,
      monthly_salary: "₹41,666",
      is_paid: true,
      injectedField: "bad"
    });
    assert.equal(cleanComp.employee_id, "emp1");
    assert.equal(cleanComp.injectedField, undefined, "Unknown compensation fields must be stripped");
    assert.match(supaCode, /isPrivilegedSession\(\)\s*&&\s*compPullOk/, "Failed pay load must never overwrite employee_compensation");
  });

  it("BUG-011 & BUG-013 & BUG-023: IDE extension uses RPC + SecretStorage, never URL token params", (t) => {
    const extPath = path.join(OFFICE_DIR, "hyna-ide-extension/extension.js");
    if (!fs.existsSync(extPath)) {
      t.skip("hyna-ide-extension/extension.js not present on disk");
      return;
    }
    const extCode = fs.readFileSync(extPath, "utf8");
    assert.equal(/api_token=eq\./.test(extCode), false, "Pairing token must never appear in URL query params");
    assert.match(extCode, /rpc\/hyna_ide_heartbeat_rpc/);
    assert.match(extCode, /context\.secrets\.get/);
    assert.match(extCode, /context\.secrets\.store/);
  });

  it("BUG-024: Sensitive fields are redacted in logs", () => {
    const redacted = HynaSecurity.redactSensitive({
      email: "user@hynastudio.com",
      password: "secret",
      api_token: "tok_123",
      access_token: "jwt_abc"
    });
    assert.equal(redacted.password, "[REDACTED]");
    assert.equal(redacted.api_token, "[REDACTED]");
    assert.equal(redacted.access_token, "[REDACTED]");
  });

  it("BUG-026: vercel.json and portals configure CSP and security headers", () => {
    const vercel = JSON.parse(fs.readFileSync(path.join(ROOT_DIR, "vercel.json"), "utf8"));
    const hdrs = vercel.headers[0].headers.map(h => h.key);
    assert.ok(hdrs.includes("Content-Security-Policy"));
    assert.ok(hdrs.includes("X-Content-Type-Options"));
    assert.ok(hdrs.includes("Referrer-Policy"));
    assert.ok(hdrs.includes("Strict-Transport-Security"));
    assert.ok(hdrs.includes("Permissions-Policy"));
  });

  it("BUG-028: Maintenance scripts have portable paths", () => {
    for (const f of ["add_delete_project.js", "remove_hardcoded_employees.js", "restore_version1_dashboard.js"]) {
      const code = fs.readFileSync(path.join(OFFICE_DIR, f), "utf8");
      assert.equal(/\/Users\/mac\//.test(code), false, `${f} must not contain hardcoded user paths`);
    }
  });

  it("BUG-030: Pagination helper slices datasets cleanly", () => {
    const p = HynaSecurity.paginateArray([1, 2, 3, 4, 5], 2, 2);
    assert.deepEqual(p.items, [3, 4]);
    assert.equal(p.totalPages, 3);
    assert.equal(p.hasPrev, true);
    assert.equal(p.hasNext, true);
  });

  it("Phase 6 Regression: Employee & Admin portals preserve Bench, Projects, Attendance & XP", () => {
    const empHtml = fs.readFileSync(path.join(OFFICE_DIR, "employee.html"), "utf8");
    const adminHtml = fs.readFileSync(path.join(OFFICE_DIR, "admin.html"), "utf8");
    const adminPortalHtml = fs.readFileSync(path.join(OFFICE_DIR, "admin-portal.html"), "utf8");
    for (const html of [empHtml, adminHtml, adminPortalHtml]) {
      assert.match(html, /data-bench-tab="my-review"/);
      assert.match(html, /data-bench-tab="my-test"/);
      assert.match(html, /data-bench-tab="my-approval"/);
      assert.match(html, /function openBenchReviewModal/);
      assert.match(html, /function openBenchTestModal/);
      assert.match(html, /function openBenchTaskDetailsModal/);
      assert.match(html, /function quickCreateModuleIssue/);
    }
  });
});
