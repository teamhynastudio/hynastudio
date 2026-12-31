-- ============================================================================
-- 12_sync_snapshot_no_tasks_and_task_rls.sql
-- 1. Redefines hyna_sync_project_snapshot so it NEVER inserts, updates, or
--    deletes public.project_tasks (p_tasks is ignored; tasks are saved only
--    through hyna_save_project_task / hyna_delete_project_task). Keeps all
--    existing permission checks and project/module/file persistence.
-- 2. Ensures hyna_soft_delete_project_tasks enforces project membership/admin
--    permissions and bumps project_tasks.version.
-- 3. Restores minimal project-scoped employee RLS policies on project_tasks
--    (dropped by 08_project_data_integrity.sql) so SECURITY INVOKER
--    hyna_save_project_task / hyna_delete_project_task work for project members.
-- Idempotent and safe to re-run. Do not run on live without testing first.
-- ============================================================================

CREATE OR REPLACE FUNCTION public.hyna_sync_project_snapshot(
  p_project JSONB,
  p_expected_version BIGINT,
  p_members JSONB,
  p_modules JSONB,
  p_assignments JSONB,
  p_tasks JSONB,
  p_milestones JSONB,
  p_risks JSONB,
  p_audit JSONB,
  p_documents JSONB,
  p_xp_transactions JSONB
)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = pg_catalog, public, pg_temp
AS $$
DECLARE
  v_project_id TEXT;
  v_project public.projects%ROWTYPE;
  v_employee_id TEXT;
  v_employee_name TEXT;
  v_email TEXT;
  v_version BIGINT;
  v_amount NUMERIC;
  v_start DATE;
  v_deadline DATE;
  v_item JSONB;
BEGIN
  v_project_id := p_project ->> 'id';
  v_email := LOWER(COALESCE(auth.jwt() ->> 'email', ''));
  v_employee_id := public.hyna_current_employee_id();

  IF auth.uid() IS NULL THEN
    RETURN jsonb_build_object('ok', FALSE, 'error', 'unauthenticated');
  END IF;
  IF COALESCE(v_project_id, '') !~ '^[A-Za-z0-9][A-Za-z0-9_-]{0,127}$'
     OR p_expected_version IS NULL OR p_expected_version < 0
     OR jsonb_typeof(p_project) <> 'object' THEN
    RETURN jsonb_build_object('ok', FALSE, 'error', 'invalid_project_snapshot');
  END IF;
  IF jsonb_typeof(COALESCE(p_members, '[]'::jsonb)) <> 'array'
     OR jsonb_typeof(COALESCE(p_modules, '[]'::jsonb)) <> 'array'
     OR jsonb_typeof(COALESCE(p_assignments, '[]'::jsonb)) <> 'array'
     OR jsonb_typeof(COALESCE(p_tasks, '[]'::jsonb)) <> 'array'
     OR jsonb_typeof(COALESCE(p_milestones, '[]'::jsonb)) <> 'array'
     OR jsonb_typeof(COALESCE(p_risks, '[]'::jsonb)) <> 'array'
     OR jsonb_typeof(COALESCE(p_audit, '[]'::jsonb)) <> 'array'
     OR jsonb_typeof(COALESCE(p_documents, '[]'::jsonb)) <> 'array'
     OR jsonb_typeof(COALESCE(p_xp_transactions, '[]'::jsonb)) <> 'array' THEN
    RETURN jsonb_build_object('ok', FALSE, 'error', 'invalid_project_child_arrays');
  END IF;

  IF p_expected_version = 0 THEN
    IF NOT public.hyna_is_admin() THEN
      RETURN jsonb_build_object('ok', FALSE, 'error', 'admin_required_for_project_creation');
    END IF;
    SELECT * INTO v_project FROM public.projects WHERE id = v_project_id FOR UPDATE;
    IF FOUND THEN
      IF LOWER(COALESCE(v_project.created_by, '')) = v_email
         AND v_project.name = p_project ->> 'name'
         AND v_project.key = p_project ->> 'key' THEN
        RETURN jsonb_build_object('ok', TRUE, 'id', v_project_id, 'version', v_project.version, 'idempotent', TRUE);
      END IF;
      RETURN jsonb_build_object('ok', FALSE, 'conflict', TRUE, 'error', 'project_id_already_exists');
    END IF;
    IF COALESCE(TRIM(p_project ->> 'name'), '') = '' THEN
      RETURN jsonb_build_object('ok', FALSE, 'error', 'project_name_required');
    END IF;

    v_amount := NULLIF(REGEXP_REPLACE(COALESCE(p_project ->> 'amount', ''), '[^0-9.-]', '', 'g'), '')::NUMERIC;
    v_start := CASE
      WHEN COALESCE(p_project ->> 'start_date', '') ~ '^\d{4}-\d{2}-\d{2}$' THEN (p_project ->> 'start_date')::DATE
      WHEN COALESCE(p_project ->> 'start_date', '') ~ '^\d{1,2}/\d{1,2}/\d{4}$' THEN TO_DATE(p_project ->> 'start_date', 'DD/MM/YYYY')
      ELSE NULL
    END;
    v_deadline := CASE
      WHEN COALESCE(p_project ->> 'deadline', '') ~ '^\d{4}-\d{2}-\d{2}$' THEN (p_project ->> 'deadline')::DATE
      WHEN COALESCE(p_project ->> 'deadline', '') ~ '^\d{1,2}/\d{1,2}/\d{4}$' THEN TO_DATE(p_project ->> 'deadline', 'DD/MM/YYYY')
      ELSE NULL
    END;

    INSERT INTO public.projects (
      id, key, name, description, icon, start_date, deadline, amount, status,
      project_type, assignment_type, client_name, health, priority, lead_id,
      lead_name, allocated_count, progress, total_modules, completed_modules,
      docs, completed_at, created_by, created_at, updated_at, version
    ) VALUES (
      v_project_id, COALESCE(p_project ->> 'key', 'PROJ'), p_project ->> 'name',
      COALESCE(p_project ->> 'description', ''), COALESCE(p_project ->> 'icon', '🚀'),
      v_start::TEXT, v_deadline::TEXT, COALESCE(v_amount, 0)::TEXT, COALESCE(p_project ->> 'status', 'Planning'),
      COALESCE(p_project ->> 'project_type', 'Application'),
      COALESCE(p_project ->> 'assignment_type', 'Teams'),
      COALESCE(p_project ->> 'client_name', ''), COALESCE(p_project ->> 'health', 'ON TRACK'),
      COALESCE(p_project ->> 'priority', 'Medium'), NULLIF(p_project ->> 'lead_id', ''),
      COALESCE(p_project ->> 'lead_name', 'Unassigned'),
      COALESCE(NULLIF(p_project ->> 'allocated_count', '')::INTEGER, 0),
      COALESCE(NULLIF(p_project ->> 'progress', '')::INTEGER, 0),
      COALESCE(NULLIF(p_project ->> 'total_modules', '')::INTEGER, 0),
      COALESCE(NULLIF(p_project ->> 'completed_modules', '')::INTEGER, 0),
      COALESCE(p_project ->> 'docs', ''),
      NULLIF(p_project ->> 'completed_at', '')::TIMESTAMPTZ,
      COALESCE(NULLIF(p_project ->> 'created_by', ''), v_email), NOW(), NOW(), 1
    );
    v_version := 1;
    IF NULLIF(p_project ->> 'lead_id', '') IS NOT NULL
       AND EXISTS (SELECT 1 FROM public.employees e WHERE e.id = p_project ->> 'lead_id') THEN
      INSERT INTO public.project_members (
        id, project_id, employee_id, role, weekly_capacity, assigned_by, assigned_at
      )
      VALUES (
        'lead_' || MD5(v_project_id), v_project_id, p_project ->> 'lead_id',
        'lead', 40, v_email, NOW()
      )
      ON CONFLICT (id) DO NOTHING;
    END IF;
  ELSE
    SELECT * INTO v_project FROM public.projects
    WHERE id = v_project_id AND deleted_at IS NULL
    FOR UPDATE;
    IF NOT FOUND THEN
      RETURN jsonb_build_object('ok', FALSE, 'error', 'active_project_not_found');
    END IF;
    IF v_project.version <> p_expected_version THEN
      RETURN jsonb_build_object('ok', FALSE, 'conflict', TRUE, 'error', 'project_revision_conflict', 'version', v_project.version);
    END IF;
    IF NOT public.hyna_is_admin()
       AND v_project.lead_id IS DISTINCT FROM v_employee_id
       AND NOT EXISTS (
         SELECT 1 FROM public.project_members pm
         WHERE pm.project_id = v_project_id AND pm.employee_id = v_employee_id
       ) THEN
      RETURN jsonb_build_object('ok', FALSE, 'error', 'project_membership_required');
    END IF;
    SELECT e.name INTO v_employee_name FROM public.employees e WHERE e.id = v_employee_id;
    IF NOT public.hyna_is_admin() AND (
      jsonb_array_length(COALESCE(p_members, '[]'::JSONB)) > 0
      OR jsonb_array_length(COALESCE(p_milestones, '[]'::JSONB)) > 0
      OR jsonb_array_length(COALESCE(p_risks, '[]'::JSONB)) > 0
      OR jsonb_array_length(COALESCE(p_xp_transactions, '[]'::JSONB)) > 0
    ) THEN
      RETURN jsonb_build_object('ok', FALSE, 'error', 'project_snapshot_contains_admin_only_changes');
    END IF;

    v_amount := NULLIF(REGEXP_REPLACE(COALESCE(p_project ->> 'amount', ''), '[^0-9.-]', '', 'g'), '')::NUMERIC;
    v_start := CASE
      WHEN COALESCE(p_project ->> 'start_date', '') ~ '^\d{4}-\d{2}-\d{2}$' THEN (p_project ->> 'start_date')::DATE
      WHEN COALESCE(p_project ->> 'start_date', '') ~ '^\d{1,2}/\d{1,2}/\d{4}$' THEN TO_DATE(p_project ->> 'start_date', 'DD/MM/YYYY')
      ELSE NULL
    END;
    v_deadline := CASE
      WHEN COALESCE(p_project ->> 'deadline', '') ~ '^\d{4}-\d{2}-\d{2}$' THEN (p_project ->> 'deadline')::DATE
      WHEN COALESCE(p_project ->> 'deadline', '') ~ '^\d{1,2}/\d{1,2}/\d{4}$' THEN TO_DATE(p_project ->> 'deadline', 'DD/MM/YYYY')
      ELSE NULL
    END;

    IF public.hyna_is_admin() THEN
      UPDATE public.projects SET
        key = COALESCE(p_project ->> 'key', key),
        name = COALESCE(NULLIF(p_project ->> 'name', ''), name),
        description = COALESCE(p_project ->> 'description', description),
        icon = COALESCE(p_project ->> 'icon', icon),
        start_date = COALESCE(v_start::TEXT, start_date),
        deadline = COALESCE(v_deadline::TEXT, deadline),
        amount = COALESCE(v_amount::TEXT, amount),
        status = COALESCE(p_project ->> 'status', status),
        project_type = COALESCE(p_project ->> 'project_type', project_type),
        assignment_type = COALESCE(p_project ->> 'assignment_type', assignment_type),
        client_name = COALESCE(p_project ->> 'client_name', client_name),
        health = COALESCE(p_project ->> 'health', health),
        priority = COALESCE(p_project ->> 'priority', priority),
        lead_id = CASE WHEN p_project ? 'lead_id' THEN NULLIF(p_project ->> 'lead_id', '') ELSE lead_id END,
        lead_name = COALESCE(p_project ->> 'lead_name', lead_name),
        allocated_count = COALESCE(NULLIF(p_project ->> 'allocated_count', '')::INTEGER, allocated_count),
        progress = COALESCE(NULLIF(p_project ->> 'progress', '')::INTEGER, progress),
        total_modules = COALESCE(NULLIF(p_project ->> 'total_modules', '')::INTEGER, total_modules),
        completed_modules = COALESCE(NULLIF(p_project ->> 'completed_modules', '')::INTEGER, completed_modules),
        docs = COALESCE(p_project ->> 'docs', docs),
        completed_at = CASE WHEN p_project ? 'completed_at' THEN NULLIF(p_project ->> 'completed_at', '')::TIMESTAMPTZ ELSE completed_at END,
        updated_at = NOW(),
        version = version + 1
      WHERE id = v_project_id;
    ELSE
      UPDATE public.projects SET
        progress = COALESCE(NULLIF(p_project ->> 'progress', '')::INTEGER, progress),
        total_modules = COALESCE(NULLIF(p_project ->> 'total_modules', '')::INTEGER, total_modules),
        completed_modules = COALESCE(NULLIF(p_project ->> 'completed_modules', '')::INTEGER, completed_modules),
        updated_at = NOW(),
        version = version + 1
      WHERE id = v_project_id;
    END IF;
    v_version := v_project.version + 1;
  END IF;

  IF EXISTS (
    SELECT 1 FROM jsonb_array_elements(COALESCE(p_members, '[]'::JSONB)) AS x
    WHERE x ->> 'project_id' <> v_project_id OR COALESCE(x ->> 'id', '') !~ '^[A-Za-z0-9][A-Za-z0-9_-]{0,127}$'
  ) OR EXISTS (
    SELECT 1 FROM jsonb_array_elements(COALESCE(p_modules, '[]'::JSONB)) AS x
    WHERE x ->> 'project_id' <> v_project_id OR COALESCE(x ->> 'id', '') !~ '^[A-Za-z0-9][A-Za-z0-9_-]{0,127}$'
  ) OR EXISTS (
    SELECT 1 FROM jsonb_array_elements(COALESCE(p_assignments, '[]'::JSONB)) AS x
    WHERE x ->> 'project_id' <> v_project_id OR COALESCE(x ->> 'id', '') !~ '^[A-Za-z0-9][A-Za-z0-9_-]{0,127}$'
  ) OR EXISTS (
    SELECT 1 FROM jsonb_array_elements(COALESCE(p_milestones, '[]'::JSONB)) AS x
    WHERE x ->> 'project_id' <> v_project_id OR COALESCE(x ->> 'id', '') !~ '^[A-Za-z0-9][A-Za-z0-9_-]{0,127}$'
  ) OR EXISTS (
    SELECT 1 FROM jsonb_array_elements(COALESCE(p_risks, '[]'::JSONB)) AS x
    WHERE x ->> 'project_id' <> v_project_id OR COALESCE(x ->> 'id', '') !~ '^[A-Za-z0-9][A-Za-z0-9_-]{0,127}$'
  ) OR EXISTS (
    SELECT 1 FROM jsonb_array_elements(COALESCE(p_audit, '[]'::JSONB)) AS x
    WHERE x ->> 'project_id' <> v_project_id OR COALESCE(x ->> 'id', '') !~ '^[A-Za-z0-9][A-Za-z0-9_-]{0,127}$'
  ) OR EXISTS (
    SELECT 1 FROM jsonb_array_elements(COALESCE(p_documents, '[]'::JSONB)) AS x
    WHERE x ->> 'project_id' <> v_project_id OR COALESCE(x ->> 'id', '') !~ '^[A-Za-z0-9][A-Za-z0-9_-]{0,127}$'
  ) OR EXISTS (
    SELECT 1 FROM jsonb_array_elements(COALESCE(p_xp_transactions, '[]'::JSONB)) AS x
    WHERE x ->> 'project_id' <> v_project_id OR COALESCE(x ->> 'id', '') !~ '^[A-Za-z0-9][A-Za-z0-9_-]{0,127}$'
  ) THEN
    RAISE EXCEPTION 'Project snapshot contains an invalid or cross-project row';
  END IF;

  IF public.hyna_is_admin() THEN
    FOR v_item IN SELECT value FROM jsonb_array_elements(COALESCE(p_members, '[]'::JSONB)) LOOP
      INSERT INTO public.project_members (id, project_id, employee_id, role, weekly_capacity, assigned_by, assigned_at)
      SELECT v_item ->> 'id', v_project_id, v_item ->> 'employee_id',
        COALESCE(v_item ->> 'role', 'member'),
        COALESCE(NULLIF(v_item ->> 'weekly_capacity', '')::INTEGER, 40),
        COALESCE(v_item ->> 'assigned_by', v_email),
        COALESCE(NULLIF(v_item ->> 'assigned_at', '')::TIMESTAMPTZ, NOW())
      WHERE NOT EXISTS (
        SELECT 1 FROM public.project_members existing
        WHERE existing.project_id = v_project_id
          AND existing.employee_id = v_item ->> 'employee_id'
      )
      ON CONFLICT (id) DO UPDATE SET
        employee_id = EXCLUDED.employee_id, role = EXCLUDED.role,
        weekly_capacity = EXCLUDED.weekly_capacity, assigned_by = EXCLUDED.assigned_by,
        assigned_at = EXCLUDED.assigned_at
      WHERE public.project_members.project_id = EXCLUDED.project_id;
    END LOOP;
  END IF;

  FOR v_item IN SELECT value FROM jsonb_array_elements(COALESCE(p_modules, '[]'::JSONB)) LOOP
    INSERT INTO public.project_modules (id, project_id, title, description, xp_reward, deadline, sort_order)
    VALUES (v_item ->> 'id', v_project_id, v_item ->> 'title',
      COALESCE(v_item ->> 'description', ''),
      COALESCE(NULLIF(v_item ->> 'xp_reward', '')::INTEGER, 0),
      NULLIF(v_item ->> 'deadline', ''),
      COALESCE(NULLIF(v_item ->> 'sort_order', '')::INTEGER, 0))
    ON CONFLICT (id) DO UPDATE SET
      title = EXCLUDED.title, description = EXCLUDED.description,
      xp_reward = EXCLUDED.xp_reward, deadline = EXCLUDED.deadline,
      sort_order = EXCLUDED.sort_order
    WHERE public.project_modules.project_id = EXCLUDED.project_id;
  END LOOP;

  FOR v_item IN SELECT value FROM jsonb_array_elements(COALESCE(p_assignments, '[]'::JSONB)) LOOP
    IF public.hyna_is_admin() THEN
      INSERT INTO public.module_assignments (id, project_id, module_id, employee_id, is_completed, completed_at, completed_by, assigned_at)
      VALUES (v_item ->> 'id', v_project_id, v_item ->> 'module_id', v_item ->> 'employee_id',
        COALESCE(NULLIF(v_item ->> 'is_completed', '')::BOOLEAN, FALSE),
        NULLIF(v_item ->> 'completed_at', '')::TIMESTAMPTZ,
        NULLIF(v_item ->> 'completed_by', ''),
        COALESCE(NULLIF(v_item ->> 'assigned_at', '')::TIMESTAMPTZ, NOW()))
      ON CONFLICT (id) DO UPDATE SET
        module_id = EXCLUDED.module_id, employee_id = EXCLUDED.employee_id,
        is_completed = EXCLUDED.is_completed, completed_at = EXCLUDED.completed_at,
        completed_by = EXCLUDED.completed_by, assigned_at = EXCLUDED.assigned_at
      WHERE public.module_assignments.project_id = EXCLUDED.project_id;
    ELSE
      UPDATE public.module_assignments
      SET is_completed = COALESCE(NULLIF(v_item ->> 'is_completed', '')::BOOLEAN, FALSE),
          completed_at = NULLIF(v_item ->> 'completed_at', '')::TIMESTAMPTZ,
          completed_by = NULLIF(v_item ->> 'completed_by', '')
      WHERE id = v_item ->> 'id' AND project_id = v_project_id AND employee_id = v_employee_id;
    END IF;
  END LOOP;

  -- NOTE: p_tasks is intentionally NOT written here.
  -- Task inserts/updates/deletes go strictly through hyna_save_project_task / hyna_delete_project_task.

  IF public.hyna_is_admin() THEN
    FOR v_item IN SELECT value FROM jsonb_array_elements(COALESCE(p_milestones, '[]'::JSONB)) LOOP
      INSERT INTO public.project_milestones (id, project_id, title, due_date, status, created_by)
      VALUES (v_item ->> 'id', v_project_id, v_item ->> 'title',
        NULLIF(v_item ->> 'due_date', ''), COALESCE(v_item ->> 'status', 'Active'),
        COALESCE(v_item ->> 'created_by', v_email))
      ON CONFLICT (id) DO UPDATE SET
        title = EXCLUDED.title, due_date = EXCLUDED.due_date,
        status = EXCLUDED.status, created_by = EXCLUDED.created_by
      WHERE public.project_milestones.project_id = EXCLUDED.project_id;
    END LOOP;

    FOR v_item IN SELECT value FROM jsonb_array_elements(COALESCE(p_risks, '[]'::JSONB)) LOOP
      INSERT INTO public.project_risks (id, project_id, title, impact, likelihood, status, created_by)
      VALUES (v_item ->> 'id', v_project_id, v_item ->> 'title',
        COALESCE(v_item ->> 'impact', 'Medium'), COALESCE(v_item ->> 'likelihood', 'Medium'),
        COALESCE(v_item ->> 'status', 'Logged'), COALESCE(v_item ->> 'created_by', v_email))
      ON CONFLICT (id) DO UPDATE SET
        title = EXCLUDED.title, impact = EXCLUDED.impact, likelihood = EXCLUDED.likelihood,
        status = EXCLUDED.status, created_by = EXCLUDED.created_by
      WHERE public.project_risks.project_id = EXCLUDED.project_id;
    END LOOP;
  END IF;

  FOR v_item IN SELECT value FROM jsonb_array_elements(COALESCE(p_audit, '[]'::JSONB)) LOOP
    INSERT INTO public.project_audit_trail (id, project_id, actor_name, action)
    VALUES (v_item ->> 'id', v_project_id,
      COALESCE(v_item ->> 'actor_name', v_email), COALESCE(v_item ->> 'action', 'Project updated'))
    ON CONFLICT (id) DO NOTHING;
  END LOOP;

  FOR v_item IN SELECT value FROM jsonb_array_elements(COALESCE(p_documents, '[]'::JSONB)) LOOP
    INSERT INTO public.project_doc_files (id, project_id, name, kind, url, added_by, size_label)
    VALUES (v_item ->> 'id', v_project_id, v_item ->> 'name',
      COALESCE(v_item ->> 'kind', 'pdf'), COALESCE(v_item ->> 'url', ''),
      COALESCE(NULLIF(v_item ->> 'added_by', ''), v_employee_name, v_email),
      COALESCE(v_item ->> 'size_label', ''))
    ON CONFLICT (id) DO UPDATE SET
      name = EXCLUDED.name, kind = EXCLUDED.kind, url = EXCLUDED.url,
      added_by = EXCLUDED.added_by, size_label = EXCLUDED.size_label
    WHERE public.project_doc_files.project_id = EXCLUDED.project_id;
  END LOOP;

  IF public.hyna_is_admin() THEN
    FOR v_item IN SELECT value FROM jsonb_array_elements(COALESCE(p_xp_transactions, '[]'::JSONB)) LOOP
      INSERT INTO public.xp_transactions (id, employee_id, project_id, module_id, amount, reason)
      VALUES (v_item ->> 'id', v_item ->> 'employee_id', v_project_id,
        NULLIF(v_item ->> 'module_id', ''),
        COALESCE(NULLIF(v_item ->> 'amount', '')::INTEGER, 0),
        COALESCE(v_item ->> 'reason', ''))
      ON CONFLICT (id) DO NOTHING;
    END LOOP;
  END IF;

  RETURN jsonb_build_object('ok', TRUE, 'id', v_project_id, 'version', v_version);
END;
$$;

-- Ensure hyna_soft_delete_project_tasks bumps project_tasks.version and keeps membership/admin check
CREATE OR REPLACE FUNCTION public.hyna_soft_delete_project_tasks(
  p_project_id TEXT,
  p_task_ids JSONB
)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = pg_catalog, public, pg_temp
AS $$
DECLARE
  v_actor TEXT;
  v_employee_id TEXT;
  v_count INTEGER;
  v_version BIGINT;
  v_task_total BIGINT;
  v_task_completed BIGINT;
BEGIN
  IF auth.uid() IS NULL THEN
    RETURN jsonb_build_object('ok', FALSE, 'error', 'unauthenticated');
  END IF;
  IF COALESCE(p_project_id, '') !~ '^[A-Za-z0-9][A-Za-z0-9_-]{0,127}$'
     OR p_task_ids IS NULL
     OR jsonb_typeof(p_task_ids) IS DISTINCT FROM 'array'
     OR jsonb_array_length(p_task_ids) = 0 THEN
    RETURN jsonb_build_object('ok', FALSE, 'error', 'invalid_project_or_task_ids');
  END IF;
  IF EXISTS (
    SELECT 1 FROM jsonb_array_elements(p_task_ids) AS task_ids(item)
    WHERE jsonb_typeof(item) <> 'string'
       OR item #>> '{}' !~ '^[A-Za-z0-9][A-Za-z0-9_-]{0,127}$'
  ) THEN
    RETURN jsonb_build_object('ok', FALSE, 'error', 'invalid_task_id');
  END IF;

  PERFORM 1 FROM public.projects
  WHERE id = p_project_id AND deleted_at IS NULL
  FOR UPDATE;
  IF NOT FOUND THEN
    RETURN jsonb_build_object('ok', FALSE, 'error', 'active_project_not_found');
  END IF;
  v_employee_id := public.hyna_current_employee_id();
  IF NOT public.hyna_is_admin() AND NOT EXISTS (
    SELECT 1 FROM public.project_members pm
    WHERE pm.project_id = p_project_id AND pm.employee_id = v_employee_id
  ) THEN
    RETURN jsonb_build_object('ok', FALSE, 'error', 'project_membership_required');
  END IF;

  PERFORM set_config('hyna.task_write_via_rpc', '1', true);
  v_actor := LOWER(COALESCE(auth.jwt() ->> 'email', auth.uid()::TEXT));
  WITH requested_ids AS (
    SELECT DISTINCT
      CASE
        WHEN POSITION(p_project_id || '__' IN value) = 1
          THEN SUBSTRING(value FROM CHAR_LENGTH(p_project_id || '__') + 1)
        ELSE value
      END AS short_id,
      CASE
        WHEN POSITION(p_project_id || '__' IN value) = 1
          THEN value
        ELSE p_project_id || '__' || value
      END AS full_id
    FROM jsonb_array_elements_text(p_task_ids)
  )
  UPDATE public.project_tasks pt
  SET deleted_at = NOW(),
      deleted_by = v_actor,
      version = COALESCE(pt.version, 1) + 1,
      updated_at = NOW()
  FROM requested_ids r
  WHERE pt.project_id = p_project_id
    AND pt.deleted_at IS NULL
    AND (pt.id = r.full_id OR pt.id = r.short_id);
  GET DIAGNOSTICS v_count = ROW_COUNT;

  SELECT COUNT(*), COUNT(*) FILTER (WHERE status = 'Completed')
  INTO v_task_total, v_task_completed
  FROM public.project_tasks
  WHERE project_id = p_project_id AND deleted_at IS NULL;

  UPDATE public.projects
  SET version = version + 1,
      updated_at = NOW(),
      progress = CASE
        WHEN v_task_total > 0 THEN ROUND(v_task_completed * 100.0 / v_task_total)::INTEGER
        ELSE 0
      END
  WHERE id = p_project_id
  RETURNING version INTO v_version;

  RETURN jsonb_build_object('ok', TRUE, 'deleted_count', v_count, 'version', v_version);
END;
$$;

-- Restore minimal project-scoped RLS policies on public.project_tasks for SECURITY INVOKER RPCs
-- (Direct REST writes are still blocked by trg_hyna_project_tasks_version_guard.)
DROP POLICY IF EXISTS "hyna_ptasks_emp_insert" ON public.project_tasks;
DROP POLICY IF EXISTS "hyna_ptasks_emp_write" ON public.project_tasks;
DROP POLICY IF EXISTS "hyna_ptasks_emp_delete" ON public.project_tasks;

CREATE POLICY "hyna_ptasks_emp_insert" ON public.project_tasks
  FOR INSERT TO authenticated
  WITH CHECK (
    public.hyna_is_admin()
    OR EXISTS (
      SELECT 1 FROM public.projects p
      WHERE p.id = project_tasks.project_id
        AND p.deleted_at IS NULL
        AND (
          p.lead_id = public.hyna_current_employee_id()
          OR EXISTS (
            SELECT 1 FROM public.project_members pm
            WHERE pm.project_id = p.id AND pm.employee_id = public.hyna_current_employee_id()
          )
        )
    )
  );

CREATE POLICY "hyna_ptasks_emp_write" ON public.project_tasks
  FOR UPDATE TO authenticated
  USING (
    public.hyna_is_admin()
    OR EXISTS (
      SELECT 1 FROM public.projects p
      WHERE p.id = project_tasks.project_id
        AND p.deleted_at IS NULL
        AND (
          p.lead_id = public.hyna_current_employee_id()
          OR EXISTS (
            SELECT 1 FROM public.project_members pm
            WHERE pm.project_id = p.id AND pm.employee_id = public.hyna_current_employee_id()
          )
        )
    )
  )
  WITH CHECK (
    public.hyna_is_admin()
    OR EXISTS (
      SELECT 1 FROM public.projects p
      WHERE p.id = project_tasks.project_id
        AND p.deleted_at IS NULL
        AND (
          p.lead_id = public.hyna_current_employee_id()
          OR EXISTS (
            SELECT 1 FROM public.project_members pm
            WHERE pm.project_id = p.id AND pm.employee_id = public.hyna_current_employee_id()
          )
        )
    )
  );

CREATE POLICY "hyna_ptasks_emp_delete" ON public.project_tasks
  FOR DELETE TO authenticated
  USING (
    public.hyna_is_admin()
    OR EXISTS (
      SELECT 1 FROM public.projects p
      WHERE p.id = project_tasks.project_id
        AND p.deleted_at IS NULL
        AND (
          p.lead_id = public.hyna_current_employee_id()
          OR EXISTS (
            SELECT 1 FROM public.project_members pm
            WHERE pm.project_id = p.id AND pm.employee_id = public.hyna_current_employee_id()
          )
        )
    )
  );
