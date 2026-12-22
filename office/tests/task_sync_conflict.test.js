"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const OFFICE_DIR = path.resolve(__dirname, "..");

function makeMemoryStorage() {
  const store = {};
  return {
    getItem(k) { return Object.prototype.hasOwnProperty.call(store, k) ? store[k] : null; },
    setItem(k, v) { store[k] = String(v); },
    removeItem(k) { delete store[k]; },
    _dump() { return store; }
  };
}

// Simulated Supabase server backing two independent browser instances
function createMockServer(initialTasks) {
  const rows = new Map();
  (initialTasks || []).forEach(t => {
    rows.set(t.id, Object.assign({ version: 1, updated_at: "2026-12-22T00:00:00Z" }, t));
  });
  let syncVersion = 1;
  let offline = false;

  return {
    rows,
    setOffline(v) { offline = Boolean(v); },
    getSyncVersion() { return syncVersion; },
    createFetchForBrowser() {
      return async function mockFetch(url, opts) {
        if (offline) {
          throw new Error("Network offline");
        }
        const method = (opts && opts.method) || "GET";
        const body = opts && opts.body ? JSON.parse(opts.body) : null;
        const u = String(url);

        if (u.includes("/rest/v1/project_tasks")) {
          return {
            ok: true,
            status: 200,
            async text() { return JSON.stringify(Array.from(rows.values())); }
          };
        }

        if (u.includes("/rest/v1/company_settings") && method === "GET") {
          return {
            ok: true,
            status: 200,
            async text() { return JSON.stringify([{ id: "default", extra: { _sync_version: syncVersion } }]); }
          };
        }

        if (u.includes("/rest/v1/rpc/hyna_save_project_task")) {
          const existing = rows.get(body.p_id);
          if (!existing) {
            if (body.p_expected_version && body.p_expected_version > 0) {
              return {
                ok: true, status: 200,
                async text() { return JSON.stringify({ ok: false, conflict: true, reason: "deleted_on_server", server_row: null }); }
              };
            }
            const inserted = {
              id: body.p_id,
              project_id: body.p_project_id,
              summary: body.p_summary,
              type: body.p_type,
              priority: body.p_priority,
              assignee: body.p_assignee,
              status: body.p_status,
              version: 1,
              updated_at: new Date().toISOString()
            };
            rows.set(body.p_id, inserted);
            syncVersion++;
            return {
              ok: true, status: 200,
              async text() { return JSON.stringify({ ok: true, conflict: false, action: "inserted", row: inserted }); }
            };
          }
          if (existing.version !== body.p_expected_version) {
            return {
              ok: true, status: 200,
              async text() {
                return JSON.stringify({
                  ok: false, conflict: true, reason: "stale_version",
                  expected_version: body.p_expected_version, server_version: existing.version,
                  server_row: existing
                });
              }
            };
          }
          const updated = Object.assign({}, existing, {
            project_id: body.p_project_id,
            summary: body.p_summary,
            type: body.p_type,
            priority: body.p_priority,
            assignee: body.p_assignee,
            status: body.p_status,
            version: existing.version + 1,
            updated_at: new Date().toISOString()
          });
          rows.set(body.p_id, updated);
          syncVersion++;
          return {
            ok: true, status: 200,
            async text() { return JSON.stringify({ ok: true, conflict: false, action: "updated", row: updated }); }
          };
        }

        if (u.includes("/rest/v1/rpc/hyna_delete_project_task")) {
          const existing = rows.get(body.p_id);
          if (!existing) {
            return {
              ok: true, status: 200,
              async text() { return JSON.stringify({ ok: true, conflict: false, action: "already_deleted" }); }
            };
          }
          if (existing.version !== body.p_expected_version) {
            return {
              ok: true, status: 200,
              async text() {
                return JSON.stringify({
                  ok: false, conflict: true, reason: "stale_version",
                  server_version: existing.version, server_row: existing
                });
              }
            };
          }
          rows.delete(body.p_id);
          syncVersion++;
          return {
            ok: true, status: 200,
            async text() { return JSON.stringify({ ok: true, conflict: false, action: "deleted", id: body.p_id }); }
          };
        }

        // Default OK for other tables during pushSingleSnapshot
        return { ok: true, status: 200, async text() { return "[]"; } };
      };
    }
  };
}

function loadFreshHynaSupabase(storage, mockFetch) {
  global.localStorage = storage;
  global.sessionStorage = makeMemoryStorage();
  global.fetch = mockFetch;
  delete require.cache[require.resolve(path.join(OFFICE_DIR, "hyna_supabase.js"))];
  return require(path.join(OFFICE_DIR, "hyna_supabase.js"));
}

test("SQL 10_task_optimistic_locking.sql enforces SECURITY INVOKER and blocks direct writes", () => {
  const sql = fs.readFileSync(path.join(OFFICE_DIR, "sql/10_task_optimistic_locking.sql"), "utf8");
  assert.match(sql, /CREATE OR REPLACE FUNCTION public\.hyna_save_project_task[\s\S]*SECURITY INVOKER/i);
  assert.match(sql, /CREATE OR REPLACE FUNCTION public\.hyna_delete_project_task[\s\S]*SECURITY INVOKER/i);
  assert.match(sql, /Direct writes to project_tasks are blocked/i);
  assert.match(sql, /BEFORE INSERT OR UPDATE OR DELETE ON public\.project_tasks/i);
  assert.match(sql, /hyna_projects_before_delete_cascade/i);
  const secSql = fs.readFileSync(path.join(OFFICE_DIR, "supabase_security_migration.sql"), "utf8");
  assert.match(secSql, /hyna_transition_task_status[\s\S]*hyna\.task_write_via_rpc/i);
});

test("No portal HTML or IDE extension writes directly to project_tasks REST endpoint", () => {
  const files = ["admin.html", "admin-portal.html", "employee.html", "hyna-ide-extension/extension.js"];
  for (const rel of files) {
    const full = path.join(OFFICE_DIR, rel);
    if (!fs.existsSync(full)) continue;
    const content = fs.readFileSync(full, "utf8");
    assert.equal(/rest\/v1\/project_tasks/i.test(content), false, `${rel} must not call /rest/v1/project_tasks directly`);
  }
});

test("Two browsers editing DIFFERENT tasks both survive push and reload", async () => {
  const server = createMockServer([
    { id: "p1__t1", project_id: "p1", summary: "Task 1", type: "Task", priority: "Medium", assignee: "Alice", status: "To Do", version: 1 },
    { id: "p1__t2", project_id: "p1", summary: "Task 2", type: "Task", priority: "Medium", assignee: "Bob", status: "To Do", version: 1 }
  ]);

  const stA = makeMemoryStorage();
  const stB = makeMemoryStorage();

  const makeInitialDb = () => ({
    _sync_version: 1,
    projects: [{
      id: "p1", key: "P1", name: "Proj 1",
      tasks: [
        { id: "t1", summary: "Task 1", type: "Task", priority: "Medium", assignee: "Alice", status: "To Do", _version: 1 },
        { id: "t2", summary: "Task 2", type: "Task", priority: "Medium", assignee: "Bob", status: "To Do", _version: 1 }
      ]
    }]
  });

  // Both browsers start synced at v1
  let supaA = loadFreshHynaSupabase(stA, server.createFetchForBrowser());
  const dbA = makeInitialDb();
  await supaA._reconcileAndSyncTasks(dbA, { pushToServer: false });

  let supaB = loadFreshHynaSupabase(stB, server.createFetchForBrowser());
  const dbB = makeInitialDb();
  await supaB._reconcileAndSyncTasks(dbB, { pushToServer: false });

  // Browser A edits Task 1 and pushes
  supaA = loadFreshHynaSupabase(stA, server.createFetchForBrowser());
  dbA.projects[0].tasks[0].status = "In Progress";
  const resA = await supaA._reconcileAndSyncTasks(dbA, { pushToServer: true });
  assert.equal(resA.ok, true);
  assert.equal(server.rows.get("p1__t1").status, "In Progress");
  assert.equal(server.rows.get("p1__t1").version, 2);

  // Browser B (still at _sync_version 1) edits Task 2 and pushes
  supaB = loadFreshHynaSupabase(stB, server.createFetchForBrowser());
  dbB.projects[0].tasks[1].status = "Completed";
  const resB = await supaB._reconcileAndSyncTasks(dbB, { pushToServer: true });
  assert.equal(resB.ok, true);
  assert.equal(resB.conflicts.length, 0);

  // Both Task 1 and Task 2 changes exist on server and in Browser B's merged db
  assert.equal(server.rows.get("p1__t1").status, "In Progress");
  assert.equal(server.rows.get("p1__t2").status, "Completed");
  assert.equal(dbB.projects[0].tasks.find(t => t.id === "t1").status, "In Progress");
  assert.equal(dbB.projects[0].tasks.find(t => t.id === "t2").status, "Completed");
});

test("Two browsers editing DIFFERENT fields on SAME task auto-merge cleanly", async () => {
  const server = createMockServer([
    { id: "p1__t1", project_id: "p1", summary: "Task 1", type: "Task", priority: "Medium", assignee: "Alice", status: "To Do", version: 1 }
  ]);
  const stA = makeMemoryStorage();
  const stB = makeMemoryStorage();
  const mkDb = () => ({
    projects: [{ id: "p1", key: "P1", tasks: [{ id: "t1", summary: "Task 1", type: "Task", priority: "Medium", assignee: "Alice", status: "To Do", _version: 1 }] }]
  });

  let supaA = loadFreshHynaSupabase(stA, server.createFetchForBrowser());
  const dbA = mkDb();
  await supaA._reconcileAndSyncTasks(dbA, { pushToServer: false });

  let supaB = loadFreshHynaSupabase(stB, server.createFetchForBrowser());
  const dbB = mkDb();
  await supaB._reconcileAndSyncTasks(dbB, { pushToServer: false });

  // Browser A changes status
  supaA = loadFreshHynaSupabase(stA, server.createFetchForBrowser());
  dbA.projects[0].tasks[0].status = "In Review";
  await supaA._reconcileAndSyncTasks(dbA, { pushToServer: true });

  // Browser B changes assignee
  supaB = loadFreshHynaSupabase(stB, server.createFetchForBrowser());
  dbB.projects[0].tasks[0].assignee = "Bob";
  const resB = await supaB._reconcileAndSyncTasks(dbB, { pushToServer: true });

  assert.equal(resB.ok, true);
  assert.equal(resB.conflicts.length, 0);
  assert.equal(server.rows.get("p1__t1").status, "In Review");
  assert.equal(server.rows.get("p1__t1").assignee, "Bob");
  assert.equal(server.rows.get("p1__t1").version, 3);
});

test("Two browsers editing SAME field surfaces conflict and resolveTaskConflict applies choice", async () => {
  const server = createMockServer([
    { id: "p1__t1", project_id: "p1", summary: "Task 1", type: "Task", priority: "Medium", assignee: "Alice", status: "To Do", version: 1 }
  ]);
  const stA = makeMemoryStorage();
  const stB = makeMemoryStorage();
  const mkDb = () => ({
    projects: [{ id: "p1", key: "P1", tasks: [{ id: "t1", summary: "Task 1", type: "Task", priority: "Medium", assignee: "Alice", status: "To Do", _version: 1 }] }]
  });

  let supaA = loadFreshHynaSupabase(stA, server.createFetchForBrowser());
  const dbA = mkDb();
  await supaA._reconcileAndSyncTasks(dbA, { pushToServer: false });

  let supaB = loadFreshHynaSupabase(stB, server.createFetchForBrowser());
  const dbB = mkDb();
  await supaB._reconcileAndSyncTasks(dbB, { pushToServer: false });

  // Browser A sets status = In Progress
  supaA = loadFreshHynaSupabase(stA, server.createFetchForBrowser());
  dbA.projects[0].tasks[0].status = "In Progress";
  await supaA._reconcileAndSyncTasks(dbA, { pushToServer: true });

  // Browser B sets status = Completed (same field!)
  supaB = loadFreshHynaSupabase(stB, server.createFetchForBrowser());
  dbB.projects[0].tasks[0].status = "Completed";
  stB.setItem("hyna_office_db_v1", JSON.stringify(dbB));
  const resB = await supaB._reconcileAndSyncTasks(dbB, { pushToServer: true });

  assert.equal(resB.conflicts.length, 1);
  assert.equal(resB.conflicts[0].conflicts[0].field, "status");
  // Server still has Browser A's value until user chooses
  assert.equal(server.rows.get("p1__t1").status, "In Progress");

  // User chooses local ("Completed")
  const resolved = await supaB.resolveTaskConflict("p1__t1", { status: "local" });
  assert.equal(resolved.ok, true);
  assert.equal(server.rows.get("p1__t1").status, "Completed");
  assert.equal(server.rows.get("p1__t1").version, 3);
});

test("CREATE in Browser A is not deleted by stale Browser B, and DELETE vs EDIT is rejected", async () => {
  const server = createMockServer([
    { id: "p1__t1", project_id: "p1", summary: "Task 1", type: "Task", priority: "Medium", assignee: "Alice", status: "To Do", version: 1 }
  ]);
  const stA = makeMemoryStorage();
  const stB = makeMemoryStorage();
  const mkDb = () => ({
    projects: [{ id: "p1", key: "P1", tasks: [{ id: "t1", summary: "Task 1", type: "Task", priority: "Medium", assignee: "Alice", status: "To Do", _version: 1 }] }]
  });

  let supaA = loadFreshHynaSupabase(stA, server.createFetchForBrowser());
  const dbA = mkDb();
  await supaA._reconcileAndSyncTasks(dbA, { pushToServer: false });

  let supaB = loadFreshHynaSupabase(stB, server.createFetchForBrowser());
  const dbB = mkDb();
  await supaB._reconcileAndSyncTasks(dbB, { pushToServer: false });

  // Browser A creates t_new AND edits t1
  supaA = loadFreshHynaSupabase(stA, server.createFetchForBrowser());
  dbA.projects[0].tasks.push({ id: "t_new", summary: "New from A", type: "Task", priority: "High", assignee: "Alice", status: "To Do" });
  dbA.projects[0].tasks[0].summary = "Task 1 Edited by A";
  await supaA._reconcileAndSyncTasks(dbA, { pushToServer: true });
  assert.equal(server.rows.has("p1__t_new"), true);
  assert.equal(server.rows.get("p1__t1").version, 2);

  // Stale Browser B deletes t1 locally and pushes:
  // 1) t_new created by Browser A MUST NOT be deleted
  // 2) Delete of t1 MUST be rejected as delete_vs_edit conflict because A edited t1
  supaB = loadFreshHynaSupabase(stB, server.createFetchForBrowser());
  dbB.projects[0].tasks = [];
  const resB = await supaB._reconcileAndSyncTasks(dbB, { pushToServer: true });

  assert.equal(server.rows.has("p1__t_new"), true);
  assert.equal(server.rows.has("p1__t1"), true);
  assert.equal(resB.conflicts.length, 1);
  assert.equal(resB.conflicts[0].kind, "delete_vs_edit");
  assert.ok(dbB.projects[0].tasks.some(t => t.id === "t_new"));
});

test("Offline or failed save preserves pending local edits and pushes them once back online", async () => {
  const server = createMockServer([
    { id: "p1__t1", project_id: "p1", summary: "Task 1", type: "Task", priority: "Medium", assignee: "Alice", status: "To Do", version: 1 }
  ]);
  const stA = makeMemoryStorage();
  const dbA = {
    projects: [{ id: "p1", key: "P1", tasks: [{ id: "t1", summary: "Task 1", type: "Task", priority: "Medium", assignee: "Alice", status: "To Do", _version: 1 }] }]
  };

  let supaA = loadFreshHynaSupabase(stA, server.createFetchForBrowser());
  await supaA._reconcileAndSyncTasks(dbA, { pushToServer: false });

  // Go offline, edit Task 1 and create Task 2
  server.setOffline(true);
  dbA.projects[0].tasks[0].status = "In Progress";
  dbA.projects[0].tasks.push({ id: "t2", summary: "Offline Task", type: "Task", priority: "High", assignee: "Bob", status: "To Do" });
  const offRes = await supaA._reconcileAndSyncTasks(dbA, { pushToServer: true });
  assert.equal(offRes.ok, false);
  // Local edits are preserved
  assert.equal(dbA.projects[0].tasks[0].status, "In Progress");
  assert.equal(dbA.projects[0].tasks.length, 2);

  // Come back online and sync
  server.setOffline(false);
  const onRes = await supaA._reconcileAndSyncTasks(dbA, { pushToServer: true });
  assert.equal(onRes.ok, true);
  assert.equal(server.rows.get("p1__t1").status, "In Progress");
  assert.equal(server.rows.get("p1__t2").summary, "Offline Task");
});
