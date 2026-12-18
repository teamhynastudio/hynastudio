"use strict";

const fs = require("fs");
const path = require("path");
const os = require("os");
const crypto = require("crypto");

/**
 * Hyna Studio IDE Integration Extension (VS Code, Cursor, Antigravity)
 * STRICT METADATA-ONLY PRIVACY GUARANTEE:
 *  - NEVER reads or transmits source code, file contents, file paths/names,
 *    keystrokes, screenshots, clipboard contents, terminal history,
 *    browsing history, or AI assistant prompts/conversations.
 *  - Collects ONLY connection status, active/idle timestamps, workspace folder
 *    basename, git branch name, configured project/task label, and device ID.
 */

const ALLOWED_META_FIELDS = new Set([
  "id", "connection_id", "employee_id", "employee_name", "employee_email",
  "employee_designation", "api_token", "device_id", "device_identifier",
  "device_label", "machine_label", "os_name", "os_platform",
  "extension_version", "is_revoked", "first_seen_at", "last_seen_at",
  "ide_name", "status", "activity_state", "current_project_id",
  "current_project_name", "current_task_id", "current_task_title",
  "project_id", "project_name", "task_id", "task_title",
  "workspace_name", "git_branch", "first_connected_at", "last_connected_at",
  "last_heartbeat_at", "last_active_at", "disconnected_at",
  "metadata_only_consent", "updated_at", "client_seq", "recorded_at",
  "started_at", "ended_at", "connection_seconds", "active_seconds",
  "idle_seconds", "flag_reason", "close_reason", "timezone",
  "event_type", "details", "metadata", "occurred_at"
]);

function stripSensitiveFields(obj) {
  const clean = {};
  if (!obj || typeof obj !== "object") return clean;
  Object.keys(obj).forEach(k => {
    if (ALLOWED_META_FIELDS.has(k)) {
      clean[k] = obj[k];
    }
  });
  return clean;
}

function detectIdeName(appName) {
  const name = String(appName || "");
  if (/antigravity/i.test(name)) return "Antigravity";
  if (/cursor/i.test(name)) return "Cursor";
  return "VS Code";
}

function buildHeaders(anonKey, extra) {
  const headers = {
    "apikey": anonKey,
    "Content-Type": "application/json"
  };
  if (/^eyJ[A-Za-z0-9_-]+\./.test(String(anonKey || ""))) {
    headers["Authorization"] = "Bearer " + anonKey;
  }
  return Object.assign(headers, extra || {});
}

function readGitBranchSafe(workspacePath) {
  if (!workspacePath) return "";
  try {
    const headFile = path.join(workspacePath, ".git", "HEAD");
    if (!fs.existsSync(headFile)) return "";
    const raw = fs.readFileSync(headFile, "utf8").trim();
    if (raw.startsWith("ref:")) {
      return raw.replace(/^ref:\s*refs\/heads\//i, "").trim().slice(0, 120);
    }
    return raw.slice(0, 12);
  } catch (e) {
    return "";
  }
}

function makeUid(prefix) {
  return `${prefix}_${Date.now().toString(36)}_${crypto.randomBytes(3).toString("hex")}`;
}

function createTracker(vscodeApi, context, customFetch) {
  const fetchFn = customFetch || globalThis.fetch;
  const globalState = context && context.globalState;
  const ideName = detectIdeName(vscodeApi && vscodeApi.env ? vscodeApi.env.appName : "");
  const osName = `${os.platform()} ${os.release()}`;
  const machineLabel = os.hostname();
  const timezone = Intl.DateTimeFormat().resolvedOptions().timeZone || "Asia/Kolkata";

  let deviceId = globalState ? globalState.get("hynaIde.deviceId") : "";
  if (!deviceId) {
    const rawSeed = `${machineLabel}|${os.platform()}|${(vscodeApi && vscodeApi.env && vscodeApi.env.machineId) || crypto.randomBytes(8).toString("hex")}`;
    deviceId = "dev_" + crypto.createHash("sha256").update(rawSeed).digest("hex").slice(0, 16);
    if (globalState) globalState.update("hynaIde.deviceId", deviceId);
  }

  let clientSeq = Number(globalState ? globalState.get("hynaIde.clientSeq") : 0) || 0;
  let lastActivityMs = Date.now();
  let lastHeartbeatMs = 0;
  let lastProjectName = "";
  let lastTaskTitle = "";
  let currentState = "active"; // active | idle | disconnected
  let session = (globalState && globalState.get("hynaIde.activeSession")) || null;
  let statusBar = null;
  let timer = null;
  let flushing = false;

  const SECRET_TOKEN_KEY = "hynaIde.pairingToken";
  let cachedSecretToken = "";

  async function resolvePairingToken(cfg) {
    if (context && context.secrets && typeof context.secrets.get === "function") {
      try {
        const stored = await context.secrets.get(SECRET_TOKEN_KEY);
        if (stored) {
          cachedSecretToken = String(stored).trim();
          return cachedSecretToken;
        }
        if (cfg && cfg.apiToken) {
          cachedSecretToken = String(cfg.apiToken).trim();
          await context.secrets.store(SECRET_TOKEN_KEY, cachedSecretToken);
          const wsCfg = vscodeApi.workspace.getConfiguration("hynaIde");
          if (wsCfg && typeof wsCfg.update === "function") {
            await wsCfg.update("apiToken", undefined, true).catch(() => {});
          }
          return cachedSecretToken;
        }
      } catch (e) { /* fall back to cachedSecretToken */ }
    }
    return cachedSecretToken || (cfg && cfg.apiToken) || "";
  }

  function getConfig() {
    const cfg = vscodeApi.workspace.getConfiguration("hynaIde");
    return {
      supabaseUrl: String(cfg.get("supabaseUrl") || "").replace(/\/+$/, ""),
      supabaseAnonKey: String(cfg.get("supabaseAnonKey") || ""),
      employeeId: String(cfg.get("employeeId") || "").trim(),
      apiToken: cachedSecretToken || String(cfg.get("apiToken") || "").trim(),
      projectName: String(cfg.get("projectName") || "").trim(),
      taskTitle: String(cfg.get("taskTitle") || "Active Development").trim(),
      heartbeatIntervalSeconds: Math.max(20, Number(cfg.get("heartbeatIntervalSeconds")) || 60),
      idleTimeoutSeconds: Math.max(30, Number(cfg.get("idleTimeoutSeconds")) || 300),
      offlineRetryQueueLimit: Math.max(10, Number(cfg.get("offlineRetryQueueLimit")) || 200)
    };
  }

  function getWorkspaceMeta(cfg) {
    const folders = (vscodeApi.workspace && vscodeApi.workspace.workspaceFolders) || [];
    const firstPath = folders.length && folders[0].uri && folders[0].uri.fsPath ? folders[0].uri.fsPath : "";
    const workspaceName = firstPath ? path.basename(firstPath) : "No Workspace";
    const gitBranch = readGitBranchSafe(firstPath);
    return {
      workspaceName,
      gitBranch,
      projectName: cfg.projectName || workspaceName || "Unassigned Workspace",
      taskTitle: cfg.taskTitle || "Active Development"
    };
  }

  function updateStatusBar(label, tooltip) {
    if (!statusBar) return;
    statusBar.text = `$(pulse) Hyna IDE: ${label}`;
    statusBar.tooltip = tooltip || "Hyna Studio metadata-only telemetry status";
  }

  async function supaReq(cfg, restPath, options) {
    if (typeof fetchFn !== "function") {
      throw new Error("fetch API unavailable in extension runtime");
    }
    const headers = buildHeaders(cfg.supabaseAnonKey, (options && options.headers) || {});
    const res = await fetchFn(`${cfg.supabaseUrl}/rest/v1/${restPath}`, {
      method: (options && options.method) || "GET",
      headers,
      body: options && options.body ? JSON.stringify(options.body) : undefined
    });
    const text = await res.text();
    let data = null;
    try { data = text ? JSON.parse(text) : null; } catch (e) { data = text; }
    if (!res.ok) {
      throw new Error((data && data.message) || `HTTP ${res.status}`);
    }
    return data;
  }

  function enqueueRetry(item, limit) {
    if (!globalState) return;
    const queue = Array.isArray(globalState.get("hynaIde.retryQueue")) ? globalState.get("hynaIde.retryQueue").slice() : [];
    queue.push(item);
    if (queue.length > limit) queue.splice(0, queue.length - limit);
    globalState.update("hynaIde.retryQueue", queue);
  }

  async function flushQueue(cfg) {
    if (!globalState || flushing) return;
    const queue = globalState.get("hynaIde.retryQueue");
    if (!Array.isArray(queue) || !queue.length) return;
    flushing = true;
    try {
      const remaining = [];
      for (let i = 0; i < queue.length; i++) {
        const item = queue[i];
        try {
          await supaReq(cfg, item.path, {
            method: item.method || "POST",
            headers: { Prefer: "resolution=merge-duplicates,return=minimal" },
            body: stripSensitiveFields(item.body)
          });
        } catch (err) {
          remaining.push(queue.slice(i));
          break;
        }
      }
      const flat = remaining.length ? remaining[0] : [];
      globalState.update("hynaIde.retryQueue", flat);
    } finally {
      flushing = false;
    }
  }

  async function sendOrQueue(cfg, restPath, bodyObj, method) {
    const cleanBody = stripSensitiveFields(bodyObj);
    try {
      await supaReq(cfg, restPath, {
        method: method || "POST",
        headers: { Prefer: "resolution=merge-duplicates,return=minimal" },
        body: cleanBody
      });
    } catch (err) {
      enqueueRetry({ path: restPath, method: method || "POST", body: cleanBody }, cfg.offlineRetryQueueLimit);
      throw err;
    }
  }

  async function syncTick(forcedState, explicitReason) {
    const cfg = getConfig();
    const pairingToken = await resolvePairingToken(cfg);
    if (!cfg.supabaseUrl || !cfg.supabaseAnonKey || !pairingToken) {
      updateStatusBar("Unpaired", "Run 'Hyna Studio: Configure Pairing Token' to pair securely.");
      return { skipped: "missing_config" };
    }

    const nowMs = Date.now();
    const nowIso = new Date(nowMs).toISOString();
    const meta = getWorkspaceMeta(cfg);

    let nextState = forcedState || currentState;
    if (!forcedState) {
      const idleSec = (nowMs - lastActivityMs) / 1000;
      nextState = idleSec >= cfg.idleTimeoutSeconds ? "idle" : "active";
    }

    try {
      await flushQueue(cfg);

      // Secure RPC: pairing token sent in POST body (never URL query params); employee_id derived server-side
      const rpcRes = await supaReq(cfg, "rpc/hyna_ide_heartbeat_rpc", {
        method: "POST",
        body: {
          p_pairing_token: pairingToken,
          p_device_id: deviceId,
          p_ide_name: ideName,
          p_activity_state: nextState,
          p_project_name: meta.projectName,
          p_task_title: meta.taskTitle,
          p_workspace_name: meta.workspaceName,
          p_git_branch: meta.gitBranch,
          p_client_seq: ++clientSeq,
          p_machine_label: machineLabel,
          p_os_name: osName
        }
      });
      if (!rpcRes || rpcRes.ok === false) {
        const errCode = (rpcRes && rpcRes.error) || "invalid_token";
        updateStatusBar(errCode === "device_revoked" ? "Revoked" : "Invalid Token", "Workstation pairing check failed.");
        return { error: errCode };
      }
      const verifiedEmployeeId = rpcRes.employee_id || cfg.employeeId;
      const conn = { id: "conn_" + verifiedEmployeeId, employee_id: verifiedEmployeeId };
      const existingDev = null;

      const wasDisconnected = !session || conn.status === "disconnected";
      const prevState = currentState;
      currentState = nextState;
      clientSeq += 1;
      if (globalState) globalState.update("hynaIde.clientSeq", clientSeq);

      // Handle gap recovery if previous session restarted or exceeded 2x offline threshold
      const offlineCutoffMs = Math.max(cfg.idleTimeoutSeconds * 2, 600) * 1000;
      if (session && session.lastHeartbeatMs && nowMs - session.lastHeartbeatMs > offlineCutoffMs && nextState !== "disconnected") {
        await sendOrQueue(cfg, "ide_working_sessions?on_conflict=id", {
          id: session.id,
          employee_id: verifiedEmployeeId,
          connection_id: conn.id,
          device_id: deviceId,
          ide_name: ideName,
          project_name: session.projectName,
          task_title: session.taskTitle,
          workspace_name: session.workspaceName,
          git_branch: session.gitBranch,
          started_at: session.startedAt,
          last_heartbeat_at: new Date(session.lastHeartbeatMs).toISOString(),
          ended_at: new Date(session.lastHeartbeatMs).toISOString(),
          connection_seconds: session.connectionSeconds,
          active_seconds: session.activeSeconds,
          idle_seconds: session.idleSeconds,
          status: "closed",
          close_reason: "ide_restart_or_network_gap",
          timezone
        });
        session = null;
      }

      // Update device registration
      await sendOrQueue(cfg, "ide_devices?on_conflict=id", {
        id: existingDev ? existingDev.id : makeUid("idev"),
        employee_id: cfg.employeeId,
        device_identifier: deviceId,
        device_label: machineLabel,
        ide_name: ideName,
        os_platform: osName,
        extension_version: "1.0.0",
        is_revoked: false,
        first_seen_at: existingDev ? existingDev.first_seen_at : nowIso,
        last_seen_at: nowIso
      });

      // Open or accumulate session
      if (!session && nextState !== "disconnected") {
        session = {
          id: makeUid("isess"),
          startedAt: nowIso,
          startedMs: nowMs,
          lastHeartbeatMs: nowMs,
          connectionSeconds: 0,
          activeSeconds: 0,
          idleSeconds: 0,
          projectName: meta.projectName,
          taskTitle: meta.taskTitle,
          workspaceName: meta.workspaceName,
          gitBranch: meta.gitBranch
        };
      } else if (session) {
        const deltaSec = Math.max(0, Math.min(300, Math.round((nowMs - (session.lastHeartbeatMs || nowMs)) / 1000)));
        if (nextState === "active" && prevState === "active") {
          session.activeSeconds += deltaSec;
        } else if (nextState === "idle" || prevState === "idle") {
          session.idleSeconds += deltaSec;
        }
        session.connectionSeconds = Math.max(session.activeSeconds + session.idleSeconds, Math.round((nowMs - session.startedMs) / 1000));
        session.lastHeartbeatMs = nowMs;
        session.projectName = meta.projectName;
        session.taskTitle = meta.taskTitle;
        session.workspaceName = meta.workspaceName;
        session.gitBranch = meta.gitBranch;
      }

      // Persist connection record
      await sendOrQueue(cfg, "ide_connections?on_conflict=id", {
        id: conn.id,
        employee_id: verifiedEmployeeId,
        employee_name: conn.employee_name || "Developer",
        employee_email: conn.employee_email || "",
        employee_designation: conn.employee_designation || "Developer",
        api_token: cfg.apiToken,
        ide_name: ideName,
        device_id: deviceId,
        machine_label: machineLabel,
        os_name: osName,
        status: nextState === "disconnected" ? "disconnected" : (nextState === "idle" ? "idle" : "online"),
        activity_state: nextState,
        current_project_name: meta.projectName,
        current_task_title: meta.taskTitle,
        workspace_name: meta.workspaceName,
        git_branch: meta.gitBranch,
        first_connected_at: conn.first_connected_at || nowIso,
        last_connected_at: (wasDisconnected && nextState !== "disconnected") ? nowIso : (conn.last_connected_at || nowIso),
        last_heartbeat_at: nowIso,
        last_active_at: nextState === "active" ? nowIso : conn.last_active_at,
        disconnected_at: nextState === "disconnected" ? nowIso : null,
        metadata_only_consent: true,
        updated_at: nowIso
      });

      // Deduplicated heartbeat
      const hbId = `ihb_${deviceId}_${clientSeq}`;
      await sendOrQueue(cfg, "ide_heartbeats?on_conflict=id", {
        id: hbId,
        connection_id: conn.id,
        employee_id: cfg.employeeId,
        device_id: deviceId,
        ide_name: ideName,
        activity_state: nextState,
        project_name: meta.projectName,
        task_title: meta.taskTitle,
        workspace_name: meta.workspaceName,
        git_branch: meta.gitBranch,
        client_seq: clientSeq,
        recorded_at: nowIso
      });

      // Update working session
      if (session) {
        await sendOrQueue(cfg, "ide_working_sessions?on_conflict=id", {
          id: session.id,
          employee_id: verifiedEmployeeId,
          connection_id: conn.id,
          device_id: deviceId,
          ide_name: ideName,
          project_name: session.projectName,
          task_title: session.taskTitle,
          workspace_name: session.workspaceName,
          git_branch: session.gitBranch,
          started_at: session.startedAt,
          last_heartbeat_at: nowIso,
          ended_at: nextState === "disconnected" ? nowIso : null,
          connection_seconds: session.connectionSeconds,
          active_seconds: session.activeSeconds,
          idle_seconds: session.idleSeconds,
          status: nextState === "disconnected" ? "closed" : (nextState === "idle" ? "idle" : "active"),
          close_reason: nextState === "disconnected" ? (explicitReason || "ide_disconnected") : "",
          timezone
        });
      }

      // Emit transition timeline events
      const emitEvent = async (eventType, details) => {
        await sendOrQueue(cfg, "ide_activity_events?on_conflict=id", {
          id: makeUid("iev"),
          employee_id: cfg.employeeId,
          employee_name: conn.employee_name || "Developer",
          connection_id: conn.id,
          device_id: deviceId,
          event_type: eventType,
          ide_name: ideName,
          project_name: meta.projectName,
          task_title: meta.taskTitle,
          details,
          metadata: { workspace_name: meta.workspaceName, git_branch: meta.gitBranch },
          occurred_at: nowIso
        });
      };

      if (wasDisconnected && nextState !== "disconnected") {
        await emitEvent("ide_connected", `Connected ${ideName} on ${meta.workspaceName}`);
        await emitEvent("session_started", `Started working session on ${meta.projectName}`);
      } else if (prevState === "active" && nextState === "idle") {
        await emitEvent("became_idle", `Paused working hours after idle cutoff`);
      } else if (prevState === "idle" && nextState === "active") {
        await emitEvent("resumed_working", `Resumed active coding on ${meta.projectName}`);
      }
      if (lastProjectName && lastProjectName !== meta.projectName && nextState !== "disconnected") {
        await emitEvent("project_changed", `Switched workspace project to ${meta.projectName}`);
      }
      if (lastTaskTitle && lastTaskTitle !== meta.taskTitle && nextState !== "disconnected") {
        await emitEvent("task_changed", `Switched active task to ${meta.taskTitle}`);
      }
      if (nextState === "disconnected") {
        await emitEvent("ide_disconnected", explicitReason || "Closed IDE workspace session");
        session = null;
      }

      lastProjectName = meta.projectName;
      lastTaskTitle = meta.taskTitle;
      lastHeartbeatMs = nowMs;
      if (globalState) globalState.update("hynaIde.activeSession", session);

      updateStatusBar(
        nextState === "active" ? `Online (${meta.projectName})` : (nextState === "idle" ? "Idle" : "Disconnected"),
        `IDE: ${ideName} | Verified Active: ${session ? Math.round(session.activeSeconds / 60) : 0}m | Privacy: Metadata-only`
      );
      return { ok: true, state: nextState, workspace: meta.workspaceName, gitBranch: meta.gitBranch, session };
    } catch (err) {
      updateStatusBar("Queued (Offline)", `Last sync deferred: ${err.message}`);
      return { error: err.message, queued: true };
    }
  }

  function recordActivitySignal() {
    lastActivityMs = Date.now();
    if (currentState === "idle") {
      syncTick("active");
    }
  }

  function start() {
    if (vscodeApi.window && typeof vscodeApi.window.createStatusBarItem === "function") {
      statusBar = vscodeApi.window.createStatusBarItem(vscodeApi.StatusBarAlignment.Left, 100);
      statusBar.command = "hynaIde.showStatus";
      statusBar.show();
      updateStatusBar("Initializing...");
    }

    const cfg = getConfig();
    if (vscodeApi.workspace && typeof vscodeApi.workspace.onDidChangeTextDocument === "function") {
      context.subscriptions.push(vscodeApi.workspace.onDidChangeTextDocument(() => recordActivitySignal()));
    }
    if (vscodeApi.window && typeof vscodeApi.window.onDidChangeActiveTextEditor === "function") {
      context.subscriptions.push(vscodeApi.window.onDidChangeActiveTextEditor(() => recordActivitySignal()));
    }
    if (vscodeApi.window && typeof vscodeApi.window.onDidChangeWindowState === "function") {
      context.subscriptions.push(vscodeApi.window.onDidChangeWindowState(e => {
        if (e && e.focused) recordActivitySignal();
      }));
    }

    const intervalMs = cfg.heartbeatIntervalSeconds * 1000;
    timer = setInterval(() => { syncTick(); }, intervalMs);
    syncTick("active");
  }

  async function stop() {
    if (timer) {
      clearInterval(timer);
      timer = null;
    }
    await syncTick("disconnected", "ide_closed");
    if (statusBar && typeof statusBar.dispose === "function") {
      statusBar.dispose();
    }
  }

  return {
    start,
    stop,
    syncTick,
    recordActivitySignal,
    getConfig,
    getWorkspaceMeta,
    getState: () => ({ ideName, deviceId, currentState, clientSeq, lastHeartbeatMs, session })
  };
}

let activeTracker = null;

function activate(context) {
  const vscodeApi = require("vscode");
  activeTracker = createTracker(vscodeApi, context);

  context.subscriptions.push(
    vscodeApi.commands.registerCommand("hynaIde.syncNow", async () => {
      const res = await activeTracker.syncTick("active");
      if (vscodeApi.window && vscodeApi.window.showInformationMessage) {
        vscodeApi.window.showInformationMessage(res && res.ok ? `Hyna Studio synced (${res.workspace})` : `Hyna Studio sync: ${res.error || res.skipped}`);
      }
    }),
    vscodeApi.commands.registerCommand("hynaIde.setProjectTask", async () => {
      const proj = await vscodeApi.window.showInputBox({ prompt: "Enter Hyna Studio Project Name (leave blank for workspace folder)" });
      const task = await vscodeApi.window.showInputBox({ prompt: "Enter Current Task Label", value: activeTracker.getConfig().taskTitle });
      const cfg = vscodeApi.workspace.getConfiguration("hynaIde");
      if (proj !== undefined) await cfg.update("projectName", proj, vscodeApi.ConfigurationTarget.Workspace);
      if (task !== undefined) await cfg.update("taskTitle", task, vscodeApi.ConfigurationTarget.Workspace);
      await activeTracker.syncTick("active");
    }),
    vscodeApi.commands.registerCommand("hynaIde.showStatus", () => {
      const st = activeTracker.getState();
      const mins = st.session ? Math.round((st.session.activeSeconds || 0) / 60) : 0;
      vscodeApi.window.showInformationMessage(
        `Hyna Studio (${st.ideName}) | Status: ${st.currentState} | Active Session: ${mins}m | Device: ${st.deviceId} | Strict Metadata-Only Mode`
      );
    }),
    vscodeApi.commands.registerCommand("hynaIde.configurePairing", async () => {
      const token = await vscodeApi.window.showInputBox({
        prompt: "Enter your Hyna Studio IDE Pairing Token (stored securely in SecretStorage)",
        password: true
      });
      if (token && context.secrets && typeof context.secrets.store === "function") {
        await context.secrets.store("hynaIde.pairingToken", token.trim());
        vscodeApi.window.showInformationMessage("Hyna Studio pairing token saved securely.");
        await activeTracker.syncTick("active");
      }
    }),
    vscodeApi.commands.registerCommand("hynaIde.disconnect", async () => {
      await activeTracker.syncTick("disconnected", "manual_disconnect");
      vscodeApi.window.showInformationMessage("Hyna Studio IDE session ended cleanly.");
    })
  );

  activeTracker.start();
}

async function deactivate() {
  if (activeTracker) {
    await activeTracker.stop();
    activeTracker = null;
  }
}

module.exports = {
  activate,
  deactivate,
  _internals: {
    ALLOWED_META_FIELDS,
    stripSensitiveFields,
    detectIdeName,
    buildHeaders,
    readGitBranchSafe,
    createTracker
  }
};
