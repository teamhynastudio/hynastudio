"use strict";

const { describe, it } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const OFFICE_DIR = path.resolve(__dirname, "..");
const ROOT_DIR = path.resolve(OFFICE_DIR, "..");

const HynaSecurity = require(path.join(OFFICE_DIR, "hyna_security.js"));
const HynaSupabase = require(path.join(OFFICE_DIR, "hyna_supabase.js"));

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
  const noop = () => { };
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
    const adminPortalHtml = fs.readFileSync(path.join(OFFICE_DIR, "admin-portal.html"), "utf8");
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
      addEventListener: () => { },
      requestAnimationFrame: () => { },
      setTimeout: () => { },
      setInterval: () => { },
      clearInterval: () => { },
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
    assert.match(adminPortalHtml, /verifyServerSession\(\["admin"\]\)/, "Admin portal must verify server admin role");
  });

  it("Email-only admin routing: only team.hynastudio@gmail.com opens admin-portal.html; all others open employee.html", () => {
    assert.equal(HynaSecurity.deriveRoleFromVerifiedUser({ email: "team.hynastudio@gmail.com" }), "admin");
    assert.equal(HynaSecurity.deriveRoleFromVerifiedUser({ email: "  Team.HynaStudio@gmail.com " }), "admin");
    assert.equal(HynaSecurity.deriveRoleFromVerifiedUser({ email: "vigneshvelappan73051@gmail.com", app_metadata: { role: "ceo" } }), "employee");
    assert.equal(HynaSecurity.deriveRoleFromVerifiedUser({ email: "ceo@hynastudio.com", app_metadata: { role: "ceo" } }), "employee");
    assert.equal(HynaSecurity.deriveRoleFromVerifiedUser({ email: "admin@hynastudio.com", app_metadata: { role: "admin" } }), "employee");
    assert.equal(HynaSecurity.getPortalForVerifiedSession({ email: "team.hynastudio@gmail.com" }), "/office/admin-portal.html");
    assert.equal(HynaSecurity.getPortalForVerifiedSession({ email: "vigneshvelappan73051@gmail.com", app_metadata: { role: "ceo" } }), "/office/employee.html");
  });

  it("Persistent session: refreshes expired token, preserves on network error, clears on rejected refresh", async () => {
    const ls = makeStorage();
    let fetchMode = "refresh_ok";
    const ctx = vm.createContext({
      window: null,
      location: { pathname: "/office/admin.html", replace: () => { } },
      localStorage: ls,
      sessionStorage: makeStorage(),
      addEventListener: () => { },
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
                user: { id: "u1", email: "team.hynastudio@gmail.com", app_metadata: { role: "admin" } }
              };
            }
          };
        }
        return {
          ok: true, status: 200,
          async json() { return { id: "u1", email: "team.hynastudio@gmail.com", app_metadata: { role: "admin" } }; }
        };
      },
      console, Date, Math, JSON, Array, Object, String, Number, Boolean, Set, Map, RegExp, Error, Promise
    });
    ctx.window = ctx;
    vm.runInContext(fs.readFileSync(path.join(OFFICE_DIR, "hyna_security.js"), "utf8"), ctx);

    // 1. Expired access_token refreshes and saves new tokens in localStorage (admin email)
    ls.setItem("hyna_auth_session", JSON.stringify({
      access_token: "old_tok", refresh_token: "old_ref", expires_at: Date.now() - 10000, email: "team.hynastudio@gmail.com"
    }));
    ls.setItem("hyna_last_activity_at", String(Date.now()));
    const r1 = await ctx.HynaSecurity.verifyServerSession(["admin"]);
    assert.equal(r1.ok, true);
    assert.equal(r1.role, "admin");
    assert.equal(JSON.parse(ls.getItem("hyna_auth_session")).access_token, "new_tok");

    // Non-admin email (even ceo@hynastudio.com) is refused admin access
    const rCeoRefused = ctx.HynaSecurity.deriveRoleFromVerifiedUser({ email: "ceo@hynastudio.com", app_metadata: { role: "ceo" } });
    assert.equal(rCeoRefused, "employee");

    // 2. Temporary network error must NOT delete the session
    fetchMode = "network_error";
    ls.setItem("hyna_auth_session", JSON.stringify({
      access_token: "new_tok", refresh_token: "new_ref", expires_at: Date.now() - 10000, email: "team.hynastudio@gmail.com"
    }));
    const r2 = await ctx.HynaSecurity.verifyServerSession(["admin"]);
    assert.equal(r2.ok, false);
    assert.equal(r2.networkError, true);
    assert.ok(ls.getItem("hyna_auth_session"), "Session must remain after temporary network error");

    // 3. Rejected refresh clears auth keys
    fetchMode = "refresh_rejected";
    const r3 = await ctx.HynaSecurity.verifyServerSession(["admin"]);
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
                  user: { id: "u1", email: "team.hynastudio@gmail.com", app_metadata: { role: "admin" } }
                };
              }
            };
          }
          return { ok: true, status: 200, async json() { return { id: "u1", email: "ceo@hynastudio.com" }; } };
          return { ok: true, status: 200, async json() { return { id: "u1", email: "team.hynastudio@gmail.com" }; } };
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
      access_token: "exp_tok", refresh_token: "exp_ref", expires_at: Date.now() - 5000, email: "team.hynastudio@gmail.com"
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
        email: "team.hynastudio@gmail.com"
      })
    });
    let forceRefreshReject = false;
    const ctxForce = vm.createContext({
      window: null,
      location: { pathname: "/office/admin.html", replace: () => { } },
      localStorage: lsForce,
      sessionStorage: makeStorage(),
      setTimeout, clearTimeout,
      addEventListener: () => { },
      fetch: async (url, opts) => {
        const u = String(url);
        if (u.includes("grant_type=refresh_token")) {
          forceRefreshCalls++;
          if (forceRefreshReject) return { ok: false, status: 400, async json() { return { error: "invalid_grant" }; } };
          return {
            ok: true, status: 200,
            async json() {
              return { access_token: "fresh_after_401", refresh_token: "ref_2", expires_in: 3600, user: { id: "u1", email: "ceo@hynastudio.com", app_metadata: { role: "ceo" } } };
              return { access_token: "fresh_after_401", refresh_token: "ref_2", expires_in: 3600, user: { id: "u1", email: "team.hynastudio@gmail.com", app_metadata: { role: "admin" } } };
            }
          };
        }
        userCalls++;
        const authHdr = (opts && opts.headers && opts.headers.Authorization) || "";
        if (authHdr === "Bearer revoked_early") {
          return { ok: false, status: 401, async json() { return { msg: "Invalid JWT" }; } };
        }
        return { ok: true, status: 200, async json() { return { id: "u1", email: "ceo@hynastudio.com", app_metadata: { role: "ceo" } }; } };
        return { ok: true, status: 200, async json() { return { id: "u1", email: "team.hynastudio@gmail.com", app_metadata: { role: "admin" } }; } };
      },
      console, Date, Math, JSON, Array, Object, String, Number, Boolean, Set, Map, RegExp, Error, Promise
    });
    ctxForce.window = ctxForce;
    vm.runInContext(fs.readFileSync(path.join(OFFICE_DIR, "hyna_security.js"), "utf8"), ctxForce);
    const rForceOk = await ctxForce.HynaSecurity.verifyServerSession(["ceo", "admin"]);
    const rForceOk = await ctxForce.HynaSecurity.verifyServerSession(["admin"]);
    assert.equal(rForceOk.ok, true);
    assert.equal(forceRefreshCalls, 1);
    assert.equal(userCalls, 2);
    assert.equal(JSON.parse(lsForce.getItem("hyna_auth_session")).access_token, "fresh_after_401");

    // When forced refresh is rejected, session is cleared
    forceRefreshReject = true;
    lsForce.setItem("hyna_auth_session", JSON.stringify({
      access_token: "revoked_early", refresh_token: "bad_ref", expires_at: Date.now() + 3600000, email: "ceo@hynastudio.com"
      access_token: "revoked_early", refresh_token: "bad_ref", expires_at: Date.now() + 3600000, email: "team.hynastudio@gmail.com"
    }));
    const rForceFail = await ctxForce.HynaSecurity.verifyServerSession(["ceo", "admin"]);
    const rForceFail = await ctxForce.HynaSecurity.verifyServerSession(["admin"]);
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
        access_token: "old_tok", refresh_token: "old_ref", expires_at: Date.now() - 5000, email: "team.hynastudio@gmail.com"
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
        location: { pathname: "/office/admin.html", replace: () => { } },
        localStorage: lsLock,
        sessionStorage: makeStorage(),
        setTimeout: (fn, ms) => setTimeout(fn, hangFetch ? Math.min(ms, 40) : ms),
        clearTimeout,
        addEventListener: () => { },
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
      access_token: "old_tok", refresh_token: "old_ref", expires_at: Date.now() - 5000, email: "team.hynastudio@gmail.com"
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

  it("employee module PDF downloads do not depend on cross-origin fetch", async () => {
    const employeeHtml = fs.readFileSync(path.join(OFFICE_DIR, "employee.html"), "utf8");
    const helperMatch = employeeHtml.match(/async function downloadModuleFile\(fileUrl, fileName\) \{[\s\S]*?\n    \}/);
    assert.ok(helperMatch, "Employee portal must define its module download helper");

    const links = [];
    let fetchCalled = false;
    const context = {
      HynaSecurity,
      URL,
      window: { location: { href: "https://www.hynastudio.com/office/employee.html" } },
      fetch: async () => { fetchCalled = true; throw new Error("Unexpected remote fetch"); },
      document: {
        body: { appendChild: link => links.push(link) },
        createElement: () => ({ click() { this.clicked = true; }, remove() { } })
      },
      toast: message => { throw new Error(message); },
      console: { error() { } },
      setTimeout() { }
    };
    const fileUrl = "https://project.supabase.co/storage/v1/object/sign/hyna-attachments/path/file.pdf?token=test";
    await vm.runInNewContext(
      `(async () => { ${helperMatch[0]}; await downloadModuleFile(${JSON.stringify(fileUrl)}, "module.pdf"); })()`,
      context
    );

    assert.equal(fetchCalled, false, "Supabase downloads must not depend on cross-origin fetch/CORS");
    assert.equal(links.length, 1);
    assert.equal(links[0].clicked, true);
    assert.equal(links[0].download, "module.pdf");
    const downloadUrl = new URL(links[0].href);
    assert.equal(downloadUrl.searchParams.get("token"), "test");
    assert.equal(downloadUrl.searchParams.get("download"), "module.pdf");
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

describe("Project data-integrity regression tests", () => {
  it("empty sync arrays do not issue DELETE requests", async () => {
    const originalFetch = global.fetch;
    const requests = [];
    global.fetch = async (url, options) => {
      requests.push({ url, method: options.method });
      return { ok: true, status: 200, text: async () => "[]" };
    };
    try {
      const result = await HynaSupabase.syncMessages([]);
      assert.equal(result.ok, true);
      assert.equal(requests.length, 0);
    } finally {
      global.fetch = originalFetch;
    }
  });

  it("task archives normalize IDs, retain local revisions, and honor RPC rejection", async () => {
    const originalFetch = global.fetch;
    const originalLocalStorage = global.localStorage;
    const state = {
      projects: [{
        id: "project_1",
        _sync_version: 4,
        tasks: [{ id: "task_1" }, { id: "task_2" }]
      }]
    };
    global.localStorage = makeStorage({ hyna_office_db_v1: JSON.stringify(state) });
    const requests = [];
    global.fetch = async (url, options) => {
      requests.push({ url, body: JSON.parse(options.body) });
      return {
        ok: true,
        status: 200,
        text: async () => JSON.stringify(
          requests.length === 1
            ? { ok: true, deleted_count: 1, version: 5 }
            : { ok: false, error: "admin_required" }
        )
      };
    };
    try {
      const archived = await HynaSupabase.softDeleteProjectTasks("project_1", ["task_1"]);
      assert.equal(archived.ok, true);
      assert.deepEqual(requests[0].body.p_task_ids, ["project_1__task_1"]);
      const saved = JSON.parse(global.localStorage.getItem("hyna_office_db_v1"));
      assert.equal(saved.projects[0]._sync_version, 5);
      assert.deepEqual(saved.projects[0].tasks, [{ id: "task_2" }]);

      const rejected = await HynaSupabase.softDeleteProjectTasks("project_1", ["task_2"]);
      assert.equal(rejected.ok, false);
      assert.equal(rejected.error, "admin_required");
    } finally {
      global.fetch = originalFetch;
      if (originalLocalStorage === undefined) delete global.localStorage;
      else global.localStorage = originalLocalStorage;
    }
  });

  it("stale project snapshots preserve the server revision and surface conflicts", async () => {
    const originalFetch = global.fetch;
    const originalLocalStorage = global.localStorage;
    const originalSessionStorage = global.sessionStorage;
    const state = {
      employees: [],
      projects: [{
        id: "project_1",
        key: "P1",
        name: "Current project",
        _sync_version: 4,
        tasks: []
      }]
    };
    global.localStorage = makeStorage({ hyna_office_db_v1: JSON.stringify(state) });
    global.sessionStorage = makeStorage({ hyna_role: "ceo" });
    let requestBody;
    global.fetch = async (url, options) => {
      requestBody = JSON.parse(options.body);
      return {
        ok: true,
        status: 200,
        text: async () => JSON.stringify({
          ok: false,
          conflict: true,
          error: "project_revision_conflict",
          version: 5
        })
      };
    };
    try {
      const result = await HynaSupabase.syncProject("project_1");
      assert.equal(result.ok, false);
      assert.equal(result.conflict, true);
      assert.equal(requestBody.p_expected_version, 4);
      assert.deepEqual(requestBody.p_tasks, []);
      const saved = JSON.parse(global.localStorage.getItem("hyna_office_db_v1"));
      assert.equal(saved.projects[0]._sync_version, 4);
    } finally {
      global.fetch = originalFetch;
      if (originalLocalStorage === undefined) delete global.localStorage;
      else global.localStorage = originalLocalStorage;
      if (originalSessionStorage === undefined) delete global.sessionStorage;
      else global.sessionStorage = originalSessionStorage;
    }
  });

  it("project sync is upsert-only and guarded by server revisions and soft-delete authorization", () => {
    const supaCode = fs.readFileSync(path.join(OFFICE_DIR, "hyna_supabase.js"), "utf8");
    const migration = fs.readFileSync(path.join(OFFICE_DIR, "sql/08_project_data_integrity.sql"), "utf8");
    assert.doesNotMatch(supaCode, /deleteRemovedRows/);
    assert.doesNotMatch(supaCode, /projects\?select=\*/);
    assert.match(supaCode, /async function syncTable[\s\S]*?return \{ ok: true, skipped: true \}/);
    assert.match(migration, /v_project\.version <> p_expected_version/);
    assert.match(migration, /WHERE id = v_project_id AND deleted_at IS NULL\s+FOR UPDATE/);
    assert.match(migration, /IF auth\.uid\(\) IS NULL OR NOT public\.hyna_is_admin\(\) THEN/);
    assert.match(migration, /SET deleted_at = NOW\(\), deleted_by = v_actor/);
    assert.doesNotMatch(migration, /DELETE\s+FROM\s+public\.(projects|project_members|project_modules|module_assignments|project_tasks|project_milestones|project_risks|project_audit_trail|project_doc_files)\b/i);
  });
});

describe("Module persistence integration tests (mocked Supabase)", () => {
  it("persists modules and every attachment before reloading the project", async () => {
    const originalFetch = global.fetch;
    const originalLocalStorage = global.localStorage;
    const originalSessionStorage = global.sessionStorage;
    const requests = [];
    const modules = [];
    const attachments = [];
    let failModuleInsert = false;
    let failUpload = false;
    global.localStorage = makeStorage({
      hyna_office_db_v1: JSON.stringify({ employees: [], projects: [], project_members: [] })
    });
    global.sessionStorage = makeStorage({
      hyna_auth_session: JSON.stringify({ access_token: "mock-access-token" }),
      hyna_user_email: "lead@example.com",
      hyna_user_id: "emp_1"
    });
    const response = (status, data) => ({
      ok: status >= 200 && status < 300,
      status,
      text: async () => JSON.stringify(data),
      json: async () => data
    });
    global.fetch = async (url, options = {}) => {
      const parsedUrl = new URL(url);
      const path = parsedUrl.pathname + parsedUrl.search;
      const method = options.method || "GET";
      requests.push({ path, method });
      if (path.includes("/storage/v1/object/sign/")) {
        return response(200, { signedURL: "/storage/v1/object/sign/mock" });
      }
      if (path.includes("/storage/v1/object/hyna-attachments/")) {
        return failUpload ? response(500, { message: "mock storage failure" }) : response(200, {});
      }
      if (path.endsWith("/rpc/hyna_create_project_module")) {
        if (failModuleInsert) return response(403, { code: "42501", message: "mock insert denied" });
        const input = JSON.parse(options.body).p_module;
        let row = modules.find(item => item.id === input.id);
        if (!row) {
          row = {
            id: input.id,
            project_id: input.project_id,
            summary: input.title,
            description: input.description,
            type: input.type,
            priority: input.priority,
            assignee: input.assignee,
            assignee_id: input.assignee_id,
            status: input.status,
            created_by: "lead@example.com",
            created_at: new Date().toISOString(),
            updated_at: new Date().toISOString()
          };
          modules.push(row);
        }
        return response(200, { ok: true, module: row });
      }
      if (path.endsWith("/rpc/hyna_link_project_module_attachment")) {
        const input = JSON.parse(options.body).p_attachment;
        let row = attachments.find(item => item.id === input.id);
        if (!row) {
          row = Object.assign({}, input, { name: input.original_name, kind: "module_pdf", added_by: "lead@example.com", created_at: new Date().toISOString() });
          attachments.push(row);
        }
        return response(200, { ok: true, attachment: row });
      }
      if (path.includes("/rest/v1/project_tasks?")) {
        const idFilter = parsedUrl.searchParams.get("id");
        return response(200, idFilter ? modules.filter(item => item.id === idFilter.replace(/^eq\./, "")) : modules);
      }
      if (path.includes("/rest/v1/project_doc_files?")) {
        const idFilter = parsedUrl.searchParams.get("id");
        return response(200, idFilter ? attachments.filter(item => item.id === idFilter.replace(/^eq\./, "")) : attachments);
      }
      if (path.includes("/rest/v1/projects?")) {
        return response(200, [{
          id: "project_1", key: "TEST", name: "Test Project", lead_id: "emp_1",
          version: 1, status: "active", created_at: new Date().toISOString()
        }]);
      }
      if (path.includes("/rest/v1/employees?")) {
        return response(200, [{ id: "emp_1", name: "Project Lead", email: "lead@example.com", role: "employee" }]);
      }
      if (path.includes("/rest/v1/project_members?")) {
        return response(200, [{ id: "pm_1", project_id: "project_1", employee_id: "emp_1", role: "lead" }]);
      }
      return response(200, []);
    };
    try {
      const noFile = await HynaSupabase.createModuleWithAttachments("project_1", {
        id: "TEST-101", title: "No file module", description: "Persists directly",
        type: "Task", priority: "High", status: "To Do", assignee: "Project Lead", assignee_id: "emp_1"
      }, []);
      assert.equal(noFile.ok, true);
      assert.equal(noFile.module.description, "Persists directly");

      const withFiles = await HynaSupabase.createModuleWithAttachments("project_1", {
        id: "TEST-102", title: "Multiple file module", description: "Both files are linked",
        type: "Feature", priority: "Medium", status: "To Do", assignee: "Project Lead", assignee_id: "emp_1"
      }, [
        { attachmentId: "att_101", sizeLabel: "1 KB", file: { name: "one.pdf", type: "application/pdf", size: 1024 } },
        { attachmentId: "att_102", sizeLabel: "2 KB", file: { name: "two.pdf", type: "application/pdf", size: 2048 } }
      ]);
      assert.equal(withFiles.ok, true, withFiles.error);
      assert.equal(withFiles.linkedCount, 2);
      assert.equal(withFiles.module.attachments.length, 2);
      assert.ok(withFiles.module.attachments.every(item => item.module_id === "project_1__TEST-102"));
      assert.ok(requests.findIndex(item => item.path.endsWith("/rpc/hyna_create_project_module")) <
        requests.findIndex(item => item.path.includes("/storage/v1/object/hyna-attachments/")));
      assert.equal(modules.length, 2);

      const refreshed = await HynaSupabase.loadProjectModules("project_1");
      assert.equal(refreshed.ok, true);
      assert.equal(refreshed.modules.length, 2);
      assert.equal(refreshed.modules.find(item => item.id === "TEST-102").attachments.length, 2);

      failModuleInsert = true;
      const beforeDeniedUploads = requests.filter(item => item.path.includes("/storage/v1/object/hyna-attachments/")).length;
      const denied = await HynaSupabase.createModuleWithAttachments("project_1", {
        id: "TEST-103", title: "Denied module", type: "Task", priority: "Low"
      }, [{ attachmentId: "att_103", file: { name: "blocked.pdf", type: "application/pdf", size: 3 } }]);
      assert.equal(denied.ok, false);
      assert.equal(requests.filter(item => item.path.includes("/storage/v1/object/hyna-attachments/")).length, beforeDeniedUploads);

      failModuleInsert = false;
      failUpload = true;
      const uploadFailure = await HynaSupabase.createModuleWithAttachments("project_1", {
        id: "TEST-104", title: "Upload failure", type: "Task", priority: "Low"
      }, [{ attachmentId: "att_104", file: { name: "failed.pdf", type: "application/pdf", size: 3 } }]);
      assert.equal(uploadFailure.ok, false);
      assert.equal(uploadFailure.moduleCreated, true);
      assert.match(uploadFailure.error, /mock storage failure/);
      assert.equal(modules.some(item => item.id === "project_1__TEST-104"), true);
    } finally {
      global.fetch = originalFetch;
      if (originalLocalStorage === undefined) delete global.localStorage;
      else global.localStorage = originalLocalStorage;
      if (originalSessionStorage === undefined) delete global.sessionStorage;
      else global.sessionStorage = originalSessionStorage;
    }
  });

  it("does not replace cached modules when the project task query fails", async () => {
    const originalFetch = global.fetch;
    const originalLocalStorage = global.localStorage;
    const originalSessionStorage = global.sessionStorage;
    const existing = {
      employees: [],
      projects: [{ id: "project_1", tasks: [{ id: "TEST-101", summary: "Keep me" }] }]
    };
    global.localStorage = makeStorage({ hyna_office_db_v1: JSON.stringify(existing) });
    global.sessionStorage = makeStorage();
    global.fetch = async url => {
      const path = new URL(url).pathname + new URL(url).search;
      if (path.includes("/rest/v1/project_tasks?")) {
        return { ok: false, status: 403, text: async () => JSON.stringify({ code: "42501", message: "permission denied" }) };
      }
      return { ok: true, status: 200, text: async () => "[]" };
    };
    try {
      const result = await HynaSupabase.pullFromCloud();
      assert.equal(result.ok, false);
      assert.match(result.error, /Module\/task records could not be loaded/);
      const saved = JSON.parse(global.localStorage.getItem("hyna_office_db_v1"));
      assert.equal(saved.projects[0].tasks[0].summary, "Keep me");
    } finally {
      global.fetch = originalFetch;
      if (originalLocalStorage === undefined) delete global.localStorage;
      else global.localStorage = originalLocalStorage;
      if (originalSessionStorage === undefined) delete global.sessionStorage;
      else global.sessionStorage = originalSessionStorage;
    }
  });
});

describe("Explicit single-ID project deletes (member, module, assignment, milestone, risk)", () => {
  it("enforces admin or project lead authorization and sends explicit DELETE requests", async () => {
    const originalFetch = global.fetch;
    const originalLocalStorage = global.localStorage;
    const originalSessionStorage = global.sessionStorage;
    const originalSecurity = global.HynaSecurity;
    const deleteCalls = [];
    const baseDb = {
      employees: [
        { id: "emp_lead", name: "Lead User", email: "lead@hynastudio.in", role: "employee" },
        { id: "emp_dev", name: "Dev User", email: "dev@hynastudio.in", role: "employee" }
      ],
      projects: [{ id: "proj_1", key: "PRJ", name: "Proj 1", lead_id: "emp_lead", tasks: [] }],
      project_members: [
        { id: "pm_lead", project_id: "proj_1", employee_id: "emp_lead", role: "lead" },
        { id: "pm_dev", project_id: "proj_1", employee_id: "emp_dev", role: "member" }
      ]
    };
    let currentAdmin = false;
    let currentEmail = "dev@hynastudio.in";
    let currentId = "emp_dev";
    global.localStorage = makeStorage({
      hyna_office_db_v1: JSON.stringify(baseDb),
      hyna_user_email: currentEmail,
      hyna_user_id: currentId,
      hyna_auth_session: JSON.stringify({ access_token: "tok", email: currentEmail })
    });
    global.sessionStorage = makeStorage();
    global.HynaSecurity = {
      isAdminSession: () => currentAdmin,
      getStoredAuthSession: () => ({ access_token: "tok", email: currentEmail })
    };
    global.fetch = async (url, options = {}) => {
      const parsed = new URL(url);
      deleteCalls.push({ method: options.method || "GET", path: parsed.pathname + parsed.search });
      return { ok: true, status: 204, text: async () => "", json: async () => [] };
    };
    try {
      // Non-lead member is rejected for all 5 deletes
      assert.equal((await HynaSupabase.deleteProjectMember("proj_1", "emp_dev")).error, "admin_or_lead_required");
      assert.equal((await HynaSupabase.deleteProjectModule("proj_1", "mod_1")).error, "admin_or_lead_required");
      assert.equal((await HynaSupabase.deleteModuleAssignment("proj_1", "mod_1", "emp_dev")).error, "admin_or_lead_required");
      assert.equal((await HynaSupabase.deleteProjectMilestone("proj_1", "ms_1")).error, "admin_or_lead_required");
      assert.equal((await HynaSupabase.deleteProjectRisk("proj_1", "rk_1")).error, "admin_or_lead_required");
      assert.equal(deleteCalls.length, 0);

      // Project lead can issue explicit deletes
      currentEmail = "lead@hynastudio.in";
      currentId = "emp_lead";
      global.localStorage.setItem("hyna_user_email", currentEmail);
      global.localStorage.setItem("hyna_user_id", currentId);

      assert.equal((await HynaSupabase.deleteProjectMember("proj_1", "emp_dev")).ok, true);
      assert.equal((await HynaSupabase.deleteProjectModule("proj_1", "mod_1")).ok, true);
      assert.equal((await HynaSupabase.deleteModuleAssignment("proj_1", "mod_1", "emp_dev")).ok, true);
      assert.equal((await HynaSupabase.deleteProjectMilestone("proj_1", "ms_1")).ok, true);
      assert.equal((await HynaSupabase.deleteProjectRisk("proj_1", "rk_1")).ok, true);

      // Admin can issue explicit deletes
      currentAdmin = true;
      currentEmail = "team.hynastudio@gmail.com";
      assert.equal((await HynaSupabase.deleteProjectMilestone("proj_1", "ms_2")).ok, true);

      const paths = deleteCalls.filter(c => c.method === "DELETE").map(c => c.path);
      assert.ok(paths.some(p => p.includes("/rest/v1/project_members?project_id=eq.proj_1&employee_id=eq.emp_dev")));
      assert.ok(paths.some(p => p.includes("/rest/v1/module_assignments?project_id=eq.proj_1&employee_id=eq.emp_dev")));
      assert.ok(paths.some(p => p.includes("/rest/v1/project_modules?id=eq.mod_1&project_id=eq.proj_1")));
      assert.ok(paths.some(p => p.includes("/rest/v1/module_assignments?module_id=eq.mod_1&employee_id=eq.emp_dev&project_id=eq.proj_1")));
      assert.ok(paths.some(p => p.includes("/rest/v1/project_milestones?id=eq.ms_1&project_id=eq.proj_1")));
      assert.ok(paths.some(p => p.includes("/rest/v1/project_risks?id=eq.rk_1&project_id=eq.proj_1")));
      assert.ok(paths.some(p => p.includes("/rest/v1/project_milestones?id=eq.ms_2&project_id=eq.proj_1")));
    } finally {
      global.fetch = originalFetch;
      if (originalLocalStorage === undefined) delete global.localStorage;
      else global.localStorage = originalLocalStorage;
      if (originalSessionStorage === undefined) delete global.sessionStorage;
      else global.sessionStorage = originalSessionStorage;
      if (originalSecurity === undefined) delete global.HynaSecurity;
      else global.HynaSecurity = originalSecurity;
    }
  });
});
