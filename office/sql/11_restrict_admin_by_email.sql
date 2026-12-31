-- ============================================================================
-- 11_restrict_admin_by_email.sql
-- Restricts admin privileges to ONLY the verified Supabase Auth email
-- 'team.hynastudio@gmail.com' (trimmed and lowercased).
--
-- 1. public.hyna_is_admin(): allows ONLY email = 'team.hynastudio@gmail.com'
--    from auth.jwt() (removes app_metadata.role IN ('ceo', 'admin') and old
--    hardcoded emails).
-- 2. public.hyna_is_xp_approver(p_id): allows ONLY 'team.hynastudio@gmail.com'
--    or employees.role = 'manager' (removes 'ceo'/'admin' role grants and old
--    emails).
-- 3. public.hyna_xp_on_task_completed(): delegates reviewer check to
--    hyna_is_admin() / hyna_is_xp_approver() instead of direct role checks.
-- 4. Confirms employees cannot update their own role column via
--    trg_hyna_employees_protect_columns (08_lock_employees.sql).
--
-- Idempotent and safe to re-run. Review before running in Supabase SQL Editor.
-- ============================================================================

CREATE OR REPLACE FUNCTION public.hyna_is_admin()
RETURNS BOOLEAN
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public, pg_temp
AS $$
  SELECT LOWER(TRIM(COALESCE(auth.jwt() ->> 'email', ''))) = 'team.hynastudio@gmail.com';
$$;

GRANT EXECUTE ON FUNCTION public.hyna_is_admin() TO authenticated;

CREATE OR REPLACE FUNCTION public.hyna_is_xp_approver(p_id TEXT)
RETURNS BOOLEAN
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public, pg_temp
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.employees e
    WHERE e.id = p_id
      AND (
        LOWER(TRIM(COALESCE(e.email, ''))) = 'team.hynastudio@gmail.com'
        OR LOWER(TRIM(COALESCE(e.role, ''))) = 'manager'
      )
  );
$$;

-- Update task completion trigger to use hyna_is_admin() / hyna_is_xp_approver()
-- instead of checking employees.role IN ('manager', 'admin', 'ceo') directly.
CREATE OR REPLACE FUNCTION public.hyna_xp_on_task_completed()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, pg_temp
AS $$
DECLARE
  v_trusted      BOOLEAN := FALSE;
  v_is_admin     BOOLEAN := FALSE;
  v_actor_id     TEXT;
  v_actor_role   TEXT;
  v_assignee_id  TEXT;
  v_emp_id       TEXT;
  v_match_count  INTEGER := 0;
  v_res          JSONB;
BEGIN
  IF NEW.status IS DISTINCT FROM 'Completed' OR OLD.status IS NOT DISTINCT FROM 'Completed' THEN
    RETURN NEW;
  END IF;

  v_trusted := public.hyna_is_trusted_xp_worker();
  IF NOT v_trusted THEN
    IF auth.uid() IS NULL THEN
      RETURN NEW;
    END IF;

    v_is_admin := public.hyna_is_admin();
    v_actor_id := public.hyna_current_employee_id();
    IF v_actor_id IS NOT NULL THEN
      SELECT role INTO v_actor_role FROM public.employees WHERE id = v_actor_id LIMIT 1;
    END IF;

    IF NOT v_is_admin AND (v_actor_id IS NULL OR NOT public.hyna_is_xp_approver(v_actor_id)) THEN
      RETURN NEW;
    END IF;
  END IF;

  -- 1) Prefer stable employee ID (optional assignee_id column or exact employees.id in assignee)
  v_assignee_id := NULLIF(TRIM(to_jsonb(NEW) ->> 'assignee_id'), '');
  IF v_assignee_id IS NOT NULL THEN
    SELECT id INTO v_emp_id FROM public.employees WHERE id = v_assignee_id LIMIT 1;
  END IF;

  IF v_emp_id IS NULL AND NEW.assignee IS NOT NULL AND TRIM(NEW.assignee) <> '' AND LOWER(TRIM(NEW.assignee)) <> 'unassigned' THEN
    SELECT id INTO v_emp_id FROM public.employees WHERE id = TRIM(NEW.assignee) LIMIT 1;

    -- 2) Safe legacy fallback: exact-one match by name or email (case-insensitive)
    IF v_emp_id IS NULL THEN
      SELECT COUNT(*), MIN(id)
      INTO v_match_count, v_emp_id
      FROM public.employees
      WHERE LOWER(name) = LOWER(TRIM(NEW.assignee))
         OR LOWER(email) = LOWER(TRIM(NEW.assignee));

      IF v_match_count <> 1 THEN
        PERFORM public.hyna_log_xp_audit(
          'hyna_xp_on_task_completed',
          NULL,
          'TASK_COMPLETED',
          'task',
          NEW.id,
          CASE WHEN v_match_count = 0 THEN 'assignee_not_found' ELSE 'ambiguous_assignee' END,
          jsonb_build_object('assignee', NEW.assignee, 'match_count', v_match_count)
        );
        RETURN NEW;
      END IF;
    END IF;
  END IF;

  IF v_emp_id IS NULL THEN
    RETURN NEW;
  END IF;

  -- Block self-completion XP for everyone (including managers and admin)
  IF NOT v_trusted
     AND v_actor_id IS NOT NULL
     AND v_emp_id = v_actor_id THEN
    PERFORM public.hyna_log_xp_audit(
      'hyna_xp_on_task_completed',
      v_emp_id,
      'TASK_COMPLETED',
      'task',
      NEW.id,
      'self_completion_blocked',
      jsonb_build_object('actor_id', v_actor_id, 'actor_role', v_actor_role)
    );
    RETURN NEW;
  END IF;

  BEGIN
    v_res := public.award_xp(v_emp_id, 'TASK_COMPLETED', 'task', NEW.id, NULL, NULL);
    IF v_res ->> 'status' = 'error' THEN
      PERFORM public.hyna_log_xp_audit('hyna_xp_on_task_completed', v_emp_id, 'TASK_COMPLETED', 'task', NEW.id, COALESCE(v_res ->> 'reason', 'award_error'), v_res);
    END IF;
  EXCEPTION WHEN OTHERS THEN
    PERFORM public.hyna_log_xp_audit('hyna_xp_on_task_completed', v_emp_id, 'TASK_COMPLETED', 'task', NEW.id, SQLERRM, NULL);
  END;

  RETURN NEW;
END;
$$;
