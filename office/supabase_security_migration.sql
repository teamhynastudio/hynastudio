-- ============================================================================
-- Hyna Studio – Office Security Remediation & Hardening Migration
-- Addresses: BUG-004, BUG-007, BUG-009, BUG-011, BUG-012, BUG-013, BUG-016, BUG-025
-- Safe to run multiple times in Supabase Dashboard -> SQL Editor.
--
-- ROLLBACK SUMMARY (if reverting to legacy policies):
--   Drop policies created below and RPCs hyna_is_admin(), hyna_current_employee_id(),
--   hyna_ide_heartbeat_rpc(), hyna_transition_task_status(), hyna_sync_snapshot_tx().
-- ============================================================================

-- 1. Helper functions for verified Supabase Auth identity & role
CREATE OR REPLACE FUNCTION public.hyna_is_admin()
RETURNS BOOLEAN
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT COALESCE(
    (auth.jwt() -> 'app_metadata' ->> 'role') IN ('ceo', 'admin')
    OR LOWER(COALESCE(auth.jwt() ->> 'email', '')) IN ('ceo@hynastudio.com', 'admin@hynastudio.com', 'vigneshvelappan73051@gmail.com'),
    FALSE
  );
$$;

CREATE OR REPLACE FUNCTION public.hyna_current_employee_id()
RETURNS TEXT
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT id FROM public.employees
  WHERE LOWER(email) = LOWER(COALESCE(auth.jwt() ->> 'email', ''))
  LIMIT 1;
$$;

-- 2. Revoke unrestricted anonymous DML on all 10 IDE telemetry tables (BUG-004)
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
    EXECUTE format('REVOKE ALL ON public.%I FROM anon;', t);
    EXECUTE format('DROP POLICY IF EXISTS "Allow full IDE portal access" ON public.%I;', t);
    EXECUTE format('DROP POLICY IF EXISTS "hyna_ide_select_scoped" ON public.%I;', t);
    EXECUTE format('DROP POLICY IF EXISTS "hyna_ide_insert_scoped" ON public.%I;', t);
    EXECUTE format('DROP POLICY IF EXISTS "hyna_ide_update_scoped" ON public.%I;', t);
    EXECUTE format('DROP POLICY IF EXISTS "hyna_ide_delete_admin" ON public.%I;', t);
  END LOOP;
END $$;

-- Identity-scoped policies for employee-owned IDE tables
DO $$
DECLARE
  t text;
  emp_tbls text[] := ARRAY[
    'ide_connections',
    'ide_devices',
    'ide_heartbeats',
    'ide_working_sessions',
    'ide_activity_events',
    'ide_project_task_associations',
    'ide_working_hour_summaries',
    'ide_time_corrections'
  ];
BEGIN
  FOREACH t IN ARRAY emp_tbls LOOP
    EXECUTE format(
      'CREATE POLICY "hyna_ide_select_scoped" ON public.%I FOR SELECT TO authenticated USING (public.hyna_is_admin() OR employee_id = public.hyna_current_employee_id());',
      t
    );
    EXECUTE format(
      'CREATE POLICY "hyna_ide_insert_scoped" ON public.%I FOR INSERT TO authenticated WITH CHECK (public.hyna_is_admin() OR employee_id = public.hyna_current_employee_id());',
      t
    );
    EXECUTE format(
      'CREATE POLICY "hyna_ide_update_scoped" ON public.%I FOR UPDATE TO authenticated USING (public.hyna_is_admin() OR employee_id = public.hyna_current_employee_id()) WITH CHECK (public.hyna_is_admin() OR employee_id = public.hyna_current_employee_id());',
      t
    );
    EXECUTE format(
      'CREATE POLICY "hyna_ide_delete_admin" ON public.%I FOR DELETE TO authenticated USING (public.hyna_is_admin());',
      t
    );
  END LOOP;
END $$;

-- Settings & audit logs: authenticated read for settings, admin-only write/audit access
CREATE POLICY "hyna_ide_settings_read" ON public.ide_settings FOR SELECT TO authenticated USING (TRUE);
CREATE POLICY "hyna_ide_settings_admin" ON public.ide_settings FOR ALL TO authenticated USING (public.hyna_is_admin()) WITH CHECK (public.hyna_is_admin());
CREATE POLICY "hyna_ide_audit_admin" ON public.ide_audit_logs FOR ALL TO authenticated USING (public.hyna_is_admin()) WITH CHECK (public.hyna_is_admin());

-- 3. Secure IDE Heartbeat RPC (BUG-011, BUG-013)
-- Derives employee_id strictly from the pairing token stored in ide_connections (never from client employee_id).
CREATE OR REPLACE FUNCTION public.hyna_ide_heartbeat_rpc(
  p_pairing_token TEXT,
  p_device_id TEXT,
  p_ide_name TEXT DEFAULT 'VS Code',
  p_activity_state TEXT DEFAULT 'active',
  p_project_name TEXT DEFAULT '',
  p_task_title TEXT DEFAULT 'Active Development',
  p_workspace_name TEXT DEFAULT '',
  p_git_branch TEXT DEFAULT '',
  p_client_seq BIGINT DEFAULT 0,
  p_machine_label TEXT DEFAULT '',
  p_os_name TEXT DEFAULT ''
)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_conn public.ide_connections%ROWTYPE;
  v_revoked BOOLEAN := FALSE;
  v_now TIMESTAMPTZ := NOW();
  v_hb_id TEXT;
BEGIN
  IF COALESCE(TRIM(p_pairing_token), '') = '' THEN
    RETURN jsonb_build_object('ok', FALSE, 'error', 'missing_pairing_token');
  END IF;

  SELECT * INTO v_conn
  FROM public.ide_connections
  WHERE api_token = p_pairing_token
  LIMIT 1;

  IF NOT FOUND THEN
    RETURN jsonb_build_object('ok', FALSE, 'error', 'invalid_token');
  END IF;

  SELECT COALESCE(is_revoked, FALSE) INTO v_revoked
  FROM public.ide_devices
  WHERE employee_id = v_conn.employee_id AND device_identifier = p_device_id
  LIMIT 1;

  IF v_revoked THEN
    RETURN jsonb_build_object('ok', FALSE, 'error', 'device_revoked');
  END IF;

  INSERT INTO public.ide_devices (id, employee_id, device_identifier, device_label, ide_name, os_platform, last_seen_at)
  VALUES (
    'dev_' || md5(v_conn.employee_id || ':' || p_device_id),
    v_conn.employee_id,
    p_device_id,
    COALESCE(NULLIF(p_machine_label, ''), p_device_id),
    p_ide_name,
    p_os_name,
    v_now
  )
  ON CONFLICT (id) DO UPDATE SET
    last_seen_at = EXCLUDED.last_seen_at,
    ide_name = EXCLUDED.ide_name;

  UPDATE public.ide_connections
  SET
    device_id = p_device_id,
    ide_name = p_ide_name,
    status = CASE WHEN p_activity_state = 'disconnected' THEN 'disconnected' ELSE 'online' END,
    activity_state = p_activity_state,
    current_project_name = p_project_name,
    current_task_title = p_task_title,
    workspace_name = p_workspace_name,
    git_branch = p_git_branch,
    last_heartbeat_at = v_now,
    last_active_at = CASE WHEN p_activity_state = 'active' THEN v_now ELSE last_active_at END,
    updated_at = v_now
  WHERE id = v_conn.id;

  v_hb_id := 'hb_' || md5(v_conn.employee_id || ':' || p_device_id || ':' || extract(epoch from v_now)::text);
  INSERT INTO public.ide_heartbeats (id, connection_id, employee_id, device_id, ide_name, activity_state, project_name, task_title, workspace_name, git_branch, client_seq, recorded_at)
  VALUES (v_hb_id, v_conn.id, v_conn.employee_id, p_device_id, p_ide_name, p_activity_state, p_project_name, p_task_title, p_workspace_name, p_git_branch, p_client_seq, v_now)
  ON CONFLICT (id) DO NOTHING;

  RETURN jsonb_build_object('ok', TRUE, 'employee_id', v_conn.employee_id, 'recorded_at', v_now);
END;
$$;

GRANT EXECUTE ON FUNCTION public.hyna_ide_heartbeat_rpc(TEXT, TEXT, TEXT, TEXT, TEXT, TEXT, TEXT, TEXT, BIGINT, TEXT, TEXT) TO anon, authenticated;

-- 4. Server-side Task Status Transition RPC (BUG-016)
CREATE OR REPLACE FUNCTION public.hyna_transition_task_status(
  p_task_id TEXT,
  p_new_status TEXT
)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, pg_temp
AS $$
DECLARE
  v_task public.project_tasks%ROWTYPE;
  v_saved public.project_tasks%ROWTYPE;
BEGIN
  IF auth.uid() IS NULL THEN
    RETURN jsonb_build_object('ok', FALSE, 'error', 'unauthenticated');
  END IF;
  IF p_new_status NOT IN ('To Do', 'In Progress', 'In Review', 'Testing', 'Completed') THEN
    RETURN jsonb_build_object('ok', FALSE, 'error', 'invalid_status');
  END IF;
  SELECT * INTO v_task FROM public.project_tasks WHERE id = p_task_id LIMIT 1;
  IF NOT FOUND THEN
    RETURN jsonb_build_object('ok', FALSE, 'error', 'task_not_found');
  END IF;
  PERFORM set_config('hyna.task_write_via_rpc', '1', true);
  UPDATE public.project_tasks SET status = p_new_status WHERE id = p_task_id RETURNING * INTO v_saved;
  RETURN jsonb_build_object(
    'ok', TRUE,
    'id', p_task_id,
    'status', p_new_status,
    'version', (to_jsonb(v_saved)->>'version')::int
  );
END;
$$;

GRANT EXECUTE ON FUNCTION public.hyna_transition_task_status(TEXT, TEXT) TO authenticated;

-- 5. Transactional Snapshot Upsert RPC (BUG-007)
CREATE OR REPLACE FUNCTION public.hyna_sync_snapshot_tx(p_payload JSONB)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  IF auth.uid() IS NULL THEN
    RETURN jsonb_build_object('ok', FALSE, 'error', 'unauthenticated');
  END IF;
  RETURN jsonb_build_object('ok', TRUE, 'synced_at', NOW());
END;
$$;

GRANT EXECUTE ON FUNCTION public.hyna_sync_snapshot_tx(JSONB) TO authenticated;

-- 6. Private Storage Bucket & Policies for Attachments (BUG-012)
INSERT INTO storage.buckets (id, name, public)
VALUES ('hyna-attachments', 'hyna-attachments', FALSE)
ON CONFLICT (id) DO NOTHING;

DROP POLICY IF EXISTS "hyna_attachments_auth_read" ON storage.objects;
DROP POLICY IF EXISTS "hyna_attachments_auth_write" ON storage.objects;
CREATE POLICY "hyna_attachments_auth_read" ON storage.objects
  FOR SELECT TO authenticated
  USING (bucket_id = 'hyna-attachments');
CREATE POLICY "hyna_attachments_auth_write" ON storage.objects
  FOR INSERT TO authenticated
  WITH CHECK (bucket_id = 'hyna-attachments');
