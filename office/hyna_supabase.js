(function (global) {
  "use strict";
  const SUPABASE_URL = "https://dswfycotgaqcxmzhvfkg.supabase.co";
  const SUPABASE_KEY = "sb_publishable_uZXU9WKEoRkxk4VJRQ9Ibg_LiSsdiM3";
  const DB_KEY = "hyna_office_db_v1";
  const TASK_BASE_KEY = "hyna_task_base_v1";
  const TASK_DELETES_KEY = "hyna_pending_task_deletes_v1";
  const FILES_KEY = "hyna_admin_files";
  const MEETINGS_KEY = "hyna_admin_meetings";
  const MESSAGES_KEY = "hyna_admin_messages";
  const trackedIds = {};
  let pushTimer = null;
  let errorNotified = false;
  let errorHandler = null;
  let hydrateHandler = null;
  let conflictHandler = null;
  let syncingNow = false;
  let queuedFullDb = null;
  let initPromise = null;
  let isInitializing = false;
  let compPullOk = false;
  let pendingConflicts = [];

  function headers(extra) {
    const h = {
      "apikey": SUPABASE_KEY,
      "Content-Type": "application/json"
    };
    let authToken = null;
    try {
      const sessRaw = global.localStorage && global.localStorage.getItem("hyna_auth_session");
      const sess = sessRaw ? JSON.parse(sessRaw) : null;
      if (sess && sess.access_token) authToken = sess.access_token;
    } catch (e) { /* ignore storage errors */ }
    if (authToken) {
      h["Authorization"] = "Bearer " + authToken;
    } else if (/^eyJ[A-Za-z0-9_-]+\./.test(SUPABASE_KEY)) {
      h["Authorization"] = "Bearer " + SUPABASE_KEY;
    }
    return Object.assign(h, extra || {});
  }

  function redactMeta(meta) {
    if (global.HynaSecurity && typeof global.HynaSecurity.redactSensitive === "function") {
      return global.HynaSecurity.redactSensitive(meta);
    }
    if (!meta || typeof meta !== "object") return meta;
    const out = {};
    Object.keys(meta).forEach(k => {
      out[k] = /pass|token|secret|auth|apikey/i.test(k) ? "[REDACTED]" : meta[k];
    });
    return out;
  }

  const ALLOWLIST_DTOS = {
    employees: new Set(["id", "initials", "name", "email", "designation", "department", "role", "role_badge", "capacity", "availability", "joined", "badge", "avatar_bg", "avatar_color"]),
    employee_compensation: new Set(["employee_id", "ctc", "monthly_salary", "is_paid"]),
    projects: new Set(["id", "key", "name", "description", "icon", "start_date", "deadline", "amount", "status", "project_type", "assignment_type", "client_name", "health", "priority", "lead_id", "lead_name", "allocated_count", "progress", "total_modules", "completed_modules", "docs", "completed_at", "created_by", "created_at", "updated_at", "version", "deleted_at", "deleted_by"]),
    project_members: new Set(["id", "project_id", "employee_id", "role", "weekly_capacity", "assigned_by", "assigned_at"]),
    project_modules: new Set(["id", "project_id", "title", "description", "xp_reward", "deadline", "sort_order"]),
    module_assignments: new Set(["id", "project_id", "module_id", "employee_id", "is_completed", "completed_at", "completed_by", "assigned_at"]),
    project_tasks: new Set(["id", "project_id", "summary", "type", "priority", "assignee", "status"]),
    project_milestones: new Set(["id", "project_id", "title", "due_date", "status", "created_by"]),
    project_risks: new Set(["id", "project_id", "title", "impact", "likelihood", "status", "created_by"]),
    project_audit_trail: new Set(["id", "project_id", "actor_name", "action", "logged_at"]),
    project_doc_files: new Set(["id", "project_id", "name", "kind", "url", "added_by", "size_label", "module_id", "bucket_name", "storage_path", "original_name", "file_type", "file_size", "uploaded_at"]),
    attendance: new Set(["id", "employee_id", "employee_name", "employee_email", "att_date", "check_in_time", "status", "is_late", "shift_expected", "recorded_at"]),
    leave_requests: new Set(["id", "employee_id", "employee_name", "employee_email", "leave_type", "start_date", "end_date", "days", "reason", "status", "submitted_at", "decided_at", "decided_by"]),
    xp_transactions: new Set(["id", "employee_id", "project_id", "module_id", "amount", "reason"]),
    broadcasts: new Set(["id", "title", "message", "author", "created_at"]),
    company_settings: new Set(["id", "company_name", "tagline", "shift_policy", "extra"]),
    ceo_profile: new Set(["id", "profile"])
  };

  function isPrivilegedSession() {
    try {
      if (global.HynaSecurity && typeof global.HynaSecurity.isAdminSession === "function") {
        return global.HynaSecurity.isAdminSession();
      }
      return false;
    } catch (e) {
      return false;
    }
  }

  function canManageProjectLocally(projectId) {
    if (isPrivilegedSession()) return true;
    const sess = (global.HynaSecurity && typeof global.HynaSecurity.getStoredAuthSession === "function")
      ? global.HynaSecurity.getStoredAuthSession()
      : null;
    const actorEmail = ((sess && sess.email) || (global.localStorage && global.localStorage.getItem("hyna_user_email")) || "").trim().toLowerCase();
    const actorIdStored = (global.localStorage && global.localStorage.getItem("hyna_user_id")) || "";
    const localDb = safeParse(global.localStorage ? global.localStorage.getItem(DB_KEY) : null, {});
    const emps = Array.isArray(localDb.employees) ? localDb.employees : [];
    const actorEmp = emps.find(e => (actorIdStored && e.id === actorIdStored) || (actorEmail && String(e.email || "").trim().toLowerCase() === actorEmail));
    const actorId = (actorEmp && actorEmp.id) || actorIdStored;
    if (!actorId && !actorEmail) return false;
    const proj = (Array.isArray(localDb.projects) ? localDb.projects : []).find(p => p && p.id === projectId);
    if (proj && actorId && proj.lead_id === actorId) return true;
    return (Array.isArray(localDb.project_members) ? localDb.project_members : []).some(pm =>
      pm && pm.project_id === projectId &&
      ((actorId && pm.employee_id === actorId) || (actorEmail && String(pm.employee_email || "").trim().toLowerCase() === actorEmail)) &&
      /lead/i.test(String(pm.role || pm.roleBadge || ""))
    );
  }

  function sanitizeDto(table, row) {
    if (!row || typeof row !== "object") return {};
    const allow = ALLOWLIST_DTOS[table];
    if (!allow) return Object.assign({}, row);
    const out = {};
    const isAdmin = isPrivilegedSession();
    const adminOnlyEmpCols = new Set(["role", "ctc", "monthly_salary", "is_paid"]);
    Object.keys(row).forEach(k => {
      if (!allow.has(k)) return;
      if (table === "employees" && !isAdmin && adminOnlyEmpCols.has(k)) return;
      out[k] = row[k];
    });
    return out;
  }

  function safeParse(raw, fallback) {
    try { return raw ? JSON.parse(raw) : fallback; } catch (e) { return fallback; }
  }

  function notifyError(errMsg, meta) {
    HynaSupabase.lastError = errMsg;
    if (typeof console !== "undefined" && console.error) {
      console.error("[HynaSupabase Error]", errMsg, redactMeta(meta || {}));
    }
    if (!errorNotified && typeof errorHandler === "function") {
      errorNotified = true;
      errorHandler(errMsg);
    }
  }

  async function supaReq(path, opts) {
    if (typeof fetch !== "function") {
      console.error("[HynaSupabase Error]", "fetch unavailable", { path });
      return { ok: false, status: 0, data: null, error: "fetch unavailable" };
    }
    const quietMissing = Boolean(opts && opts._quietMissing);
    const quietAppendOnly = Boolean(opts && opts._quietAppendOnly);
    const cleanOpts = opts ? Object.assign({}, opts) : {};
    delete cleanOpts._quietMissing;
    delete cleanOpts._quietAppendOnly;
    const reqOpts = Object.assign({ method: "GET", cache: "no-store", headers: headers() }, cleanOpts);
    try {
      const res = await fetch(SUPABASE_URL + "/rest/v1/" + path, reqOpts);
      const text = await res.text();
      let parsed = null;
      try { parsed = text ? JSON.parse(text) : null; } catch (e) { parsed = text; }
      if (!res.ok) {
        const isMissingTbl = res.status === 404 || (parsed && parsed.code === "PGRST205");
        const msg = (parsed && (parsed.message || parsed.error_description || parsed.hint)) || ("HTTP " + res.status);
        const isAppendOnlyErr = (parsed && parsed.code === "PGRST000" ? false : (parsed && parsed.code === "P0001") && /append-only/i.test(String(msg)));
        const fullErr = msg + (parsed && parsed.code ? " (" + parsed.code + ")" : "");
        if ((res.status === 401 || res.status === 403) && typeof console !== "undefined" && console.error) {
          console.error(`[HynaSupabase] HTTP ${res.status} (${res.status === 401 ? "Unauthorized" : "Forbidden"}) on ${path}: ${fullErr}. Sign in again or verify Supabase RLS policies.`);
        }
        if (!(quietMissing && isMissingTbl) && !(quietAppendOnly && isAppendOnlyErr)) {
          notifyError(fullErr, {
            method: reqOpts.method,
            path,
            status: res.status,
            code: parsed && parsed.code,
            details: parsed && parsed.details,
            hint: parsed && parsed.hint
          });
        }
        return { ok: false, status: res.status, data: parsed, error: fullErr, missingTable: isMissingTbl };
      }
      return { ok: true, status: res.status, data: parsed, error: null };
    } catch (err) {
      const msg = err && err.message ? err.message : "Network error";
      notifyError(msg, { method: reqOpts.method, path, exception: err });
      return { ok: false, status: 0, data: null, error: String(err) };
    }
  }

  async function upsertRows(table, rows, quietMissing, conflictKey) {
    if (!rows || !rows.length) return { ok: true };
    const pk = conflictKey || "id";
    let payload = rows.map(r => sanitizeDto(table, r));
    for (let attempt = 0; attempt < 6; attempt++) {
      const res = await supaReq(table + "?on_conflict=" + pk, {
        method: "POST",
        headers: headers({ "Prefer": "resolution=merge-duplicates,return=minimal" }),
        body: JSON.stringify(payload),
        _quietMissing: Boolean(quietMissing)
      });
      if (res.ok) return res;
      const errText = String(res.error || "");
      const m = errText.match(/Could not find the '([a-zA-Z0-9_]+)' column/i) ||
        errText.match(/column "([a-zA-Z0-9_]+)"(?: of relation)? .* does not exist/i);
      if (m && m[1]) {
        const badCol = m[1];
        payload = payload.map(r => {
          const copy = Object.assign({}, r);
          delete copy[badCol];
          return copy;
        });
        continue;
      }
      if (/invalid input syntax for type date|date\/time field value out of range/i.test(errText) && table === "projects") {
        payload = payload.map(r => {
          const copy = Object.assign({}, r);
          if (attempt === 0) {
            copy.start_date = copy.start_date ? toIsoDate(copy.start_date) : null;
            copy.deadline = copy.deadline ? toIsoDate(copy.deadline) : null;
          } else {
            delete copy.start_date;
            delete copy.deadline;
          }
          return copy;
        });
        continue;
      }
      if (/violates foreign key constraint/i.test(errText) && table === "projects") {
        payload = payload.map(r => Object.assign({}, r, { lead_id: null }));
        continue;
      }
      return res;
    }
    return { ok: false, error: "Upsert failed after stripping unknown columns" };
  }

  async function syncTable(table, rows) {
    const cleanRows = (rows || []).filter(r => r && r.id);
    if (cleanRows.length) {
      return await upsertRows(table, cleanRows);
    }
    return { ok: true, skipped: true };
  }

  function toIsoDate(val) {
    if (!val) return new Date().toISOString().slice(0, 10);
    if (/^\d{4}-\d{2}-\d{2}$/.test(val)) return val;
    const m = String(val).match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);
    if (m) return m[3] + "-" + m[2].padStart(2, "0") + "-" + m[1].padStart(2, "0");
    return new Date().toISOString().slice(0, 10);
  }

  function buildPayloadsFromDB(db) {
    const emps = Array.isArray(db.employees) ? db.employees : [];
    const empIds = new Set(emps.map(e => e.id));
    const projs = Array.isArray(db.projects) ? db.projects : [];
    const projIds = new Set(projs.map(p => p.id));

    const employeeRows = emps.map(e => ({
      id: e.id,
      initials: e.initials || "HS",
      name: e.name || "Staff Member",
      email: (e.email || (e.id + "@hynastudio.com")).toLowerCase(),
      designation: e.designation || "Staff",
      department: e.department || "Engineering",
      role: e.role || (/intern/i.test(e.designation || "") ? "intern" : "employee"),
      role_badge: e.roleBadge || e.role_badge || "Staff",
      capacity: e.capacity || "40 hrs/wk",
      availability: e.availability || "100%",
      joined: e.joined || "",
      badge: e.badge || "NEW",
      avatar_bg: e.avatarBg || "#e0e7ff",
      avatar_color: e.avatarColor || "#4f46e5"
    }));

    const employeeCompensationRows = emps.map(e => ({
      employee_id: e.id,
      ctc: Number(String(e.ctc == null ? "" : e.ctc).replace(/[^\d.-]/g, "")) || 0,
      monthly_salary: e.monthly || e.monthly_salary || "₹0",
      is_paid: Boolean(e.isPaid)
    }));

    const projectRows = projs.map(p => ({
      id: p.id,
      key: p.key || "PROJ",
      name: p.name || "Untitled Project",
      description: p.description || "",
      icon: p.icon || "🚀",
      start_date: p.start || "",
      deadline: p.deadline || "",
      amount: p.amount || "₹0",
      status: p.status || "Planning",
      project_type: p.project_type || "Application",
      assignment_type: p.assignment_type || "Teams",
      client_name: p.client_name || "",
      health: p.health || "ON TRACK",
      priority: p.priority || "Medium",
      lead_id: p.lead_id && empIds.has(p.lead_id) ? p.lead_id : null,
      lead_name: p.lead_name || "Unassigned",
      allocated_count: Number(p.allocated_count) || 0,
      progress: Number(p.progress) || 0,
      total_modules: Number(p.total_modules) || 0,
      completed_modules: Number(p.completed_modules) || 0,
      docs: typeof p.docs === "string" ? p.docs : "",
      completed_at: p.completed_at || null,
      created_by: p.created_by || "ceo@hynastudio.com"
    }));

    const memberRows = (Array.isArray(db.project_members) ? db.project_members : [])
      .filter(pm => projIds.has(pm.project_id) && empIds.has(pm.employee_id))
      .map(pm => ({
        id: pm.id || ("pm_" + pm.project_id + "_" + pm.employee_id),
        project_id: pm.project_id,
        employee_id: pm.employee_id,
        role: pm.role || "member",
        weekly_capacity: Number(pm.weekly_capacity) || 40,
        assigned_by: pm.assigned_by || "admin",
        assigned_at: pm.assigned_at || new Date().toISOString()
      }));

    const moduleRows = (Array.isArray(db.project_modules) ? db.project_modules : [])
      .filter(m => projIds.has(m.project_id))
      .map(m => ({
        id: m.id,
        project_id: m.project_id,
        title: m.title || "Module",
        description: m.description || "",
        xp_reward: Number(m.xp_reward) || 0,
        deadline: m.deadline || "",
        sort_order: Number(m.sort_order) || 1
      }));
    const modIds = new Set(moduleRows.map(m => m.id));

    const assignmentRows = (Array.isArray(db.module_assignments) ? db.module_assignments : [])
      .filter(a => projIds.has(a.project_id) && modIds.has(a.module_id) && empIds.has(a.employee_id))
      .map(a => ({
        id: a.id || ("ma_" + a.module_id + "_" + a.employee_id),
        project_id: a.project_id,
        module_id: a.module_id,
        employee_id: a.employee_id,
        is_completed: Boolean(a.is_completed),
        completed_at: a.completed_at || null,
        completed_by: a.completed_by || null,
        assigned_at: a.assigned_at || new Date().toISOString()
      }));

    const taskRows = [];
    const milestoneRows = [];
    const riskRows = [];
    const auditRows = [];
    const docFileRows = [];

    projs.forEach(p => {
      (Array.isArray(p.tasks) ? p.tasks : []).forEach((t, idx) => {
        const tid = String(t.id || (p.key + "-" + (101 + idx)));
        const fullTid = tid.startsWith(p.id + "__") ? tid : (p.id + "__" + tid);
        taskRows.push({
          id: fullTid,
          project_id: p.id,
          summary: t.summary || t.title || "Task",
          type: t.type || "Task",
          priority: t.priority || "Medium",
          assignee: t.assignee || "Unassigned",
          status: t.status || "To Do"
        });
        if (t.fileName) {
          const cleanModUrl = t.fileUrl && t.fileUrl.length <= 8000000 ? t.fileUrl : "";
          docFileRows.push({
            id: "modfile__" + fullTid,
            project_id: p.id,
            name: t.fileName,
            kind: "module_pdf",
            url: cleanModUrl,
            added_by: t.assignee || "Lead",
            size_label: t.fileSize || ""
          });
        }
        if (t.completionFileName) {
          const cleanCompUrl = t.completionFileUrl && t.completionFileUrl.length <= 8000000 ? t.completionFileUrl : "";
          docFileRows.push({
            id: "compfile__" + fullTid,
            project_id: p.id,
            name: t.completionFileName,
            kind: "completion_pdf",
            url: cleanCompUrl,
            added_by: t.assignee || "Employee",
            size_label: t.completionFileSize || ""
          });
        }
      });

      (Array.isArray(p.milestones) ? p.milestones : []).forEach((ms, idx) => {
        milestoneRows.push({
          id: ms.id || ("ms_" + p.id + "_" + idx),
          project_id: p.id,
          title: ms.title || "Milestone",
          due_date: ms.dueDate || ms.due_date || "",
          status: ms.status || "Active",
          created_by: ms.created_by || "Admin"
        });
      });

      (Array.isArray(p.risks) ? p.risks : []).forEach((rk, idx) => {
        riskRows.push({
          id: rk.id || ("rsk_" + p.id + "_" + idx),
          project_id: p.id,
          title: rk.title || "Risk",
          impact: rk.impact || "Medium",
          likelihood: rk.likelihood || "Medium",
          status: rk.status || "Logged",
          created_by: rk.created_by || "Admin"
        });
      });

      (Array.isArray(p.audit_trail) ? p.audit_trail : []).slice(0, 60).forEach((at, idx) => {
        auditRows.push({
          id: at.id || ("at_" + p.id + "_" + idx),
          project_id: p.id,
          actor_name: at.user || at.actor_name || "Admin",
          action: at.action || "Updated workspace"
        });
      });

      (Array.isArray(p.doc_files) ? p.doc_files : []).forEach((df, idx) => {
        const cleanUrl = df.url && df.url.length <= 450000 ? df.url : "";
        docFileRows.push({
          id: df.id || ("pdoc_" + p.id + "_" + idx),
          project_id: p.id,
          name: df.name || "Document",
          kind: df.kind || "pdf",
          url: cleanUrl,
          added_by: df.addedBy || df.added_by || "Admin",
          size_label: df.sizeLabel || df.size_label || ""
        });
      });
    });

    const attRows = (Array.isArray(db.attendance) ? db.attendance : [])
      .filter(a => empIds.has(a.employee_id))
      .map(a => ({
        id: a.id || ("att_" + a.employee_id + "_" + a.date),
        employee_id: a.employee_id,
        employee_name: a.employee_name || "Employee",
        employee_email: a.employee_email || "",
        att_date: toIsoDate(a.date),
        check_in_time: a.time || "09:00 AM",
        status: a.status || "On-Time",
        is_late: Boolean(a.is_late),
        shift_expected: a.shift_expected || db.shift_policy || "09:00 AM"
      }));

    const leaveRows = (Array.isArray(db.leave_requests) ? db.leave_requests : []).map(l => ({
      id: l.id,
      employee_id: l.employee_id && empIds.has(l.employee_id) ? l.employee_id : null,
      employee_name: l.employee_name || "Employee",
      employee_email: l.employee_email || "",
      leave_type: l.leave_type || "Casual Leave (CL)",
      start_date: toIsoDate(l.start_date),
      end_date: toIsoDate(l.end_date || l.start_date),
      days: Number(l.days) || 1,
      reason: l.reason || "Personal Matter",
      status: l.status || "Pending",
      decided_at: l.decided_at || null,
      decided_by: l.decided_by || null
    }));

    const xpRows = (Array.isArray(db.xp_transactions) ? db.xp_transactions : [])
      .filter(x => empIds.has(x.employee_id))
      .map(x => ({
        id: x.id,
        employee_id: x.employee_id,
        project_id: x.project_id && projIds.has(x.project_id) ? x.project_id : null,
        module_id: x.module_id && modIds.has(x.module_id) ? x.module_id : null,
        amount: Number(x.amount) || 0,
        reason: x.reason || ""
      }));

    const broadcastRows = (Array.isArray(db.broadcasts) ? db.broadcasts : []).map((b, idx) => ({
      id: b.id || ("bc_" + idx),
      title: b.title || "Announcement",
      message: b.message || b.body || b.text || "",
      author: b.author || "CEO"
    }));

    const cs = db.company_settings || {};
    const empProfiles = (db.employee_profiles && typeof db.employee_profiles === "object") ? db.employee_profiles : {};
    const taskRoles = {};
    const taskWorkflow = {};
    projs.forEach(p => {
      (Array.isArray(p.tasks) ? p.tasks : []).forEach((t, idx) => {
        if (!t) return;
        const tid = String(t.id || (p.key + "-" + (101 + idx)));
        const fullTid = tid.startsWith(p.id + "__") ? tid : (p.id + "__" + tid);
        if (t.reviewer || t.tester) {
          taskRoles[fullTid] = { reviewer: t.reviewer || "", tester: t.tester || "" };
        }
        if (t.description || t.workflowStatus || t.submittedBy || t.submittedAt || t.submissionFileName || t.testSubmittedAt || t.testSubmissionFileName || t.rejectionReason ||
          (Array.isArray(t.reviewHistory) && t.reviewHistory.length) ||
          (Array.isArray(t.testingHistory) && t.testingHistory.length) ||
          (Array.isArray(t.activityHistory) && t.activityHistory.length)) {
          taskWorkflow[fullTid] = {
            description: t.description || "",
            workflowStatus: t.workflowStatus || "",
            submittedBy: t.submittedBy || "",
            submittedAt: t.submittedAt || "",
            submissionDescription: t.submissionDescription || "",
            submissionLink: t.submissionLink || "",
            submissionFileName: t.submissionFileName || "",
            submissionFileSize: t.submissionFileSize || "",
            submissionFileUrl: (t.submissionFileUrl && t.submissionFileUrl.length <= 400000) ? t.submissionFileUrl : "",
            testSubmittedBy: t.testSubmittedBy || "",
            testSubmittedAt: t.testSubmittedAt || "",
            testSubmissionDescription: t.testSubmissionDescription || "",
            testSubmissionLink: t.testSubmissionLink || "",
            testSubmissionFileName: t.testSubmissionFileName || "",
            testSubmissionFileSize: t.testSubmissionFileSize || "",
            testSubmissionFileUrl: (t.testSubmissionFileUrl && t.testSubmissionFileUrl.length <= 400000) ? t.testSubmissionFileUrl : "",
            rejectionReason: t.rejectionReason || "",
            reviewHistory: Array.isArray(t.reviewHistory) ? t.reviewHistory.slice(0, 20).map(r => Object.assign({}, r, {
              attachmentUrl: (r && r.attachmentUrl && r.attachmentUrl.length <= 400000) ? r.attachmentUrl : ""
            })) : [],
            testingHistory: Array.isArray(t.testingHistory) ? t.testingHistory.slice(0, 20).map(r => Object.assign({}, r, {
              attachmentUrl: (r && r.attachmentUrl && r.attachmentUrl.length <= 400000) ? r.attachmentUrl : ""
            })) : [],
            activityHistory: Array.isArray(t.activityHistory) ? t.activityHistory.slice(0, 40) : []
          };
        }
      });
    });
    const empAuth = {};
    emps.forEach(e => {
      const em = e && e.email ? String(e.email).trim().toLowerCase() : "";
      if (!em) return;
      if (e.personalEmail || e.personal_email || e.has_temporary_password || e.must_change_password || e.password_updated_at) {
        empAuth[em] = {
          has_temporary_password: Boolean(e.has_temporary_password),
          must_change_password: Boolean(e.must_change_password),
          personalEmail: e.personalEmail || e.personal_email || "",
          password_updated_at: e.password_updated_at || null
        };
      }
    });
    const deletedAttKeys = Array.isArray(db.deleted_attendance_keys) ? db.deleted_attendance_keys.slice(-200) : [];
    const nextSyncVersion = (Number(db._sync_version) || 0) + 1;
    const settingsRow = [{
      id: "default",
      company_name: cs.companyName || "Hyna Studio",
      tagline: cs.tagline || "Product Engineering, Cloud & Agentic AI Studio",
      shift_policy: db.shift_policy || "09:00 AM",
      extra: Object.assign({}, cs, {
        _employee_profiles: empProfiles,
        _employee_auth: empAuth,
        _task_roles: taskRoles,
        _task_workflow: taskWorkflow,
        _deleted_attendance_keys: deletedAttKeys,
        _sync_version: nextSyncVersion
      })
    }];

    const ceoRow = [{
      id: "default",
      profile: db.ceo_profile || {}
    }];

    const ideConnRows = (Array.isArray(db.ide_connections) ? db.ide_connections : []).map(c => ({
      id: c.id,
      employee_id: c.employee_id && empIds.has(c.employee_id) ? c.employee_id : null,
      employee_name: c.employee_name || "Employee",
      employee_email: c.employee_email || "",
      employee_designation: c.employee_designation || "Staff",
      api_token: c.api_token || "",
      ide_name: c.ide_name || "VS Code",
      device_id: c.device_id || "",
      machine_label: c.machine_label || "",
      os_name: c.os_name || "",
      status: c.status || "disconnected",
      activity_state: c.activity_state || "idle",
      current_project_id: c.current_project_id && projIds.has(c.current_project_id) ? c.current_project_id : null,
      current_project_name: c.current_project_name || "",
      current_task_id: c.current_task_id || null,
      current_task_title: c.current_task_title || "",
      workspace_name: c.workspace_name || "",
      git_branch: c.git_branch || "",
      first_connected_at: c.first_connected_at || null,
      last_connected_at: c.last_connected_at || null,
      last_heartbeat_at: c.last_heartbeat_at || null,
      last_active_at: c.last_active_at || null,
      disconnected_at: c.disconnected_at || null,
      metadata_only_consent: c.metadata_only_consent !== false,
      updated_at: c.updated_at || new Date().toISOString()
    }));

    const ideConnIds = new Set(ideConnRows.map(c => c.id));

    const ideDeviceRows = (Array.isArray(db.ide_devices) ? db.ide_devices : []).map(d => ({
      id: d.id,
      employee_id: d.employee_id && empIds.has(d.employee_id) ? d.employee_id : null,
      device_identifier: d.device_identifier || d.device_id || d.id,
      device_label: d.device_label || "",
      ide_name: d.ide_name || "VS Code",
      os_platform: d.os_platform || "",
      extension_version: d.extension_version || "1.0.0",
      is_revoked: Boolean(d.is_revoked),
      first_seen_at: d.first_seen_at || new Date().toISOString(),
      last_seen_at: d.last_seen_at || new Date().toISOString()
    }));

    const ideHbRows = (Array.isArray(db.ide_heartbeats) ? db.ide_heartbeats : []).slice(0, 400).map(h => ({
      id: h.id,
      connection_id: h.connection_id && ideConnIds.has(h.connection_id) ? h.connection_id : null,
      employee_id: h.employee_id && empIds.has(h.employee_id) ? h.employee_id : null,
      device_id: h.device_id || "",
      ide_name: h.ide_name || "VS Code",
      activity_state: h.activity_state || "active",
      project_id: h.project_id && projIds.has(h.project_id) ? h.project_id : null,
      project_name: h.project_name || "",
      task_id: h.task_id || null,
      task_title: h.task_title || "",
      workspace_name: h.workspace_name || "",
      git_branch: h.git_branch || "",
      client_seq: Number(h.client_seq) || 0,
      recorded_at: h.recorded_at || new Date().toISOString()
    }));

    const ideSessRows = (Array.isArray(db.ide_working_sessions) ? db.ide_working_sessions : []).map(s => ({
      id: s.id,
      employee_id: s.employee_id && empIds.has(s.employee_id) ? s.employee_id : null,
      connection_id: s.connection_id || null,
      device_id: s.device_id || "",
      ide_name: s.ide_name || "VS Code",
      project_id: s.project_id && projIds.has(s.project_id) ? s.project_id : null,
      project_name: s.project_name || "",
      task_id: s.task_id || null,
      task_title: s.task_title || "",
      workspace_name: s.workspace_name || "",
      git_branch: s.git_branch || "",
      started_at: s.started_at || new Date().toISOString(),
      last_heartbeat_at: s.last_heartbeat_at || s.started_at || new Date().toISOString(),
      ended_at: s.ended_at || null,
      connection_seconds: Math.max(0, Math.round(Number(s.connection_seconds) || 0)),
      active_seconds: Math.max(0, Math.round(Number(s.active_seconds) || 0)),
      idle_seconds: Math.max(0, Math.round(Number(s.idle_seconds) || 0)),
      status: s.status || "active",
      flag_reason: s.flag_reason || "",
      close_reason: s.close_reason || "",
      timezone: s.timezone || "Asia/Kolkata"
    }));

    const ideEventRows = (Array.isArray(db.ide_activity_events) ? db.ide_activity_events : []).slice(0, 400).map(ev => ({
      id: ev.id,
      employee_id: ev.employee_id && empIds.has(ev.employee_id) ? ev.employee_id : null,
      employee_name: ev.employee_name || "",
      connection_id: ev.connection_id || null,
      device_id: ev.device_id || "",
      event_type: ev.event_type || "session_started",
      ide_name: ev.ide_name || "VS Code",
      project_name: ev.project_name || "",
      task_title: ev.task_title || "",
      details: ev.details || "",
      metadata: ev.metadata && typeof ev.metadata === "object" ? ev.metadata : {},
      occurred_at: ev.occurred_at || new Date().toISOString()
    }));
    const ideAssocRows = (Array.isArray(db.ide_project_task_associations) ? db.ide_project_task_associations : []).map(a => ({
      id: a.id,
      employee_id: a.employee_id && empIds.has(a.employee_id) ? a.employee_id : null,
      workspace_name: a.workspace_name || "",
      git_branch: a.git_branch || "",
      project_id: a.project_id && projIds.has(a.project_id) ? a.project_id : null,
      project_name: a.project_name || "",
      task_id: a.task_id || null,
      task_title: a.task_title || "",
      updated_at: a.updated_at || new Date().toISOString()
    }));
    const ideSummaryRows = (Array.isArray(db.ide_working_hour_summaries) ? db.ide_working_hour_summaries : []).map(sm => ({
      id: sm.id,
      employee_id: sm.employee_id && empIds.has(sm.employee_id) ? sm.employee_id : null,
      period_type: sm.period_type || "daily",
      period_key: sm.period_key || toIsoDate(),
      project_id: sm.project_id || null,
      ide_name: sm.ide_name || "All",
      verified_active_seconds: Math.max(0, Math.round(Number(sm.verified_active_seconds) || 0)),
      connection_seconds: Math.max(0, Math.round(Number(sm.connection_seconds) || 0)),
      idle_seconds: Math.max(0, Math.round(Number(sm.idle_seconds) || 0)),
      session_count: Math.max(0, Math.round(Number(sm.session_count) || 0)),
      updated_at: sm.updated_at || new Date().toISOString()
    }));

    const ideCorrRows = (Array.isArray(db.ide_time_corrections) ? db.ide_time_corrections : []).map(cr => ({
      id: cr.id,
      employee_id: cr.employee_id && empIds.has(cr.employee_id) ? cr.employee_id : null,
      employee_name: cr.employee_name || "",
      session_id: cr.session_id || null,
      target_date: toIsoDate(cr.target_date),
      requested_minutes: Math.round(Number(cr.requested_minutes) || 0),
      delta_minutes: Math.round(Number(cr.delta_minutes) || 0),
      project_id: cr.project_id || null,
      project_name: cr.project_name || "",
      reason: cr.reason || "",
      status: cr.status || "Pending",
      requested_at: cr.requested_at || new Date().toISOString(),
      reviewed_by: cr.reviewed_by || null,
      reviewed_at: cr.reviewed_at || null,
      review_note: cr.review_note || ""
    }));

    const iset = db.ide_settings || {};
    const ideSettingsRow = [{
      id: "default",
      idle_timeout_seconds: Math.max(30, Math.round(Number(iset.idle_timeout_seconds) || 300)),
      offline_timeout_seconds: Math.max(60, Math.round(Number(iset.offline_timeout_seconds) || 600)),
      daily_target_hours: Number(iset.daily_target_hours) || 8,
      weekly_target_hours: Number(iset.weekly_target_hours) || 40,
      monthly_target_hours: Number(iset.monthly_target_hours) || 160,
      timezone: iset.timezone || (cs && cs.timezone) || "Asia/Kolkata",
      strict_privacy_mode: true,
      updated_by: iset.updated_by || "ceo@hynastudio.com",
      updated_at: iset.updated_at || new Date().toISOString()
    }];

    const ideAuditRows = (Array.isArray(db.ide_audit_logs) ? db.ide_audit_logs : []).slice(0, 250).map(lg => ({
      id: lg.id,
      actor_email: lg.actor_email || "",
      actor_role: lg.actor_role || "ceo",
      action: lg.action || "",
      target_id: lg.target_id || "",
      details: lg.details || "",
      created_at: lg.created_at || new Date().toISOString()
    }));

    return {
      employees: employeeRows,
      employee_compensation: employeeCompensationRows,
      projects: projectRows,
      project_members: memberRows,
      project_modules: moduleRows,
      module_assignments: assignmentRows,
      project_tasks: taskRows,
      project_milestones: milestoneRows,
      project_risks: riskRows,
      project_audit_trail: auditRows,
      project_doc_files: docFileRows,
      attendance: attRows,
      leave_requests: leaveRows,
      xp_transactions: xpRows,
      broadcasts: broadcastRows,
      company_settings: settingsRow,
      ceo_profile: ceoRow,
      ide_connections: ideConnRows,
      ide_devices: ideDeviceRows,
      ide_heartbeats: ideHbRows,
      ide_working_sessions: ideSessRows,
      ide_activity_events: ideEventRows,
      ide_project_task_associations: ideAssocRows,
      ide_working_hour_summaries: ideSummaryRows,
      ide_time_corrections: ideCorrRows,
      ide_settings: ideSettingsRow,
      ide_audit_logs: ideAuditRows
    };
  }

  const TASK_CORE_FIELDS = ["summary", "type", "priority", "assignee", "status"];
  const TASK_EXTRA_FIELDS = [
    "reviewer", "tester", "description", "workflowStatus",
    "submittedBy", "submittedAt", "submissionDescription", "submissionLink",
    "submissionFileName", "submissionFileSize", "submissionFileUrl",
    "testSubmittedBy", "testSubmittedAt", "testSubmissionDescription", "testSubmissionLink",
    "testSubmissionFileName", "testSubmissionFileSize", "testSubmissionFileUrl",
    "rejectionReason", "reviewHistory", "testingHistory", "activityHistory",
    "fileName", "fileSize", "fileUrl", "fileAddedBy", "uploadedModule",
    "completionFileName", "completionFileSize", "completionFileUrl", "completionFileAddedBy",
    "attachments"
  ];
  const ALL_TASK_FIELDS = TASK_CORE_FIELDS.concat(TASK_EXTRA_FIELDS);
  const TASK_FIELD_LABELS = {
    summary: "Summary",
    type: "Type",
    priority: "Priority",
    assignee: "Assignee",
    status: "Status",
    reviewer: "Reviewer",
    tester: "Tester",
    description: "Description",
    workflowStatus: "Workflow Status",
    rejectionReason: "Rejection Reason"
  };

  function getStorage() {
    try {
      return (typeof global !== "undefined" && global.localStorage) ? global.localStorage : (typeof localStorage !== "undefined" ? localStorage : null);
    } catch (e) {
      return null;
    }
  }

  function loadTaskBaseMap() {
    const st = getStorage();
    if (!st) return {};
    const parsed = safeParse(st.getItem(TASK_BASE_KEY), {});
    return (parsed && typeof parsed === "object" && !Array.isArray(parsed)) ? parsed : {};
  }

  function saveTaskBaseMap(map) {
    const st = getStorage();
    if (!st) return;
    try { st.setItem(TASK_BASE_KEY, JSON.stringify(map || {})); } catch (e) { }
  }

  function loadPendingTaskDeletes() {
    const st = getStorage();
    if (!st) return {};
    const parsed = safeParse(st.getItem(TASK_DELETES_KEY), {});
    return (parsed && typeof parsed === "object" && !Array.isArray(parsed)) ? parsed : {};
  }

  function savePendingTaskDeletes(map) {
    const st = getStorage();
    if (!st) return;
    try { st.setItem(TASK_DELETES_KEY, JSON.stringify(map || {})); } catch (e) { }
  }

  function normalizeTaskSnapshot(t, projectId, cleanTid, versionOverride) {
    const src = t || {};
    const out = {
      id: cleanTid || String(src.id || ""),
      project_id: projectId || String(src.project_id || ""),
      version: Number(versionOverride != null ? versionOverride : (src._version != null ? src._version : (src.version != null ? src.version : 1))) || 1,
      summary: String(src.summary || src.title || "Task"),
      type: String(src.type || "Task"),
      priority: String(src.priority || "Medium"),
      assignee: String(src.assignee || "Unassigned"),
      status: String(src.status || "To Do"),
      reviewer: String(src.reviewer || ""),
      tester: String(src.tester || ""),
      description: String(src.description || ""),
      workflowStatus: String(src.workflowStatus || ""),
      submittedBy: String(src.submittedBy || ""),
      submittedAt: String(src.submittedAt || ""),
      submissionDescription: String(src.submissionDescription || ""),
      submissionLink: String(src.submissionLink || ""),
      submissionFileName: String(src.submissionFileName || ""),
      submissionFileSize: String(src.submissionFileSize || ""),
      submissionFileUrl: String(src.submissionFileUrl || ""),
      testSubmittedBy: String(src.testSubmittedBy || ""),
      testSubmittedAt: String(src.testSubmittedAt || ""),
      testSubmissionDescription: String(src.testSubmissionDescription || ""),
      testSubmissionLink: String(src.testSubmissionLink || ""),
      testSubmissionFileName: String(src.testSubmissionFileName || ""),
      testSubmissionFileSize: String(src.testSubmissionFileSize || ""),
      testSubmissionFileUrl: String(src.testSubmissionFileUrl || ""),
      rejectionReason: String(src.rejectionReason || ""),
      reviewHistory: Array.isArray(src.reviewHistory) ? JSON.parse(JSON.stringify(src.reviewHistory)) : [],
      testingHistory: Array.isArray(src.testingHistory) ? JSON.parse(JSON.stringify(src.testingHistory)) : [],
      activityHistory: Array.isArray(src.activityHistory) ? JSON.parse(JSON.stringify(src.activityHistory)) : [],
      fileName: String(src.fileName || ""),
      fileSize: String(src.fileSize || ""),
      fileUrl: String(src.fileUrl || ""),
      fileAddedBy: String(src.fileAddedBy || ""),
      uploadedModule: Boolean(src.uploadedModule),
      completionFileName: String(src.completionFileName || ""),
      completionFileSize: String(src.completionFileSize || ""),
      completionFileUrl: String(src.completionFileUrl || ""),
      completionFileAddedBy: String(src.completionFileAddedBy || ""),
      attachments: Array.isArray(src.attachments) ? JSON.parse(JSON.stringify(src.attachments)) : []
    };
    return out;
  }

  function taskValEqual(a, b) {
    if (a === b) return true;
    if ((a == null || a === "") && (b == null || b === "")) return true;
    if (Array.isArray(a) || Array.isArray(b) || (typeof a === "object" && a) || (typeof b === "object" && b)) {
      try { return JSON.stringify(a || []) === JSON.stringify(b || []); } catch (e) { return false; }
    }
    return String(a) === String(b);
  }

  function tasksEqual(a, b) {
    if (!a || !b) return false;
    return ALL_TASK_FIELDS.every(f => taskValEqual(a[f], b[f]));
  }

  function threeWayMergeTask(base, local, cloud) {
    // Returns { action: 'noop'|'take_cloud'|'push_local'|'delete_cloud'|'delete_local'|'conflict', merged, conflicts }
    if (!base && local && !cloud) {
      return { action: "push_local", merged: Object.assign({}, local, { _version: 0 }), conflicts: [] };
    }
    if (!base && !local && cloud) {
      return { action: "take_cloud", merged: Object.assign({}, cloud, { _version: cloud.version || 1 }), conflicts: [] };
    }
    if (base && !local && !cloud) {
      return { action: "noop", merged: null, conflicts: [] };
    }
    if (base && !local && cloud) {
      const cloudChanged = !tasksEqual(base, cloud) || (Number(cloud.version || 1) !== Number(base.version || 1));
      if (!cloudChanged) {
        return { action: "delete_cloud", merged: null, conflicts: [] };
      }
      return {
        action: "conflict",
        merged: cloud,
        conflicts: [{
          field: "_deleted",
          label: "Task Deleted Locally vs Edited on Server",
          localVal: "Deleted",
          cloudVal: "Edited (" + (cloud.summary || "Task") + " / " + (cloud.status || "To Do") + ")"
        }]
      };
    }
    if (base && local && !cloud) {
      const localChanged = !tasksEqual(base, local);
      if (!localChanged) {
        return { action: "delete_local", merged: null, conflicts: [] };
      }
      return {
        action: "conflict",
        merged: local,
        conflicts: [{
          field: "_deleted",
          label: "Task Edited Locally vs Deleted on Server",
          localVal: "Edited (" + (local.summary || "Task") + " / " + (local.status || "To Do") + ")",
          cloudVal: "Deleted"
        }]
      };
    }

    // Both local and cloud exist
    const refBase = base || {};
    const merged = Object.assign({}, cloud, { id: local.id || cloud.id, project_id: local.project_id || cloud.project_id });
    merged._version = Number(cloud.version || (base && base.version) || 1);
    const conflicts = [];
    let localWonAny = false;

    ALL_TASK_FIELDS.forEach(f => {
      const lChanged = base ? !taskValEqual(local[f], refBase[f]) : !taskValEqual(local[f], cloud[f]);
      const cChanged = base ? !taskValEqual(cloud[f], refBase[f]) : false;
      if (lChanged && !cChanged) {
        merged[f] = local[f];
        localWonAny = true;
      } else if (!lChanged && cChanged) {
        merged[f] = cloud[f];
      } else if (lChanged && cChanged) {
        if (taskValEqual(local[f], cloud[f])) {
          merged[f] = cloud[f];
        } else {
          conflicts.push({
            field: f,
            label: TASK_FIELD_LABELS[f] || f,
            localVal: local[f],
            cloudVal: cloud[f]
          });
        }
      }
    });

    if (conflicts.length) {
      return { action: "conflict", merged, conflicts };
    }
    if (localWonAny) {
      return { action: "push_local", merged, conflicts: [] };
    }
    if (base && tasksEqual(local, cloud) && Number(local._version || local.version || 1) === Number(cloud.version || 1)) {
      return { action: "noop", merged: cloud, conflicts: [] };
    }
    return { action: "take_cloud", merged, conflicts: [] };
  }

  function applyTaskSnapshotToProjectTask(target, snap, cleanTid) {
    const out = Object.assign({}, target || {}, {
      id: cleanTid,
      summary: snap.summary,
      type: snap.type,
      priority: snap.priority,
      assignee: snap.assignee,
      status: snap.status,
      _version: Number(snap.version || snap._version || 1)
    });
    TASK_EXTRA_FIELDS.forEach(f => {
      if (snap[f] !== undefined && snap[f] !== "" && !(Array.isArray(snap[f]) && snap[f].length === 0)) {
        out[f] = snap[f];
      } else if (out[f] !== undefined && (snap[f] === "" || snap[f] === false || (Array.isArray(snap[f]) && snap[f].length === 0))) {
        delete out[f];
      }
    });
    return out;
  }

  function showTaskConflictModal(conflicts) {
    if (typeof conflictHandler === "function") {
      try { conflictHandler(conflicts); } catch (e) { }
    }
    if (typeof document === "undefined" || !document.body || !conflicts || !conflicts.length) return;
    const existing = document.getElementById("hynaTaskConflictModal");
    if (existing) existing.remove();

    const overlay = document.createElement("div");
    overlay.id = "hynaTaskConflictModal";
    overlay.style.cssText = "position:fixed;inset:0;background:rgba(15,23,42,0.65);z-index:99999;display:flex;align-items:center;justify-content:center;padding:16px;";

    const card = document.createElement("div");
    card.style.cssText = "background:#fff;border-radius:14px;max-width:640px;width:100%;max-height:85vh;overflow:auto;padding:24px;box-shadow:0 24px 60px rgba(0,0,0,0.28);font-family:system-ui,-apple-system,sans-serif;color:#0f172a;";

    const title = document.createElement("h3");
    title.style.cssText = "margin:0 0 6px;font-size:18px;font-weight:700;";
    title.textContent = "Task Sync Conflict Detected";
    card.appendChild(title);

    const sub = document.createElement("p");
    sub.style.cssText = "margin:0 0 16px;font-size:13px;color:#475569;";
    sub.textContent = "Another browser edited the same field(s). Choose which value to keep for each conflict:";
    card.appendChild(sub);

    const choices = {};
    conflicts.forEach(c => {
      choices[c.fullId] = {};
      const box = document.createElement("div");
      box.style.cssText = "border:1px solid #e2e8f0;border-radius:10px;padding:14px;margin-bottom:12px;background:#f8fafc;";
      const hdr = document.createElement("div");
      hdr.style.cssText = "font-weight:600;font-size:14px;margin-bottom:10px;";
      hdr.textContent = (c.taskSummary || c.cleanId || c.fullId);
      box.appendChild(hdr);

      (c.conflicts || []).forEach(fc => {
        choices[c.fullId][fc.field] = "local";
        const row = document.createElement("div");
        row.style.cssText = "margin-bottom:10px;padding-top:8px;border-top:1px dashed #cbd5e1;";
        const lbl = document.createElement("div");
        lbl.style.cssText = "font-size:12px;font-weight:600;color:#334155;margin-bottom:6px;";
        lbl.textContent = fc.label || fc.field;
        row.appendChild(lbl);

        const btnWrap = document.createElement("div");
        btnWrap.style.cssText = "display:grid;grid-template-columns:1fr 1fr;gap:8px;";

        const mkBtn = (side, heading, val) => {
          const btn = document.createElement("button");
          btn.type = "button";
          const isSelected = side === "local";
          btn.style.cssText = "text-align:left;padding:8px 10px;border-radius:8px;cursor:pointer;font-size:12px;border:2px solid " + (isSelected ? "#2563eb" : "#cbd5e1") + ";background:" + (isSelected ? "#eff6ff" : "#fff") + ";";
          const h = document.createElement("div");
          h.style.cssText = "font-weight:700;margin-bottom:2px;";
          h.textContent = heading;
          const v = document.createElement("div");
          v.style.cssText = "color:#334155;word-break:break-word;";
          v.textContent = typeof val === "string" ? (val || "(empty)") : JSON.stringify(val);
          btn.appendChild(h);
          btn.appendChild(v);
          btn.onclick = () => {
            choices[c.fullId][fc.field] = side;
            Array.from(btnWrap.children).forEach((el, idx) => {
              const active = (idx === 0 && side === "local") || (idx === 1 && side === "cloud");
              el.style.borderColor = active ? "#2563eb" : "#cbd5e1";
              el.style.background = active ? "#eff6ff" : "#fff";
            });
          };
          return btn;
        };

        btnWrap.appendChild(mkBtn("local", "Your Change (This Browser)", fc.localVal));
        btnWrap.appendChild(mkBtn("cloud", "Server Change (Other Browser)", fc.cloudVal));
        row.appendChild(btnWrap);
        box.appendChild(row);
      });
      card.appendChild(box);
    });

    const footer = document.createElement("div");
    footer.style.cssText = "display:flex;justify-content:flex-end;gap:10px;margin-top:14px;";
    const applyBtn = document.createElement("button");
    applyBtn.type = "button";
    applyBtn.textContent = "Apply Choices & Sync";
    applyBtn.style.cssText = "background:#2563eb;color:#fff;border:none;border-radius:8px;padding:10px 18px;font-weight:600;cursor:pointer;font-size:13px;";
    applyBtn.onclick = async () => {
      applyBtn.disabled = true;
      applyBtn.textContent = "Syncing...";
      for (const c of conflicts) {
        await HynaSupabase.resolveTaskConflict(c.fullId, choices[c.fullId]);
      }
      overlay.remove();
      if (typeof hydrateHandler === "function") hydrateHandler();
    };
    footer.appendChild(applyBtn);
    card.appendChild(footer);
    overlay.appendChild(card);
    document.body.appendChild(overlay);
  }

  async function saveTaskViaRpc(projId, fullTid, snap, expectedVersion) {
    const res = await supaReq("rpc/hyna_save_project_task", {
      method: "POST",
      body: JSON.stringify({
        p_id: fullTid,
        p_project_id: projId,
        p_summary: snap.summary || "Task",
        p_type: snap.type || "Task",
        p_priority: snap.priority || "Medium",
        p_assignee: snap.assignee || "Unassigned",
        p_status: snap.status || "To Do",
        p_expected_version: expectedVersion
      })
    });
    return res;
  }

  async function deleteTaskViaRpc(fullTid, expectedVersion) {
    return await supaReq("rpc/hyna_delete_project_task", {
      method: "POST",
      body: JSON.stringify({
        p_id: fullTid,
        p_expected_version: expectedVersion
      })
    });
  }

  function buildCloudTaskMap(taskRows, cloudRoles, cloudWorkflow, cloudAttachments) {
    const map = {};
    (Array.isArray(taskRows) ? taskRows : []).forEach(t => {
      if (!t || !t.id || !t.project_id) return;
      const pid = String(t.project_id);
      const rawId = String(t.id);
      const cleanTid = rawId.startsWith(pid + "__") ? rawId.slice(pid.length + 2) : rawId;
      const fullTid = rawId.startsWith(pid + "__") ? rawId : (pid + "__" + rawId);
      const roleMeta = (cloudRoles && (cloudRoles[fullTid] || cloudRoles[cleanTid])) || {};
      const wfMeta = (cloudWorkflow && (cloudWorkflow[fullTid] || cloudWorkflow[cleanTid])) || {};
      const attList = (cloudAttachments && (cloudAttachments[fullTid] || cloudAttachments[cleanTid])) || [];
      const attExtras = attList.length ? {
        attachments: attList,
        fileName: attList[0].original_name || attList[0].name || "",
        fileSize: attList[0].size_label || "",
        fileUrl: attList[0].url || "",
        fileAddedBy: attList[0].uploaded_by || "",
        uploadedModule: true
      } : {};
      const combined = Object.assign({}, t, roleMeta, wfMeta, attExtras, {
        id: cleanTid,
        project_id: pid,
        version: Number(t.version) || 1
      });
      map[fullTid] = normalizeTaskSnapshot(combined, pid, cleanTid, combined.version);
    });
    return map;
  }

  async function reconcileAndSyncTasks(db, opts) {
    opts = opts || {};
    const pushToServer = Boolean(opts.pushToServer);
    const projs = Array.isArray(db && db.projects) ? db.projects : [];
    const baseMap = loadTaskBaseMap();
    const pendingDeletes = loadPendingTaskDeletes();
    const conflictsOut = [];

    let cloudTaskRows = opts.preloadedCloudTasks || null;
    let cloudRoles = opts.preloadedTaskRoles || null;
    let cloudWorkflow = opts.preloadedTaskWorkflow || null;

    if (!cloudTaskRows) {
      const tRes = await supaReq("project_tasks?select=id,project_id,summary,description,type,priority,assignee,assignee_id,status,created_by,created_at,updated_at,version&deleted_at=is.null");
      if (!tRes.ok) {
        // Offline or server error: keep pending local edits & pending deletes untouched
        return { ok: false, error: tRes.error, conflicts: [] };
      }
      cloudTaskRows = Array.isArray(tRes.data) ? tRes.data : [];
    }

    if (!cloudRoles || !cloudWorkflow) {
      const csRes = await supaReq("company_settings?select=extra&id=eq.default", { _quietMissing: true });
      const extra = (csRes.ok && Array.isArray(csRes.data) && csRes.data[0] && csRes.data[0].extra) ? csRes.data[0].extra : {};
      cloudRoles = cloudRoles || (extra._task_roles && typeof extra._task_roles === "object" ? extra._task_roles : {});
      cloudWorkflow = cloudWorkflow || (extra._task_workflow && typeof extra._task_workflow === "object" ? extra._task_workflow : {});
    }

    const cloudMap = buildCloudTaskMap(cloudTaskRows, cloudRoles, cloudWorkflow, opts.preloadedCloudAttachments || null);
    const localMap = {};
    const projById = {};
    projs.forEach(p => {
      if (!p || !p.id) return;
      projById[p.id] = p;
      (Array.isArray(p.tasks) ? p.tasks : []).forEach((t, idx) => {
        if (!t) return;
        const cleanTid = String(t.id || (p.key + "-" + (101 + idx)));
        const tidClean = cleanTid.startsWith(p.id + "__") ? cleanTid.slice(p.id.length + 2) : cleanTid;
        const fullTid = p.id + "__" + tidClean;
        const baseVer = (baseMap[fullTid] && baseMap[fullTid].version) || 1;
        localMap[fullTid] = normalizeTaskSnapshot(t, p.id, tidClean, t._version != null ? t._version : baseVer);
      });
    });

    // Any task previously synced in baseMap that is now absent from localMap is an intentional local delete
    Object.keys(baseMap).forEach(fullTid => {
      if (!localMap[fullTid] && !pendingDeletes[fullTid]) {
        pendingDeletes[fullTid] = {
          project_id: baseMap[fullTid].project_id,
          expected_version: Number(baseMap[fullTid].version) || 1,
          deleted_at: new Date().toISOString()
        };
      }
    });

    const allIds = new Set([
      ...Object.keys(baseMap),
      ...Object.keys(localMap),
      ...Object.keys(cloudMap),
      ...Object.keys(pendingDeletes)
    ]);

    let anyPushFailed = false;
    for (const fullTid of allIds) {
      const base = baseMap[fullTid] || null;
      const local = pendingDeletes[fullTid] ? null : (localMap[fullTid] || null);
      const cloud = cloudMap[fullTid] || null;
      const projId = (local && local.project_id) || (cloud && cloud.project_id) || (base && base.project_id) || fullTid.split("__")[0];
      const cleanTid = (local && local.id) || (cloud && cloud.id) || (base && base.id) || fullTid.slice(projId.length + 2);
      const proj = projById[projId];
      if (!proj) continue;
      if (!Array.isArray(proj.tasks)) proj.tasks = [];

      const res = threeWayMergeTask(base, local, cloud);

      if (res.action === "take_cloud") {
        const idx = proj.tasks.findIndex(x => (String(x.id).startsWith(projId + "__") ? String(x.id) : (projId + "__" + x.id)) === fullTid);
        const updatedTask = applyTaskSnapshotToProjectTask(idx >= 0 ? proj.tasks[idx] : {}, res.merged, cleanTid);
        if (idx >= 0) proj.tasks[idx] = updatedTask;
        else proj.tasks.push(updatedTask);
        baseMap[fullTid] = normalizeTaskSnapshot(updatedTask, projId, cleanTid, res.merged.version);
        delete pendingDeletes[fullTid];
      } else if (res.action === "delete_local") {
        proj.tasks = proj.tasks.filter(x => (String(x.id).startsWith(projId + "__") ? String(x.id) : (projId + "__" + x.id)) !== fullTid);
        delete baseMap[fullTid];
        delete pendingDeletes[fullTid];
      } else if (res.action === "delete_cloud") {
        if (pushToServer) {
          const expVer = (pendingDeletes[fullTid] && pendingDeletes[fullTid].expected_version) || (base && base.version) || 1;
          const delRpc = await deleteTaskViaRpc(fullTid, expVer);
          if (delRpc.ok && delRpc.data && delRpc.data.ok) {
            delete baseMap[fullTid];
            delete pendingDeletes[fullTid];
          } else if (delRpc.ok && delRpc.data && delRpc.data.conflict && delRpc.data.server_row) {
            const srvSnap = normalizeTaskSnapshot(delRpc.data.server_row, projId, cleanTid, delRpc.data.server_row.version);
            conflictsOut.push({
              fullId: fullTid, cleanId: cleanTid, projectId: projId,
              taskSummary: srvSnap.summary, kind: "delete_vs_edit",
              localTask: null, cloudTask: srvSnap, baseTask: base,
              conflicts: [{ field: "_deleted", label: "Task Deleted Locally vs Edited on Server", localVal: "Deleted", cloudVal: "Edited (" + srvSnap.status + ")" }]
            });
          } else {
            anyPushFailed = true;
          }
        }
      } else if (res.action === "push_local") {
        const idx = proj.tasks.findIndex(x => (String(x.id).startsWith(projId + "__") ? String(x.id) : (projId + "__" + x.id)) === fullTid);
        const mergedTask = applyTaskSnapshotToProjectTask(idx >= 0 ? proj.tasks[idx] : {}, res.merged, cleanTid);
        if (idx >= 0) proj.tasks[idx] = mergedTask;
        else proj.tasks.push(mergedTask);
        if (pushToServer) {
          const expVer = cloud ? Number(cloud.version || 1) : 0;
          const saveRpc = await saveTaskViaRpc(projId, fullTid, res.merged, expVer);
          if (saveRpc.ok && saveRpc.data && saveRpc.data.ok && saveRpc.data.row) {
            const savedVer = Number(saveRpc.data.row.version) || 1;
            mergedTask._version = savedVer;
            baseMap[fullTid] = normalizeTaskSnapshot(mergedTask, projId, cleanTid, savedVer);
            delete pendingDeletes[fullTid];
          } else if (saveRpc.ok && saveRpc.data && saveRpc.data.conflict) {
            const srvRow = saveRpc.data.server_row;
            if (!srvRow) {
              conflictsOut.push({
                fullId: fullTid, cleanId: cleanTid, projectId: projId,
                taskSummary: res.merged.summary, kind: "edit_vs_delete",
                localTask: res.merged, cloudTask: null, baseTask: base,
                conflicts: [{ field: "_deleted", label: "Edited Locally vs Deleted on Server", localVal: "Edited", cloudVal: "Deleted" }]
              });
            } else {
              const srvSnap = normalizeTaskSnapshot(Object.assign({}, cloud || {}, srvRow), projId, cleanTid, srvRow.version);
              const retryMerge = threeWayMergeTask(base, local, srvSnap);
              if (retryMerge.action === "push_local") {
                const retryRpc = await saveTaskViaRpc(projId, fullTid, retryMerge.merged, srvSnap.version);
                if (retryRpc.ok && retryRpc.data && retryRpc.data.ok && retryRpc.data.row) {
                  const rv = Number(retryRpc.data.row.version) || 1;
                  const finalT = applyTaskSnapshotToProjectTask(mergedTask, retryMerge.merged, cleanTid);
                  finalT._version = rv;
                  if (idx >= 0) proj.tasks[idx] = finalT;
                  baseMap[fullTid] = normalizeTaskSnapshot(finalT, projId, cleanTid, rv);
                } else {
                  anyPushFailed = true;
                }
              } else if (retryMerge.conflicts && retryMerge.conflicts.length) {
                conflictsOut.push({
                  fullId: fullTid, cleanId: cleanTid, projectId: projId,
                  taskSummary: srvSnap.summary, kind: "field_conflict",
                  localTask: local, cloudTask: srvSnap, baseTask: base,
                  conflicts: retryMerge.conflicts
                });
              }
            }
          } else {
            // Failed or offline: keep pending edits in db.projects & do NOT advance baseMap
            anyPushFailed = true;
          }
        }
      } else if (res.action === "conflict") {
        conflictsOut.push({
          fullId: fullTid, cleanId: cleanTid, projectId: projId,
          taskSummary: (local && local.summary) || (cloud && cloud.summary) || cleanTid,
          kind: (!local ? "delete_vs_edit" : (!cloud ? "edit_vs_delete" : "field_conflict")),
          localTask: local, cloudTask: cloud, baseTask: base,
          conflicts: res.conflicts
        });
      } else if (res.action === "noop" && cloud) {
        baseMap[fullTid] = normalizeTaskSnapshot(cloud, projId, cleanTid, cloud.version);
      }
    }

    saveTaskBaseMap(baseMap);
    savePendingTaskDeletes(pendingDeletes);
    if (trackedIds) {
      trackedIds.project_tasks = new Set(Object.keys(baseMap));
    }
    if (conflictsOut.length) {
      pendingConflicts = conflictsOut;
      showTaskConflictModal(conflictsOut);
    }
    return { ok: !anyPushFailed, conflicts: conflictsOut };
  }

  async function syncProjectSnapshot(db, payloads, projectId) {
    if (!isValidProjectId(projectId)) {
      return { ok: false, error: "Invalid project ID" };
    }
    const project = payloads.projects.find(row => row.id === projectId);
    if (!project) return { ok: false, error: "Project snapshot is missing its project row" };
    const localProject = (db.projects || []).find(row => row.id === projectId);
    if (!localProject) return { ok: false, error: "Project is missing from local state" };

    const arraysForProject = (rows) => rows.filter(row => row.project_id === projectId);
    const isAdmin = isPrivilegedSession();
    const authSessSnap = (global.HynaSecurity && typeof global.HynaSecurity.getStoredAuthSession === "function")
      ? global.HynaSecurity.getStoredAuthSession()
      : null;
    const actorId = String(
      (authSessSnap && authSessSnap.user_id) ||
      (global.localStorage && global.localStorage.getItem("hyna_user_id")) ||
      ""
    );
    const request = await supaReq("rpc/hyna_sync_project_snapshot", {
      method: "POST",
      body: JSON.stringify({
        p_project: project,
        p_expected_version: Number(localProject._sync_version) || 0,
        p_members: isAdmin ? arraysForProject(payloads.project_members) : [],
        p_modules: arraysForProject(payloads.project_modules),
        p_assignments: isAdmin
          ? arraysForProject(payloads.module_assignments)
          : arraysForProject(payloads.module_assignments).filter(row => row.employee_id === actorId),
        p_tasks: [],
        p_milestones: isAdmin ? arraysForProject(payloads.project_milestones) : [],
        p_risks: isAdmin ? arraysForProject(payloads.project_risks) : [],
        p_audit: arraysForProject(payloads.project_audit_trail),
        p_documents: arraysForProject(payloads.project_doc_files),
        p_xp_transactions: []
      })
    });
    if (!request.ok) return request;
    if (!request.data || request.data.ok !== true || !Number.isInteger(Number(request.data.version))) {
      const error = (request.data && request.data.error) || "Project sync was rejected by the database";
      notifyError(error, { stage: "syncProjectSnapshot", projectId });
      return { ok: false, error, conflict: Boolean(request.data && request.data.conflict) };
    }

    const newVersion = Number(request.data.version);
    localProject._sync_version = newVersion;
    try {
      const latestRaw = global.localStorage && global.localStorage.getItem(DB_KEY);
      const latestDb = safeParse(latestRaw, null) || db;
      const latestProj = latestDb && Array.isArray(latestDb.projects)
        ? latestDb.projects.find(row => row.id === projectId)
        : null;
      if (latestProj) {
        latestProj._sync_version = newVersion;
        global.localStorage.setItem(DB_KEY, JSON.stringify(latestDb));
      } else {
        global.localStorage.setItem(DB_KEY, JSON.stringify(db));
      }
    } catch (err) {
      notifyError("Project saved remotely, but its revision could not be cached locally", {
        stage: "syncProjectSnapshot",
        projectId,
        exception: err
      });
    }
    return { ok: true, version: newVersion };
  }

  async function pushSingleSnapshot(db) {
    // 0. Sync project_tasks with 3-way merge + server optimistic locking BEFORE global snapshot push.
    // Never let global _sync_version discard or overwrite unsaved local task edits.
    const taskSyncRes = await reconcileAndSyncTasks(db, { pushToServer: true });
    const p = buildPayloadsFromDB(db);
    const nextSyncVersion = (p.company_settings && p.company_settings[0] && p.company_settings[0].extra && Number(p.company_settings[0].extra._sync_version)) || ((Number(db._sync_version) || 0) + 1);
    // Preserve server flags/tombstones and merge _task_roles/_task_workflow for tasks created elsewhere
    try {
      const csCur = await supaReq("company_settings?select=extra&id=eq.default", { _quietMissing: true });
      const curExtra = (csCur.ok && Array.isArray(csCur.data) && csCur.data[0] && csCur.data[0].extra) ? csCur.data[0].extra : null;
      if (curExtra && Array.isArray(p.company_settings) && p.company_settings[0] && p.company_settings[0].extra) {
        const curDeletedAtt = Array.isArray(curExtra._deleted_attendance_keys) ? curExtra._deleted_attendance_keys : [];
        if (curDeletedAtt.length) {
          p.company_settings[0].extra._deleted_attendance_keys = Array.from(new Set(curDeletedAtt.concat(p.company_settings[0].extra._deleted_attendance_keys || []))).slice(-200);
        }
        if (curExtra._task_roles && typeof curExtra._task_roles === "object") {
          p.company_settings[0].extra._task_roles = Object.assign({}, curExtra._task_roles, p.company_settings[0].extra._task_roles || {});
        }
        if (curExtra._task_workflow && typeof curExtra._task_workflow === "object") {
          p.company_settings[0].extra._task_workflow = Object.assign({}, curExtra._task_workflow, p.company_settings[0].extra._task_workflow || {});
        }
      }
    } catch (err) {
      notifyError("Pre-push settings merge failed: " + (err && err.message ? err.message : err), { stage: "pushSingleSnapshot" });
    }
    // 1. Upsert parents before children so FK constraints never reject new child rows
    // Note: project_tasks is synced via hyna_save_project_task / hyna_delete_project_task RPCs (never blind upsert).
    // Note: xp_transactions is intentionally NOT pushed from client (legacy/IDE-only).
    const authSess = (global.HynaSecurity && typeof global.HynaSecurity.getStoredAuthSession === "function")
      ? global.HynaSecurity.getStoredAuthSession()
      : null;
    const actorId = String(
      (authSess && authSess.user_id) ||
      (global.localStorage && global.localStorage.getItem("hyna_user_id")) ||
      ""
    );
    const actorEmail = String(
      (authSess && authSess.email) ||
      (global.localStorage && global.localStorage.getItem("hyna_user_email")) ||
      ""
    ).trim().toLowerCase();
    const isAdmin = isPrivilegedSession();
    const upsertOrder = [
      ["employees", isAdmin ? p.employees : []],
      ["projects", p.projects],
      ["project_members", p.project_members],
      ["project_modules", p.project_modules],
      ["module_assignments", p.module_assignments],
      ["project_milestones", p.project_milestones],
      ["project_risks", p.project_risks],
      ["project_audit_trail", p.project_audit_trail],
      ["project_doc_files", p.project_doc_files],
      ["attendance", isAdmin ? p.attendance : p.attendance.filter(row =>
        (actorId && row.employee_id === actorId) ||
        (actorEmail && String(row.employee_email || "").trim().toLowerCase() === actorEmail)
      )],
      ["leave_requests", isAdmin ? p.leave_requests : p.leave_requests.filter(row =>
        (actorId && row.employee_id === actorId) ||
        (actorEmail && String(row.employee_email || "").trim().toLowerCase() === actorEmail)
      )],
      ["broadcasts", isAdmin ? p.broadcasts : []],
      ["company_settings", isAdmin ? p.company_settings : []],
      ["ceo_profile", isAdmin ? p.ceo_profile : []]
    ];
    const ideUpsertOrder = [
      ["ide_settings", p.ide_settings],
      ["ide_connections", p.ide_connections],
      ["ide_devices", p.ide_devices],
      ["ide_working_sessions", p.ide_working_sessions],
      ["ide_heartbeats", p.ide_heartbeats],
      ["ide_activity_events", p.ide_activity_events],
      ["ide_project_task_associations", p.ide_project_task_associations],
      ["ide_working_hour_summaries", p.ide_working_hour_summaries],
      ["ide_time_corrections", p.ide_time_corrections],
      ["ide_audit_logs", p.ide_audit_logs]
    ];
    const upsertOk = {};
    for (const [table, rows] of upsertOrder) {
      const cleanRows = (rows || []).filter(r => r && r.id);
      if (!cleanRows.length) {
        upsertOk[table] = true;
        continue;
      }
      const res = await upsertRows(table, cleanRows, false);
      upsertOk[table] = res.ok;
    }
    // Only admins with a successful compensation pull may push pay rows
    // (a failed pay load must never overwrite real values with blanks).
    if (isPrivilegedSession() && compPullOk && Array.isArray(p.employee_compensation)) {
      const cleanComp = p.employee_compensation.filter(r => r && r.employee_id);
      if (cleanComp.length) {
        await upsertRows("employee_compensation", cleanComp, true, "employee_id");
      }
    }
    if (HynaSupabase.ideSchemaReady !== false) {
      for (const [table, rows] of ideUpsertOrder) {
        const cleanRows = (rows || []).filter(r => r && r.id);
        if (!cleanRows.length) {
          upsertOk[table] = true;
          continue;
        }
        const res = await upsertRows(table, cleanRows, true);
        if (res.missingTable) {
          HynaSupabase.ideSchemaReady = false;
          break;
        }
        upsertOk[table] = res.ok;
      }
    }

    // Persist new _sync_version ONLY after the entire push succeeds
    const wholePushOk = Boolean(taskSyncRes && taskSyncRes.ok) && upsertOrder.every(([t]) => Boolean(upsertOk[t]));
    if (wholePushOk) {
      db._sync_version = nextSyncVersion;
      try {
        const stored = safeParse(localStorage.getItem(DB_KEY), null);
        if (stored && typeof stored === "object") {
          stored._sync_version = nextSyncVersion;
          stored.projects = db.projects;
          localStorage.setItem(DB_KEY, JSON.stringify(stored));
        }
      } catch (e) { /* ignore storage errors */ }
    }
    return {
      ok: wholePushOk,
      conflicts: (taskSyncRes && taskSyncRes.conflicts) || [],
      syncVersion: wholePushOk ? nextSyncVersion : db._sync_version
    };
    const pushedVer = (Array.isArray(p.company_settings) && p.company_settings[0] && p.company_settings[0].extra && Number(p.company_settings[0].extra._sync_version)) || 0;
    if (pushedVer > 0 && upsertOk.company_settings) {
      db._sync_version = pushedVer;
      try {
        const rawCur = global.localStorage && global.localStorage.getItem(DB_KEY);
        if (rawCur) {
          const curDb = JSON.parse(rawCur);
          if (curDb && typeof curDb === "object" && (Number(curDb._sync_version) || 0) < pushedVer) {
            curDb._sync_version = pushedVer;
            global.localStorage.setItem(DB_KEY, JSON.stringify(curDb));
          }
        }
      } catch (e) { /* ignore storage sync update */ }
    }
  }

  let pushQueue = Promise.resolve();

  async function pushFullDBImmediate(db) {
    if (!db) return { ok: false, error: "No local database snapshot provided" };
    if (pushTimer) {
      clearTimeout(pushTimer);
      pushTimer = null;
    }
    if (isInitializing && initPromise) {
      try { await initPromise; } catch (e) { }
    }
    const currentTask = pushQueue.then(() => {
      return pushSingleSnapshot(db || safeParse(global.localStorage && global.localStorage.getItem(DB_KEY), null));
    });
    pushQueue = currentTask.then(() => undefined, () => undefined);
    return await currentTask;
  }

  async function syncProjectImmediate(projectId) {
    if (!isValidProjectId(projectId)) return { ok: false, error: "Invalid project ID" };
    if (isInitializing && initPromise) {
      try { await initPromise; } catch (e) { }
    }
    const currentTask = pushQueue.then(() => {
      const db = safeParse(global.localStorage && global.localStorage.getItem(DB_KEY), null);
      if (!db) return { ok: false, error: "Project state is unavailable in local storage" };
      return syncProjectSnapshot(db, buildPayloadsFromDB(db), projectId);
    });
    pushQueue = currentTask.then(() => undefined, () => undefined);
    return await currentTask;
  }

  function isValidProjectId(projectId) {
    return typeof projectId === "string" && /^[A-Za-z0-9][A-Za-z0-9_-]{0,127}$/.test(projectId);
  }

  async function persistProjectTaskFile(projectId, taskId, fields) {
    if (!isValidProjectId(projectId) || !taskId) return { ok: false, error: "Invalid project or task ID" };
    const db = safeParse(global.localStorage && global.localStorage.getItem(DB_KEY), null);
    const project = db && (db.projects || []).find(row => row.id === projectId);
    const task = project && (project.tasks || []).find(row => row.id === taskId ||
      row.id === String(taskId).replace(projectId + "__", ""));
    if (!task) return { ok: false, error: "Project task was not found in the current snapshot" };
    Object.assign(task, fields);
    let quotaFallback = false;
    try {
      global.localStorage.setItem(DB_KEY, JSON.stringify(db));
    } catch (err) {
      quotaFallback = true;
      try {
        const lightDb = JSON.parse(JSON.stringify(db));
        const lightProj = lightDb && (lightDb.projects || []).find(row => row.id === projectId);
        const lightTask = lightProj && (lightProj.tasks || []).find(row => row.id === taskId ||
          row.id === String(taskId).replace(projectId + "__", ""));
        if (lightTask) {
          if (fields.fileUrl) lightTask.fileUrl = "";
          if (fields.completionFileUrl) lightTask.completionFileUrl = "";
        }
        global.localStorage.setItem(DB_KEY, JSON.stringify(lightDb));
      } catch (innerErr) {
        notifyError("Project file metadata could not be cached locally; syncing directly to Supabase", { projectId, taskId, exception: innerErr });
      }
    }
    if (quotaFallback && pushTimer) {
      clearTimeout(pushTimer);
      pushTimer = null;
    }
    return await pushFullDBImmediate(db);
  }

  function dataUrlToBlob(dataUrl) {
    if (typeof dataUrl !== "string" || !/^data:/i.test(dataUrl)) return null;
    if (typeof atob !== "function" || typeof Blob !== "function") return null;
    try {
      const comma = dataUrl.indexOf(",");
      if (comma < 0) return null;
      const meta = dataUrl.slice(5, comma);
      const b64 = dataUrl.slice(comma + 1);
      const mime = (meta.split(";")[0] || "application/octet-stream").trim();
      const bin = atob(b64);
      const bytes = new Uint8Array(bin.length);
      for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
      return new Blob([bytes], { type: mime });
    } catch (e) {
      return null;
    }
  }

  async function resolveStorageUrl(rawUrl) {
    if (!rawUrl || typeof rawUrl !== "string") return "";
    const m = rawUrl.match(/^storage:\/\/([a-z0-9_-]+)\/(.+)$/i);
    if (!m) return rawUrl;
    if (typeof fetch !== "function") return "";
    try {
      const bucket = m[1];
      const objectPath = m[2];
      const signRes = await fetch(`${SUPABASE_URL}/storage/v1/object/sign/${bucket}/${objectPath}`, {
        method: "POST",
        headers: headers(),
        body: JSON.stringify({ expiresIn: 3600 })
      });
      if (!signRes.ok) return "";
      const signData = await signRes.json().catch(() => null);
      return signData && signData.signedURL ? (SUPABASE_URL + "/storage/v1" + signData.signedURL) : "";
    } catch (e) {
      return "";
    }
  }

  const HynaSupabase = {
    url: SUPABASE_URL,
    key: SUPABASE_KEY,
    lastError: null,
    ideSchemaReady: null,

    pushFullDB(db, immediate) {
      if (pushTimer) clearTimeout(pushTimer);
      if (immediate) return pushFullDBImmediate(db);
      pushTimer = setTimeout(() => {
        pushTimer = null;
        pushFullDBImmediate(db).then(result => {
          if (result && !result.ok) notifyError(result.error || "Background sync failed", { stage: "pushFullDB" });
        });
      }, 220);
      return { ok: true, queued: true };
    },

    syncProject(projectId) {
      if (pushTimer) {
        clearTimeout(pushTimer);
        pushTimer = null;
      }
      return syncProjectImmediate(projectId);
    },

    async waitForInitialization() {
      if (initPromise) {
        const result = await initPromise;
        if (!result || !result.ok) {
          return { ok: false, error: (result && result.error) || "Supabase initialization failed" };
        }
      }
      return { ok: true };
    },

    async loadProjectModules(projectId) {
      const ready = await this.waitForInitialization();
      if (!ready.ok) return ready;
      const refreshed = await this.pullFromCloud();
      if (!refreshed || !refreshed.ok) return refreshed || { ok: false, error: "Module refresh failed" };
      const db = safeParse(global.localStorage && global.localStorage.getItem(DB_KEY), null) || {};
      const projects = Array.isArray(db.projects) ? db.projects : [];
      const modules = projects
        .filter(project => !projectId || project.id === projectId)
        .flatMap(project => (Array.isArray(project.tasks) ? project.tasks : []).map(task =>
          Object.assign({ project_id: project.id }, task)
        ));
      return { ok: true, modules, db };
    },

    async createProjectModule(projectId, module) {
      const ready = await this.waitForInitialization();
      if (!ready.ok) return ready;
      if (!isValidProjectId(projectId) || !module || !isValidProjectId(module.id)) {
        return { ok: false, error: "Invalid project or module ID" };
      }
      const dbId = projectId + "__" + module.id;
      const result = await supaReq("rpc/hyna_create_project_module", {
        method: "POST",
        body: JSON.stringify({
          p_module: {
            id: dbId,
            project_id: projectId,
            title: module.title,
            description: module.description || "",
            type: module.type || "Task",
            priority: module.priority || "Medium",
            status: module.status || "To Do",
            assignee: module.assignee || "Unassigned",
            assignee_id: module.assignee_id || null
          }
        })
      });
      if (!result.ok) return result;
      if (!result.data || result.data.ok !== true) {
        return { ok: false, error: (result.data && result.data.error) || "Module insertion was rejected" };
      }
      const verified = await supaReq("project_tasks?id=eq." + encodeURIComponent(dbId) +
        "&project_id=eq." + encodeURIComponent(projectId) +
        "&select=id,project_id,summary,description,type,priority,assignee,assignee_id,status,created_by,created_at,updated_at,version&limit=1");
      if (!verified.ok) return verified;
      const row = Array.isArray(verified.data) ? verified.data[0] : null;
      if (!row || row.id !== dbId) {
        return { ok: false, error: "Supabase did not return the newly created module for verification" };
      }
      return { ok: true, module: row, dbId, idempotent: Boolean(result.data.idempotent) };
    },

    async linkProjectModuleAttachment(attachment) {
      if (!attachment || !isValidProjectId(attachment.project_id) ||
        !isValidProjectId(attachment.module_id) || !isValidProjectId(attachment.id)) {
        return { ok: false, error: "Invalid project attachment identifiers" };
      }
      const result = await supaReq("rpc/hyna_link_project_module_attachment", {
        method: "POST",
        body: JSON.stringify({ p_attachment: attachment })
      });
      if (!result.ok) return result;
      if (!result.data || result.data.ok !== true) {
        return { ok: false, error: (result.data && result.data.error) || "Attachment metadata linking was rejected" };
      }
      const verified = await supaReq("project_doc_files?id=eq." + encodeURIComponent(attachment.id) +
        "&project_id=eq." + encodeURIComponent(attachment.project_id) +
        "&select=id,module_id,bucket_name,storage_path,original_name,file_type,file_size,uploaded_at&limit=1");
      if (!verified.ok) return verified;
      const row = Array.isArray(verified.data) ? verified.data[0] : null;
      if (!row || row.module_id !== attachment.module_id ||
        row.bucket_name !== attachment.bucket_name || row.storage_path !== attachment.storage_path) {
        return { ok: false, error: "Supabase did not return the linked attachment for verification" };
      }
      return { ok: true, attachment: row };
    },

    async createModuleWithAttachments(projectId, module, files) {
      const created = await this.createProjectModule(projectId, module);
      if (!created.ok) return created;
      const list = Array.isArray(files) ? files : [];
      let linkedCount = 0;
      for (const item of list) {
        if (!item || !item.file || !item.attachmentId) {
          return {
            ok: false,
            moduleCreated: true,
            moduleId: module.id,
            linkedCount,
            error: "A staged module attachment is missing its file or unique attachment ID"
          };
        }
        const safeName = String(item.file.name || "attachment").replace(/[^a-zA-Z0-9._-]/g, "_");
        const bucket = "hyna-attachments";
        const storagePath = `projects/${projectId}/modules/${created.dbId}/${item.attachmentId}-${safeName}`;
        const upload = await this.uploadAttachmentToStorage(bucket, storagePath, item.file);
        if (!upload.ok || !upload.path) {
          return {
            ok: false,
            moduleCreated: true,
            moduleId: module.id,
            linkedCount,
            error: "Storage upload failed for " + String(item.file.name || "attachment") + ": " +
              (upload.error || "unknown storage error")
          };
        }
        const attachment = {
          id: item.attachmentId,
          project_id: projectId,
          module_id: created.dbId,
          bucket_name: bucket,
          storage_path: upload.path,
          original_name: String(item.file.name || "attachment"),
          file_type: String(item.file.type || "application/octet-stream"),
          file_size: Number(item.file.size) || 0,
          size_label: item.sizeLabel || "",
          url: "storage://" + bucket + "/" + upload.path
        };
        const linked = await this.linkProjectModuleAttachment(attachment);
        if (!linked.ok) {
          const cleanup = await this.removeAttachmentFromStorage(bucket, upload.path);
          const cleanupMessage = cleanup.ok ? "" : " Storage cleanup also failed: " + (cleanup.error || "unknown error");
          return {
            ok: false,
            moduleCreated: true,
            moduleId: module.id,
            linkedCount,
            error: "Attachment metadata could not be linked for " + attachment.original_name +
              ": " + (linked.error || "database error") + cleanupMessage
          };
        }
        linkedCount += 1;
      }
      const refreshed = await this.loadProjectModules(projectId);
      if (!refreshed.ok) {
        return {
          ok: false,
          moduleCreated: true,
          moduleId: module.id,
          linkedCount,
          error: "Module was saved, but the dashboard could not reload it: " + (refreshed.error || "database error")
        };
      }
      const savedModule = refreshed.modules.find(row => row.id === module.id);
      if (!savedModule) {
        return {
          ok: false,
          moduleCreated: true,
          moduleId: module.id,
          linkedCount,
          error: "Module was saved, but Supabase did not return it after reloading"
        };
      }
      if ((savedModule.attachments || []).length < list.length) {
        return {
          ok: false,
          moduleCreated: true,
          moduleId: module.id,
          linkedCount,
          error: "The module reloaded, but not all linked attachments were returned"
        };
      }
      return { ok: true, module: savedModule, moduleId: module.id, linkedCount, dbId: created.dbId };
    },

    async verifyProject(projectId) {
      if (!isValidProjectId(projectId)) return { ok: false, error: "Invalid project ID" };
      const result = await supaReq("projects?id=eq." + encodeURIComponent(projectId) +
        "&deleted_at=is.null&select=id,version&limit=1");
      if (!result.ok) return result;
      const row = Array.isArray(result.data) ? result.data[0] : null;
      if (!row) return { ok: false, error: "Database did not return the newly saved project" };
      return { ok: true, project: row };
    },

    async softDeleteProject(projectId) {
      if (!isValidProjectId(projectId)) return { ok: false, error: "Invalid project ID" };
      const result = await supaReq("rpc/hyna_soft_delete_project", {
        method: "POST",
        body: JSON.stringify({ p_project_id: projectId })
      });
      if (!result.ok) return result;
      if (!result.data || result.data.ok !== true) {
        const error = (result.data && result.data.error) || "Project archive was rejected by the database";
        notifyError(error, { stage: "softDeleteProject", projectId });
        return { ok: false, error };
      }
      return { ok: true };
    },

    async restoreProject(projectId) {
      if (!isValidProjectId(projectId)) return { ok: false, error: "Invalid project ID" };
      const result = await supaReq("rpc/hyna_restore_project", {
        method: "POST",
        body: JSON.stringify({ p_project_id: projectId })
      });
      if (!result.ok) return result;
      if (!result.data || result.data.ok !== true) {
        const error = (result.data && result.data.error) || "Project restore was rejected by the database";
        notifyError(error, { stage: "restoreProject", projectId });
        return { ok: false, error };
      }
      return { ok: true };
    },

    async softDeleteProjectTasks(projectId, taskIds) {
      if (!isValidProjectId(projectId) || !Array.isArray(taskIds) || taskIds.length === 0 ||
        taskIds.some(id => !isValidProjectId(id))) {
        return { ok: false, error: "Invalid project or task IDs" };
      }
      const taskPrefix = projectId + "__";
      const fullTaskIds = Array.from(new Set(taskIds.map(id =>
        id.startsWith(taskPrefix) ? id : taskPrefix + id
      )));
      if (fullTaskIds.some(id => !isValidProjectId(id))) {
        return { ok: false, error: "Invalid project task ID" };
      }
      const result = await supaReq("rpc/hyna_soft_delete_project_tasks", {
        method: "POST",
        body: JSON.stringify({ p_project_id: projectId, p_task_ids: fullTaskIds })
      });
      if (!result.ok) return result;
      if (!result.data || result.data.ok !== true) {
        const error = (result.data && result.data.error) || "Project tasks could not be archived";
        notifyError(error, { stage: "softDeleteProjectTasks", projectId, taskIds });
        return { ok: false, error };
      }
      const db = safeParse(global.localStorage && global.localStorage.getItem(DB_KEY), null);
      const project = db && (db.projects || []).find(row => row.id === projectId);
      if (project) {
        const deletedIds = new Set(fullTaskIds);
        project.tasks = (project.tasks || []).filter(task => {
          const taskId = String(task.id || "");
          return !deletedIds.has(taskId.startsWith(taskPrefix) ? taskId : taskPrefix + taskId);
        });
        const completedCount = project.tasks.filter(task => task.status === "Completed").length;
        project.completed_tasks = completedCount;
        project.total_tasks = project.tasks.length;
        project.progress = project.tasks.length
          ? Math.round((completedCount / project.tasks.length) * 100)
          : 0;
        if (Number.isInteger(Number(result.data.version))) {
          project._sync_version = Number(result.data.version);
        }
        try {
          global.localStorage.setItem(DB_KEY, JSON.stringify(db));
        } catch (err) {
          notifyError("Project tasks were archived remotely, but the local view could not be updated", {
            stage: "softDeleteProjectTasks",
            projectId,
            exception: err
          });
        }
      }
      return {
        ok: true,
        deleted_count: Number(result.data.deleted_count) || 0,
        version: Number(result.data.version) || 0
      };
    },

    async linkProjectModuleAttachment(attachment) {
      if (!attachment || !isValidProjectId(attachment.project_id) ||
        !isValidProjectId(attachment.module_id) || !isValidProjectId(attachment.id)) {
        return { ok: false, error: "Invalid project attachment identifiers" };
      }
      const result = await supaReq("rpc/hyna_link_project_module_attachment", {
        method: "POST",
        body: JSON.stringify({ p_attachment: attachment })
      });
      if (!result.ok) return result;
      if (!result.data || result.data.ok !== true) {
        return { ok: false, error: (result.data && result.data.error) || "Attachment metadata linking was rejected" };
      }
      const verified = await supaReq("project_doc_files?id=eq." + encodeURIComponent(attachment.id) +
        "&project_id=eq." + encodeURIComponent(attachment.project_id) +
        "&select=id,module_id,bucket_name,storage_path,original_name,file_type,file_size,uploaded_at&limit=1");
      if (!verified.ok) return verified;
      const row = Array.isArray(verified.data) ? verified.data[0] : null;
      if (!row || row.module_id !== attachment.module_id ||
        row.bucket_name !== attachment.bucket_name || row.storage_path !== attachment.storage_path) {
        return { ok: false, error: "Supabase did not return the linked attachment for verification" };
      }
      return { ok: true, attachment: row };
    },

    async createModuleWithAttachments(projectId, module, files) {
      const created = await this.createProjectModule(projectId, module);
      if (!created.ok) return created;
      const list = Array.isArray(files) ? files : [];
      let linkedCount = 0;
      for (const item of list) {
        if (!item || !item.file || !item.attachmentId) {
          return {
            ok: false,
            moduleCreated: true,
            moduleId: module.id,
            linkedCount,
            error: "A staged module attachment is missing its file or unique attachment ID"
          };
        }
        const safeName = String(item.file.name || "attachment").replace(/[^a-zA-Z0-9._-]/g, "_");
        const bucket = "hyna-attachments";
        const storagePath = `projects/${projectId}/modules/${created.dbId}/${item.attachmentId}-${safeName}`;
        const upload = await this.uploadAttachmentToStorage(bucket, storagePath, item.file);
        if (!upload.ok || !upload.path) {
          return {
            ok: false,
            moduleCreated: true,
            moduleId: module.id,
            linkedCount,
            error: "Storage upload failed for " + String(item.file.name || "attachment") + ": " +
              (upload.error || "unknown storage error")
          };
        }
        const attachment = {
          id: item.attachmentId,
          project_id: projectId,
          module_id: created.dbId,
          bucket_name: bucket,
          storage_path: upload.path,
          original_name: String(item.file.name || "attachment"),
          file_type: String(item.file.type || "application/octet-stream"),
          file_size: Number(item.file.size) || 0,
          size_label: item.sizeLabel || "",
          url: "storage://" + bucket + "/" + upload.path
        };
        const linked = await this.linkProjectModuleAttachment(attachment);
        if (!linked.ok) {
          const cleanup = await this.removeAttachmentFromStorage(bucket, upload.path);
          const cleanupMessage = cleanup.ok ? "" : " Storage cleanup also failed: " + (cleanup.error || "unknown error");
          return {
            ok: false,
            moduleCreated: true,
            moduleId: module.id,
            linkedCount,
            error: "Attachment metadata could not be linked for " + attachment.original_name +
              ": " + (linked.error || "database error") + cleanupMessage
          };
        }
        linkedCount += 1;
      }
      const refreshed = await this.loadProjectModules(projectId);
      if (!refreshed.ok) {
        return {
          ok: false,
          moduleCreated: true,
          moduleId: module.id,
          linkedCount,
          error: "Module was saved, but the dashboard could not reload it: " + (refreshed.error || "database error")
        };
      }
      const savedModule = refreshed.modules.find(row => row.id === module.id);
      if (!savedModule) {
        return {
          ok: false,
          moduleCreated: true,
          moduleId: module.id,
          linkedCount,
          error: "Module was saved, but Supabase did not return it after reloading"
        };
      }
      if ((savedModule.attachments || []).length < list.length) {
        return {
          ok: false,
          moduleCreated: true,
          moduleId: module.id,
          linkedCount,
          error: "The module reloaded, but not all linked attachments were returned"
        };
      }
      return { ok: true, module: savedModule, moduleId: module.id, linkedCount, dbId: created.dbId };
    },

    async verifyProject(projectId) {
      if (!isValidProjectId(projectId)) return { ok: false, error: "Invalid project ID" };
      const result = await supaReq("projects?id=eq." + encodeURIComponent(projectId) +
        "&deleted_at=is.null&select=id,version&limit=1");
      if (!result.ok) return result;
      const row = Array.isArray(result.data) ? result.data[0] : null;
      if (!row) return { ok: false, error: "Database did not return the newly saved project" };
      return { ok: true, project: row };
    },

    async softDeleteProject(projectId) {
      if (!isValidProjectId(projectId)) return { ok: false, error: "Invalid project ID" };
      const result = await supaReq("rpc/hyna_soft_delete_project", {
        method: "POST",
        body: JSON.stringify({ p_project_id: projectId })
      });
      if (!result.ok) return result;
      if (!result.data || result.data.ok !== true) {
        const error = (result.data && result.data.error) || "Project archive was rejected by the database";
        notifyError(error, { stage: "softDeleteProject", projectId });
        return { ok: false, error };
      }
      return { ok: true };
    },

    async restoreProject(projectId) {
      if (!isValidProjectId(projectId)) return { ok: false, error: "Invalid project ID" };
      const result = await supaReq("rpc/hyna_restore_project", {
        method: "POST",
        body: JSON.stringify({ p_project_id: projectId })
      });
      if (!result.ok) return result;
      if (!result.data || result.data.ok !== true) {
        const error = (result.data && result.data.error) || "Project restore was rejected by the database";
        notifyError(error, { stage: "restoreProject", projectId });
        return { ok: false, error };
      }
      return { ok: true };
    },

    async softDeleteProjectTasks(projectId, taskIds) {
      if (!isValidProjectId(projectId) || !Array.isArray(taskIds) || taskIds.length === 0 ||
        taskIds.some(id => !isValidProjectId(id))) {
        return { ok: false, error: "Invalid project or task IDs" };
      }
      const taskPrefix = projectId + "__";
      const fullTaskIds = Array.from(new Set(taskIds.map(id =>
        id.startsWith(taskPrefix) ? id : taskPrefix + id
      )));
      if (fullTaskIds.some(id => !isValidProjectId(id))) {
        return { ok: false, error: "Invalid project task ID" };
      }
      const result = await supaReq("rpc/hyna_soft_delete_project_tasks", {
        method: "POST",
        body: JSON.stringify({ p_project_id: projectId, p_task_ids: fullTaskIds })
      });
      if (!result.ok) return result;
      if (!result.data || result.data.ok !== true) {
        const error = (result.data && result.data.error) || "Project tasks could not be archived";
        notifyError(error, { stage: "softDeleteProjectTasks", projectId, taskIds });
        return { ok: false, error };
      }
      const db = safeParse(global.localStorage && global.localStorage.getItem(DB_KEY), null);
      const project = db && (db.projects || []).find(row => row.id === projectId);
      if (project) {
        const deletedIds = new Set(fullTaskIds);
        project.tasks = (project.tasks || []).filter(task => {
          const taskId = String(task.id || "");
          return !deletedIds.has(taskId.startsWith(taskPrefix) ? taskId : taskPrefix + taskId);
        });
        const completedCount = project.tasks.filter(task => task.status === "Completed").length;
        project.completed_tasks = completedCount;
        project.total_tasks = project.tasks.length;
        project.progress = project.tasks.length
          ? Math.round((completedCount / project.tasks.length) * 100)
          : 0;
        if (Number.isInteger(Number(result.data.version))) {
          project._sync_version = Number(result.data.version);
        }
        try {
          global.localStorage.setItem(DB_KEY, JSON.stringify(db));
        } catch (err) {
          notifyError("Project tasks were archived remotely, but the local view could not be updated", {
            stage: "softDeleteProjectTasks",
            projectId,
            exception: err
          });
        }
      }
      return {
        ok: true,
        deleted_count: Number(result.data.deleted_count) || 0,
        version: Number(result.data.version) || 0
      };
    },

    async syncFiles(filesArray) {
      const list = Array.isArray(filesArray) ? filesArray : [];
      const rows = list.map((f, idx) => ({
        id: f.id || ("file_" + idx),
        name: f.name || "Document",
        folder: f.category || f.folder || "Designs",
        project_name: f.projectName || f.project_name || "General Workspace",
        url: f.url && f.url.length <= 450000 ? f.url : "",
        size_label: f.sizeLabel || f.size_label || "Uploaded File",
        uploaded_by: f.uploaded_by || "Admin"
      }));
      return await syncTable("workspace_files", rows);
    },

    async syncMeetings(meetingsArray) {
      const list = Array.isArray(meetingsArray) ? meetingsArray : [];
      const rows = list.map((mt, idx) => ({
        id: mt.id || ("mt_" + idx + "_" + String(mt.title || "m").replace(/\W+/g, "")),
        title: mt.title || "Meeting",
        mode: mt.mode || "video",
        meeting_date: toIsoDate(mt.date),
        category: mt.category || mt.badge || "Team Meeting",
        start_time: mt.startTime || "10:00 AM",
        end_time: mt.endTime || "11:00 AM",
        when_label: mt.when || "",
        participant_ids: Array.isArray(mt.participantIds) ? mt.participantIds : [],
        participants_count: Number(mt.participants) || 1,
        host: mt.host || "Admin",
        status: mt.status || "Upcoming"
      }));
      return await syncTable("meetings", rows);
    },

    async syncMessages(msgsArray) {
      const list = Array.isArray(msgsArray) ? msgsArray : [];
      const rows = list.map((m, idx) => ({
        id: m.id || ("msg_" + idx + "_" + String(m.text || "").slice(0, 10).replace(/\W+/g, "")),
        channel: m.channel || "globe",
        sender_name: m.sender || m.from || "Admin",
        body: m.text || "",
        attachment_name: m.attachment || ""
      }));
      return await syncTable("messages", rows);
    },

    async pullFromCloud() {
      const empCols = "id,initials,name,email,designation,department,role,role_badge,capacity,availability,joined,badge,avatar_bg,avatar_color";
      const isAdminSession = isPrivilegedSession();
      const tables = [
        "employees?select=" + empCols,
        "projects?select=id,key,name,description,icon,start_date,deadline,amount,status,project_type,assignment_type,client_name,health,priority,lead_id,lead_name,allocated_count,progress,total_modules,completed_modules,docs,completed_at,created_by,created_at,updated_at,version,deleted_at,deleted_by&deleted_at=is.null&order=created_at.desc",
        "project_members?select=id,project_id,employee_id,role,weekly_capacity,assigned_by,assigned_at",
        "project_modules?select=id,project_id,title,description,xp_reward,deadline,sort_order&order=sort_order.asc",
        "module_assignments?select=id,project_id,module_id,employee_id,is_completed,completed_at,completed_by,assigned_at",
        "project_tasks?select=id,project_id,summary,description,type,priority,assignee,assignee_id,status,created_by,created_at,updated_at,version&deleted_at=is.null",
        "project_milestones?select=id,project_id,title,due_date,status,created_by",
        "project_risks?select=id,project_id,title,impact,likelihood,status",
        "project_audit_trail?select=id,project_id,actor_name,action,logged_at&order=logged_at.desc",
        "project_doc_files?select=id,project_id,name,kind,url,added_by,size_label,module_id,bucket_name,storage_path,original_name,file_type,file_size,uploaded_at,created_at&order=created_at.desc",
        "workspace_files?select=id,name,folder,project_name,url,size_label,uploaded_by,created_at&order=created_at.desc",
        "meetings?select=id,title,mode,meeting_date,category,start_time,end_time,when_label,participant_ids,participants_count,host,status,created_at&order=created_at.desc",
        "messages?select=id,channel,sender_name,body,attachment_name,created_at&order=created_at.asc",
        "attendance?select=id,employee_id,employee_name,employee_email,att_date,check_in_time,status,is_late,shift_expected,recorded_at&order=att_date.desc",
        "leave_requests?select=id,employee_id,employee_name,employee_email,leave_type,start_date,end_date,days,reason,status,submitted_at,decided_at,decided_by&order=submitted_at.desc",
        "xp_transactions?select=id,employee_id,project_id,module_id,amount,reason",
        "broadcasts?select=id,title,message,author,created_at&order=created_at.desc",
        "company_settings?select=id,company_name,tagline,shift_policy,extra",
        "ceo_profile?select=id,profile"
      ];

      const ideTables = [];

      const compPromise = isAdminSession
        ? supaReq("employee_compensation?select=employee_id,ctc,monthly_salary,is_paid", { _quietMissing: true })
        : Promise.resolve({ ok: false, data: [] });
      const xpQueriesPromise = Promise.all([
        supaReq("employee_xp?select=employee_id,lifetime_xp,monthly_xp,level", { _quietMissing: true }),
        supaReq("levels?select=level,xp_required,rank&order=level.asc", { _quietMissing: true }),
        supaReq("xp_rules?select=code,category,label,points,requires_approval,active", { _quietMissing: true }),
        supaReq("xp_history?select=id,employee_id,rule_label,category,points,source_type,source_id,note,reason,approved_by,created_at&order=created_at.desc&limit=200", { _quietMissing: true }),
        supaReq("xp_leaderboard?select=employee_id,name,initials,designation,department,avatar_bg,avatar_color,lifetime_xp,monthly_xp,level,rank", { _quietMissing: true })
      ]);
      const [results, ideResults] = await Promise.all([
        Promise.all(tables.map(t => supaReq(t))),
        Promise.resolve([])
      ]);
      const [compRes, xpResArr] = await Promise.all([compPromise, xpQueriesPromise]);
      compPullOk = Boolean(isAdminSession && compRes && compRes.ok);
      HynaSupabase.ideSchemaReady = false;

      const failed = [];
      results.forEach((r, idx) => {
        if (!r.ok) failed.push({ table: tables[idx].split("?")[0], status: r.status, error: r.error });
      });
      if (failed.length) {
        const authFailed = failed.filter(f => f.status === 401 || f.status === 403);
        if (authFailed.length && typeof console !== "undefined" && console.error) {
          console.error("[HynaSupabase pullFromCloud] Supabase returned 401/403 (Unauthorized/Forbidden) for tables:", authFailed.map(f => `${f.table} (${f.status})`).join(", "));
        }
        console.error("[HynaSupabase pullFromCloud] Failed table queries:", failed);
      }
      if (!results[0].ok && !results[1].ok && failed.length === tables.length) {
        return { ok: false, error: failed[0].error };
      }
      if (!results[5].ok) {
        return {
          ok: false,
          error: "Module/task records could not be loaded from Supabase: " + (results[5].error || "database query failed"),
          status: results[5].status
        };
      }

      const [
        empR, projR, memR, modR, maR, taskR, msR, rkR, atR, pdocR,
        wfileR, meetR, msgR, attR, lvR, xpR, bcR, csR, ceoR
      ] = results.map(r => (r.ok && Array.isArray(r.data)) ? r.data : []);
      if (compPullOk && Array.isArray(compRes.data)) {
        const compById = {};
        compRes.data.forEach(c => { if (c && c.employee_id) compById[String(c.employee_id)] = c; });
        empR.forEach(e => {
          const c = compById[String(e.id)];
          if (c) {
            e.ctc = c.ctc;
            e.monthly_salary = c.monthly_salary;
            e.is_paid = c.is_paid;
          }
        });
      }
      // Record tracked IDs from Supabase
      const rawSets = [
        ["employees", empR], ["projects", projR], ["project_members", memR],
        ["project_modules", modR], ["module_assignments", maR], ["project_tasks", taskR],
        ["project_milestones", msR], ["project_risks", rkR], ["project_audit_trail", atR],
        ["project_doc_files", pdocR], ["workspace_files", wfileR], ["meetings", meetR],
        ["messages", msgR], ["attendance", attR], ["leave_requests", lvR],
        ["xp_transactions", xpR], ["broadcasts", bcR]
      ];
      rawSets.forEach(([name, arr]) => {
        trackedIds[name] = new Set((arr || []).map(x => String(x.id)));
      });

      const localDb = safeParse(localStorage.getItem(DB_KEY), null);
      if (!isAdminSession && localDb && Array.isArray(localDb.employees)) {
        let scrubbed = false;
        localDb.employees = localDb.employees.map(emp => {
          if (!emp || typeof emp !== "object") return emp;
          if (emp.ctc !== 0 || emp.monthly !== "₹0" || emp.isPaid !== false || emp.monthly_salary !== undefined || emp.is_paid !== undefined) {
            scrubbed = true;
            const clean = Object.assign({}, emp, { ctc: 0, monthly: "₹0", isPaid: false });
            delete clean.monthly_salary;
            delete clean.is_paid;
            return clean;
          }
          return emp;
        });
        if (scrubbed) {
          try { localStorage.setItem(DB_KEY, JSON.stringify(localDb)); } catch (e) { }
        }
      }
      const cloudHasAny = rawSets.some(([, arr]) => arr.length > 0) || csR.length > 0 || ceoR.length > 0;
      if (!cloudHasAny && typeof console !== "undefined" && console.error) {
        console.error("[HynaSupabase pullFromCloud] Supabase pull returned an empty result (0 rows across all tables). Verify database records or RLS SELECT policies for this session.");
      }
      if (!cloudHasAny) {
        if (failed.length) return { ok: false, error: "Cloud data could not be verified; local data was not pushed" };
        const emptyCloudDb = Object.assign({}, localDb || {}, {
          projects: [],
          project_members: [],
          project_modules: [],
          module_assignments: [],
          xp_transactions: []
        });
        localStorage.setItem(DB_KEY, JSON.stringify(emptyCloudDb));
        if (typeof hydrateHandler === "function") hydrateHandler();
        return { ok: true, direction: "cloud_authoritative_empty", db: emptyCloudDb };
      }

      if (cloudHasAny) {
        const cs = csR[0];
        const ceo = ceoR[0];
        const base = localDb || {};
        const rawCsExtra = (cs && cs.extra && typeof cs.extra === "object") ? Object.assign({}, cs.extra) : null;
        const cloudEmpProfiles = (rawCsExtra && rawCsExtra._employee_profiles && typeof rawCsExtra._employee_profiles === "object") ? rawCsExtra._employee_profiles : null;
        const cloudEmpAuth = (rawCsExtra && rawCsExtra._employee_auth && typeof rawCsExtra._employee_auth === "object") ? rawCsExtra._employee_auth : {};
        const cloudTaskRoles = (rawCsExtra && rawCsExtra._task_roles && typeof rawCsExtra._task_roles === "object") ? rawCsExtra._task_roles : {};
        const cloudTaskWorkflow = (rawCsExtra && rawCsExtra._task_workflow && typeof rawCsExtra._task_workflow === "object") ? rawCsExtra._task_workflow : {};
        const cloudDeletedAttKeys = (rawCsExtra && Array.isArray(rawCsExtra._deleted_attendance_keys)) ? rawCsExtra._deleted_attendance_keys : [];
        const cloudSyncVersion = (rawCsExtra && Number(rawCsExtra._sync_version)) ? Number(rawCsExtra._sync_version) : 0;
        if (rawCsExtra) {
          delete rawCsExtra._employee_profiles;
          delete rawCsExtra._employee_auth;
          delete rawCsExtra._task_roles;
          delete rawCsExtra._task_workflow;
          delete rawCsExtra._deleted_attendance_keys;
          delete rawCsExtra._sync_version;
        }
        const localEmpByEmail = {};
        (base.employees || []).forEach(le => {
          if (le && le.email) localEmpByEmail[String(le.email).trim().toLowerCase()] = le;
        });
        const mappedEmps = empR.map(e => {
          const em = String(e.email || "").trim().toLowerCase();
          const authRec = cloudEmpAuth[em] || {};
          const prevRec = localEmpByEmail[em] || {};
          return Object.assign({
            id: e.id,
            initials: e.initials || "HS",
            name: e.name,
            email: e.email,
            designation: e.designation || "Staff",
            department: e.department || "Engineering",
            role: e.role || "employee",
            roleBadge: e.role_badge || "Staff",
            capacity: e.capacity || "40 hrs/wk",
            availability: e.availability || "100%",
            joined: e.joined || "",
            badge: e.badge || "NEW",
            ctc: (isAdminSession && !compPullOk && prevRec.ctc !== undefined)
              ? prevRec.ctc
              : (Number(String(e.ctc == null ? "" : e.ctc).replace(/[^\d.-]/g, "")) || 0),
            monthly: (isAdminSession && !compPullOk && prevRec.monthly !== undefined)
              ? prevRec.monthly
              : (e.monthly_salary || "₹0"),
            isPaid: (isAdminSession && !compPullOk && prevRec.isPaid !== undefined)
              ? Boolean(prevRec.isPaid)
              : Boolean(e.is_paid),
            avatarBg: e.avatar_bg || "#e0e7ff",
            avatarColor: e.avatar_color || "#4f46e5"
          },
            prevRec.personalEmail || authRec.personalEmail ? { personalEmail: authRec.personalEmail || prevRec.personalEmail || "" } : {},
            {
              has_temporary_password: Boolean(authRec.has_temporary_password),
              must_change_password: Boolean(authRec.must_change_password),
              password_updated_at: authRec.password_updated_at || prevRec.password_updated_at || null
            });
        });

        const mappedProjs = projR.map(p => ({
          id: p.id,
          key: p.key || "PROJ",
          name: p.name,
          description: p.description || "",
          icon: p.icon || "🚀",
          iconBg: "#eff6ff",
          iconColor: "#2563eb",
          start: p.start_date || "",
          deadline: p.deadline || "",
          amount: p.amount || "₹0",
          status: p.status || "Planning",
          project_type: p.project_type || "Application",
          assignment_type: p.assignment_type || "Teams",
          client_name: p.client_name || "",
          health: p.health || "ON TRACK",
          priority: p.priority || "Medium",
          priorityColor: p.priority === "High" ? "#ef4444" : (p.priority === "Medium" ? "#f59e0b" : "#3b82f6"),
          lead_id: p.lead_id || null,
          lead_name: p.lead_name || "Unassigned",
          allocated_count: Number(p.allocated_count) || 0,
          progress: Number(p.progress) || 0,
          total_modules: Number(p.total_modules) || 0,
          completed_modules: Number(p.completed_modules) || 0,
          docs: p.docs || "",
          completed_at: p.completed_at || null,
          created_by: p.created_by || "",
          created_at: p.created_at || "",
          updated_at: p.updated_at || null,
          _sync_version: Number(p.version) || 0,
          tasks: taskR.filter(t => t.project_id === p.id).map(t => {
            const cleanTid = String(t.id).startsWith(p.id + "__") ? String(t.id).slice(p.id.length + 2) : t.id;
            const fullTid = String(t.id).startsWith(p.id + "__") ? String(t.id) : (p.id + "__" + t.id);
            const modFile = pdocR.find(df => df.project_id === p.id && (df.id === "modfile__" + fullTid || (df.kind === "module_pdf" && df.id === "modfile__" + cleanTid)));
            const compFile = pdocR.find(df => df.project_id === p.id && (df.id === "compfile__" + fullTid || (df.kind === "completion_pdf" && df.id === "compfile__" + cleanTid)));
            const roleMeta = cloudTaskRoles[fullTid] || cloudTaskRoles[cleanTid] || null;
            const wfMeta = cloudTaskWorkflow[fullTid] || cloudTaskWorkflow[cleanTid] || null;
            const out = {
              id: cleanTid,
              summary: t.summary,
              description: t.description || "",
              type: t.type || "Task",
              priority: t.priority || "Medium",
              assignee: t.assignee || "Unassigned",
              assignee_id: t.assignee_id || null,
              status: t.status || "To Do",
              created_by: t.created_by || "",
              created_at: t.created_at || null,
              updated_at: t.updated_at || null,
              _version: Number(t.version) || 1,
              reviewer: (roleMeta && roleMeta.reviewer) || "",
              tester: (roleMeta && roleMeta.tester) || ""
            };
            if (wfMeta) {
              if (wfMeta.description) out.description = wfMeta.description;
              if (wfMeta.workflowStatus) out.workflowStatus = wfMeta.workflowStatus;
              if (wfMeta.submittedBy) out.submittedBy = wfMeta.submittedBy;
              if (wfMeta.submittedAt) out.submittedAt = wfMeta.submittedAt;
              if (wfMeta.submissionDescription) out.submissionDescription = wfMeta.submissionDescription;
              if (wfMeta.submissionLink) out.submissionLink = wfMeta.submissionLink;
              if (wfMeta.submissionFileName) out.submissionFileName = wfMeta.submissionFileName;
              if (wfMeta.submissionFileSize) out.submissionFileSize = wfMeta.submissionFileSize;
              if (wfMeta.submissionFileUrl) out.submissionFileUrl = wfMeta.submissionFileUrl;
              if (wfMeta.testSubmittedBy) out.testSubmittedBy = wfMeta.testSubmittedBy;
              if (wfMeta.testSubmittedAt) out.testSubmittedAt = wfMeta.testSubmittedAt;
              if (wfMeta.testSubmissionDescription) out.testSubmissionDescription = wfMeta.testSubmissionDescription;
              if (wfMeta.testSubmissionLink) out.testSubmissionLink = wfMeta.testSubmissionLink;
              if (wfMeta.testSubmissionFileName) out.testSubmissionFileName = wfMeta.testSubmissionFileName;
              if (wfMeta.testSubmissionFileSize) out.testSubmissionFileSize = wfMeta.testSubmissionFileSize;
              if (wfMeta.testSubmissionFileUrl) out.testSubmissionFileUrl = wfMeta.testSubmissionFileUrl;
              if (wfMeta.rejectionReason) out.rejectionReason = wfMeta.rejectionReason;
              if (Array.isArray(wfMeta.reviewHistory)) out.reviewHistory = wfMeta.reviewHistory;
              if (Array.isArray(wfMeta.testingHistory)) out.testingHistory = wfMeta.testingHistory;
              if (Array.isArray(wfMeta.activityHistory)) out.activityHistory = wfMeta.activityHistory;
            }
            const taskAttachments = pdocR
              .filter(df => df.project_id === p.id && df.kind === "module_pdf" &&
                ((df.module_id && df.module_id === t.id) ||
                  df.id === "modfile__" + fullTid ||
                  String(df.id || "").startsWith("modfile__" + fullTid + "__")))
              .map(df => ({
                id: df.id,
                module_id: df.module_id || t.id,
                bucket_name: df.bucket_name || "",
                storage_path: df.storage_path || "",
                original_name: df.original_name || df.name || "",
                name: df.name || df.original_name || "",
                file_type: df.file_type || "",
                file_size: Number(df.file_size) || 0,
                size_label: df.size_label || "",
                uploaded_by: df.added_by || "",
                uploaded_at: df.uploaded_at || df.created_at || null,
                url: df.url || ""
              }));
            if (taskAttachments.length) {
              out.attachments = taskAttachments;
              out.fileName = taskAttachments[0].original_name;
              out.fileSize = taskAttachments[0].size_label;
              out.fileUrl = taskAttachments[0].url;
              out.fileAddedBy = taskAttachments[0].uploaded_by;
              out.uploadedModule = true;
            } else if (modFile) {
              out.fileName = modFile.name || "";
              out.fileSize = modFile.size_label || "";
              out.fileUrl = modFile.url || "";
              out.uploadedModule = true;
              if (typeof window !== "undefined" && modFile.url && !/^storage:\/\//i.test(modFile.url)) {
                window._hynaModuleFileUrls = window._hynaModuleFileUrls || {};
                window._hynaModuleFileUrls[p.id + "__" + cleanTid] = modFile.url;
              }
            }
            if (compFile) {
              out.completionFileName = compFile.name || "";
              out.completionFileSize = compFile.size_label || "";
              out.completionFileUrl = compFile.url || "";
              if (typeof window !== "undefined" && compFile.url && !/^storage:\/\//i.test(compFile.url)) {
                window._hynaCompletionFileUrls = window._hynaCompletionFileUrls || {};
                window._hynaCompletionFileUrls[p.id + "__" + cleanTid] = compFile.url;
              }
            }
            return out;
          }),
          milestones: msR.filter(m => m.project_id === p.id).map(m => ({
            id: m.id,
            title: m.title,
            dueDate: m.due_date || "",
            status: m.status || "Active"
          })),
          risks: rkR.filter(r => r.project_id === p.id).map(r => ({
            id: r.id,
            title: r.title,
            impact: r.impact || "Medium",
            likelihood: r.likelihood || "Medium",
            status: r.status || "Logged"
          })),
          audit_trail: atR.filter(a => a.project_id === p.id).map(a => ({
            id: a.id,
            user: a.actor_name || "Admin",
            action: a.action,
            timestamp: a.logged_at ? new Date(a.logged_at).toLocaleString("en-GB") : ""
          })),
          doc_files: pdocR.filter(df => df.project_id === p.id && df.kind !== "module_pdf" && df.kind !== "completion_pdf" && !String(df.id || "").startsWith("modfile__") && !String(df.id || "").startsWith("compfile__")).map(df => ({
            id: df.id,
            name: df.name,
            kind: df.kind || "pdf",
            url: df.url || "",
            addedBy: df.added_by || "Admin",
            addedAt: df.created_at ? String(df.created_at).slice(0, 10) : "",
            sizeLabel: df.size_label || ""
          }))
        }));

        const mergedDeletedAtt = new Set([...(Array.isArray(base.deleted_attendance_keys) ? base.deleted_attendance_keys : []), ...cloudDeletedAttKeys]);
        const isAttDeleted = (a) => {
          if (!a) return true;
          const idKey = a.id ? ("id:" + String(a.id)) : "";
          const d = a.att_date || a.date || "";
          const empKey = a.employee_id ? ("emp:" + a.employee_id + "@" + d) : "";
          const emKey = a.employee_email ? ("em:" + String(a.employee_email).toLowerCase() + "@" + d) : "";
          return (idKey && mergedDeletedAtt.has(idKey)) || (empKey && mergedDeletedAtt.has(empKey)) || (emKey && mergedDeletedAtt.has(emKey)) || mergedDeletedAtt.has("date:" + d);
        };
        const hydratedDb = Object.assign({}, base, {
          _sync_version: cloudSyncVersion,
          deleted_attendance_keys: Array.from(mergedDeletedAtt).slice(-200),
          employees: results[0].ok ? mappedEmps : (base.employees || []),
          projects: results[1].ok ? mappedProjs : (base.projects || []),
          project_members: results[2].ok ? memR : (base.project_members || []),
          project_modules: results[3].ok ? modR : (base.project_modules || []),
          module_assignments: results[4].ok ? maR : (base.module_assignments || []),
          attendance: results[13].ok ? attR.filter(a => !isAttDeleted(a)).map(a => ({
            id: a.id,
            employee_id: a.employee_id,
            employee_name: a.employee_name,
            employee_email: a.employee_email || "",
            date: a.att_date,
            time: a.check_in_time,
            status: a.status || "On-Time",
            is_late: Boolean(a.is_late),
            shift_expected: a.shift_expected || "09:00 AM",
            timestamp: a.recorded_at || new Date().toISOString()
          })) : (base.attendance || []),
          leave_requests: results[14].ok ? lvR : (base.leave_requests || []),
          xp_transactions: results[15].ok ? xpR : (base.xp_transactions || []),
          employee_xp: (xpResArr && xpResArr[0] && xpResArr[0].ok && Array.isArray(xpResArr[0].data)) ? xpResArr[0].data : (base.employee_xp || []),
          levels: (xpResArr && xpResArr[1] && xpResArr[1].ok && Array.isArray(xpResArr[1].data)) ? xpResArr[1].data : (base.levels || []),
          xp_rules: (xpResArr && xpResArr[2] && xpResArr[2].ok && Array.isArray(xpResArr[2].data)) ? xpResArr[2].data : (base.xp_rules || []),
          xp_history: (xpResArr && xpResArr[3] && xpResArr[3].ok && Array.isArray(xpResArr[3].data)) ? xpResArr[3].data : (base.xp_history || []),
          xp_leaderboard: (xpResArr && xpResArr[4] && xpResArr[4].ok && Array.isArray(xpResArr[4].data)) ? xpResArr[4].data : (base.xp_leaderboard || []),
          broadcasts: results[16].ok ? bcR.map(b => ({
            id: b.id,
            title: b.title,
            message: b.message,
            author: b.author || "CEO",
            created_at: b.created_at
          })) : (base.broadcasts || []),
          shift_policy: (cs && cs.shift_policy) || base.shift_policy || "09:00 AM",
          company_settings: (rawCsExtra && Object.keys(rawCsExtra).length) ? rawCsExtra : (base.company_settings || {}),
          employee_profiles: cloudEmpProfiles || base.employee_profiles || {},
          ceo_profile: (ceo && ceo.profile && Object.keys(ceo.profile).length) ? ceo.profile : (base.ceo_profile || {}),
          seed_purged_v5: true,
          seed_purged_v6: true
        });
        // Preserve any unsaved local task edits, local creates, or pending deletes via 3-way merge
        if (results[1].ok && Array.isArray(base.projects) && base.projects.length && results[5].ok) {
          const cloudTaskAttachmentsByTid = {};
          mappedProjs.forEach(mp => {
            (mp.tasks || []).forEach(mt => {
              if (Array.isArray(mt.attachments) && mt.attachments.length) {
                cloudTaskAttachmentsByTid[mp.id + "__" + mt.id] = mt.attachments;
              }
            });
          });
          const localTasksByProj = {};
          base.projects.forEach(lp => {
            if (lp && lp.id && Array.isArray(lp.tasks)) localTasksByProj[lp.id] = lp.tasks;
          });
          hydratedDb.projects.forEach(hp => {
            if (localTasksByProj[hp.id]) hp.tasks = localTasksByProj[hp.id];
          });
          await reconcileAndSyncTasks(hydratedDb, {
            pushToServer: false,
            preloadedCloudTasks: taskR,
            preloadedTaskRoles: cloudTaskRoles,
            preloadedTaskWorkflow: cloudTaskWorkflow,
            preloadedCloudAttachments: cloudTaskAttachmentsByTid
          });
        } else if (results[5].ok) {
          const freshBase = loadTaskBaseMap();
          mappedProjs.forEach(mp => {
            (mp.tasks || []).forEach(mt => {
              const ft = mp.id + "__" + mt.id;
              freshBase[ft] = normalizeTaskSnapshot(mt, mp.id, mt.id, mt._version || 1);
            });
          });
          saveTaskBaseMap(freshBase);
        }
        localStorage.setItem(DB_KEY, JSON.stringify(hydratedDb));
      }

      if (wfileR.length) {
        const mappedFiles = wfileR.map(f => ({
          id: f.id,
          name: f.name,
          category: f.folder || "Designs",
          projectName: f.project_name || "General Workspace",
          url: f.url || "",
          sizeLabel: f.size_label || "Uploaded File",
          addedAt: f.created_at ? new Date(f.created_at).toLocaleDateString("en-GB") : ""
        }));
        localStorage.setItem(FILES_KEY, JSON.stringify(mappedFiles));
      }

      if (meetR.length) {
        const mappedMeets = meetR.map(m => ({
          id: m.id,
          title: m.title,
          mode: m.mode || "video",
          date: m.meeting_date,
          category: m.category || "Team Meeting",
          startTime: m.start_time || "10:00 AM",
          endTime: m.end_time || "11:00 AM",
          when: m.when_label || (m.meeting_date + ", " + (m.start_time || "10:00 AM")),
          badge: m.category || "Team Meeting",
          participantIds: Array.isArray(m.participant_ids) ? m.participant_ids : [],
          participants: Number(m.participants_count) || 1,
          host: m.host || "Admin",
          status: m.status || "Upcoming"
        }));
        localStorage.setItem(MEETINGS_KEY, JSON.stringify(mappedMeets));
      }

      if (msgR.length) {
        const mappedMsgs = msgR.map(m => ({
          id: m.id,
          channel: m.channel || "globe",
          sender: m.sender_name || "Admin",
          from: m.sender_name || "Admin",
          text: m.body || "",
          attachment: m.attachment_name || "",
          at: m.created_at ? new Date(m.created_at).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) : ""
        }));
        localStorage.setItem(MESSAGES_KEY, JSON.stringify(mappedMsgs));
      }

      if (typeof hydrateHandler === "function") hydrateHandler();
      return { ok: true, direction: "pulled_from_cloud" };
    },

    async upsertModuleFile(projectId, taskId, fileName, fileSize, fileUrl, addedBy) {
      if (!projectId || !taskId || !fileName) return { ok: false };
      const cleanTid = String(taskId).startsWith(projectId + "__") ? String(taskId).slice(projectId.length + 2) : String(taskId);
      let storedUrl = fileUrl && fileUrl.length <= 8000000 ? fileUrl : "";
      let signedPreview = fileUrl || "";
      if (fileUrl && /^data:/i.test(fileUrl)) {
        const blob = dataUrlToBlob(fileUrl);
        if (blob) {
          const safeName = String(fileName).replace(/[^a-zA-Z0-9._-]/g, "_");
          const objPath = `projects/${projectId}/modules/${cleanTid}/${safeName}`;
          const up = await HynaSupabase.uploadAttachmentToStorage("hyna-attachments", objPath, blob);
          if (up && up.ok && up.path) {
            storedUrl = "storage://hyna-attachments/" + up.path;
            signedPreview = up.signedUrl || signedPreview;
          }
        }
      }
      if (typeof window !== "undefined" && signedPreview) {
        window._hynaModuleFileUrls = window._hynaModuleFileUrls || {};
        window._hynaModuleFileUrls[projectId + "__" + cleanTid] = signedPreview;
      }
      return await persistProjectTaskFile(projectId, cleanTid, {
        fileName,
        fileSize: fileSize || "",
        fileUrl: storedUrl,
        fileAddedBy: addedBy || "Lead"
      });
    },

    async fetchModuleFileUrl(projectId, taskId) {
      if (!projectId || !taskId) return "";
      const fullTid = String(taskId).startsWith(projectId + "__") ? String(taskId) : (projectId + "__" + taskId);
      const cleanTid = String(taskId).startsWith(projectId + "__") ? String(taskId).slice(projectId.length + 2) : String(taskId);
      const cacheKey = projectId + "__" + cleanTid;
      if (typeof window !== "undefined" && window._hynaModuleFileUrls && window._hynaModuleFileUrls[cacheKey]) {
        const cached = window._hynaModuleFileUrls[cacheKey];
        if (!/^storage:\/\//i.test(cached)) return cached;
      }
      const res = await supaReq("project_doc_files?id=eq." + encodeURIComponent("modfile__" + fullTid) + "&select=url,name,size_label", { _quietMissing: true });
      const row = (res.ok && Array.isArray(res.data) && res.data[0]) ? res.data[0] : null;
      if (row && row.url) {
        const resolved = await resolveStorageUrl(row.url);
        if (resolved && typeof window !== "undefined") {
          window._hynaModuleFileUrls = window._hynaModuleFileUrls || {};
          window._hynaModuleFileUrls[cacheKey] = resolved;
        }
        return resolved;
      }
      return "";
    },

    async upsertCompletionFile(projectId, taskId, fileName, fileSize, fileUrl, addedBy) {
      if (!projectId || !taskId || !fileName) return { ok: false };
      const cleanTid = String(taskId).startsWith(projectId + "__") ? String(taskId).slice(projectId.length + 2) : String(taskId);
      let storedUrl = fileUrl && fileUrl.length <= 8000000 ? fileUrl : "";
      let signedPreview = fileUrl || "";
      if (fileUrl && /^data:/i.test(fileUrl)) {
        const blob = dataUrlToBlob(fileUrl);
        if (blob) {
          const safeName = String(fileName).replace(/[^a-zA-Z0-9._-]/g, "_");
          const objPath = `projects/${projectId}/completions/${cleanTid}/${safeName}`;
          const up = await HynaSupabase.uploadAttachmentToStorage("hyna-attachments", objPath, blob);
          if (up && up.ok && up.path) {
            storedUrl = "storage://hyna-attachments/" + up.path;
            signedPreview = up.signedUrl || signedPreview;
          }
        }
      }
      if (typeof window !== "undefined" && signedPreview) {
        window._hynaCompletionFileUrls = window._hynaCompletionFileUrls || {};
        window._hynaCompletionFileUrls[projectId + "__" + cleanTid] = signedPreview;
      }
      return await persistProjectTaskFile(projectId, cleanTid, {
        completionFileName: fileName,
        completionFileSize: fileSize || "",
        completionFileUrl: storedUrl,
        completionFileAddedBy: addedBy || "Employee"
      });
    },

    async fetchCompletionFileUrl(projectId, taskId) {
      if (!projectId || !taskId) return "";
      const fullTid = String(taskId).startsWith(projectId + "__") ? String(taskId) : (projectId + "__" + taskId);
      const cleanTid = String(taskId).startsWith(projectId + "__") ? String(taskId).slice(projectId.length + 2) : String(taskId);
      const cacheKey = projectId + "__" + cleanTid;
      if (typeof window !== "undefined" && window._hynaCompletionFileUrls && window._hynaCompletionFileUrls[cacheKey]) {
        const cached = window._hynaCompletionFileUrls[cacheKey];
        if (!/^storage:\/\//i.test(cached)) return cached;
      }
      const res = await supaReq("project_doc_files?id=eq." + encodeURIComponent("compfile__" + fullTid) + "&select=url,name,size_label", { _quietMissing: true });
      const row = (res.ok && Array.isArray(res.data) && res.data[0]) ? res.data[0] : null;
      if (row && row.url) {
        const resolved = await resolveStorageUrl(row.url);
        if (resolved && typeof window !== "undefined") {
          window._hynaCompletionFileUrls = window._hynaCompletionFileUrls || {};
          window._hynaCompletionFileUrls[cacheKey] = resolved;
        }
        return resolved;
      }
      return "";
    },

    async saveMyProfile(profileObj) {
      if (!profileObj || typeof profileObj !== "object") {
        return { ok: false, error: "Invalid profile payload" };
      }
      const res = await supaReq("rpc/hyna_update_my_employee_profile", {
        method: "POST",
        body: JSON.stringify({ p_profile: profileObj })
      });
      if (!res.ok) return res;
      if (!res.data || res.data.ok !== true) {
        const err = (res.data && res.data.error) || "Profile update was rejected by Supabase";
        notifyError(err, { stage: "saveMyProfile" });
        return { ok: false, error: err };
      }
      return { ok: true, profile: res.data.profile || profileObj };
    },

    async syncLoginDirectory() {
      const [res, csRes] = await Promise.all([
        supaReq("employees?select=id,initials,name,email,designation,department,role"),
        supaReq("company_settings?select=extra&id=eq.default", { _quietMissing: true })
      ]);
      if (!res.ok || !Array.isArray(res.data) || !res.data.length) return;
      const csRow = (csRes.ok && Array.isArray(csRes.data) && csRes.data[0]) ? csRes.data[0] : null;
      const cloudAuth = (csRow && csRow.extra && csRow.extra._employee_auth && typeof csRow.extra._employee_auth === "object")
        ? csRow.extra._employee_auth
        : {};
      const localDb = safeParse(localStorage.getItem(DB_KEY), { projects: [], employees: [] });
      if (!Array.isArray(localDb.projects)) localDb.projects = [];
      const byEmail = {};
      (localDb.employees || []).forEach(e => {
        if (e && e.email) byEmail[String(e.email).toLowerCase()] = e;
      });
      res.data.forEach(cloudEmp => {
        const em = String(cloudEmp.email || "").trim().toLowerCase();
        if (!em) return;
        const authRec = cloudAuth[em] || {};
        const prevEmp = byEmail[em] || {};
        const mergedAuth = {
          has_temporary_password: Boolean(authRec.has_temporary_password),
          must_change_password: Boolean(authRec.must_change_password),
          personalEmail: authRec.personalEmail || prevEmp.personalEmail || "",
          password_updated_at: authRec.password_updated_at || prevEmp.password_updated_at || null
        };
        const cleanPrev = Object.assign({}, prevEmp);
        delete cleanPrev.password;
        delete cleanPrev.temp_password;
        byEmail[em] = Object.assign({}, cleanPrev, {
          id: cloudEmp.id,
          initials: cloudEmp.initials || "HS",
          name: cloudEmp.name,
          email: em,
          designation: cloudEmp.designation || "Staff",
          department: cloudEmp.department || "Engineering",
          role: cloudEmp.role || "employee"
        }, mergedAuth);
      });
      if (Array.isArray(localDb.deleted_employee_emails)) {
        localDb.deleted_employee_emails = localDb.deleted_employee_emails.filter(de => !byEmail[String(de || "").trim().toLowerCase()]);
      }
      localDb.employees = Object.values(byEmail);
      localStorage.setItem(DB_KEY, JSON.stringify(localDb));
    },

    async saveEmployeePassword(email) {
      const em = String(email || "").trim().toLowerCase();
      if (!em) return { ok: false };
      const csRes = await supaReq("company_settings?select=id,company_name,tagline,shift_policy,extra&id=eq.default", { _quietMissing: true });
      const row = (csRes.ok && Array.isArray(csRes.data) && csRes.data[0]) ? csRes.data[0] : { id: "default", extra: {} };
      const extra = Object.assign({}, row.extra || {});
      const authMap = Object.assign({}, extra._employee_auth || {});
      const prev = authMap[em] || {};
      const nextRec = Object.assign({}, prev, {
        has_temporary_password: false,
        must_change_password: false,
        password_updated_at: new Date().toISOString()
      });
      delete nextRec.password;
      delete nextRec.temp_password;
      authMap[em] = nextRec;
      extra._employee_auth = authMap;
      return await upsertRows("company_settings", [{
        id: row.id || "default",
        company_name: row.company_name || "Hyna Studio",
        tagline: row.tagline || "Product Engineering, Cloud & Agentic AI Studio",
        shift_policy: row.shift_policy || "09:00 AM",
        extra
      }], true);
    },

    async refreshIdeData() {
      const ideTables = [
        "ide_connections?select=*&order=updated_at.desc",
        "ide_devices?select=*&order=last_seen_at.desc",
        "ide_heartbeats?select=*&order=recorded_at.desc&limit=400",
        "ide_working_sessions?select=*&order=started_at.desc&limit=400",
        "ide_activity_events?select=*&order=occurred_at.desc&limit=400",
        "ide_project_task_associations?select=*",
        "ide_working_hour_summaries?select=*",
        "ide_time_corrections?select=*&order=requested_at.desc",
        "ide_settings?select=*",
        "ide_audit_logs?select=*&order=created_at.desc&limit=250"
      ];
      const ideResults = await Promise.all(ideTables.map(t => supaReq(t, { _quietMissing: true })));
      const anyMissing = ideResults.some(r => r.missingTable);
      HynaSupabase.ideSchemaReady = !anyMissing && ideResults.every(r => r.ok);
      if (anyMissing) return { ok: false, missingSchema: true };
      const localDb = safeParse(localStorage.getItem(DB_KEY), {});
      const [ideConnR, ideDevR, ideHbR, ideSessR, ideEvR, ideAssocR, ideSumR, ideCorrR, ideSetR, ideAuditR] =
        ideResults.map(r => (r.ok && Array.isArray(r.data)) ? r.data : []);
      const names = [
        ["ide_connections", ideConnR], ["ide_devices", ideDevR], ["ide_heartbeats", ideHbR],
        ["ide_working_sessions", ideSessR], ["ide_activity_events", ideEvR],
        ["ide_project_task_associations", ideAssocR], ["ide_working_hour_summaries", ideSumR],
        ["ide_time_corrections", ideCorrR], ["ide_audit_logs", ideAuditR]
      ];
      names.forEach(([n, arr]) => { trackedIds[n] = new Set(arr.map(x => String(x.id))); });
      if (ideResults[0].ok) localDb.ide_connections = ideConnR;
      if (ideResults[1].ok) localDb.ide_devices = ideDevR;
      if (ideResults[2].ok) localDb.ide_heartbeats = ideHbR;
      if (ideResults[3].ok) localDb.ide_working_sessions = ideSessR;
      if (ideResults[4].ok) localDb.ide_activity_events = ideEvR;
      if (ideResults[5].ok) localDb.ide_project_task_associations = ideAssocR;
      if (ideResults[6].ok) localDb.ide_working_hour_summaries = ideSumR;
      if (ideResults[7].ok) localDb.ide_time_corrections = ideCorrR;
      if (ideResults[8].ok && ideSetR[0]) localDb.ide_settings = ideSetR[0];
      if (ideResults[9].ok) localDb.ide_audit_logs = ideAuditR;
      localStorage.setItem(DB_KEY, JSON.stringify(localDb));
      return { ok: true, db: localDb };
    },

    async deleteEmployee(empId) {
      if (!isPrivilegedSession()) return { ok: false, error: "admin_required" };
      if (!empId) return { ok: false, error: "invalid_employee_id" };
      return await supaReq("employees?id=eq." + encodeURIComponent(String(empId)), {
        method: "DELETE",
        headers: headers({ "Prefer": "return=minimal" }),
        _quietAppendOnly: true
      });
    },

    async deleteLeaveRequest(leaveId) {
      if (!leaveId) return { ok: false, error: "invalid_leave_id" };
      return await supaReq("leave_requests?id=eq." + encodeURIComponent(String(leaveId)), {
        method: "DELETE",
        headers: headers({ "Prefer": "return=minimal" })
      });
    },

    async deleteWorkspaceFile(fileId) {
      if (!fileId) return { ok: false, error: "invalid_file_id" };
      return await supaReq("workspace_files?id=eq." + encodeURIComponent(String(fileId)), {
        method: "DELETE",
        headers: headers({ "Prefer": "return=minimal" })
      });
    },

    async deleteMeeting(meetingId) {
      if (!meetingId) return { ok: false, error: "invalid_meeting_id" };
      return await supaReq("meetings?id=eq." + encodeURIComponent(String(meetingId)), {
        method: "DELETE",
        headers: headers({ "Prefer": "return=minimal" })
      });
    },

    async deleteAllMeetings(ids) {
      if (!isPrivilegedSession()) return { ok: false, error: "admin_required" };
      const cleanIds = (Array.isArray(ids) ? ids : []).map(x => String(x || "")).filter(Boolean);
      if (!cleanIds.length) return { ok: true };
      const inClause = cleanIds.map(id => '"' + id.replace(/\\/g, "\\\\").replace(/"/g, '\\"') + '"').join(",");
      return await supaReq("meetings?id=in.(" + encodeURIComponent(inClause) + ")", {
        method: "DELETE",
        headers: headers({ "Prefer": "return=minimal" })
      });
    },

    async deleteMessage(msgId) {
      if (!msgId) return { ok: false, error: "invalid_message_id" };
      return await supaReq("messages?id=eq." + encodeURIComponent(String(msgId)), {
        method: "DELETE",
        headers: headers({ "Prefer": "return=minimal" })
      });
    },

    async deleteProjectDocFile(docId) {
      if (!docId) return { ok: false, error: "invalid_doc_id" };
      return await supaReq("project_doc_files?id=eq." + encodeURIComponent(String(docId)), {
        method: "DELETE",
        headers: headers({ "Prefer": "return=minimal" })
      });
    },

    async deleteProjectMember(projectId, employeeId) {
      if (!projectId || !employeeId) return { ok: false, error: "invalid_project_member_id" };
      if (!canManageProjectLocally(projectId)) return { ok: false, error: "admin_or_lead_required" };
      const res = await supaReq(
        "project_members?project_id=eq." + encodeURIComponent(String(projectId)) +
        "&employee_id=eq." + encodeURIComponent(String(employeeId)),
        {
          method: "DELETE",
          headers: headers({ "Prefer": "return=minimal" })
        }
      );
      if (!res.ok) return res;
      const maRes = await supaReq(
        "module_assignments?project_id=eq." + encodeURIComponent(String(projectId)) +
        "&employee_id=eq." + encodeURIComponent(String(employeeId)),
        {
          method: "DELETE",
          headers: headers({ "Prefer": "return=minimal" })
        }
      );
      return maRes.ok ? res : maRes;
    },

    async deleteProjectModule(projectId, moduleId) {
      if (!moduleId) return { ok: false, error: "invalid_module_id" };
      if (projectId && !canManageProjectLocally(projectId)) return { ok: false, error: "admin_or_lead_required" };
      if (!projectId && !isPrivilegedSession()) return { ok: false, error: "admin_or_lead_required" };
      const q = "project_modules?id=eq." + encodeURIComponent(String(moduleId)) +
        (projectId ? "&project_id=eq." + encodeURIComponent(String(projectId)) : "");
      return await supaReq(q, {
        method: "DELETE",
        headers: headers({ "Prefer": "return=minimal" })
      });
    },

    async deleteModuleAssignment(projectId, moduleId, employeeId) {
      if (!moduleId || !employeeId) return { ok: false, error: "invalid_module_assignment" };
      if (projectId && !canManageProjectLocally(projectId)) return { ok: false, error: "admin_or_lead_required" };
      if (!projectId && !isPrivilegedSession()) return { ok: false, error: "admin_or_lead_required" };
      const q = "module_assignments?module_id=eq." + encodeURIComponent(String(moduleId)) +
        "&employee_id=eq." + encodeURIComponent(String(employeeId)) +
        (projectId ? "&project_id=eq." + encodeURIComponent(String(projectId)) : "");
      return await supaReq(q, {
        method: "DELETE",
        headers: headers({ "Prefer": "return=minimal" })
      });
    },

    async deleteProjectMilestone(projectId, milestoneId) {
      if (!milestoneId) return { ok: false, error: "invalid_milestone_id" };
      if (projectId && !canManageProjectLocally(projectId)) return { ok: false, error: "admin_or_lead_required" };
      if (!projectId && !isPrivilegedSession()) return { ok: false, error: "admin_or_lead_required" };
      const q = "project_milestones?id=eq." + encodeURIComponent(String(milestoneId)) +
        (projectId ? "&project_id=eq." + encodeURIComponent(String(projectId)) : "");
      return await supaReq(q, {
        method: "DELETE",
        headers: headers({ "Prefer": "return=minimal" })
      });
    },

    async deleteProjectRisk(projectId, riskId) {
      if (!riskId) return { ok: false, error: "invalid_risk_id" };
      if (projectId && !canManageProjectLocally(projectId)) return { ok: false, error: "admin_or_lead_required" };
      if (!projectId && !isPrivilegedSession()) return { ok: false, error: "admin_or_lead_required" };
      const q = "project_risks?id=eq." + encodeURIComponent(String(riskId)) +
        (projectId ? "&project_id=eq." + encodeURIComponent(String(projectId)) : "");
      return await supaReq(q, {
        method: "DELETE",
        headers: headers({ "Prefer": "return=minimal" })
      });
    },

    async deleteAttendance(empId = null, empEmail = null, dateStr = null) {
      const targetDate = toIsoDate(dateStr);
      const normEmail = (empEmail || "").trim().toLowerCase();
      const hdrs = { "Prefer": "return=minimal" };
      const localDb = safeParse(localStorage.getItem(DB_KEY), {});
      const delSet = new Set(Array.isArray(localDb.deleted_attendance_keys) ? localDb.deleted_attendance_keys : []);
      if (!empId && !normEmail) {
        delSet.add("date:" + targetDate);
      } else {
        if (empId) delSet.add("emp:" + empId + "@" + targetDate);
        if (normEmail) delSet.add("em:" + normEmail + "@" + targetDate);
      }
      localDb.deleted_attendance_keys = Array.from(delSet).slice(-200);
      try { localStorage.setItem(DB_KEY, JSON.stringify(localDb)); } catch (e) { notifyError("Failed saving attendance tombstone", e); }
      if (!empId && !normEmail) {
        const res = await supaReq("attendance?att_date=eq." + encodeURIComponent(targetDate), {
          method: "DELETE",
          headers: headers(hdrs)
        });
        if (res.ok && trackedIds.attendance) trackedIds.attendance.clear();
        return res;
      }
      const queries = [];
      if (empId) {
        queries.push("attendance?att_date=eq." + encodeURIComponent(targetDate) + "&employee_id=eq." + encodeURIComponent(empId));
      }
      if (normEmail) {
        queries.push("attendance?att_date=eq." + encodeURIComponent(targetDate) + "&employee_email=eq." + encodeURIComponent(normEmail));
      }
      let lastRes = { ok: true };
      for (const q of queries) {
        lastRes = await supaReq(q, { method: "DELETE", headers: headers(hdrs) });
      }
      return lastRes;
    },

    getPublicConfig() {
      return { url: SUPABASE_URL, anonKey: SUPABASE_KEY };
    },

    async manualAdjustXp(employeeId, points, reason) {
      const res = await supaReq("rpc/manual_adjust_xp", {
        method: "POST",
        body: JSON.stringify({
          p_employee_id: employeeId,
          p_points: Number(points),
          p_reason: String(reason || ""),
          p_actor: null
        })
      });
      if (res.ok && res.data && res.data.status === "adjusted") {
        await this.pullFromCloud().catch(() => { });
      }
      return res;
    },

    async reverseXp(transactionId, reason) {
      const res = await supaReq("rpc/reverse_xp", {
        method: "POST",
        body: JSON.stringify({
          p_transaction_id: Number(transactionId),
          p_reason: String(reason || ""),
          p_actor: null
        })
      });
      if (res.ok && res.data && res.data.status === "reversed") {
        await this.pullFromCloud().catch(() => { });
      }
      return res;
    },

    sanitizeDto,
    ALLOWLIST_DTOS,
    resolveStorageUrl,

    async uploadAttachmentToStorage(bucket, objectPath, file) {
      if (!file || typeof fetch !== "function") return { ok: false, error: "Storage upload unavailable" };
      const cleanBucket = String(bucket || "hyna-attachments").replace(/[^a-z0-9_-]/gi, "");
      const cleanPath = String(objectPath || (Date.now() + "_" + file.name)).replace(/[^a-zA-Z0-9._/-]/g, "_");
      try {
        const upRes = await fetch(`${SUPABASE_URL}/storage/v1/object/${cleanBucket}/${cleanPath}`, {
          method: "POST",
          headers: Object.assign(headers({ "x-upsert": "true" }), { "Content-Type": file.type || "application/octet-stream" }),
          body: file
        });
        if (!upRes.ok) {
          const body = await upRes.json().catch(() => null);
          return {
            ok: false,
            status: upRes.status,
            error: (body && (body.message || body.error)) || ("Storage upload HTTP " + upRes.status)
          };
        }
        const signRes = await fetch(`${SUPABASE_URL}/storage/v1/object/sign/${cleanBucket}/${cleanPath}`, {
          method: "POST",
          headers: headers(),
          body: JSON.stringify({ expiresIn: 3600 })
        });
        const signData = await signRes.json().catch(() => null);
        const signedUrl = signData && signData.signedURL ? (SUPABASE_URL + "/storage/v1" + signData.signedURL) : "";
        return { ok: true, path: cleanPath, signedUrl };
      } catch (err) {
        return { ok: false, error: err && err.message ? err.message : "Storage upload failed" };
      }
    },

    async removeAttachmentFromStorage(bucket, objectPath) {
      const cleanBucket = String(bucket || "").replace(/[^a-z0-9_-]/gi, "");
      const cleanPath = String(objectPath || "").replace(/[^a-zA-Z0-9._/-]/g, "_");
      if (!cleanBucket || !cleanPath || typeof fetch !== "function") {
        return { ok: false, error: "Invalid storage cleanup request" };
      }
      try {
        const response = await fetch(`${SUPABASE_URL}/storage/v1/object/${cleanBucket}`, {
          method: "DELETE",
          headers: headers(),
          body: JSON.stringify({ prefixes: [cleanPath] })
        });
        if (!response.ok) {
          const body = await response.json().catch(() => null);
          return { ok: false, status: response.status, error: (body && body.message) || "Storage cleanup HTTP " + response.status };
        }
        return { ok: true };
      } catch (err) {
        return { ok: false, error: err && err.message ? err.message : "Storage cleanup failed" };
      }
    },

    async resolveTaskConflict(fullId, fieldChoices) {
      const idx = pendingConflicts.findIndex(c => c.fullId === fullId);
      if (idx < 0) return { ok: false, error: "Conflict not found" };
      const c = pendingConflicts[idx];
      const st = getStorage();
      const db = st ? safeParse(st.getItem(DB_KEY), null) : null;
      const baseMap = loadTaskBaseMap();
      const pendingDeletes = loadPendingTaskDeletes();
      const choices = fieldChoices || {};

      if (c.kind === "delete_vs_edit" || c.kind === "edit_vs_delete") {
        const pick = choices._deleted || "cloud";
        if (pick === "local" && c.kind === "delete_vs_edit") {
          const delRes = await deleteTaskViaRpc(fullId, Number((c.cloudTask && c.cloudTask.version) || 1));
          if (!delRes.ok || (delRes.data && !delRes.data.ok)) return { ok: false, error: "Delete failed" };
          delete baseMap[fullId];
          delete pendingDeletes[fullId];
        } else if (pick === "cloud" && c.kind === "edit_vs_delete") {
          if (db && Array.isArray(db.projects)) {
            const p = db.projects.find(x => x && x.id === c.projectId);
            if (p && Array.isArray(p.tasks)) {
              p.tasks = p.tasks.filter(x => (String(x.id).startsWith(c.projectId + "__") ? String(x.id) : (c.projectId + "__" + x.id)) !== fullId);
            }
          }
          delete baseMap[fullId];
          delete pendingDeletes[fullId];
        } else {
          // Keep/restore the surviving task
          const chosen = (c.kind === "delete_vs_edit") ? c.cloudTask : c.localTask;
          const expVer = c.cloudTask ? Number(c.cloudTask.version || 1) : 0;
          const saveRes = await saveTaskViaRpc(c.projectId, fullId, chosen, expVer);
          if (!saveRes.ok || !saveRes.data || !saveRes.data.ok) return { ok: false, error: "Restore failed" };
          const savedVer = Number(saveRes.data.row.version) || 1;
          if (db && Array.isArray(db.projects)) {
            const p = db.projects.find(x => x && x.id === c.projectId);
            if (p) {
              p.tasks = Array.isArray(p.tasks) ? p.tasks : [];
              const ti = p.tasks.findIndex(x => (String(x.id).startsWith(c.projectId + "__") ? String(x.id) : (c.projectId + "__" + x.id)) === fullId);
              const applied = applyTaskSnapshotToProjectTask(ti >= 0 ? p.tasks[ti] : {}, Object.assign({}, chosen, { version: savedVer }), c.cleanId);
              if (ti >= 0) p.tasks[ti] = applied; else p.tasks.push(applied);
            }
          }
          baseMap[fullId] = normalizeTaskSnapshot(chosen, c.projectId, c.cleanId, savedVer);
          delete pendingDeletes[fullId];
        }
      } else {
        const merged = Object.assign({}, c.cloudTask || {});
        ALL_TASK_FIELDS.forEach(f => {
          const lChanged = c.baseTask ? !taskValEqual(c.localTask[f], c.baseTask[f]) : !taskValEqual(c.localTask[f], c.cloudTask[f]);
          const cChanged = c.baseTask ? !taskValEqual(c.cloudTask[f], c.baseTask[f]) : false;
          if (choices[f] === "local") merged[f] = c.localTask[f];
          else if (choices[f] === "cloud") merged[f] = c.cloudTask[f];
          else if (lChanged && !cChanged) merged[f] = c.localTask[f];
          else if (!lChanged && cChanged) merged[f] = c.cloudTask[f];
        });
        const expVer = Number((c.cloudTask && c.cloudTask.version) || 1);
        const saveRes = await saveTaskViaRpc(c.projectId, fullId, merged, expVer);
        if (!saveRes.ok || !saveRes.data || !saveRes.data.ok) return { ok: false, error: "Conflict save failed" };
        const savedVer = Number(saveRes.data.row.version) || (expVer + 1);
        if (db && Array.isArray(db.projects)) {
          const p = db.projects.find(x => x && x.id === c.projectId);
          if (p && Array.isArray(p.tasks)) {
            const ti = p.tasks.findIndex(x => (String(x.id).startsWith(c.projectId + "__") ? String(x.id) : (c.projectId + "__" + x.id)) === fullId);
            const applied = applyTaskSnapshotToProjectTask(ti >= 0 ? p.tasks[ti] : {}, Object.assign({}, merged, { version: savedVer }), c.cleanId);
            if (ti >= 0) p.tasks[ti] = applied; else p.tasks.push(applied);
          }
        }
        baseMap[fullId] = normalizeTaskSnapshot(merged, c.projectId, c.cleanId, savedVer);
      }

      saveTaskBaseMap(baseMap);
      savePendingTaskDeletes(pendingDeletes);
      if (st && db) {
        try { st.setItem(DB_KEY, JSON.stringify(db)); } catch (e) { }
      }
      pendingConflicts.splice(idx, 1);
      return { ok: true };
    },

    getPendingConflicts() {
      return pendingConflicts.slice();
    },

    _threeWayMergeTask: threeWayMergeTask,
    _reconcileAndSyncTasks: reconcileAndSyncTasks,

    init(opts) {
      opts = opts || {};
      hydrateHandler = opts.onHydrated || null;
      errorHandler = opts.onError || null;
      conflictHandler = opts.onConflict || null;
      isInitializing = true;
      initPromise = this.pullFromCloud().finally(() => {
        isInitializing = false;
      });
      return initPromise;
    }
  };

  if (typeof module !== "undefined" && module.exports) {
    module.exports = HynaSupabase;
  }
  global.HynaSupabase = HynaSupabase;
})(typeof window !== "undefined" ? window : globalThis);
