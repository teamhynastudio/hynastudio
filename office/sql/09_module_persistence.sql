-- Apply after 07_full_admin_employee_schema_and_rls.sql and 08_project_data_integrity.sql.
-- Safe to run repeatedly; module rows reuse project_tasks and project_doc_files.
BEGIN;

ALTER TABLE public.project_tasks
  ADD COLUMN IF NOT EXISTS description TEXT NOT NULL DEFAULT '',
  ADD COLUMN IF NOT EXISTS assignee_id TEXT REFERENCES public.employees(id) ON DELETE SET NULL,
  ADD COLUMN IF NOT EXISTS created_by TEXT,
  ADD COLUMN IF NOT EXISTS created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  ADD COLUMN IF NOT EXISTS updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW();

ALTER TABLE public.project_doc_files
  ADD COLUMN IF NOT EXISTS module_id TEXT REFERENCES public.project_tasks(id) ON DELETE RESTRICT,
  ADD COLUMN IF NOT EXISTS bucket_name TEXT,
  ADD COLUMN IF NOT EXISTS storage_path TEXT,
  ADD COLUMN IF NOT EXISTS original_name TEXT,
  ADD COLUMN IF NOT EXISTS file_type TEXT,
  ADD COLUMN IF NOT EXISTS file_size BIGINT,
  ADD COLUMN IF NOT EXISTS uploaded_at TIMESTAMPTZ;

CREATE INDEX IF NOT EXISTS project_tasks_assignee_id_idx
  ON public.project_tasks (assignee_id);
CREATE INDEX IF NOT EXISTS project_doc_files_module_id_idx
  ON public.project_doc_files (module_id);

CREATE OR REPLACE FUNCTION public.hyna_touch_project_task_updated_at()
RETURNS TRIGGER
LANGUAGE plpgsql
SET search_path = pg_catalog, public
AS $$
BEGIN
  NEW.updated_at := NOW();
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS hyna_project_task_updated_at ON public.project_tasks;
CREATE TRIGGER hyna_project_task_updated_at
  BEFORE UPDATE ON public.project_tasks
  FOR EACH ROW
  EXECUTE FUNCTION public.hyna_touch_project_task_updated_at();

CREATE OR REPLACE FUNCTION public.hyna_create_project_module(p_module JSONB)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = pg_catalog, public, pg_temp
AS $$
DECLARE
  v_project_id TEXT := p_module ->> 'project_id';
  v_module_id TEXT := p_module ->> 'id';
  v_employee_id TEXT := public.hyna_current_employee_id();
  v_email TEXT := LOWER(COALESCE(auth.jwt() ->> 'email', ''));
  v_project public.projects%ROWTYPE;
  v_existing public.project_tasks%ROWTYPE;
  v_assignee_id TEXT := NULLIF(p_module ->> 'assignee_id', '');
  v_title TEXT := TRIM(COALESCE(p_module ->> 'title', ''));
  v_actor_name TEXT;
BEGIN
  IF auth.uid() IS NULL THEN
    RETURN jsonb_build_object('ok', FALSE, 'error', 'unauthenticated');
  END IF;
  IF COALESCE(v_project_id, '') !~ '^[A-Za-z0-9][A-Za-z0-9_-]{0,127}$'
     OR COALESCE(v_module_id, '') !~ '^[A-Za-z0-9][A-Za-z0-9_-]{0,127}$'
     OR LEFT(v_module_id, LENGTH(v_project_id) + 2) <> v_project_id || '__'
     OR jsonb_typeof(p_module) <> 'object'
     OR v_title = '' THEN
    RETURN jsonb_build_object('ok', FALSE, 'error', 'invalid_module_data');
  END IF;

  SELECT * INTO v_project FROM public.projects
  WHERE id = v_project_id AND deleted_at IS NULL;
  IF NOT FOUND THEN
    RETURN jsonb_build_object('ok', FALSE, 'error', 'active_project_not_found');
  END IF;
  IF NOT public.hyna_is_admin()
     AND v_project.lead_id IS DISTINCT FROM v_employee_id
     AND NOT EXISTS (
       SELECT 1 FROM public.project_members pm
       WHERE pm.project_id = v_project_id
         AND pm.employee_id = v_employee_id
         AND LOWER(COALESCE(pm.role, '')) LIKE '%lead%'
     ) THEN
    RETURN jsonb_build_object('ok', FALSE, 'error', 'project_lead_required');
  END IF;

  IF v_assignee_id IS NOT NULL AND NOT (
    v_assignee_id = v_project.lead_id OR EXISTS (
      SELECT 1 FROM public.project_members pm
      WHERE pm.project_id = v_project_id AND pm.employee_id = v_assignee_id
    )
  ) THEN
    RETURN jsonb_build_object('ok', FALSE, 'error', 'assignee_must_belong_to_project');
  END IF;

  SELECT * INTO v_existing FROM public.project_tasks WHERE id = v_module_id;
  IF FOUND THEN
    IF v_existing.project_id = v_project_id
       AND v_existing.summary = v_title
       AND v_existing.created_by = v_email THEN
      RETURN jsonb_build_object('ok', TRUE, 'idempotent', TRUE, 'module', to_jsonb(v_existing));
    END IF;
    RETURN jsonb_build_object('ok', FALSE, 'error', 'module_id_conflict');
  END IF;

  SELECT name INTO v_actor_name FROM public.employees WHERE id = v_employee_id;
  INSERT INTO public.project_tasks (
    id, project_id, summary, description, type, priority, assignee,
    assignee_id, status, created_by, created_at, updated_at
  ) VALUES (
    v_module_id, v_project_id, v_title,
    COALESCE(p_module ->> 'description', ''),
    COALESCE(NULLIF(p_module ->> 'type', ''), 'Task'),
    COALESCE(NULLIF(p_module ->> 'priority', ''), 'Medium'),
    COALESCE(NULLIF(p_module ->> 'assignee', ''), 'Unassigned'),
    v_assignee_id,
    COALESCE(NULLIF(p_module ->> 'status', ''), 'To Do'),
    COALESCE(NULLIF(v_email, ''), auth.uid()::TEXT),
    NOW(), NOW()
  ) RETURNING * INTO v_existing;

  RETURN jsonb_build_object('ok', TRUE, 'idempotent', FALSE, 'module', to_jsonb(v_existing));
END;
$$;

CREATE OR REPLACE FUNCTION public.hyna_link_project_module_attachment(p_attachment JSONB)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = pg_catalog, public, pg_temp
AS $$
DECLARE
  v_project_id TEXT := p_attachment ->> 'project_id';
  v_module_id TEXT := p_attachment ->> 'module_id';
  v_attachment_id TEXT := p_attachment ->> 'id';
  v_module public.project_tasks%ROWTYPE;
  v_employee_id TEXT := public.hyna_current_employee_id();
  v_email TEXT := LOWER(COALESCE(auth.jwt() ->> 'email', ''));
  v_file_name TEXT := TRIM(COALESCE(p_attachment ->> 'original_name', ''));
  v_saved public.project_doc_files%ROWTYPE;
BEGIN
  IF auth.uid() IS NULL THEN
    RETURN jsonb_build_object('ok', FALSE, 'error', 'unauthenticated');
  END IF;
  IF COALESCE(v_project_id, '') !~ '^[A-Za-z0-9][A-Za-z0-9_-]{0,127}$'
     OR COALESCE(v_module_id, '') !~ '^[A-Za-z0-9][A-Za-z0-9_-]{0,127}$'
     OR COALESCE(v_attachment_id, '') !~ '^[A-Za-z0-9][A-Za-z0-9_-]{0,127}$'
     OR COALESCE(p_attachment ->> 'bucket_name', '') <> 'hyna-attachments'
     OR COALESCE(p_attachment ->> 'storage_path', '') NOT LIKE 'projects/' || v_project_id || '/modules/' || v_module_id || '/%'
     OR v_file_name = ''
     OR COALESCE(NULLIF(p_attachment ->> 'file_size', '')::BIGINT, -1) < 0 THEN
    RETURN jsonb_build_object('ok', FALSE, 'error', 'invalid_module_attachment');
  END IF;

  SELECT * INTO v_module FROM public.project_tasks
  WHERE id = v_module_id AND project_id = v_project_id AND deleted_at IS NULL;
  IF NOT FOUND THEN
    RETURN jsonb_build_object('ok', FALSE, 'error', 'module_not_found');
  END IF;
  IF NOT public.hyna_is_admin()
     AND NOT EXISTS (
       SELECT 1 FROM public.projects p
       WHERE p.id = v_project_id AND p.deleted_at IS NULL
         AND (p.lead_id = v_employee_id OR EXISTS (
           SELECT 1 FROM public.project_members pm
           WHERE pm.project_id = v_project_id AND pm.employee_id = v_employee_id
             AND LOWER(COALESCE(pm.role, '')) LIKE '%lead%'
         ))
     ) THEN
    RETURN jsonb_build_object('ok', FALSE, 'error', 'project_lead_required');
  END IF;

  INSERT INTO public.project_doc_files (
    id, project_id, name, kind, url, added_by, size_label, module_id,
    bucket_name, storage_path, original_name, file_type, file_size, uploaded_at
  ) VALUES (
    v_attachment_id, v_project_id, v_file_name, 'module_pdf',
    'storage://' || (p_attachment ->> 'bucket_name') || '/' || (p_attachment ->> 'storage_path'),
    COALESCE(NULLIF((SELECT name FROM public.employees WHERE id = v_employee_id), ''), NULLIF(v_email, ''), auth.uid()::TEXT),
    COALESCE(p_attachment ->> 'size_label', ''),
    v_module_id,
    p_attachment ->> 'bucket_name',
    p_attachment ->> 'storage_path',
    v_file_name,
    COALESCE(NULLIF(p_attachment ->> 'file_type', ''), 'application/octet-stream'),
    (p_attachment ->> 'file_size')::BIGINT,
    NOW()
  )
  ON CONFLICT (id) DO UPDATE SET
    name = EXCLUDED.name, url = EXCLUDED.url, size_label = EXCLUDED.size_label,
    bucket_name = EXCLUDED.bucket_name, storage_path = EXCLUDED.storage_path,
    original_name = EXCLUDED.original_name, file_type = EXCLUDED.file_type,
    file_size = EXCLUDED.file_size, uploaded_at = EXCLUDED.uploaded_at
  WHERE public.project_doc_files.project_id = EXCLUDED.project_id
    AND public.project_doc_files.module_id = EXCLUDED.module_id
    AND public.project_doc_files.storage_path = EXCLUDED.storage_path
  RETURNING * INTO v_saved;

  IF NOT FOUND THEN
    RETURN jsonb_build_object('ok', FALSE, 'error', 'attachment_id_conflict');
  END IF;
  RETURN jsonb_build_object('ok', TRUE, 'attachment', to_jsonb(v_saved));
END;
$$;

DROP POLICY IF EXISTS "hyna_ptasks_select" ON public.project_tasks;
CREATE POLICY "hyna_ptasks_select" ON public.project_tasks
  FOR SELECT TO authenticated
  USING (
    public.hyna_is_admin()
    OR EXISTS (
      SELECT 1 FROM public.projects p
      WHERE p.id = project_tasks.project_id AND p.deleted_at IS NULL
        AND (p.lead_id = public.hyna_current_employee_id()
          OR EXISTS (
            SELECT 1 FROM public.project_members pm
            WHERE pm.project_id = project_tasks.project_id
              AND pm.employee_id = public.hyna_current_employee_id()
          )
          OR project_tasks.assignee_id = public.hyna_current_employee_id())
    )
  );

DROP POLICY IF EXISTS "hyna_pdocs_select" ON public.project_doc_files;
CREATE POLICY "hyna_pdocs_select" ON public.project_doc_files
  FOR SELECT TO authenticated
  USING (
    public.hyna_is_admin()
    OR EXISTS (
      SELECT 1 FROM public.projects p
      WHERE p.id = project_doc_files.project_id AND p.deleted_at IS NULL
        AND (p.lead_id = public.hyna_current_employee_id()
          OR EXISTS (
            SELECT 1 FROM public.project_members pm
            WHERE pm.project_id = project_doc_files.project_id
              AND pm.employee_id = public.hyna_current_employee_id()
          )
          OR EXISTS (
            SELECT 1 FROM public.project_tasks t
            WHERE t.id = project_doc_files.module_id
              AND t.assignee_id = public.hyna_current_employee_id()
          ))
    )
  );

DROP POLICY IF EXISTS "hyna_attachments_auth_read" ON storage.objects;
DROP POLICY IF EXISTS "hyna_attachments_auth_write" ON storage.objects;
CREATE POLICY "hyna_attachments_auth_read" ON storage.objects
  FOR SELECT TO authenticated
  USING (
    bucket_id = 'hyna-attachments'
    AND (
      public.hyna_is_admin()
      OR EXISTS (
        SELECT 1 FROM public.projects p
        WHERE p.id = (storage.foldername(name))[2] AND p.deleted_at IS NULL
          AND (p.lead_id = public.hyna_current_employee_id()
            OR EXISTS (
              SELECT 1 FROM public.project_members pm
              WHERE pm.project_id = p.id
                AND pm.employee_id = public.hyna_current_employee_id()
            )
            OR EXISTS (
              SELECT 1 FROM public.project_tasks t
              WHERE t.id = (storage.foldername(name))[4]
                AND t.assignee_id = public.hyna_current_employee_id()
            ))
      )
    )
  );
CREATE POLICY "hyna_attachments_auth_write" ON storage.objects
  FOR INSERT TO authenticated
  WITH CHECK (
    bucket_id = 'hyna-attachments'
    AND (
      public.hyna_is_admin()
      OR EXISTS (
        SELECT 1 FROM public.projects p
        WHERE p.id = (storage.foldername(name))[2] AND p.deleted_at IS NULL
          AND (p.lead_id = public.hyna_current_employee_id()
            OR EXISTS (
              SELECT 1 FROM public.project_members pm
              WHERE pm.project_id = p.id
                AND pm.employee_id = public.hyna_current_employee_id()
                AND LOWER(COALESCE(pm.role, '')) LIKE '%lead%'
            ))
      )
    )
  );
DROP POLICY IF EXISTS "hyna_attachments_auth_update" ON storage.objects;
CREATE POLICY "hyna_attachments_auth_update" ON storage.objects
  FOR UPDATE TO authenticated
  USING (
    bucket_id = 'hyna-attachments'
    AND (public.hyna_is_admin() OR owner_id = auth.uid()::TEXT)
  )
  WITH CHECK (bucket_id = 'hyna-attachments');
DROP POLICY IF EXISTS "hyna_attachments_auth_delete" ON storage.objects;
CREATE POLICY "hyna_attachments_auth_delete" ON storage.objects
  FOR DELETE TO authenticated
  USING (
    bucket_id = 'hyna-attachments'
    AND (public.hyna_is_admin() OR owner_id = auth.uid()::TEXT)
  );

REVOKE ALL ON FUNCTION public.hyna_create_project_module(JSONB) FROM PUBLIC, anon;
REVOKE ALL ON FUNCTION public.hyna_link_project_module_attachment(JSONB) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.hyna_create_project_module(JSONB) TO authenticated;
GRANT EXECUTE ON FUNCTION public.hyna_link_project_module_attachment(JSONB) TO authenticated;

COMMIT;
NOTIFY pgrst, 'reload schema';
