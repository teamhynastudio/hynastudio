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

  it("BUG-001 & BUG-014 & BUG-019: unauthenticated/tampered sessionStorage cannot bypass portal guards", async () => {
    const empHtml = fs.readFileSync(path.join(OFFICE_DIR, "employee.html"), "utf8");
    const adminHtml = fs.readFileSync(path.join(OFFICE_DIR, "admin.html"), "utf8");
    const scripts = [...empHtml.matchAll(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/gi)];
    let redirectedTo = null;
    const ss = makeStorage({
      hyna_auth_verified: "1",
      hyna_role: "ceo",
      hyna_user_email: "attacker@example.com"
    });
    const ctx = vm.createContext({
      window: null,
      document: makePortalDom(),
      navigator: { userAgent: "" },
      location: { href: "https://www.hynastudio.com/office/employee.html", pathname: "/office/employee.html", search: "", replace: (u) => { redirectedTo = u; } },
      localStorage: makeStorage(),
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
    // Inject HynaSecurity bound to this sessionStorage
    const secCode = fs.readFileSync(path.join(OFFICE_DIR, "hyna_security.js"), "utf8");
    vm.runInContext(secCode, ctx);
    for (const m of scripts) {
      const code = m[1].trim();
      if (code) vm.runInContext(code, ctx);
    }
    assert.equal(redirectedTo, "/office/index.html", "Missing access_token must redirect to login even if hyna_auth_verified=1");
    assert.equal(ss.getItem("hyna_role"), null, "Tampered sessionStorage role must be cleared");
    assert.match(adminHtml, /verifyServerSession\(\["ceo", "admin"\]\)/, "Admin portal must verify server role");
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
