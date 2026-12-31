-- ============================================================================
-- 10_task_optimistic_locking_test.sql
-- TEST PROJECT ONLY (never run on live).
-- Wrapped in BEGIN ... ROLLBACK so nothing is saved.
--
-- Placeholders:
--   <ADMIN_UID>, <ADMIN_EMAIL>   : admin/CEO auth_uid & email
--   <MGR_ID>, <MGR_UID>, <MGR_EMAIL> : manager employee id, auth_uid & email
--   <EMP_ID>, <EMP_UID>, <EMP_EMAIL> : normal employee id, auth_uid & email
-- ============================================================================

BEGIN;

CREATE OR REPLACE FUNCTION pg_temp._chk_task_locking(
  p_admin_uid uuid,
  p_admin_email text,
  p_mgr_id text,
  p_mgr_uid uuid,
  p_mgr_email text,
  p_emp_id text,
  p_emp_uid uuid,
  p_emp_email text
) RETURNS TABLE(test_name text, status text, detail text)
LANGUAGE plpgsql
AS $$
DECLARE
  v_proj_id text := 'proj_lock_test_' || floor(random()*100000)::text;
  v_task_id text := v_proj_id || '__T-1';
  v_res jsonb;
  v_xp_before int := 0;
  v_xp_after_emp int := 0;
  v_xp_after_mgr int := 0;
  v_proj_cnt int := 0;
  v_task_cnt int := 0;
BEGIN
  -- Setup test project as admin
  PERFORM set_config('request.jwt.claims', json_build_object(
    'sub', p_admin_uid::text, 'email', p_admin_email, 'role', 'authenticated',
    'app_metadata', json_build_object('role', 'admin')
  )::text, true);
  EXECUTE 'SET LOCAL ROLE authenticated';

  INSERT INTO public.projects (id, key, name, status)
  VALUES (v_proj_id, 'LCK', 'Lock Test Project', 'Active');

  -- 1a. Direct INSERT into project_tasks must be blocked
  BEGIN
    INSERT INTO public.project_tasks (id, project_id, summary, status)
    VALUES (v_task_id, v_proj_id, 'Bypass Insert', 'To Do');
    test_name := '1a. Direct INSERT into project_tasks blocked';
    status := 'FAIL';
    detail := 'Direct INSERT succeeded';
    RETURN NEXT;
  EXCEPTION WHEN OTHERS THEN
    test_name := '1a. Direct INSERT into project_tasks blocked';
    status := 'PASS';
    detail := SQLERRM;
    RETURN NEXT;
  END;

  -- Create task via hyna_save_project_task (v1)
  v_res := public.hyna_save_project_task(v_task_id, v_proj_id, 'Task One', 'Task', 'Medium', p_emp_id, 'To Do', 0);
  test_name := '1b. hyna_save_project_task inserts at version 1';
  status := CASE WHEN (v_res->>'ok')::boolean AND ((v_res->'row'->>'version')::int = 1) THEN 'PASS' ELSE 'FAIL' END;
  detail := v_res::text;
  RETURN NEXT;

  -- 1c. Direct UPDATE on project_tasks must be blocked
  BEGIN
    UPDATE public.project_tasks SET summary = 'Bypass Update' WHERE id = v_task_id;
    test_name := '1c. Direct UPDATE on project_tasks blocked';
    status := 'FAIL';
    detail := 'Direct UPDATE succeeded';
    RETURN NEXT;
  EXCEPTION WHEN OTHERS THEN
    test_name := '1c. Direct UPDATE on project_tasks blocked';
    status := 'PASS';
    detail := SQLERRM;
    RETURN NEXT;
  END;

  -- 1d. Direct DELETE on project_tasks must be blocked
  BEGIN
    DELETE FROM public.project_tasks WHERE id = v_task_id;
    test_name := '1d. Direct DELETE on project_tasks blocked';
    status := 'FAIL';
    detail := 'Direct DELETE succeeded';
    RETURN NEXT;
  EXCEPTION WHEN OTHERS THEN
    test_name := '1d. Direct DELETE on project_tasks blocked';
    status := 'PASS';
    detail := SQLERRM;
    RETURN NEXT;
  END;

  -- 1e. Valid update bumps version to 2; stale version 1 is rejected
  v_res := public.hyna_save_project_task(v_task_id, v_proj_id, 'Task One v2', 'Task', 'High', p_emp_id, 'To Do', 1);
  v_res := public.hyna_save_project_task(v_task_id, v_proj_id, 'Stale Write', 'Task', 'Low', p_emp_id, 'To Do', 1);
  test_name := '1e. Stale expected_version update rejected';
  status := CASE WHEN (v_res->>'conflict')::boolean AND (v_res->>'reason') = 'stale_version' THEN 'PASS' ELSE 'FAIL' END;
  detail := v_res::text;
  RETURN NEXT;

  -- 1f. Stale expected_version delete rejected
  v_res := public.hyna_delete_project_task(v_task_id, 1);
  test_name := '1f. Stale expected_version delete rejected';
  status := CASE WHEN (v_res->>'conflict')::boolean AND (v_res->>'reason') = 'stale_version' THEN 'PASS' ELSE 'FAIL' END;
  detail := v_res::text;
  RETURN NEXT;

  RESET ROLE;

  -- Baseline XP for employee
  SELECT coalesce(count(*), 0) INTO v_xp_before
    FROM public.xp_ledger l
   WHERE l.employee_id = p_emp_id AND l.source_type = 'task' AND l.source_id = v_task_id;

  -- 2a. Employee transitions status via hyna_save_project_task (v2 -> v3) and cannot earn self-completion XP
  PERFORM set_config('request.jwt.claims', json_build_object(
    'sub', p_emp_uid::text, 'email', p_emp_email, 'role', 'authenticated',
    'app_metadata', json_build_object('role', 'employee')
  )::text, true);
  EXECUTE 'SET LOCAL ROLE authenticated';

  v_res := public.hyna_save_project_task(v_task_id, v_proj_id, 'Task One v2', 'Task', 'High', p_emp_id, 'In Progress', 2);
  test_name := '2a. Employee status change via hyna_save_project_task succeeds';
  status := CASE WHEN (v_res->>'ok')::boolean AND (v_res->'row'->>'status') = 'In Progress' THEN 'PASS' ELSE 'FAIL' END;
  detail := v_res::text;
  RETURN NEXT;

  -- Employee attempts to mark own task Completed -> status updates (v3 -> v4), 0 XP awarded
  v_res := public.hyna_save_project_task(v_task_id, v_proj_id, 'Task One v2', 'Task', 'High', p_emp_id, 'Completed', 3);
  RESET ROLE;

  SELECT coalesce(count(*), 0) INTO v_xp_after_emp
    FROM public.xp_ledger l
   WHERE l.employee_id = p_emp_id AND l.source_type = 'task' AND l.source_id = v_task_id;

  test_name := '2b. Employee self-completion awards 0 XP';
  status := CASE WHEN v_xp_after_emp = v_xp_before THEN 'PASS' ELSE 'FAIL' END;
  detail := format('xp_rows_before=%s after_emp=%s', v_xp_before, v_xp_after_emp);
  RETURN NEXT;

  -- Move back to In Review via hyna_transition_task_status (checks item 4 too)
  PERFORM set_config('request.jwt.claims', json_build_object(
    'sub', p_mgr_uid::text, 'email', p_mgr_email, 'role', 'authenticated',
    'app_metadata', json_build_object('role', 'employee')
  )::text, true);
  EXECUTE 'SET LOCAL ROLE authenticated';

  v_res := public.hyna_transition_task_status(v_task_id, 'In Review');
  test_name := '4. hyna_transition_task_status works with version guard and bumps version';
  status := CASE WHEN (v_res->>'ok')::boolean AND ((v_res->>'version')::int = 5) THEN 'PASS' ELSE 'FAIL' END;
  detail := v_res::text;
  RETURN NEXT;

  -- 2c. Manager completes employee task via hyna_save_project_task -> awards TASK_COMPLETED XP
  v_res := public.hyna_save_project_task(v_task_id, v_proj_id, 'Task One v2', 'Task', 'High', p_emp_id, 'Completed', 5);
  RESET ROLE;

  SELECT coalesce(count(*), 0) INTO v_xp_after_mgr
    FROM public.xp_ledger l
   WHERE l.employee_id = p_emp_id AND l.source_type = 'task' AND l.source_id = v_task_id AND l.rule_code = 'TASK_COMPLETED';

  test_name := '2c. Manager completion awards TASK_COMPLETED XP to employee';
  status := CASE WHEN (v_res->>'ok')::boolean AND v_xp_after_mgr = 1 THEN 'PASS' ELSE 'FAIL' END;
  detail := format('save=%s xp_rows=%s', v_res::text, v_xp_after_mgr);
  RETURN NEXT;

  -- 3. Deleting a project that has tasks still works as admin (ON DELETE CASCADE)
  PERFORM set_config('request.jwt.claims', json_build_object(
    'sub', p_admin_uid::text, 'email', p_admin_email, 'role', 'authenticated',
    'app_metadata', json_build_object('role', 'admin')
  )::text, true);
  EXECUTE 'SET LOCAL ROLE authenticated';

  BEGIN
    DELETE FROM public.projects WHERE id = v_proj_id;
    RESET ROLE;
    SELECT count(*) INTO v_proj_cnt FROM public.projects WHERE id = v_proj_id;
    SELECT count(*) INTO v_task_cnt FROM public.project_tasks WHERE project_id = v_proj_id;
    test_name := '3. Deleting project with tasks cascades cleanly';
    status := CASE WHEN v_proj_cnt = 0 AND v_task_cnt = 0 THEN 'PASS' ELSE 'FAIL' END;
    detail := format('projects=%s tasks=%s', v_proj_cnt, v_task_cnt);
    RETURN NEXT;
  EXCEPTION WHEN OTHERS THEN
    RESET ROLE;
    test_name := '3. Deleting project with tasks cascades cleanly';
    status := 'FAIL';
    detail := SQLERRM;
    RETURN NEXT;
  END;
END;
$$;

SELECT * FROM pg_temp._chk_task_locking(
  '<ADMIN_UID>'::uuid, '<ADMIN_EMAIL>',
  '<MGR_ID>', '<MGR_UID>'::uuid, '<MGR_EMAIL>',
  '<EMP_ID>', '<EMP_UID>'::uuid, '<EMP_EMAIL>'
);

ROLLBACK;
