-- ============================================================================
-- Hyna Studio – XP System Triggers (Revised)
-- Connects public.attendance (INSERT) and public.project_tasks (UPDATE) to
-- public.award_xp().
-- Safe to run multiple times in Supabase Dashboard -> SQL Editor (idempotent).
-- ============================================================================

-- 1. Attendance Trigger Function
-- Fires AFTER INSERT on public.attendance.
-- Uses NEW.employee_id and source_id = NEW.att_date::text.
-- Always awards DAILY_ATTENDANCE. Parses NEW.check_in_time (e.g. '09:00 AM');
-- before 09:30 awards LOGIN_EARLY, otherwise LATE_LOGIN. Falls back to
-- NEW.is_late if check_in_time cannot be parsed.
CREATE OR REPLACE FUNCTION public.hyna_xp_on_attendance_insert()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_source_id  TEXT;
  v_today_ist  DATE;
  v_check_time TIME;
  v_is_late    BOOLEAN;
  v_rule       TEXT;
BEGIN
  IF NEW.employee_id IS NULL OR TRIM(NEW.employee_id) = '' THEN
    RETURN NEW;
  END IF;

  v_source_id := NEW.att_date::text;
  IF v_source_id IS NULL OR TRIM(v_source_id) = '' THEN
    RETURN NEW;
  END IF;

  -- Reject back-dated or future-dated attendance rows (must match today in IST)
  v_today_ist := (NOW() AT TIME ZONE 'Asia/Kolkata')::date;
  IF NEW.att_date::date IS DISTINCT FROM v_today_ist THEN
    RETURN NEW;
  END IF;

  -- When an authenticated client inserts attendance, it must be for themselves unless admin
  IF auth.uid() IS NOT NULL AND NOT public.hyna_is_admin() THEN
    IF NEW.employee_id IS DISTINCT FROM public.hyna_current_employee_id() THEN
      RETURN NEW;
    END IF;
  END IF;

  BEGIN
    PERFORM public.award_xp(NEW.employee_id, 'DAILY_ATTENDANCE', 'attendance', v_source_id, NULL, NULL);
  EXCEPTION WHEN OTHERS THEN
    NULL;
  END;

  v_is_late := COALESCE(NEW.is_late, FALSE);
  IF NEW.check_in_time IS NOT NULL AND TRIM(NEW.check_in_time) <> '' THEN
    BEGIN
      IF TRIM(NEW.check_in_time) ~* '^\d{1,2}:\d{2}\s*(AM|PM)$' THEN
        v_check_time := to_timestamp(UPPER(TRIM(NEW.check_in_time)), 'HH12:MI AM')::time;
      ELSE
        v_check_time := TRIM(NEW.check_in_time)::time;
      END IF;
      v_is_late := (v_check_time >= TIME '09:30:00');
    EXCEPTION WHEN OTHERS THEN
      v_is_late := COALESCE(NEW.is_late, FALSE);
    END;
  END IF;

  v_rule := CASE WHEN v_is_late THEN 'LATE_LOGIN' ELSE 'LOGIN_EARLY' END;

  BEGIN
    PERFORM public.award_xp(NEW.employee_id, v_rule, 'attendance', v_source_id, NULL, NULL);
  EXCEPTION WHEN OTHERS THEN
    NULL;
  END;

  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS trg_hyna_xp_attendance_insert ON public.attendance;
CREATE TRIGGER trg_hyna_xp_attendance_insert
  AFTER INSERT ON public.attendance
  FOR EACH ROW
  EXECUTE FUNCTION public.hyna_xp_on_attendance_insert();

-- 2. Project Tasks Trigger Function
-- Fires AFTER UPDATE on public.project_tasks when status transitions to 'Completed'.
-- Resolves NEW.assignee ONLY if EXACTLY ONE employee matches by id, name, or email
-- (case-insensitive). Awards TASK_COMPLETED only (no deadline logic).
CREATE OR REPLACE FUNCTION public.hyna_xp_on_task_completed()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_match_count INTEGER := 0;
  v_emp_id      TEXT;
  v_is_admin    BOOLEAN := FALSE;
  v_actor_id    TEXT;
  v_actor_role  TEXT;
BEGIN
  IF NEW.status IS DISTINCT FROM 'Completed' OR OLD.status IS NOT DISTINCT FROM 'Completed' THEN
    RETURN NEW;
  END IF;

  -- Require an authenticated user context (SQL Editor tests with auth.uid() IS NULL
  -- will not award XP via this trigger; test with a manual public.award_xp(...) call instead).
  IF auth.uid() IS NULL THEN
    RETURN NEW;
  END IF;

  v_is_admin := public.hyna_is_admin();
  v_actor_id := public.hyna_current_employee_id();
  IF v_actor_id IS NOT NULL THEN
    SELECT role INTO v_actor_role FROM public.employees WHERE id = v_actor_id LIMIT 1;
  END IF;

  -- Only a reviewer (admin/CEO or manager/admin/ceo role) can trigger task completion XP
  IF NOT v_is_admin AND LOWER(COALESCE(v_actor_role, '')) NOT IN ('manager', 'admin', 'ceo') THEN
    RETURN NEW;
  END IF;

  IF NEW.assignee IS NULL OR TRIM(NEW.assignee) = '' OR LOWER(TRIM(NEW.assignee)) = 'unassigned' THEN
    RETURN NEW;
  END IF;

  SELECT COUNT(*), MIN(id)
  INTO v_match_count, v_emp_id
  FROM public.employees
  WHERE LOWER(id) = LOWER(TRIM(NEW.assignee))
     OR LOWER(name) = LOWER(TRIM(NEW.assignee))
     OR LOWER(email) = LOWER(TRIM(NEW.assignee));

  IF v_match_count <> 1 OR v_emp_id IS NULL THEN
    RETURN NEW;
  END IF;

  -- Prevent self-completion XP unless the actor is admin/ceo
  IF v_actor_id IS NOT NULL
     AND v_emp_id = v_actor_id
     AND NOT v_is_admin
     AND LOWER(COALESCE(v_actor_role, '')) NOT IN ('admin', 'ceo') THEN
    RETURN NEW;
  END IF;

  BEGIN
    PERFORM public.award_xp(v_emp_id, 'TASK_COMPLETED', 'task', NEW.id, NULL, NULL);
  EXCEPTION WHEN OTHERS THEN
    NULL;
  END;

  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS trg_hyna_xp_task_completed ON public.project_tasks;
CREATE TRIGGER trg_hyna_xp_task_completed
  AFTER UPDATE ON public.project_tasks
  FOR EACH ROW
  EXECUTE FUNCTION public.hyna_xp_on_task_completed();

-- ----------------------------------------------------------------------------
-- Manual verification test block (uncomment and replace IDs to test)
-- ----------------------------------------------------------------------------
-- -- 1. Test attendance trigger (early check-in):
-- insert into public.attendance (id, employee_id, employee_name, att_date, check_in_time, status, is_late)
-- values ('att_test_1', '<EMPLOYEE_ID>', 'Test User', '2026-12-21', '09:15 AM', 'On-Time', false);
-- select * from public.xp_ledger where employee_id = '<EMPLOYEE_ID>' order by created_at desc;
--
-- -- 2. Test task completion trigger:
-- update public.project_tasks set status = 'Completed' where id = '<TASK_ID>';
-- select * from public.xp_ledger where source_type = 'task' and source_id = '<TASK_ID>';
