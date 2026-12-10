# Hyna Studio – IDE Integration Extension

Companion metadata-only telemetry extension for **VS Code**, **Cursor**, and **Antigravity**, connected to the **Hyna Studio Employee IDE Operations Dashboard**.

## Strict Privacy Guarantee

This extension collects **connection & activity metadata ONLY**:
- IDE client name (`VS Code` / `Cursor` / `Antigravity`)
- Unique anonymized workstation/installation `device_id`
- Activity state (`active`, `idle`, `disconnected`) & heartbeat timestamps
- Workspace folder **basename** and Git branch name (from `.git/HEAD`)
- Configured project name & task label

This extension **NEVER** collects or transmits:
- Source code or file contents
- Keystrokes
- Screenshots or screen recordings
- Clipboard contents
- Terminal commands or shell history
- Personal browsing history
- Private AI conversations or prompts

## 1. Deploy Database Schema in Supabase

Run `/Users/mac/hynastudio/office/supabase_ide_schema.sql` once in **Supabase Dashboard → SQL Editor** to create the 10 telemetry & compliance tables (`ide_connections`, `ide_devices`, `ide_heartbeats`, `ide_working_sessions`, `ide_activity_events`, `ide_project_task_associations`, `ide_working_hour_summaries`, `ide_time_corrections`, `ide_settings`, `ide_audit_logs`).

## 2. Provision Employee Pairing Token

1. Sign in to `office/admin.html` as CEO / Admin.
2. Open **IDE Integration** in the sidebar under **Work Management**.
3. Click **IDE Pairing** → select the employee → click **Generate / Rotate Token** → click **Copy Settings JSON**.
   *(Employees can also copy their own config under **Settings → My IDE Integration** in `office/employee.html`.)*

## 3. Configure & Install in VS Code / Cursor / Antigravity

Paste the copied settings into your IDE User `settings.json`:

```json
{
  "hynaIde.supabaseUrl": "https://dswfycotgaqcxmzhvfkg.supabase.co",
  "hynaIde.supabaseAnonKey": "<YOUR_SUPABASE_PUBLISHABLE_KEY>",
  "hynaIde.employeeId": "<YOUR_EMPLOYEE_ID>",
  "hynaIde.apiToken": "<YOUR_API_PAIRING_TOKEN>",
  "hynaIde.heartbeatIntervalSeconds": 60,
  "hynaIde.idleTimeoutSeconds": 300
}
```

### Local Installation (Any OS)

Link or copy this directory into your IDE extensions folder:
- **VS Code**: `~/.vscode/extensions/hyna-studio-ide`
- **Cursor**: `~/.cursor/extensions/hyna-studio-ide`
- **Antigravity**: `~/.antigravity/extensions/hyna-studio-ide`

Then reload your IDE window (`Developer: Reload Window`). The status bar at the bottom left displays `Hyna IDE: Online (<workspace>)`.
