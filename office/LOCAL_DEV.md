# Local Development Guide — Hyna Studio Office Portal

The Office portal (`office/`) is a static HTML/vanilla JS application deployed on Vercel with `vercel.json` in the repository root. Each page computes `window.HYNA_BASE` at startup:
- `'/office/'` when served under `/office/...` (Vercel production or repo-root servers),
- `p.substring(0, p.lastIndexOf('/') + 1)` (the folder of the current page) when served from `office/` directly or any parent folder.

> **Important:**
> - `localhost` / `127.0.0.1` starts with no active Supabase session and no cached `localStorage` data (`hyna_office_db_v1`). Always start at the login page (**`index.html`**) and log in first — do not open `admin.html`, `admin-portal.html`, or `employee.html` directly before signing in.
> - Do **not** open HTML files by double-clicking (`file://`); always serve them over HTTP using Live Server (**Go Live**) or `dev-server.js`.

## Three Ways to Run Locally

### (a) VS Code Live Server with the Repository Root Opened
1. Open the **repository root** folder (`hynastudio/`) in VS Code.
2. Right-click `office/index.html` and select **Open with Live Server**.
3. Open `http://127.0.0.1:5501/office/index.html` and log in. (`HYNA_BASE` resolves to `'/office/'`.)

### (b) VS Code Live Server with `office/` (or a Parent Folder) Opened
1. Open the **`office/`** folder (or any parent folder) in VS Code.
2. Right-click `index.html` and select **Open with Live Server**.
3. Open `http://127.0.0.1:5501/index.html` (or the served subfolder URL) and log in. (`HYNA_BASE` resolves to the folder containing the current page.)

### (c) Node Dev Server (`dev-server.js`)
Run from `office/`:
```bash
npm run dev
```
(or `node dev-server.js`). This serves the repository root on port `5500` and mirrors the `vercel.json` rewrites. Open `http://localhost:5500/office/` and log in.

## Note on Live Reload & CSP
The portal enforces a strict `Content-Security-Policy` (shared with production) that restricts `connect-src` to `'self'`, Supabase, and EmailJS. Because Live Server's WebSocket live-reload connection is not whitelisted in `connect-src`, automatic live reload may be blocked by the browser CSP — use a manual refresh (**F5** / **Ctrl+R** / **Cmd+R**) after editing files.
