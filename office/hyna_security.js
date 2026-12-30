(function (global) {
  "use strict";

  const AUTH_STORAGE_KEY = "hyna_auth_session";
  const ADMIN_EMAIL = "team.hynastudio@gmail.com";
  const REFRESH_LOCK_KEY = "hyna_refresh_lock_v1";
  const REFRESH_TIMEOUT_MS = 15000;
  const RATE_LIMIT_KEY = "hyna_login_rl_v1";
  const MAX_LOGIN_ATTEMPTS = 5;
  const BASE_LOCKOUT_MS = 60 * 1000;
  const VERIFY_CACHE_TTL_MS = 15 * 1000;

  let _lastVerifiedUser = null;
  let _lastVerifiedAt = 0;
  let _lastVerifiedToken = null;
  let _refreshTimer = null;
  let _refreshPromise = null;
  let _crossTabBound = false;
  let _visibilityBound = false;
  const _tabId = "tab_" + Math.random().toString(36).slice(2) + "_" + Date.now();

  function getSupabaseConfig() {
    if (global.HynaSupabase && typeof global.HynaSupabase.getPublicConfig === "function") {
      return global.HynaSupabase.getPublicConfig();
    }
    return {
      url: "https://dswfycotgaqcxmzhvfkg.supabase.co",
      anonKey: "sb_publishable_uZXU9WKEoRkxk4VJRQ9Ibg_LiSsdiM3"
    };
  }

  function buildAuthHeaders(extra) {
    const cfg = getSupabaseConfig();
    const h = {
      "apikey": cfg.anonKey,
      "Content-Type": "application/json"
    };
    return Object.assign(h, extra || {});
  }

  function escapeHtml(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function sanitizeText(str, maxLen) {
    const cleaned = String(str == null ? "" : str)
      .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "")
      .trim();
    return maxLen && cleaned.length > maxLen ? cleaned.slice(0, maxLen) : cleaned;
  }

  function redactSensitive(input) {
    if (!input || typeof input !== "object") return input;
    const secretKeys = new Set([
      "password", "temp_password", "new_password", "confirm_password",
      "access_token", "refresh_token", "api_token", "authorization", "apikey", "token"
    ]);
    if (Array.isArray(input)) {
      return input.map(item => redactSensitive(item));
    }
    const out = {};
    Object.keys(input).forEach(k => {
      if (secretKeys.has(String(k).toLowerCase())) {
        out[k] = "[REDACTED]";
      } else if (input[k] && typeof input[k] === "object") {
        out[k] = redactSensitive(input[k]);
      } else {
        out[k] = input[k];
      }
    });
    return out;
  }

  function isSafeAttachmentUrl(rawUrl) {
    const url = String(rawUrl || "").trim();
    if (!url) return false;
    if (/^(javascript|vbscript|file):/i.test(url)) return false;
    if (/^data:/i.test(url)) {
      // Strictly allow safe raster images and PDFs only (never data:text/html or data:image/svg+xml)
      return /^data:(application\/pdf|image\/(png|jpeg|jpg|gif|webp));base64,[A-Za-z0-9+/=]+$/i.test(url);
    }
    if (/^blob:/i.test(url)) return true;
    try {
      const parsed = new URL(url, (global.location && global.location.origin) || "https://www.hynastudio.com");
      if (parsed.protocol !== "https:" && parsed.protocol !== "http:") return false;
      const host = parsed.hostname.toLowerCase();
      return (
        host === "www.hynastudio.com" ||
        host === "hynastudio.com" ||
        host.endsWith(".supabase.co") ||
        host === "localhost" ||
        host === "127.0.0.1"
      );
    } catch (e) {
      return false;
    }
  }

  function dataUrlToBlobUrl(dataUrl) {
    if (!/^data:[^;]+;base64,/i.test(dataUrl) || typeof atob !== "function" || typeof Blob === "undefined" || typeof URL === "undefined") {
      return null;
    }
    const parts = dataUrl.split(",");
    const mimeMatch = parts[0].match(/^data:([^;]+);base64$/i);
    const mime = mimeMatch ? mimeMatch[1] : "application/octet-stream";
    const bin = atob(parts[1]);
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    return URL.createObjectURL(new Blob([bytes], { type: mime }));
  }

  function createSafeAttachmentElement(rawUrl, fileName) {
    if (!isSafeAttachmentUrl(rawUrl)) {
      const err = global.document.createElement("div");
      err.textContent = "Blocked unsafe or untrusted attachment URL.";
      err.style.cssText = "padding:18px;color:#dc2626;font-weight:700;font-size:13px";
      return { element: err, revoke: function () {} };
    }
    const isImg = /^data:image\//i.test(rawUrl) || /\.(png|jpe?g|gif|webp)$/i.test(String(fileName || ""));
    if (isImg) {
      const img = global.document.createElement("img");
      img.src = rawUrl;
      img.alt = sanitizeText(fileName || "Attachment", 120);
      img.style.cssText = "max-width:100%;max-height:74vh;border-radius:10px;box-shadow:0 6px 20px rgba(15,23,42,.12)";
      return { element: img, revoke: function () {} };
    }
    const blobUrl = /^data:application\/pdf/i.test(rawUrl) ? dataUrlToBlobUrl(rawUrl) : null;
    const iframe = global.document.createElement("iframe");
    iframe.src = blobUrl || rawUrl;
    iframe.title = sanitizeText(fileName || "Document Preview", 120);
    iframe.setAttribute("sandbox", "allow-same-origin");
    iframe.setAttribute("referrerpolicy", "no-referrer");
    iframe.style.cssText = "width:100%;height:72vh;border:1px solid #e2e8f0;border-radius:10px;background:#fff";
    return {
      element: iframe,
      revoke: function () {
        if (blobUrl && typeof URL !== "undefined" && typeof URL.revokeObjectURL === "function") {
          try { URL.revokeObjectURL(blobUrl); } catch (e) { /* ignore */ }
        }
      }
    };
  }

  function validateUploadFile(file, opts) {
    const options = opts || {};
    const maxBytes = options.maxBytes || (5 * 1024 * 1024);
    const allowedExts = options.allowedExts || [".pdf", ".png", ".jpg", ".jpeg", ".webp", ".gif"];
    if (!file || !file.name) return { ok: false, error: "No file selected" };
    if (file.size > maxBytes) {
      return { ok: false, error: `File exceeds maximum size of ${Math.round(maxBytes / (1024 * 1024))} MB` };
    }
    const lowerName = String(file.name).toLowerCase();
    const hasExt = allowedExts.some(ext => lowerName.endsWith(ext));
    if (!hasExt) {
      return { ok: false, error: `Unsupported file type. Allowed: ${allowedExts.join(", ")}` };
    }
    if (/\.(html?|svg|js|mjs|exe|sh|bat|cmd|ps1|php)$/i.test(lowerName)) {
      return { ok: false, error: "Executable or active script file types are prohibited" };
    }
    return { ok: true };
  }

  async function verifyFileMagicBytes(file) {
    const baseCheck = validateUploadFile(file);
    if (!baseCheck.ok) return baseCheck;
    if (!file || typeof file.slice !== "function" || typeof file.slice(0, 12).arrayBuffer !== "function") {
      return { ok: true };
    }
    try {
      const buf = new Uint8Array(await file.slice(0, 12).arrayBuffer());
      const lower = String(file.name || "").toLowerCase();
      if (lower.endsWith(".pdf")) {
        const sig = String.fromCharCode(buf[0] || 0, buf[1] || 0, buf[2] || 0, buf[3] || 0);
        if (sig !== "%PDF") return { ok: false, error: "File content does not match PDF header (%PDF)" };
      } else if (lower.endsWith(".png")) {
        if (!(buf[0] === 0x89 && buf[1] === 0x50 && buf[2] === 0x4E && buf[3] === 0x47)) {
          return { ok: false, error: "File content does not match PNG signature" };
        }
      } else if (lower.endsWith(".jpg") || lower.endsWith(".jpeg")) {
        if (!(buf[0] === 0xFF && buf[1] === 0xD8 && buf[2] === 0xFF)) {
          return { ok: false, error: "File content does not match JPEG signature" };
        }
      } else if (lower.endsWith(".gif")) {
        const sig = String.fromCharCode(buf[0] || 0, buf[1] || 0, buf[2] || 0);
        if (sig !== "GIF") return { ok: false, error: "File content does not match GIF signature" };
      } else if (lower.endsWith(".webp")) {
        const riff = String.fromCharCode(buf[0] || 0, buf[1] || 0, buf[2] || 0, buf[3] || 0);
        const webp = String.fromCharCode(buf[8] || 0, buf[9] || 0, buf[10] || 0, buf[11] || 0);
        if (riff !== "RIFF" || webp !== "WEBP") return { ok: false, error: "File content does not match WEBP signature" };
      }
      return { ok: true };
    } catch (e) {
      return { ok: false, error: "Unable to verify file signature" };
    }
  }

  function getRateLimitState(email) {
    try {
      const raw = global.localStorage && global.localStorage.getItem(RATE_LIMIT_KEY);
      const map = raw ? JSON.parse(raw) : {};
      const key = String(email || "_global").trim().toLowerCase();
      return map[key] || { count: 0, lockedUntil: 0 };
    } catch (e) {
      return { count: 0, lockedUntil: 0 };
    }
  }

  function setRateLimitState(email, state) {
    try {
      if (!global.localStorage) return;
      const raw = global.localStorage.getItem(RATE_LIMIT_KEY);
      const map = raw ? JSON.parse(raw) : {};
      const key = String(email || "_global").trim().toLowerCase();
      map[key] = state;
      global.localStorage.setItem(RATE_LIMIT_KEY, JSON.stringify(map));
    } catch (e) { /* ignore storage errors */ }
  }

  function checkRateLimit(email) {
    const st = getRateLimitState(email);
    const now = Date.now();
    if (st.lockedUntil && st.lockedUntil > now) {
      const secs = Math.ceil((st.lockedUntil - now) / 1000);
      return { allowed: false, retryAfterSeconds: secs, message: `Too many failed attempts. Try again in ${secs}s.` };
    }
    return { allowed: true };
  }

  function recordFailedAttempt(email) {
    const st = getRateLimitState(email);
    const nextCount = (st.count || 0) + 1;
    let lockedUntil = 0;
    if (nextCount >= MAX_LOGIN_ATTEMPTS) {
      const mult = Math.pow(2, Math.min(4, nextCount - MAX_LOGIN_ATTEMPTS));
      lockedUntil = Date.now() + BASE_LOCKOUT_MS * mult;
    }
    setRateLimitState(email, { count: nextCount, lockedUntil });
  }

  function clearRateLimit(email) {
    setRateLimitState(email, { count: 0, lockedUntil: 0 });
  }

  function getAuthStorage() {
    try {
      if (global.localStorage) return global.localStorage;
    } catch (e) { /* ignore */ }
    try {
      if (global.sessionStorage) return global.sessionStorage;
    } catch (e) { /* ignore */ }
    return null;
  }

  function getStoredAuthSession() {
    try {
      const st = getAuthStorage();
      const raw = st && st.getItem(AUTH_STORAGE_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch (e) {
      return null;
    }
  }

  function saveStoredAuthSession(sess) {
    try {
      const st = getAuthStorage();
      if (!st) return;
      if (!sess) {
        st.removeItem(AUTH_STORAGE_KEY);
      } else {
        const em = sess.user && sess.user.email ? sess.user.email : (sess.email || "");
        st.setItem(AUTH_STORAGE_KEY, JSON.stringify({
          access_token: sess.access_token || "",
          refresh_token: sess.refresh_token || "",
          expires_at: Number(sess.expires_at) || 0,
          user_id: sess.user && sess.user.id ? sess.user.id : (sess.user_id || ""),
          email: em,
          role: isAdminEmail(em) ? "admin" : "employee"
        }));
      }
    } catch (e) { /* ignore */ }
  }

  function clearAllAuthState() {
    _lastVerifiedUser = null;
    _lastVerifiedAt = 0;
    _lastVerifiedToken = null;
    if (_refreshTimer && global.clearTimeout) {
      global.clearTimeout(_refreshTimer);
      _refreshTimer = null;
    }
    const keys = [
      "hyna_auth_session",
      "hyna_role",
      "hyna_user_email",
      "hyna_user_id",
      "hyna_user_name",
      "hyna_auth_verified",
      "hyna_transition_in"
    ];
    try {
      if (global.localStorage) {
        keys.concat(["hyna_remember_email", REFRESH_LOCK_KEY]).forEach(k => {
          global.localStorage.removeItem(k);
        });
      }
      if (global.sessionStorage) {
        keys.forEach(k => {
          global.sessionStorage.removeItem(k);
        });
      }
    } catch (e) { /* ignore */ }
  }

  async function signInWithPassword(email, password) {
    const cleanEmail = sanitizeText(email, 160).toLowerCase();
    const rl = checkRateLimit(cleanEmail);
    if (!rl.allowed) {
      return { ok: false, error: rl.message, rateLimited: true };
    }
    const cfg = getSupabaseConfig();
    if (typeof global.fetch !== "function") {
      return { ok: false, error: "Network client unavailable" };
    }
    try {
      const res = await global.fetch(cfg.url + "/auth/v1/token?grant_type=password", {
        method: "POST",
        headers: buildAuthHeaders(),
        body: JSON.stringify({ email: cleanEmail, password: String(password || "") })
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data || !data.access_token) {
        recordFailedAttempt(cleanEmail);
        return {
          ok: false,
          status: res.status,
          error: (data && (data.error_description || data.msg || data.message)) || "Invalid email or password"
        };
      }
      clearRateLimit(cleanEmail);
      const expiresAt = data.expires_at ? Number(data.expires_at) * 1000 : (Date.now() + ((Number(data.expires_in) || 3600) * 1000));
      const sessionObj = {
        access_token: data.access_token,
        refresh_token: data.refresh_token || "",
        expires_at: expiresAt,
        user: data.user || { email: cleanEmail }
      };
      saveStoredAuthSession(sessionObj);
      _lastVerifiedUser = data.user || null;
      _lastVerifiedAt = Date.now();
      _lastVerifiedToken = sessionObj.access_token || null;
      return { ok: true, session: sessionObj, user: data.user || null };
    } catch (err) {
      const msg = (err && err.message) || "";
      if (/failed to fetch|networkerror|load failed/i.test(msg)) {
        return {
          ok: false,
          networkError: true,
          error: "Unable to reach the authentication server. Check your internet connection or verify that the Supabase project is active."
        };
      }
      return { ok: false, error: msg || "Authentication request failed" };
    }
  }

  function sleepMs(ms) {
    return new Promise(resolve => {
      if (typeof global.setTimeout === "function") global.setTimeout(resolve, ms);
      else resolve();
    });
  }

  async function withRefreshLock(fn) {
    if (global.navigator && global.navigator.locks && typeof global.navigator.locks.request === "function") {
      return await global.navigator.locks.request("hyna_auth_refresh_lock", fn);
    }
    const st = getAuthStorage();
    const lockTtl = REFRESH_TIMEOUT_MS + 1000;
    if (st) {
      const deadline = Date.now() + lockTtl;
      while (Date.now() < deadline) {
        let lock = null;
        try {
          const rawLock = st.getItem(REFRESH_LOCK_KEY);
          lock = rawLock ? JSON.parse(rawLock) : null;
        } catch (e) { lock = null; }
        if (!lock || lock.owner === _tabId || !lock.expiresAt || lock.expiresAt <= Date.now()) {
          break;
        }
        await sleepMs(150);
      }
      try {
        st.setItem(REFRESH_LOCK_KEY, JSON.stringify({ owner: _tabId, expiresAt: Date.now() + lockTtl }));
      } catch (e) { /* ignore */ }
    }
    try {
      return await fn();
    } finally {
      if (st) {
        try {
          const cur = st.getItem(REFRESH_LOCK_KEY);
          const parsed = cur ? JSON.parse(cur) : null;
          if (parsed && parsed.owner === _tabId) st.removeItem(REFRESH_LOCK_KEY);
        } catch (e) { /* ignore */ }
      }
    }
  }

  async function refreshAuthSession(opts) {
    const force = Boolean(opts && opts.force);
    const failedAccessToken = (opts && opts.failedAccessToken) || "";
    if (_refreshPromise && !force) return _refreshPromise;

    const runRefresh = async () => {
      let sess = getStoredAuthSession();
      if (!sess || !sess.refresh_token || typeof global.fetch !== "function") {
        return { ok: false, rejected: true };
      }
      if (!force && sess.expires_at && sess.expires_at > Date.now() + 90000) {
        return { ok: true, session: sess };
      }
      if (force && failedAccessToken && sess.access_token && sess.access_token !== failedAccessToken) {
        return { ok: true, session: sess };
      }

      return await withRefreshLock(async () => {
        // Re-read the latest token from localStorage right before calling /token
        sess = getStoredAuthSession();
        if (!sess || !sess.refresh_token) {
          return { ok: false, rejected: true };
        }
        if (!force && sess.expires_at && sess.expires_at > Date.now() + 90000) {
          return { ok: true, session: sess };
        }
        if (force && failedAccessToken && sess.access_token && sess.access_token !== failedAccessToken) {
          return { ok: true, session: sess };
        }

        const cfg = getSupabaseConfig();
        const ctrl = typeof global.AbortController === "function" ? new global.AbortController() : null;
        let timer = null;
        const timeoutPromise = new Promise((_, reject) => {
          if (typeof global.setTimeout === "function") {
            timer = global.setTimeout(() => {
              if (ctrl) {
                try { ctrl.abort(); } catch (e) { /* ignore */ }
              }
              reject(new Error("Refresh request timed out"));
            }, REFRESH_TIMEOUT_MS);
          }
        });
        try {
          const fetchOpts = {
            method: "POST",
            headers: buildAuthHeaders(),
            body: JSON.stringify({ refresh_token: sess.refresh_token })
          };
          if (ctrl) fetchOpts.signal = ctrl.signal;
          const res = await Promise.race([
            global.fetch(cfg.url + "/auth/v1/token?grant_type=refresh_token", fetchOpts),
            timeoutPromise
          ]);
          const data = await res.json().catch(() => null);
          if (res.status >= 500) {
            return { ok: false, networkError: true, status: res.status };
          }
          if (!res.ok || !data || !data.access_token) {
            return { ok: false, rejected: true, status: res.status };
          }
          const nextSess = {
            access_token: data.access_token,
            refresh_token: data.refresh_token || sess.refresh_token,
            expires_at: data.expires_at ? Number(data.expires_at) * 1000 : (Date.now() + ((Number(data.expires_in) || 3600) * 1000)),
            user: data.user || { email: sess.email, id: sess.user_id, app_metadata: sess.role ? { role: sess.role } : {} }
          };
          saveStoredAuthSession(nextSess);
          return { ok: true, session: nextSess };
        } catch (e) {
          return { ok: false, networkError: true };
        } finally {
          if (timer && typeof global.clearTimeout === "function") {
            global.clearTimeout(timer);
          }
        }
      });
    };

    if (force) {
      return await runRefresh();
    }
    _refreshPromise = runRefresh();
    try {
      return await _refreshPromise;
    } finally {
      _refreshPromise = null;
    }
  }

  function isAdminEmail(email) {
    return String(email || "").trim().toLowerCase() === ADMIN_EMAIL;
  }

  function deriveRoleFromVerifiedUser(user) {
    if (!user) return "";
    return isAdminEmail(user.email) ? "admin" : "employee";
  }

  function isAdminSession(sessOrUser) {
    const src = sessOrUser || getStoredAuthSession();
    if (!src) return false;
    const em = (src.user && src.user.email) || src.email || "";
    return isAdminEmail(em);
  }

  function getPortalForVerifiedSession(sessOrUser) {
    const base = global.HYNA_BASE || "/office/";
    return base + (isAdminSession(sessOrUser) ? "admin-portal.html" : "employee.html");
  }

  async function verifyServerSession(allowedRoles) {
    const sess = getStoredAuthSession();
    if (!sess || (!sess.access_token && !sess.refresh_token)) {
      return { ok: false, reason: "no_session" };
    }
    const now = Date.now();
    if (!sess.access_token || (sess.expires_at && sess.expires_at <= now + 60000)) {
      const refRes = await refreshAuthSession();
      if (!refRes || !refRes.ok) {
        if (refRes && refRes.networkError) {
          return { ok: false, reason: "network_error", networkError: true };
        }
        clearAllAuthState();
        return { ok: false, reason: "expired" };
      }
    }
    let activeSess = getStoredAuthSession();
    if (!activeSess || !activeSess.access_token) {
      return { ok: false, reason: "no_session" };
    }
    if (_lastVerifiedUser && _lastVerifiedToken === activeSess.access_token && (now - _lastVerifiedAt) < VERIFY_CACHE_TTL_MS) {
      const cachedRole = deriveRoleFromVerifiedUser(_lastVerifiedUser);
      if (Array.isArray(allowedRoles) && allowedRoles.length && !allowedRoles.includes(cachedRole)) {
        return { ok: false, reason: "forbidden", role: cachedRole };
      }
      return { ok: true, user: _lastVerifiedUser, role: cachedRole };
    }
    if (typeof global.fetch !== "function") {
      return { ok: false, reason: "no_fetch" };
    }
    const cfg = getSupabaseConfig();
    try {
      let res = await global.fetch(cfg.url + "/auth/v1/user", {
        method: "GET",
        headers: buildAuthHeaders({ "Authorization": "Bearer " + activeSess.access_token })
      });
      if (res.status === 401 || res.status === 403) {
        const refRes = await refreshAuthSession({ force: true, failedAccessToken: activeSess.access_token });
        if (refRes && refRes.ok) {
          activeSess = getStoredAuthSession();
          res = await global.fetch(cfg.url + "/auth/v1/user", {
            method: "GET",
            headers: buildAuthHeaders({ "Authorization": "Bearer " + activeSess.access_token })
          });
        } else if (refRes && refRes.networkError) {
          return { ok: false, reason: "network_error", networkError: true };
        } else {
          clearAllAuthState();
          return { ok: false, reason: "invalid_token" };
        }
      }
      if (res.status >= 500) {
        return { ok: false, reason: "network_error", networkError: true };
      }
      if (!res.ok) {
        clearAllAuthState();
        return { ok: false, reason: "invalid_token" };
      }
      const user = await res.json();
      if (!user || !user.email) {
        clearAllAuthState();
        return { ok: false, reason: "invalid_user" };
      }
      _lastVerifiedUser = user;
      _lastVerifiedAt = Date.now();
      _lastVerifiedToken = activeSess.access_token;
      const verifiedRole = deriveRoleFromVerifiedUser(user);
      if (Array.isArray(allowedRoles) && allowedRoles.length && !allowedRoles.includes(verifiedRole)) {
        return { ok: false, reason: "forbidden", role: verifiedRole };
      }
      return { ok: true, user, role: verifiedRole };
    } catch (e) {
      return { ok: false, reason: "network_error", networkError: true };
    }
  }

  async function provisionEmployeeAuth(email, password, name) {
    const cleanEmail = sanitizeText(email, 160).toLowerCase();
    const cleanPass = String(password || "").trim();
    if (!cleanEmail || !cleanPass) {
      return { ok: false, error: "Email and temporary password are required." };
    }
    const cfg = getSupabaseConfig();
    if (typeof global.fetch !== "function") {
      return { ok: false, error: "Network client unavailable." };
    }
    try {
      const res = await global.fetch(cfg.url + "/auth/v1/signup", {
        method: "POST",
        headers: buildAuthHeaders(),
        body: JSON.stringify({
          email: cleanEmail,
          password: cleanPass,
          data: { name: sanitizeText(name || "", 120), role: "employee" }
        })
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        const msg = (data && (data.msg || data.error_description || data.message)) || ("HTTP " + res.status);
        if (/already registered|already exists/i.test(msg)) {
          return { ok: true, alreadyExists: true };
        }
        return { ok: false, error: msg };
      }
      return { ok: true, user: data.user || null };
    } catch (err) {
      return { ok: false, error: (err && err.message) || "Failed to provision auth user" };
    }
  }

  async function sendPasswordReset(email) {
    const cleanEmail = sanitizeText(email, 160).toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      return { ok: false, error: "Please enter a valid email address" };
    }
    const cfg = getSupabaseConfig();
    try {
      await global.fetch(cfg.url + "/auth/v1/recover", {
        method: "POST",
        headers: buildAuthHeaders(),
        body: JSON.stringify({ email: cleanEmail })
      });
      return { ok: true, message: "If an account exists for that email, a password reset link has been sent." };
    } catch (e) {
      return { ok: false, error: "Unable to send password reset request right now." };
    }
  }

  async function updateAuthenticatedPassword(newPassword) {
    const sess = getStoredAuthSession();
    if (!sess || !sess.access_token) {
      return { ok: false, error: "Active authenticated session required to update password" };
    }
    const cfg = getSupabaseConfig();
    try {
      const res = await global.fetch(cfg.url + "/auth/v1/user", {
        method: "PUT",
        headers: buildAuthHeaders({ "Authorization": "Bearer " + sess.access_token }),
        body: JSON.stringify({ password: String(newPassword || "") })
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        return { ok: false, error: (data && (data.msg || data.message)) || "Failed to update password" };
      }
      return { ok: true };
    } catch (e) {
      return { ok: false, error: "Network error updating password" };
    }
  }

  async function performLogout(redirectUrl) {
    const sess = getStoredAuthSession();
    const cfg = getSupabaseConfig();
    if (sess && sess.access_token && typeof global.fetch === "function") {
      try {
        await global.fetch(cfg.url + "/auth/v1/logout", {
          method: "POST",
          headers: buildAuthHeaders({ "Authorization": "Bearer " + sess.access_token })
        });
      } catch (e) { /* proceed with local cleanup */ }
    }
    clearAllAuthState();
    if (global.location && typeof global.location.replace === "function") {
      global.location.replace(redirectUrl || ((global.HYNA_BASE || "/office/") + "index.html"));
    }
  }

  function scheduleTokenRefresh(redirectUrl) {
    if (_refreshTimer && global.clearTimeout) {
      global.clearTimeout(_refreshTimer);
      _refreshTimer = null;
    }
    if (typeof global.setTimeout !== "function") return;
    const sess = getStoredAuthSession();
    if (!sess || !sess.refresh_token) return;
    const target = redirectUrl || ((global.HYNA_BASE || "/office/") + "index.html");
    const msUntilRefresh = sess.expires_at ? (sess.expires_at - Date.now() - 90000) : (5 * 60 * 1000);
    // Cap timer at 5 minutes so browser throttling does not miss expiry, min 15s
    const delay = Math.min(5 * 60 * 1000, Math.max(15 * 1000, msUntilRefresh));
    _refreshTimer = global.setTimeout(async () => {
      const cur = getStoredAuthSession();
      if (!cur || !cur.refresh_token) return;
      if (!cur.expires_at || cur.expires_at <= Date.now() + 90000) {
        const res = await refreshAuthSession();
        if (res && res.rejected) {
          clearAllAuthState();
          if (global.location && typeof global.location.replace === "function") {
            global.location.replace(target);
          }
          return;
        }
      }
      scheduleTokenRefresh(target);
    }, delay);
  }

  function initCrossTabAuthSync(redirectUrl) {
    const target = redirectUrl || ((global.HYNA_BASE || "/office/") + "index.html");
    scheduleTokenRefresh(target);
    if (!_visibilityBound && global.document && typeof global.document.addEventListener === "function") {
      _visibilityBound = true;
      global.document.addEventListener("visibilitychange", () => {
        if (global.document.visibilityState === "visible") {
          const cur = getStoredAuthSession();
          if (cur && cur.expires_at && cur.expires_at <= Date.now() + 90000) {
            refreshAuthSession().then(res => {
              if (res && res.rejected) {
                clearAllAuthState();
                if (global.location && typeof global.location.replace === "function") {
                  global.location.replace(target);
                }
              } else {
                scheduleTokenRefresh(target);
              }
            });
          } else {
            scheduleTokenRefresh(target);
          }
        }
      });
    }
    if (_crossTabBound || !global.addEventListener) return;
    _crossTabBound = true;
    global.addEventListener("storage", e => {
      if (!e || e.key !== AUTH_STORAGE_KEY) return;
      if (e.newValue) {
        // Another tab refreshed the token; reschedule our refresh timer
        scheduleTokenRefresh(target);
        return;
      }
      _lastVerifiedUser = null;
      _lastVerifiedAt = 0;
      if (_refreshTimer && global.clearTimeout) {
        global.clearTimeout(_refreshTimer);
        _refreshTimer = null;
      }
      try {
        const p = (global.location && global.location.pathname) || "";
        const onLoginPage = p === "/office" || p === "/office/" || /\/index\.html$/i.test(p);
        if (!onLoginPage && global.location && typeof global.location.replace === "function") {
          global.location.replace(target);
        }
      } catch (err) { /* ignore */ }
    });
  }

  function paginateArray(items, page, pageSize) {
    const list = Array.isArray(items) ? items : [];
    const size = Math.max(1, Number(pageSize) || 20);
    const totalItems = list.length;
    const totalPages = Math.max(1, Math.ceil(totalItems / size));
    const currentPage = Math.min(Math.max(1, Number(page) || 1), totalPages);
    const start = (currentPage - 1) * size;
    return {
      items: list.slice(start, start + size),
      page: currentPage,
      pageSize: size,
      totalItems,
      totalPages,
      hasPrev: currentPage > 1,
      hasNext: currentPage < totalPages
    };
  }

  const api = {
    AUTH_STORAGE_KEY,
    ADMIN_EMAIL,
    REFRESH_LOCK_KEY,
    isAdminEmail,
    isAdminSession,
    getPortalForVerifiedSession,
    initCrossTabAuthSync,
    scheduleTokenRefresh,
    escapeHtml,
    sanitizeText,
    redactSensitive,
    isSafeAttachmentUrl,
    createSafeAttachmentElement,
    validateUploadFile,
    verifyFileMagicBytes,
    checkRateLimit,
    recordFailedAttempt,
    clearRateLimit,
    getStoredAuthSession,
    saveStoredAuthSession,
    clearAllAuthState,
    signInWithPassword,
    refreshAuthSession,
    verifyServerSession,
    deriveRoleFromVerifiedUser,
    sendPasswordReset,
    provisionEmployeeAuth,
    updateAuthenticatedPassword,
    performLogout,
    paginateArray
  };

  if (typeof module !== "undefined" && module.exports) {
    module.exports = api;
  }
  global.HynaSecurity = api;
})(typeof window !== "undefined" ? window : globalThis);
