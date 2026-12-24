BEGIN;

ALTER TABLE public.projects
  ADD COLUMN IF NOT EXISTS version BIGINT NOT NULL DEFAULT 1,
  ADD COLUMN IF NOT EXISTS updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  ADD COLUMN IF NOT EXISTS deleted_at TIMESTAMPTZ,
  ADD COLUMN IF NOT EXISTS deleted_by TEXT;

ALTER TABLE public.project_doc_files
  ADD COLUMN IF NOT EXISTS created_at TIMESTAMPTZ NOT NULL DEFAULT NOW();

ALTER TABLE public.project_tasks
  ADD COLUMN IF NOT EXISTS deleted_at TIMESTAMPTZ,
  ADD COLUMN IF NOT EXISTS deleted_by TEXT;

DO $$
DECLARE
  fk RECORD;
  revised_definition TEXT;
BEGIN
  FOR fk IN
    SELECT conrelid::regclass AS table_name, conname, pg_get_constraintdef(oid) AS definition
    FROM pg_constraint
    WHERE contype = 'f'
      AND confrelid IN ('public.projects'::regclass, 'public.project_modules'::regclass)
      AND confdeltype = 'c'
  LOOP
    revised_definition := regexp_replace(fk.definition, ' ON DELETE CASCADE', ' ON DELETE RESTRICT', 'i');
    EXECUTE format('ALTER TABLE %s DROP CONSTRAINT %I', fk.table_name, fk.conname);
    EXECUTE format('ALTER TABLE %s ADD CONSTRAINT %I %s', fk.table_name, fk.conname, revised_definition);
  END LOOP;
END;
$$;

REVOKE INSERT, UPDATE, DELETE ON
  public.projects,
  public.project_members,
  public.project_modules,
  public.module_assignments,
  public.project_tasks,
  public.project_milestones,
  public.project_risks,
  public.project_audit_trail,
  public.project_doc_files
FROM anon, authenticated;

DROP POLICY IF EXISTS "hyna_projects_emp_insert" ON public.projects;
DROP POLICY IF EXISTS "hyna_projects_emp_update" ON public.projects;
DROP POLICY IF EXISTS "hyna_ma_emp_update" ON public.module_assignments;
DROP POLICY IF EXISTS "hyna_ptasks_emp_insert" ON public.project_tasks;
DROP POLICY IF EXISTS "hyna_ptasks_emp_write" ON public.project_tasks;
DROP POLICY IF EXISTS "hyna_pat_insert" ON public.project_audit_trail;
DROP POLICY IF EXISTS "hyna_pat_update" ON public.project_audit_trail;
DROP POLICY IF EXISTS "hyna_pdocs_insert" ON public.project_doc_files;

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
      v_start::TEXT, v_deadline::TEXT, COALESCE(v_amount, 0), COALESCE(p_project ->> 'status', 'Planning'),
      COALESCE(p_project ->> 'project_type', 'Application'),
      COALESCE(p_project ->> 'assignment_type', 'Teams'),
      COALESCE(p_project ->> 'client_name', ''), COALESCE(p_project ->> 'health', 'ON TRACK'),
      COALESCE(p_project ->> 'priority', 'Medium'), NULLIF(p_project ->> 'lead_id', ''),
      COALESCE(p_project ->> 'lead_name', 'Unassigned'),
      COALESCE(NULLIF(p_project ->> 'allocated_count', '')::INTEGER, 0),
      COALESCE(NULLIF(p_project ->> 'progress', '')::INTEGER, 0),
      COALESCE(NULLIF(p_project ->> 'total_modules', '')::INTEGER, 0),
      COALESCE(NULLIF(p_project ->> 'completed_modules', '')::INTEGER, 0),
      COALESCE(p_project -> 'docs', '""'::JSONB),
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
    IF NOT public.hyna_is_admin() AND NOT EXISTS (
      SELECT 1 FROM public.project_members pm
      WHERE pm.project_id = v_project_id AND pm.employee_id = v_employee_id
    ) THEN
      RETURN jsonb_build_object('ok', FALSE, 'error', 'project_membership_required');
    END IF;
    SELECT e.name INTO v_employee_name FROM public.employees e WHERE e.id = v_employee_id;
    IF NOT public.hyna_is_admin() AND (
      jsonb_array_length(COALESCE(p_members, '[]'::JSONB)) > 0
      OR jsonb_array_length(COALESCE(p_modules, '[]'::JSONB)) > 0
      OR jsonb_array_length(COALESCE(p_milestones, '[]'::JSONB)) > 0
      OR jsonb_array_length(COALESCE(p_risks, '[]'::JSONB)) > 0
      OR jsonb_array_length(COALESCE(p_xp_transactions, '[]'::JSONB)) > 0
      OR EXISTS (
        SELECT 1 FROM jsonb_array_elements(COALESCE(p_assignments, '[]'::JSONB)) AS x
        WHERE x ->> 'employee_id' <> v_employee_id
      )
      OR EXISTS (
        SELECT 1 FROM jsonb_array_elements(COALESCE(p_documents, '[]'::JSONB)) AS x
        WHERE x ->> 'kind' <> 'completion_pdf'
          OR LOWER(COALESCE(x ->> 'added_by', '')) <> LOWER(COALESCE(v_employee_name, ''))
      )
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
        amount = COALESCE(v_amount, amount),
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
        docs = COALESCE(p_project -> 'docs', docs),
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
    SELECT 1 FROM jsonb_array_elements(COALESCE(p_tasks, '[]'::JSONB)) AS x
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
  END IF;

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

  FOR v_item IN SELECT value FROM jsonb_array_elements(COALESCE(p_tasks, '[]'::JSONB)) LOOP
    IF public.hyna_is_admin() THEN
      INSERT INTO public.project_tasks (id, project_id, summary, type, priority, assignee, status)
      VALUES (v_item ->> 'id', v_project_id, v_item ->> 'summary',
        COALESCE(v_item ->> 'type', 'Task'), COALESCE(v_item ->> 'priority', 'Medium'),
        COALESCE(v_item ->> 'assignee', 'Unassigned'), COALESCE(v_item ->> 'status', 'To Do'))
      ON CONFLICT (id) DO UPDATE SET
        summary = EXCLUDED.summary, type = EXCLUDED.type, priority = EXCLUDED.priority,
        assignee = EXCLUDED.assignee, status = EXCLUDED.status
      WHERE public.project_tasks.project_id = EXCLUDED.project_id
        AND public.project_tasks.deleted_at IS NULL;
    ELSE
      IF NOT EXISTS (
        SELECT 1 FROM public.project_tasks t
        WHERE t.id = v_item ->> 'id' AND t.project_id = v_project_id
          AND t.deleted_at IS NULL
          AND (
            LOWER(COALESCE(t.assignee, '')) = v_email
            OR LOWER(COALESCE(t.assignee, '')) LIKE '%' || LOWER(COALESCE(v_employee_name, '')) || '%'
          )
      ) THEN
        RAISE EXCEPTION 'Employee may update only their assigned project tasks';
      END IF;
      UPDATE public.project_tasks SET status = COALESCE(v_item ->> 'status', status)
      WHERE id = v_item ->> 'id' AND project_id = v_project_id AND deleted_at IS NULL;
    END IF;
  END LOOP;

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
    IF public.hyna_is_admin() THEN
      INSERT INTO public.project_doc_files (id, project_id, name, kind, url, added_by, size_label)
      VALUES (v_item ->> 'id', v_project_id, v_item ->> 'name',
        COALESCE(v_item ->> 'kind', 'pdf'), COALESCE(v_item ->> 'url', ''),
        COALESCE(v_item ->> 'added_by', v_email), COALESCE(v_item ->> 'size_label', ''))
      ON CONFLICT (id) DO UPDATE SET
        name = EXCLUDED.name, kind = EXCLUDED.kind, url = EXCLUDED.url,
        added_by = EXCLUDED.added_by, size_label = EXCLUDED.size_label
      WHERE public.project_doc_files.project_id = EXCLUDED.project_id;
    ELSE
      INSERT INTO public.project_doc_files (id, project_id, name, kind, url, added_by, size_label)
      VALUES (v_item ->> 'id', v_project_id, v_item ->> 'name', 'completion_pdf',
        COALESCE(v_item ->> 'url', ''), v_employee_name, COALESCE(v_item ->> 'size_label', ''))
      ON CONFLICT (id) DO UPDATE SET
        name = EXCLUDED.name, url = EXCLUDED.url, size_label = EXCLUDED.size_label
      WHERE public.project_doc_files.project_id = EXCLUDED.project_id
        AND public.project_doc_files.kind = 'completion_pdf'
        AND LOWER(COALESCE(public.project_doc_files.added_by, '')) = LOWER(COALESCE(v_employee_name, ''));
    END IF;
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

CREATE OR REPLACE FUNCTION public.hyna_soft_delete_project(p_project_id TEXT)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = pg_catalog, public, pg_temp
AS $$
DECLARE
  v_actor TEXT;
  v_project public.projects%ROWTYPE;
BEGIN
  IF auth.uid() IS NULL OR NOT public.hyna_is_admin() THEN
    RETURN jsonb_build_object('ok', FALSE, 'error', 'admin_required');
  END IF;
  IF COALESCE(p_project_id, '') !~ '^[A-Za-z0-9][A-Za-z0-9_-]{0,127}$' THEN
    RETURN jsonb_build_object('ok', FALSE, 'error', 'invalid_project_id');
  END IF;

  SELECT * INTO v_project FROM public.projects
  WHERE id = p_project_id AND deleted_at IS NULL
  FOR UPDATE;
  IF NOT FOUND THEN
    RETURN jsonb_build_object('ok', FALSE, 'error', 'active_project_not_found');
  END IF;

  v_actor := LOWER(COALESCE(auth.jwt() ->> 'email', auth.uid()::TEXT));
  UPDATE public.projects
  SET deleted_at = NOW(), deleted_by = v_actor, updated_at = NOW(), version = version + 1
  WHERE id = p_project_id;

  INSERT INTO public.project_audit_trail (id, project_id, actor_name, action)
  VALUES (
    'delete_' || MD5(p_project_id || ':' || v_actor || ':' || clock_timestamp()::TEXT),
    p_project_id, v_actor, 'Soft-deleted project'
  );
  RETURN jsonb_build_object('ok', TRUE, 'id', p_project_id);
END;
$$;

CREATE OR REPLACE FUNCTION public.hyna_restore_project(p_project_id TEXT)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = pg_catalog, public, pg_temp
AS $$
DECLARE
  v_actor TEXT;
BEGIN
  IF auth.uid() IS NULL OR NOT public.hyna_is_admin() THEN
    RETURN jsonb_build_object('ok', FALSE, 'error', 'admin_required');
  END IF;
  IF COALESCE(p_project_id, '') !~ '^[A-Za-z0-9][A-Za-z0-9_-]{0,127}$' THEN
    RETURN jsonb_build_object('ok', FALSE, 'error', 'invalid_project_id');
  END IF;

  v_actor := LOWER(COALESCE(auth.jwt() ->> 'email', auth.uid()::TEXT));
  UPDATE public.projects
  SET deleted_at = NULL, deleted_by = NULL, updated_at = NOW(), version = version + 1
  WHERE id = p_project_id AND deleted_at IS NOT NULL;
  IF NOT FOUND THEN
    RETURN jsonb_build_object('ok', FALSE, 'error', 'deleted_project_not_found');
  END IF;

  INSERT INTO public.project_audit_trail (id, project_id, actor_name, action)
  VALUES (
    'restore_' || MD5(p_project_id || ':' || v_actor || ':' || clock_timestamp()::TEXT),
    p_project_id, v_actor, 'Restored project'
  );
  RETURN jsonb_build_object('ok', TRUE, 'id', p_project_id);
END;
$$;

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
  v_requested INTEGER;
  v_version BIGINT;
  v_task_total BIGINT;
  v_task_completed BIGINT;
BEGIN
  IF auth.uid() IS NULL THEN
    RETURN jsonb_build_object('ok', FALSE, 'error', 'unauthenticated');
  END IF;
  IF COALESCE(p_project_id, '') !~ '^[A-Za-z0-9][A-Za-z0-9_-]{0,127}$'
     OR p_task_ids IS NULL
     OR jsonb_typeof(p_task_ids) IS DISTINCT FROM 'array' THEN
    RETURN jsonb_build_object('ok', FALSE, 'error', 'invalid_project_or_task_ids');
  END IF;
  IF jsonb_array_length(p_task_ids) = 0 THEN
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

  v_actor := LOWER(COALESCE(auth.jwt() ->> 'email', auth.uid()::TEXT));
  WITH requested_ids AS (
    SELECT DISTINCT
      value AS raw_id,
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
  SET deleted_at = NOW(), deleted_by = v_actor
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
  IF v_count > 0 THEN
    INSERT INTO public.project_audit_trail (id, project_id, actor_name, action)
    VALUES (
      'tasks_delete_' || MD5(p_project_id || ':' || v_actor || ':' || clock_timestamp()::TEXT),
      p_project_id, v_actor, 'Soft-deleted project tasks: ' ||
        (SELECT STRING_AGG(value, ', ' ORDER BY value) FROM jsonb_array_elements_text(p_task_ids))
    );
  END IF;
  RETURN jsonb_build_object('ok', TRUE, 'deleted_count', v_count, 'version', v_version);
END;
$$;

CREATE OR REPLACE FUNCTION public.hyna_transition_task_status(
  p_task_id TEXT,
  p_new_status TEXT
)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = pg_catalog, public, pg_temp
AS $$
DECLARE
  v_task public.project_tasks%ROWTYPE;
BEGIN
  IF auth.uid() IS NULL THEN
    RETURN jsonb_build_object('ok', FALSE, 'error', 'unauthenticated');
  END IF;
  IF COALESCE(p_task_id, '') !~ '^[A-Za-z0-9][A-Za-z0-9_-]{0,127}$'
     OR p_new_status NOT IN ('To Do', 'In Progress', 'In Review', 'Testing', 'Completed') THEN
    RETURN jsonb_build_object('ok', FALSE, 'error', 'invalid_task_transition');
  END IF;

  SELECT t.* INTO v_task
  FROM public.project_tasks t
  JOIN public.projects p ON p.id = t.project_id AND p.deleted_at IS NULL
  WHERE t.id = p_task_id AND t.deleted_at IS NULL
  FOR UPDATE OF p;
  IF NOT FOUND THEN
    RETURN jsonb_build_object('ok', FALSE, 'error', 'task_not_found');
  END IF;
  IF NOT public.hyna_is_admin() AND NOT EXISTS (
    SELECT 1 FROM public.project_members pm
    WHERE pm.project_id = v_task.project_id AND pm.employee_id = public.hyna_current_employee_id()
  ) THEN
    RETURN jsonb_build_object('ok', FALSE, 'error', 'project_membership_required');
  END IF;

  UPDATE public.project_tasks SET status = p_new_status WHERE id = p_task_id;
  UPDATE public.projects SET version = version + 1, updated_at = NOW() WHERE id = v_task.project_id;
  RETURN jsonb_build_object('ok', TRUE, 'id', p_task_id, 'status', p_new_status);
END;
$$;

REVOKE ALL ON FUNCTION public.hyna_sync_project_snapshot(JSONB, BIGINT, JSONB, JSONB, JSONB, JSONB, JSONB, JSONB, JSONB, JSONB, JSONB) FROM PUBLIC, anon;
REVOKE ALL ON FUNCTION public.hyna_soft_delete_project(TEXT) FROM PUBLIC, anon;
REVOKE ALL ON FUNCTION public.hyna_restore_project(TEXT) FROM PUBLIC, anon;
REVOKE ALL ON FUNCTION public.hyna_soft_delete_project_tasks(TEXT, JSONB) FROM PUBLIC, anon;
REVOKE ALL ON FUNCTION public.hyna_transition_task_status(TEXT, TEXT) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.hyna_sync_project_snapshot(JSONB, BIGINT, JSONB, JSONB, JSONB, JSONB, JSONB, JSONB, JSONB, JSONB, JSONB) TO authenticated;
GRANT EXECUTE ON FUNCTION public.hyna_soft_delete_project(TEXT) TO authenticated;
GRANT EXECUTE ON FUNCTION public.hyna_restore_project(TEXT) TO authenticated;
GRANT EXECUTE ON FUNCTION public.hyna_soft_delete_project_tasks(TEXT, JSONB) TO authenticated;
GRANT EXECUTE ON FUNCTION public.hyna_transition_task_status(TEXT, TEXT) TO authenticated;

COMMIT;
NOTIFY pgrst, 'reload schema';
