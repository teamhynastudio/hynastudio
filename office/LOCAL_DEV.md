# Local Development Guide — Hyna Studio Office Portal

The Office portal (`office/`) is a static HTML/vanilla JS application deployed on Vercel with `vercel.json` in the repository root. Its pages load shared scripts using root-absolute paths (`/office/hyna_security.js`, `/office/hyna_supabase.js`) and redirect to `/office/index.html`, `/office/admin.html`, or `/office/employee.html` so that trailing-slash routes on Vercel work cleanly.

> **Important:** `localhost` / `127.0.0.1` starts with no active Supabase session and no cached `localStorage` data (`hyna_office_db_v1`). Always start at **`/office/index.html`** and log in first — do not open `admin.html`, `admin-portal.html`, or `employee.html` directly before signing in.

## Three Ways to Run Locally

### (a) VS Code Live Server with the Repository Root Opened
1. Open the **repository root** folder (`hynastudio/`) in VS Code. The root `.vscode/settings.json` configures `liveServer.settings.root` to `"/"` on port `5501`.
2. Right-click `office/index.html` and select **Open with Live Server**.
3. Open `http://127.0.0.1:5501/office/index.html` and log in.

### (b) VS Code Live Server with `office/` Opened
1. Open the **`office/`** folder in VS Code.
2. `office/.vscode/settings.json` mounts `"./"` at `"/office"` on port `5501` (`"liveServer.settings.mount": [["/office", "./"]]`) so `/office/...` script paths and redirects resolve.
3. Right-click `index.html` and select **Open with Live Server**, then navigate to `http://127.0.0.1:5501/office/index.html` and log in.

### (c) Node Dev Server (`dev-server.js`)
Run from `office/`:
```bash
npm run dev
```
(or `node dev-server.js`). This serves the repository root on port `5500` and mirrors the `vercel.json` rewrites. Open `http://localhost:5500/office/` and log in.

## Note on Live Reload & CSP
The portal enforces a strict `Content-Security-Policy` (shared with production) that restricts `connect-src` to `'self'`, Supabase, and EmailJS. Because Live Server's WebSocket live-reload connection is not whitelisted in `connect-src`, automatic live reload may be blocked by the browser CSP — use a manual refresh (**F5** / **Ctrl+R** / **Cmd+R**) after editing files.
