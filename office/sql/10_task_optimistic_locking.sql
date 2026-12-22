-- ============================================================================
-- 10_task_optimistic_locking.sql
-- Optimistic concurrency control (versioning) for public.project_tasks.
-- - Adds version + updated_at columns to public.project_tasks.
-- - Blocks direct INSERT/UPDATE/DELETE from anon/authenticated that bypass
--   the versioned RPCs (hyna_save_project_task, hyna_delete_project_task,
--   hyna_transition_task_status).
-- - Uses SECURITY INVOKER on save/delete RPCs so existing RLS policies and
--   status-transition / XP triggers execute as the calling user.
-- Idempotent and safe to re-run.
-- ============================================================================

ALTER TABLE public.project_tasks
  ADD COLUMN IF NOT EXISTS version INTEGER NOT NULL DEFAULT 1;

ALTER TABLE public.project_tasks
  ADD COLUMN IF NOT EXISTS updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW();

-- Backfill any existing NULL versions safely
UPDATE public.project_tasks
   SET version = 1
 WHERE version IS NULL;

-- Trigger function:
-- 1) Block direct INSERT/UPDATE/DELETE from anon/authenticated that bypass the RPCs.
-- 2) Enforce version initialization (1) on INSERT and atomic increment on UPDATE.
CREATE OR REPLACE FUNCTION public.hyna_project_tasks_version_guard()
RETURNS TRIGGER
LANGUAGE plpgsql
SET search_path = public, pg_temp
AS $$
BEGIN
  IF current_user IN ('anon', 'authenticated')
     AND coalesce(current_setting('hyna.task_write_via_rpc', true), '') <> '1' THEN
    -- Allow ON DELETE CASCADE triggered by deleting a parent row in public.projects
    IF TG_OP = 'DELETE'
       AND OLD.project_id IS NOT NULL
       AND OLD.project_id = coalesce(current_setting('hyna.deleting_project_id', true), '') THEN
      RETURN OLD;
    END IF;
    RAISE EXCEPTION 'Direct writes to project_tasks are blocked; use hyna_save_project_task or hyna_delete_project_task'
      USING ERRCODE = '42501';
  END IF;

  IF TG_OP = 'INSERT' THEN
    NEW.version := 1;
    NEW.updated_at := NOW();
    RETURN NEW;
  ELSIF TG_OP = 'UPDATE' THEN
    NEW.version := coalesce(OLD.version, 1) + 1;
    NEW.updated_at := NOW();
    RETURN NEW;
  END IF;

  RETURN OLD;
END;
$$;

DROP TRIGGER IF EXISTS trg_hyna_project_tasks_version_guard ON public.project_tasks;
CREATE TRIGGER trg_hyna_project_tasks_version_guard
  BEFORE INSERT OR UPDATE OR DELETE ON public.project_tasks
  FOR EACH ROW
  EXECUTE FUNCTION public.hyna_project_tasks_version_guard();

-- Allow ON DELETE CASCADE from public.projects -> public.project_tasks
CREATE OR REPLACE FUNCTION public.hyna_projects_before_delete_cascade()
RETURNS TRIGGER
LANGUAGE plpgsql
SET search_path = public, pg_temp
AS $$
BEGIN
  PERFORM set_config('hyna.deleting_project_id', OLD.id, true);
  RETURN OLD;
END;
$$;

CREATE OR REPLACE FUNCTION public.hyna_projects_after_delete_cascade()
RETURNS TRIGGER
LANGUAGE plpgsql
SET search_path = public, pg_temp
AS $$
BEGIN
  PERFORM set_config('hyna.deleting_project_id', '', true);
  RETURN OLD;
END;
$$;

DROP TRIGGER IF EXISTS trg_hyna_projects_before_delete_cascade ON public.projects;
CREATE TRIGGER trg_hyna_projects_before_delete_cascade
  BEFORE DELETE ON public.projects
  FOR EACH ROW
  EXECUTE FUNCTION public.hyna_projects_before_delete_cascade();

DROP TRIGGER IF EXISTS trg_hyna_projects_after_delete_cascade ON public.projects;
CREATE TRIGGER trg_hyna_projects_after_delete_cascade
  AFTER DELETE ON public.projects
  FOR EACH ROW
  EXECUTE FUNCTION public.hyna_projects_after_delete_cascade();

-- SECURITY INVOKER save RPC: keeps all existing RLS policies and triggers
-- running as the authenticated caller, while enforcing expected_version.
CREATE OR REPLACE FUNCTION public.hyna_save_project_task(
  p_id TEXT,
  p_project_id TEXT,
  p_summary TEXT,
  p_type TEXT DEFAULT 'Task',
  p_priority TEXT DEFAULT 'Medium',
  p_assignee TEXT DEFAULT 'Unassigned',
  p_status TEXT DEFAULT 'To Do',
  p_expected_version INTEGER DEFAULT NULL
)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY INVOKER
SET search_path = public, pg_temp
AS $$
DECLARE
  v_existing public.project_tasks%ROWTYPE;
  v_saved public.project_tasks%ROWTYPE;
  v_clean_status TEXT := coalesce(nullif(btrim(p_status), ''), 'To Do');
BEGIN
  IF auth.uid() IS NULL THEN
    RETURN jsonb_build_object('ok', false, 'conflict', false, 'reason', 'unauthenticated');
  END IF;

  IF p_id IS NULL OR btrim(p_id) = '' OR p_project_id IS NULL OR btrim(p_project_id) = '' THEN
    RETURN jsonb_build_object('ok', false, 'conflict', false, 'reason', 'invalid_id');
  END IF;

  SELECT * INTO v_existing
    FROM public.project_tasks
   WHERE id = p_id
   FOR UPDATE;

  IF NOT FOUND THEN
    -- Caller expected an existing row, but it was deleted elsewhere
    IF p_expected_version IS NOT NULL AND p_expected_version > 0 THEN
      RETURN jsonb_build_object(
        'ok', false,
        'conflict', true,
        'reason', 'deleted_on_server',
        'server_row', NULL
      );
    END IF;

    PERFORM set_config('hyna.task_write_via_rpc', '1', true);
    INSERT INTO public.project_tasks (
      id, project_id, summary, type, priority, assignee, status
    ) VALUES (
      p_id,
      p_project_id,
      coalesce(nullif(p_summary, ''), 'Task'),
      coalesce(nullif(p_type, ''), 'Task'),
      coalesce(nullif(p_priority, ''), 'Medium'),
      coalesce(nullif(p_assignee, ''), 'Unassigned'),
      v_clean_status
    )
    RETURNING * INTO v_saved;

    RETURN jsonb_build_object(
      'ok', true,
      'conflict', false,
      'action', 'inserted',
      'row', to_jsonb(v_saved)
    );
  END IF;

  -- Row already exists: if caller thought it was a brand-new insert, report conflict
  IF p_expected_version IS NULL OR p_expected_version <= 0 THEN
    RETURN jsonb_build_object(
      'ok', false,
      'conflict', true,
      'reason', 'already_exists',
      'server_row', to_jsonb(v_existing)
    );
  END IF;

  -- Stale version check
  IF coalesce(v_existing.version, 1) <> p_expected_version THEN
    RETURN jsonb_build_object(
      'ok', false,
      'conflict', true,
      'reason', 'stale_version',
      'expected_version', p_expected_version,
      'server_version', coalesce(v_existing.version, 1),
      'server_row', to_jsonb(v_existing)
    );
  END IF;

  PERFORM set_config('hyna.task_write_via_rpc', '1', true);
  UPDATE public.project_tasks
     SET project_id = p_project_id,
         summary = coalesce(nullif(p_summary, ''), v_existing.summary),
         type = coalesce(nullif(p_type, ''), v_existing.type),
         priority = coalesce(nullif(p_priority, ''), v_existing.priority),
         assignee = coalesce(nullif(p_assignee, ''), v_existing.assignee),
         status = v_clean_status
   WHERE id = p_id
   RETURNING * INTO v_saved;

  RETURN jsonb_build_object(
    'ok', true,
    'conflict', false,
    'action', 'updated',
    'row', to_jsonb(v_saved)
  );
END;
$$;

REVOKE ALL ON FUNCTION public.hyna_save_project_task(TEXT, TEXT, TEXT, TEXT, TEXT, TEXT, TEXT, INTEGER) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.hyna_save_project_task(TEXT, TEXT, TEXT, TEXT, TEXT, TEXT, TEXT, INTEGER) TO authenticated;

-- SECURITY INVOKER delete RPC: refuses to delete if another browser modified the task
CREATE OR REPLACE FUNCTION public.hyna_delete_project_task(
  p_id TEXT,
  p_expected_version INTEGER
)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY INVOKER
SET search_path = public, pg_temp
AS $$
DECLARE
  v_existing public.project_tasks%ROWTYPE;
BEGIN
  IF auth.uid() IS NULL THEN
    RETURN jsonb_build_object('ok', false, 'conflict', false, 'reason', 'unauthenticated');
  END IF;

  IF p_id IS NULL OR btrim(p_id) = '' THEN
    RETURN jsonb_build_object('ok', false, 'conflict', false, 'reason', 'invalid_id');
  END IF;

  SELECT * INTO v_existing
    FROM public.project_tasks
   WHERE id = p_id
   FOR UPDATE;

  IF NOT FOUND THEN
    RETURN jsonb_build_object('ok', true, 'conflict', false, 'action', 'already_deleted');
  END IF;

  IF p_expected_version IS NULL OR coalesce(v_existing.version, 1) <> p_expected_version THEN
    RETURN jsonb_build_object(
      'ok', false,
      'conflict', true,
      'reason', 'stale_version',
      'expected_version', p_expected_version,
      'server_version', coalesce(v_existing.version, 1),
      'server_row', to_jsonb(v_existing)
    );
  END IF;

  PERFORM set_config('hyna.task_write_via_rpc', '1', true);
  DELETE FROM public.project_tasks WHERE id = p_id;

  RETURN jsonb_build_object('ok', true, 'conflict', false, 'action', 'deleted', 'id', p_id);
END;
$$;

REVOKE ALL ON FUNCTION public.hyna_delete_project_task(TEXT, INTEGER) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.hyna_delete_project_task(TEXT, INTEGER) TO authenticated;

-- Keep hyna_transition_task_status working under the version guard trigger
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
  RETURN jsonb_build_object('ok', TRUE, 'id', p_task_id, 'status', p_new_status, 'version', v_saved.version);
END;
$$;
