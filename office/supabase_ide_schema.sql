-- ============================================================================
-- Hyna Studio – Employee IDE Integration & Working Hours Schema (Supabase)
-- Privacy-by-design: stores connection & activity metadata ONLY.
-- NEVER stores source code, file contents, keystrokes, screenshots, clipboard,
-- terminal history, browsing history, or private AI conversations.
-- Safe to run multiple times in Supabase Dashboard -> SQL Editor.
-- ============================================================================

-- 1. IDE Connections (current connection & latest heartbeat per employee/device)
CREATE TABLE IF NOT EXISTS public.ide_connections (
  id TEXT PRIMARY KEY,
  employee_id TEXT REFERENCES public.employees(id) ON DELETE CASCADE,
  employee_name TEXT NOT NULL DEFAULT 'Employee',
  employee_email TEXT NOT NULL DEFAULT '',
  employee_designation TEXT NOT NULL DEFAULT 'Staff',
  api_token TEXT NOT NULL DEFAULT '',
  ide_name TEXT NOT NULL DEFAULT 'VS Code',
  device_id TEXT NOT NULL DEFAULT '',
  machine_label TEXT NOT NULL DEFAULT '',
  os_name TEXT NOT NULL DEFAULT '',
  status TEXT NOT NULL DEFAULT 'disconnected' CHECK (status IN ('online', 'idle', 'offline', 'disconnected')),
  activity_state TEXT NOT NULL DEFAULT 'idle' CHECK (activity_state IN ('active', 'idle', 'disconnected')),
  current_project_id TEXT DEFAULT NULL,
  current_project_name TEXT NOT NULL DEFAULT '',
  current_task_id TEXT DEFAULT NULL,
  current_task_title TEXT NOT NULL DEFAULT '',
  workspace_name TEXT NOT NULL DEFAULT '',
  git_branch TEXT NOT NULL DEFAULT '',
  first_connected_at TIMESTAMPTZ,
  last_connected_at TIMESTAMPTZ,
  last_heartbeat_at TIMESTAMPTZ,
  last_active_at TIMESTAMPTZ,
  disconnected_at TIMESTAMPTZ,
  metadata_only_consent BOOLEAN NOT NULL DEFAULT TRUE,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_ide_connections_emp ON public.ide_connections(employee_id);
CREATE INDEX IF NOT EXISTS idx_ide_connections_hb ON public.ide_connections(last_heartbeat_at DESC);

-- 2. Device Registrations
CREATE TABLE IF NOT EXISTS public.ide_devices (
  id TEXT PRIMARY KEY,
  employee_id TEXT REFERENCES public.employees(id) ON DELETE CASCADE,
  device_identifier TEXT NOT NULL,
  device_label TEXT NOT NULL DEFAULT '',
  ide_name TEXT NOT NULL DEFAULT 'VS Code',
  os_platform TEXT NOT NULL DEFAULT '',
  extension_version TEXT NOT NULL DEFAULT '1.0.0',
  is_revoked BOOLEAN NOT NULL DEFAULT FALSE,
  first_seen_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  last_seen_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_ide_devices_emp ON public.ide_devices(employee_id);

-- 3. Heartbeat Records (metadata-only, deduplicated by id & device timestamp)
CREATE TABLE IF NOT EXISTS public.ide_heartbeats (
  id TEXT PRIMARY KEY,
  connection_id TEXT REFERENCES public.ide_connections(id) ON DELETE CASCADE,
  employee_id TEXT REFERENCES public.employees(id) ON DELETE CASCADE,
  device_id TEXT NOT NULL DEFAULT '',
  ide_name TEXT NOT NULL DEFAULT 'VS Code',
  activity_state TEXT NOT NULL DEFAULT 'active' CHECK (activity_state IN ('active', 'idle', 'disconnected')),
  project_id TEXT DEFAULT NULL,
  project_name TEXT NOT NULL DEFAULT '',
  task_id TEXT DEFAULT NULL,
  task_title TEXT NOT NULL DEFAULT '',
  workspace_name TEXT NOT NULL DEFAULT '',
  git_branch TEXT NOT NULL DEFAULT '',
  client_seq BIGINT NOT NULL DEFAULT 0,
  recorded_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_ide_heartbeats_emp_time ON public.ide_heartbeats(employee_id, recorded_at DESC);

-- 4. Working Sessions (distinguishes wall-clock connection duration vs verified active seconds)
CREATE TABLE IF NOT EXISTS public.ide_working_sessions (
  id TEXT PRIMARY KEY,
  employee_id TEXT REFERENCES public.employees(id) ON DELETE CASCADE,
  connection_id TEXT DEFAULT NULL,
  device_id TEXT NOT NULL DEFAULT '',
  ide_name TEXT NOT NULL DEFAULT 'VS Code',
  project_id TEXT DEFAULT NULL,
  project_name TEXT NOT NULL DEFAULT '',
  task_id TEXT DEFAULT NULL,
  task_title TEXT NOT NULL DEFAULT '',
  workspace_name TEXT NOT NULL DEFAULT '',
  git_branch TEXT NOT NULL DEFAULT '',
  started_at TIMESTAMPTZ NOT NULL,
  last_heartbeat_at TIMESTAMPTZ NOT NULL,
  ended_at TIMESTAMPTZ DEFAULT NULL,
  connection_seconds INTEGER NOT NULL DEFAULT 0,
  active_seconds INTEGER NOT NULL DEFAULT 0,
  idle_seconds INTEGER NOT NULL DEFAULT 0,
  status TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'idle', 'closed', 'flagged')),
  flag_reason TEXT NOT NULL DEFAULT '',
  close_reason TEXT NOT NULL DEFAULT '',
  timezone TEXT NOT NULL DEFAULT 'Asia/Kolkata'
);

CREATE INDEX IF NOT EXISTS idx_ide_sessions_emp_start ON public.ide_working_sessions(employee_id, started_at DESC);
CREATE INDEX IF NOT EXISTS idx_ide_sessions_proj ON public.ide_working_sessions(project_id);

-- 5. Employee Activity Events Timeline
CREATE TABLE IF NOT EXISTS public.ide_activity_events (
  id TEXT PRIMARY KEY,
  employee_id TEXT REFERENCES public.employees(id) ON DELETE CASCADE,
  employee_name TEXT NOT NULL DEFAULT '',
  connection_id TEXT DEFAULT NULL,
  device_id TEXT NOT NULL DEFAULT '',
  event_type TEXT NOT NULL,
  ide_name TEXT NOT NULL DEFAULT 'VS Code',
  project_name TEXT NOT NULL DEFAULT '',
  task_title TEXT NOT NULL DEFAULT '',
  details TEXT NOT NULL DEFAULT '',
  metadata JSONB NOT NULL DEFAULT '{}'::jsonb,
  occurred_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_ide_events_emp_time ON public.ide_activity_events(employee_id, occurred_at DESC);

-- 6. Project & Task Associations (maps workspace folders / git repos to Hyna Studio projects & modules)
CREATE TABLE IF NOT EXISTS public.ide_project_task_associations (
  id TEXT PRIMARY KEY,
  employee_id TEXT REFERENCES public.employees(id) ON DELETE CASCADE,
  workspace_name TEXT NOT NULL DEFAULT '',
  git_branch TEXT NOT NULL DEFAULT '',
  project_id TEXT DEFAULT NULL,
  project_name TEXT NOT NULL DEFAULT '',
  task_id TEXT DEFAULT NULL,
  task_title TEXT NOT NULL DEFAULT '',
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 7. Working Hour Summaries (cached daily/weekly/monthly aggregates computed from verified sessions)
CREATE TABLE IF NOT EXISTS public.ide_working_hour_summaries (
  id TEXT PRIMARY KEY,
  employee_id TEXT REFERENCES public.employees(id) ON DELETE CASCADE,
  period_type TEXT NOT NULL CHECK (period_type IN ('daily', 'weekly', 'monthly')),
  period_key TEXT NOT NULL,
  project_id TEXT DEFAULT NULL,
  ide_name TEXT NOT NULL DEFAULT 'All',
  verified_active_seconds INTEGER NOT NULL DEFAULT 0,
  connection_seconds INTEGER NOT NULL DEFAULT 0,
  idle_seconds INTEGER NOT NULL DEFAULT 0,
  session_count INTEGER NOT NULL DEFAULT 0,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 8. Manual Time Corrections (employee-requested or admin-logged adjustments requiring approval)
CREATE TABLE IF NOT EXISTS public.ide_time_corrections (
  id TEXT PRIMARY KEY,
  employee_id TEXT REFERENCES public.employees(id) ON DELETE CASCADE,
  employee_name TEXT NOT NULL DEFAULT '',
  session_id TEXT DEFAULT NULL,
  target_date DATE NOT NULL,
  requested_minutes INTEGER NOT NULL DEFAULT 0,
  delta_minutes INTEGER NOT NULL DEFAULT 0,
  project_id TEXT DEFAULT NULL,
  project_name TEXT NOT NULL DEFAULT '',
  reason TEXT NOT NULL DEFAULT '',
  status TEXT NOT NULL DEFAULT 'Pending' CHECK (status IN ('Pending', 'Approved', 'Rejected')),
  requested_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  reviewed_by TEXT DEFAULT NULL,
  reviewed_at TIMESTAMPTZ DEFAULT NULL,
  review_note TEXT NOT NULL DEFAULT ''
);

-- 9. IDE Monitoring Configuration (idle timeout & working hour targets)
CREATE TABLE IF NOT EXISTS public.ide_settings (
  id TEXT PRIMARY KEY DEFAULT 'default',
  idle_timeout_seconds INTEGER NOT NULL DEFAULT 300,
  offline_timeout_seconds INTEGER NOT NULL DEFAULT 600,
  daily_target_hours NUMERIC(5,2) NOT NULL DEFAULT 8.00,
  weekly_target_hours NUMERIC(5,2) NOT NULL DEFAULT 40.00,
  monthly_target_hours NUMERIC(6,2) NOT NULL DEFAULT 160.00,
  timezone TEXT NOT NULL DEFAULT 'Asia/Kolkata',
  strict_privacy_mode BOOLEAN NOT NULL DEFAULT TRUE,
  updated_by TEXT NOT NULL DEFAULT 'ceo@hynastudio.com',
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 10. IDE Admin Security Audit Logs
CREATE TABLE IF NOT EXISTS public.ide_audit_logs (
  id TEXT PRIMARY KEY,
  actor_email TEXT NOT NULL DEFAULT '',
  actor_role TEXT NOT NULL DEFAULT 'ceo',
  action TEXT NOT NULL,
  target_id TEXT NOT NULL DEFAULT '',
  details TEXT NOT NULL DEFAULT '',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Row-Level Security Policies (for portal + metadata extension sync)
DO $$
DECLARE
  t text;
  tbls text[] := ARRAY[
    'ide_connections',
    'ide_devices',
    'ide_heartbeats',
    'ide_working_sessions',
    'ide_activity_events',
    'ide_project_task_associations',
    'ide_working_hour_summaries',
    'ide_time_corrections',
    'ide_settings',
    'ide_audit_logs'
  ];
BEGIN
  FOREACH t IN ARRAY tbls LOOP
    EXECUTE format('ALTER TABLE public.%I ENABLE ROW LEVEL SECURITY;', t);
    EXECUTE format('DROP POLICY IF EXISTS "Allow full IDE portal access" ON public.%I;', t);
    EXECUTE format(
      'CREATE POLICY "Allow full IDE portal access" ON public.%I FOR ALL TO anon, authenticated USING (true) WITH CHECK (true);',
      t
    );
  END LOOP;
END $$;
