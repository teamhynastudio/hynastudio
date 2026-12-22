-- ============================================================================
-- Hyna Studio – XP System Fixes Migration (Idempotent / Re-runnable)
-- Do NOT delete existing data, do NOT loosen RLS, and do NOT use service_role
-- in browser code.
-- ============================================================================

-- ============================================================================
-- PHASE 1: Database Safety
-- ============================================================================

-- 1.1 Revoke TRUNCATE on all XP tables from PUBLIC, anon, and authenticated
REVOKE TRUNCATE ON public.xp_rules FROM PUBLIC, anon, authenticated;
REVOKE TRUNCATE ON public.levels FROM PUBLIC, anon, authenticated;
REVOKE TRUNCATE ON public.xp_ledger FROM PUBLIC, anon, authenticated;
REVOKE TRUNCATE ON public.employee_xp FROM PUBLIC, anon, authenticated;

-- 1.2 Add BEFORE TRUNCATE statement trigger on public.xp_ledger
CREATE OR REPLACE FUNCTION public.hyna_xp_ledger_no_truncate()
RETURNS TRIGGER
LANGUAGE plpgsql
SET search_path = public, pg_temp
AS $$
BEGIN
  RAISE EXCEPTION 'xp_ledger is append-only; TRUNCATE is not allowed';
END;
$$;

DROP TRIGGER IF EXISTS trg_hyna_xp_ledger_no_truncate ON public.xp_ledger;
CREATE TRIGGER trg_hyna_xp_ledger_no_truncate
  BEFORE TRUNCATE ON public.xp_ledger
  FOR EACH STATEMENT
  EXECUTE FUNCTION public.hyna_xp_ledger_no_truncate();

-- 1.3 Harden reverse_xp: keep exact signature (BIGINT, TEXT, TEXT) with NO extra
-- overload, ignore caller-supplied p_actor, and derive actor strictly from the
-- logged-in session via public.hyna_current_employee_id().
CREATE OR REPLACE FUNCTION public.reverse_xp(
  p_transaction_id BIGINT,
  p_reason TEXT,
  p_actor TEXT
) RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, pg_temp
AS $$
DECLARE
  v_actor  TEXT;
  v_orig   public.xp_ledger%ROWTYPE;
  v_total  INT;
  v_level  INT;
  v_new_id BIGINT;
BEGIN
  IF p_reason IS NULL OR TRIM(p_reason) = '' THEN
    RETURN jsonb_build_object('status', 'error', 'reason', 'reason_required');
  END IF;

  IF p_points IS NULL OR p_points = 0 THEN
    RETURN jsonb_build_object('status', 'error', 'reason', 'invalid_points');
  END IF;

  IF p_points < -100 OR p_points > 100 THEN
    RETURN jsonb_build_object('status', 'error', 'reason', 'points_out_of_range');
  END IF;

  -- Resolve actor strictly from authenticated session (ignore caller-supplied p_actor)
  IF auth.uid() IS NULL THEN
    RETURN jsonb_build_object('status', 'error', 'reason', 'unauthenticated');
  END IF;

  v_actor := public.hyna_current_employee_id();
  IF v_actor IS NULL OR TRIM(v_actor) = '' THEN
    RETURN jsonb_build_object('status', 'error', 'reason', 'unknown_actor');
  END IF;

  IF NOT public.hyna_is_xp_approver(v_actor) THEN
    RETURN jsonb_build_object('status', 'error', 'reason', 'invalid_approver');
  END IF;

  SELECT * INTO v_orig
  FROM public.xp_ledger
  WHERE id = p_transaction_id;

  IF NOT FOUND THEN
    RETURN jsonb_build_object('status', 'error', 'reason', 'transaction_not_found');
  END IF;

  IF v_orig.employee_id = v_actor THEN
    RETURN jsonb_build_object('status', 'error', 'reason', 'cannot_reverse_own_xp');
  END IF;

  IF v_orig.rule_code = 'REVERSAL' OR v_orig.reversal_of IS NOT NULL THEN
    RETURN jsonb_build_object('status', 'error', 'reason', 'cannot_reverse_reversal');
  END IF;

  IF EXISTS (SELECT 1 FROM public.xp_ledger WHERE reversal_of = p_transaction_id) THEN
    RETURN jsonb_build_object('status', 'error', 'reason', 'already_reversed');
  END IF;

  INSERT INTO public.xp_ledger
    (employee_id, rule_code, points, source_type, source_id, reversal_of, reason, approved_by)
  VALUES
    (v_orig.employee_id, 'REVERSAL', -v_orig.points, 'reversal', p_transaction_id::text, p_transaction_id, TRIM(p_reason), v_actor)
  RETURNING id INTO v_new_id;

  INSERT INTO public.employee_xp (employee_id, lifetime_xp, monthly_xp)
  VALUES (v_orig.employee_id, -v_orig.points, -v_orig.points)
  ON CONFLICT (employee_id) DO UPDATE
    SET lifetime_xp = public.employee_xp.lifetime_xp - v_orig.points,
        monthly_xp  = public.employee_xp.monthly_xp - v_orig.points
  RETURNING lifetime_xp INTO v_total;

  v_level := public.recalc_employee_level(v_orig.employee_id);

  RETURN jsonb_build_object(
    'status', 'reversed',
    'reversal_id', v_new_id,
    'points', -v_orig.points,
    'lifetime_xp', v_total,
    'level', v_level,
    'approved_by', v_actor
  );
END;
$$;

-- 1.4 Harden manual_adjust_xp: keep exact signature (TEXT, INT, TEXT, TEXT) with NO
-- extra overload, ignore caller-supplied p_actor, and derive actor from session.
CREATE OR REPLACE FUNCTION public.manual_adjust_xp(
  p_employee_id TEXT,
  p_points INT,
  p_reason TEXT,
  p_actor TEXT
) RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, pg_temp
AS $$
DECLARE
  v_actor  TEXT;
  v_total  INT;
  v_level  INT;
  v_new_id BIGINT;
BEGIN
  IF p_reason IS NULL OR TRIM(p_reason) = '' THEN
    RETURN jsonb_build_object('status', 'error', 'reason', 'reason_required');
  END IF;

  IF p_points IS NULL OR p_points = 0 THEN
    RETURN jsonb_build_object('status', 'error', 'reason', 'invalid_points');
  END IF;

  IF p_points < -100 OR p_points > 100 THEN
    RETURN jsonb_build_object('status', 'error', 'reason', 'points_out_of_range');
  END IF;

  -- Resolve actor strictly from authenticated session (ignore caller-supplied p_actor)
  IF auth.uid() IS NULL THEN
    RETURN jsonb_build_object('status', 'error', 'reason', 'unauthenticated');
  END IF;

  v_actor := public.hyna_current_employee_id();
  IF v_actor IS NULL OR TRIM(v_actor) = '' THEN
    RETURN jsonb_build_object('status', 'error', 'reason', 'unknown_actor');
  END IF;

  IF NOT public.hyna_is_xp_approver(v_actor) THEN
    RETURN jsonb_build_object('status', 'error', 'reason', 'invalid_approver');
  END IF;

  IF NOT EXISTS (SELECT 1 FROM public.employees WHERE id = p_employee_id) THEN
    RETURN jsonb_build_object('status', 'error', 'reason', 'unknown_employee');
  END IF;

  IF p_employee_id = v_actor THEN
    RETURN jsonb_build_object('status', 'error', 'reason', 'cannot_adjust_own_xp');
  END IF;

  INSERT INTO public.xp_ledger
    (employee_id, rule_code, points, source_type, source_id, reason, approved_by)
  VALUES
    (p_employee_id, 'MANUAL_ADJUSTMENT', p_points, 'manual', gen_random_uuid()::text, TRIM(p_reason), v_actor)
  RETURNING id INTO v_new_id;

  INSERT INTO public.employee_xp (employee_id, lifetime_xp, monthly_xp)
  VALUES (p_employee_id, p_points, p_points)
  ON CONFLICT (employee_id) DO UPDATE
    SET lifetime_xp = public.employee_xp.lifetime_xp + p_points,
        monthly_xp  = public.employee_xp.monthly_xp + p_points
  RETURNING lifetime_xp INTO v_total;

  v_level := public.recalc_employee_level(p_employee_id);

  RETURN jsonb_build_object(
    'status', 'adjusted',
    'transaction_id', v_new_id,
    'points', p_points,
    'lifetime_xp', v_total,
    'level', v_level,
    'approved_by', v_actor
  );
END;
$$;

-- Option B: allow authenticated approvers to invoke reverse_xp & manual_adjust_xp
-- directly (both enforce auth.uid(), hyna_current_employee_id(), hyna_is_xp_approver(),
-- self-block, and point bounds). Keep PUBLIC/anon revoked, and keep award_xp revoked.
REVOKE ALL ON FUNCTION public.award_xp(TEXT, TEXT, TEXT, TEXT, TEXT, TEXT)
  FROM PUBLIC, anon, authenticated;

REVOKE ALL ON FUNCTION public.reverse_xp(BIGINT, TEXT, TEXT)
  FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.reverse_xp(BIGINT, TEXT, TEXT)
  TO authenticated;

REVOKE ALL ON FUNCTION public.manual_adjust_xp(TEXT, INT, TEXT, TEXT)
  FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.manual_adjust_xp(TEXT, INT, TEXT, TEXT)
  TO authenticated;


-- ============================================================================
-- PHASE 2: Hardened Triggers, Audit Log & Trusted Background Path
-- ============================================================================

-- 2.1 Append-only XP Audit Log for failed XP awards / trigger skips
CREATE TABLE IF NOT EXISTS public.xp_audit_log (
  id BIGSERIAL PRIMARY KEY,
  fn_name TEXT NOT NULL,
  employee_id TEXT,
  rule_code TEXT,
  source_type TEXT,
  source_id TEXT,
  error_message TEXT NOT NULL,
  payload JSONB,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

COMMENT ON TABLE public.xp_audit_log IS
  'Append-only audit log of XP trigger errors, parse failures, and skipped awards.';

ALTER TABLE public.xp_audit_log ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON public.xp_audit_log FROM anon;
REVOKE INSERT, UPDATE, DELETE, TRUNCATE ON public.xp_audit_log FROM PUBLIC, anon, authenticated;
GRANT SELECT ON public.xp_audit_log TO authenticated;

DROP POLICY IF EXISTS "hyna_xp_audit_log_admin_select" ON public.xp_audit_log;
CREATE POLICY "hyna_xp_audit_log_admin_select"
  ON public.xp_audit_log
  FOR SELECT
  TO authenticated
  USING (public.hyna_is_admin());

CREATE OR REPLACE FUNCTION public.hyna_log_xp_audit(
  p_fn_name TEXT,
  p_employee_id TEXT,
  p_rule_code TEXT,
  p_source_type TEXT,
  p_source_id TEXT,
  p_error_message TEXT,
  p_payload JSONB DEFAULT NULL
) RETURNS VOID
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, pg_temp
AS $$
BEGIN
  INSERT INTO public.xp_audit_log
    (fn_name, employee_id, rule_code, source_type, source_id, error_message, payload)
  VALUES
    (p_fn_name, p_employee_id, p_rule_code, p_source_type, p_source_id, p_error_message, p_payload);
EXCEPTION WHEN OTHERS THEN
  NULL;
END;
$$;

REVOKE ALL ON FUNCTION public.hyna_log_xp_audit(TEXT, TEXT, TEXT, TEXT, TEXT, TEXT, JSONB)
  FROM PUBLIC, anon, authenticated;

-- 2.2 Real DB / JWT role check for trusted background updates
-- Inside SECURITY DEFINER, current_user is the function owner, so we inspect
-- session_user, current_setting('role', true) (for SET LOCAL ROLE), and the
-- signed PostgREST JWT role claim.
CREATE OR REPLACE FUNCTION public.hyna_is_trusted_xp_worker()
RETURNS BOOLEAN
LANGUAGE sql
STABLE
SET search_path = public, pg_temp
AS $$
  SELECT (
    (
      session_user IN ('postgres', 'supabase_admin', 'service_role')
      AND COALESCE(NULLIF(current_setting('role', true), 'none'), session_user)
          IN ('postgres', 'supabase_admin', 'service_role')
    )
    OR COALESCE(auth.jwt() ->> 'role', '') = 'service_role'
  );
$$;

REVOKE ALL ON FUNCTION public.hyna_is_trusted_xp_worker()
  FROM PUBLIC, anon, authenticated;

-- 2.3 Hardened Attendance Trigger
-- - Rejects back-dated/future-dated rows (IST calendar date check)
-- - Prevents duplicate attendance XP per employee per day
-- - Decides LOGIN_EARLY vs LATE_LOGIN strictly from DB server time in IST
--   (ignores browser-supplied check_in_time and is_late)
-- - Logs award errors to public.xp_audit_log without blocking attendance insert
CREATE OR REPLACE FUNCTION public.hyna_xp_on_attendance_insert()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, pg_temp
AS $$
DECLARE
  v_source_id  TEXT;
  v_now_ist    TIMESTAMP;
  v_today_ist  DATE;
  v_rule       TEXT;
  v_res        JSONB;
  v_trusted    BOOLEAN := FALSE;
BEGIN
  IF NEW.employee_id IS NULL OR TRIM(NEW.employee_id) = '' THEN
    RETURN NEW;
  END IF;

  v_source_id := NEW.att_date::text;
  IF v_source_id IS NULL OR TRIM(v_source_id) = '' THEN
    RETURN NEW;
  END IF;

  v_now_ist := NOW() AT TIME ZONE 'Asia/Kolkata';
  v_today_ist := v_now_ist::date;
  IF NEW.att_date::date IS DISTINCT FROM v_today_ist THEN
    RETURN NEW;
  END IF;

  v_trusted := public.hyna_is_trusted_xp_worker();
  IF NOT v_trusted THEN
    IF auth.uid() IS NULL THEN
      RETURN NEW;
    END IF;
    IF NOT public.hyna_is_admin() AND NEW.employee_id IS DISTINCT FROM public.hyna_current_employee_id() THEN
      RETURN NEW;
    END IF;
  END IF;

  -- Daily attendance XP (skip if already awarded for this employee + IST date)
  IF NOT EXISTS (
    SELECT 1 FROM public.xp_ledger
    WHERE employee_id = NEW.employee_id
      AND rule_code = 'DAILY_ATTENDANCE'
      AND source_type = 'attendance'
      AND source_id = v_source_id
  ) THEN
    BEGIN
      v_res := public.award_xp(NEW.employee_id, 'DAILY_ATTENDANCE', 'attendance', v_source_id, NULL, NULL);
      IF v_res ->> 'status' = 'error' THEN
        PERFORM public.hyna_log_xp_audit('hyna_xp_on_attendance_insert', NEW.employee_id, 'DAILY_ATTENDANCE', 'attendance', v_source_id, COALESCE(v_res ->> 'reason', 'award_error'), v_res);
      END IF;
    EXCEPTION WHEN OTHERS THEN
      PERFORM public.hyna_log_xp_audit('hyna_xp_on_attendance_insert', NEW.employee_id, 'DAILY_ATTENDANCE', 'attendance', v_source_id, SQLERRM, NULL);
    END;
  END IF;

  -- Early/Late XP: prevent duplicate per employee per day across both rules,
  -- and decide strictly from database server time in Asia/Kolkata (IST).
  IF NOT EXISTS (
    SELECT 1 FROM public.xp_ledger
    WHERE employee_id = NEW.employee_id
      AND rule_code IN ('LOGIN_EARLY', 'LATE_LOGIN')
      AND source_type = 'attendance'
      AND source_id = v_source_id
  ) THEN
    v_rule := CASE WHEN v_now_ist::time < TIME '09:30:00' THEN 'LOGIN_EARLY' ELSE 'LATE_LOGIN' END;

    BEGIN
      v_res := public.award_xp(NEW.employee_id, v_rule, 'attendance', v_source_id, NULL, NULL);
      IF v_res ->> 'status' = 'error' THEN
        PERFORM public.hyna_log_xp_audit('hyna_xp_on_attendance_insert', NEW.employee_id, v_rule, 'attendance', v_source_id, COALESCE(v_res ->> 'reason', 'award_error'), v_res);
      END IF;
    EXCEPTION WHEN OTHERS THEN
      PERFORM public.hyna_log_xp_audit('hyna_xp_on_attendance_insert', NEW.employee_id, v_rule, 'attendance', v_source_id, SQLERRM, NULL);
    END;
  END IF;

  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS trg_hyna_xp_attendance_insert ON public.attendance;
CREATE TRIGGER trg_hyna_xp_attendance_insert
  AFTER INSERT ON public.attendance
  FOR EACH ROW
  EXECUTE FUNCTION public.hyna_xp_on_attendance_insert();

-- 2.4 Hardened Task Completion Trigger
-- - Allows either verified reviewer session OR real trusted background worker
-- - Prefers stable employee ID (assignee_id / employees.id), with exact-one legacy name/email fallback
-- - Logs unmatched/ambiguous assignees and award errors to public.xp_audit_log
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

    IF NOT v_is_admin AND LOWER(COALESCE(v_actor_role, '')) NOT IN ('manager', 'admin', 'ceo') THEN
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

  -- Block self-completion XP for everyone (including managers and admins)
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

DROP TRIGGER IF EXISTS trg_hyna_xp_task_completed ON public.project_tasks;
CREATE TRIGGER trg_hyna_xp_task_completed
  AFTER UPDATE ON public.project_tasks
  FOR EACH ROW
  EXECUTE FUNCTION public.hyna_xp_on_task_completed();


-- ============================================================================
-- PHASE 3 (BUG 01): SQL Leaderboard View, Module Approval/Reset Triggers & Backfill
-- ============================================================================

-- 3.1 Safe Leaderboard View (non-sensitive employee columns + employee_xp + levels)
CREATE OR REPLACE VIEW public.xp_leaderboard
WITH (security_invoker = true) AS
SELECT
  e.id AS employee_id,
  e.name,
  e.initials,
  e.designation,
  e.department,
  e.avatar_bg,
  e.avatar_color,
  COALESCE(x.lifetime_xp, 0) AS lifetime_xp,
  COALESCE(x.monthly_xp, 0) AS monthly_xp,
  COALESCE(x.level, 1) AS level,
  COALESCE(l.rank, 'Trainee') AS rank
FROM public.employees e
LEFT JOIN public.employee_xp x ON x.employee_id = e.id
LEFT JOIN public.levels l ON l.level = COALESCE(x.level, 1);

GRANT SELECT ON public.xp_leaderboard TO authenticated;

-- 3.2 Module Assignments: track approval cycle & prevent employee self-approval
ALTER TABLE public.module_assignments
  ADD COLUMN IF NOT EXISTS approval_seq INTEGER NOT NULL DEFAULT 0;

DROP POLICY IF EXISTS "hyna_ma_approver_update" ON public.module_assignments;
CREATE POLICY "hyna_ma_approver_update"
  ON public.module_assignments
  FOR UPDATE
  TO authenticated
  USING (
    public.hyna_is_admin()
    OR public.hyna_is_xp_approver(public.hyna_current_employee_id())
  )
  WITH CHECK (
    public.hyna_is_admin()
    OR public.hyna_is_xp_approver(public.hyna_current_employee_id())
  );

CREATE OR REPLACE FUNCTION public.hyna_module_assignments_guard()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, pg_temp
AS $$
DECLARE
  v_trusted  BOOLEAN := public.hyna_is_trusted_xp_worker();
  v_is_admin BOOLEAN := FALSE;
  v_actor_id TEXT;
  v_is_appr  BOOLEAN := FALSE;
BEGIN
  IF v_trusted THEN
    IF TG_OP = 'UPDATE' AND NEW.is_completed = TRUE AND COALESCE(OLD.is_completed, FALSE) = FALSE THEN
      NEW.approval_seq := COALESCE(OLD.approval_seq, 0) + 1;
    END IF;
    RETURN NEW;
  END IF;

  IF auth.uid() IS NULL THEN
    RAISE EXCEPTION 'Authentication required to modify module_assignments'
      USING ERRCODE = '42501';
  END IF;

  v_is_admin := public.hyna_is_admin();
  v_actor_id := public.hyna_current_employee_id();
  v_is_appr := v_is_admin OR (v_actor_id IS NOT NULL AND public.hyna_is_xp_approver(v_actor_id));

  IF TG_OP = 'INSERT' THEN
    IF NOT v_is_appr AND (COALESCE(NEW.is_completed, FALSE) = TRUE OR NEW.completed_at IS NOT NULL OR NEW.completed_by IS NOT NULL OR COALESCE(NEW.approval_seq, 0) <> 0) THEN
      RAISE EXCEPTION 'Employees cannot insert completed or approved module assignments'
        USING ERRCODE = '42501';
    END IF;
    IF NEW.is_completed = TRUE AND v_actor_id IS NOT NULL AND v_actor_id = NEW.employee_id THEN
      RAISE EXCEPTION 'Approvers cannot self-approve their own module assignment'
        USING ERRCODE = '42501';
    END IF;
    IF NEW.is_completed = TRUE AND COALESCE(NEW.approval_seq, 0) = 0 THEN
      NEW.approval_seq := 1;
    END IF;
    RETURN NEW;
  END IF;

  -- UPDATE
  IF (NEW.is_completed IS DISTINCT FROM OLD.is_completed)
     OR (NEW.completed_at IS DISTINCT FROM OLD.completed_at)
     OR (NEW.completed_by IS DISTINCT FROM OLD.completed_by)
     OR (NEW.approval_seq IS DISTINCT FROM OLD.approval_seq) THEN
    IF NOT v_is_appr THEN
      RAISE EXCEPTION 'Only an approver may change module completion status'
        USING ERRCODE = '42501';
    END IF;
  END IF;

  IF NEW.is_completed = TRUE AND COALESCE(OLD.is_completed, FALSE) = FALSE THEN
    IF v_actor_id IS NOT NULL AND v_actor_id = NEW.employee_id THEN
      RAISE EXCEPTION 'Approvers cannot self-approve their own module assignment'
        USING ERRCODE = '42501';
    END IF;
    NEW.approval_seq := COALESCE(OLD.approval_seq, 0) + 1;
    IF NEW.completed_at IS NULL THEN
      NEW.completed_at := NOW();
    END IF;
    IF NEW.completed_by IS NULL AND v_actor_id IS NOT NULL THEN
      NEW.completed_by := v_actor_id;
    END IF;
  END IF;

  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS trg_hyna_module_assignments_guard ON public.module_assignments;
CREATE TRIGGER trg_hyna_module_assignments_guard
  BEFORE INSERT OR UPDATE ON public.module_assignments
  FOR EACH ROW
  EXECUTE FUNCTION public.hyna_module_assignments_guard();

-- 3.3 Module Completion & Reset XP Trigger
CREATE OR REPLACE FUNCTION public.hyna_module_assignments_xp()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, pg_temp
AS $$
DECLARE
  v_trusted  BOOLEAN := public.hyna_is_trusted_xp_worker();
  v_actor_id TEXT;
  v_res      JSONB;
  v_orig_id  BIGINT;
BEGIN
  v_actor_id := public.hyna_current_employee_id();

  -- Approved: FALSE -> TRUE
  IF NEW.is_completed = TRUE AND COALESCE(OLD.is_completed, FALSE) = FALSE THEN
    BEGIN
      v_res := public.award_xp(
        NEW.employee_id,
        'MODULE_COMPLETED',
        'module_assignment',
        NEW.id || ':' || NEW.approval_seq,
        'module:' || COALESCE(NEW.module_id, ''),
        v_actor_id
      );
      IF v_res ->> 'status' = 'error' THEN
        PERFORM public.hyna_log_xp_audit('hyna_module_assignments_xp', NEW.employee_id, 'MODULE_COMPLETED', 'module_assignment', NEW.id || ':' || NEW.approval_seq, COALESCE(v_res ->> 'reason', 'award_error'), v_res);
      END IF;
    EXCEPTION WHEN OTHERS THEN
      PERFORM public.hyna_log_xp_audit('hyna_module_assignments_xp', NEW.employee_id, 'MODULE_COMPLETED', 'module_assignment', NEW.id || ':' || NEW.approval_seq, SQLERRM, NULL);
    END;
    RETURN NEW;
  END IF;

  -- Reset by admin/approver: TRUE -> FALSE (reverses cycle XP or migrated pre-switch XP)
  IF COALESCE(NEW.is_completed, FALSE) = FALSE AND OLD.is_completed = TRUE THEN
    IF NOT v_trusted AND (v_actor_id IS NULL OR NOT public.hyna_is_xp_approver(v_actor_id)) THEN
      RETURN NEW;
    END IF;

    -- 1) Look for current-cycle module_assignment XP row
    SELECT l.id INTO v_orig_id
    FROM public.xp_ledger l
    WHERE l.employee_id = NEW.employee_id
      AND l.rule_code = 'MODULE_COMPLETED'
      AND l.source_type = 'module_assignment'
      AND l.source_id = NEW.id || ':' || OLD.approval_seq
      AND NOT EXISTS (SELECT 1 FROM public.xp_ledger r WHERE r.reversal_of = l.id)
    ORDER BY l.id DESC
    LIMIT 1;

    -- 2) Fallback: look for pre-switch migrated legacy_xp_transactions row
    IF v_orig_id IS NULL AND NEW.module_id IS NOT NULL THEN
      SELECT l.id INTO v_orig_id
      FROM public.xp_ledger l
      WHERE l.employee_id = NEW.employee_id
        AND l.source_type = 'legacy_xp_transactions'
        AND l.note = 'legacy_module:' || NEW.module_id
        AND l.points > 0
        AND NOT EXISTS (SELECT 1 FROM public.xp_ledger r WHERE r.reversal_of = l.id)
      ORDER BY l.id DESC
      LIMIT 1;
    END IF;

    IF v_orig_id IS NOT NULL THEN
      BEGIN
        IF v_trusted AND v_actor_id IS NULL THEN
          -- Trusted background reset: insert compensating reversal directly
          INSERT INTO public.xp_ledger
            (employee_id, rule_code, points, source_type, source_id, reversal_of, reason, approved_by)
          SELECT employee_id, 'REVERSAL', -points, 'reversal', v_orig_id::text, v_orig_id, 'Module assignment reset', NULL
          FROM public.xp_ledger WHERE id = v_orig_id
          ON CONFLICT DO NOTHING;
        ELSE
          v_res := public.reverse_xp(v_orig_id, 'Module assignment reset', NULL);
          IF v_res ->> 'status' = 'error' THEN
            PERFORM public.hyna_log_xp_audit('hyna_module_assignments_xp', NEW.employee_id, 'REVERSAL', 'module_assignment', NEW.id, COALESCE(v_res ->> 'reason', 'reverse_error'), v_res);
          END IF;
        END IF;
      EXCEPTION WHEN OTHERS THEN
        PERFORM public.hyna_log_xp_audit('hyna_module_assignments_xp', NEW.employee_id, 'REVERSAL', 'module_assignment', NEW.id, SQLERRM, NULL);
      END;
    END IF;
  END IF;

  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS trg_hyna_module_assignments_xp ON public.module_assignments;
CREATE TRIGGER trg_hyna_module_assignments_xp
  AFTER UPDATE ON public.module_assignments
  FOR EACH ROW
  EXECUTE FUNCTION public.hyna_module_assignments_xp();

-- 3.4 Idempotent Option 1 Backfill (preserves legacy xp_transactions & original dates)
CREATE OR REPLACE FUNCTION public.hyna_backfill_legacy_xp()
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, pg_temp
AS $$
DECLARE
  v_inserted INT := 0;
  v_emp_cnt  INT := 0;
BEGIN
  IF to_regclass('public.xp_transactions') IS NULL THEN
    RETURN jsonb_build_object('status', 'skipped', 'reason', 'no_xp_transactions_table');
  END IF;

  -- Copy legacy xp_transactions with original created_at, skipping att_% rows
  -- whose date already has DAILY_ATTENDANCE in xp_ledger to prevent double counting.
  INSERT INTO public.xp_ledger
    (employee_id, rule_code, points, source_type, source_id, note, created_at)
  SELECT
    t.employee_id,
    'MANUAL_ADJUSTMENT',
    t.amount,
    'legacy_xp_transactions',
    t.id::text,
    CASE
      WHEN t.module_id IS NOT NULL AND TRIM(t.module_id) <> '' AND t.module_id NOT LIKE 'att\_%' ESCAPE '\'
        THEN 'legacy_module:' || t.module_id
      ELSE t.reason
    END,
    COALESCE(t.created_at, NOW())
  FROM public.xp_transactions t
  JOIN public.employees e ON e.id = t.employee_id
  WHERE NOT EXISTS (
    SELECT 1 FROM public.xp_ledger l
    WHERE l.employee_id = t.employee_id
      AND l.source_type = 'attendance'
      AND l.rule_code = 'DAILY_ATTENDANCE'
      AND t.module_id = 'att_' || l.source_id
  )
  ON CONFLICT (employee_id, rule_code, source_type, source_id) DO NOTHING;

  GET DIAGNOSTICS v_inserted = ROW_COUNT;

  -- Recompute employee_xp totals and levels from authoritative xp_ledger
  INSERT INTO public.employee_xp (employee_id, lifetime_xp, monthly_xp, level)
  SELECT
    e.id,
    COALESCE(SUM(l.points), 0)::int,
    COALESCE(SUM(l.points) FILTER (
      WHERE (l.created_at AT TIME ZONE 'Asia/Kolkata')::date >= date_trunc('month', NOW() AT TIME ZONE 'Asia/Kolkata')::date
    ), 0)::int,
    1
  FROM public.employees e
  LEFT JOIN public.xp_ledger l ON l.employee_id = e.id
  GROUP BY e.id
  ON CONFLICT (employee_id) DO UPDATE SET
    lifetime_xp = EXCLUDED.lifetime_xp,
    monthly_xp  = EXCLUDED.monthly_xp;

  UPDATE public.employee_xp x
  SET level = COALESCE((
    SELECT MAX(lv.level) FROM public.levels lv WHERE lv.xp_required <= GREATEST(x.lifetime_xp, 0)
  ), 1);

  GET DIAGNOSTICS v_emp_cnt = ROW_COUNT;

  RETURN jsonb_build_object(
    'status', 'backfilled',
    'inserted_rows', v_inserted,
    'employees_recomputed', v_emp_cnt
  );
END;
$$;

REVOKE ALL ON FUNCTION public.hyna_backfill_legacy_xp()
  FROM PUBLIC, anon, authenticated;

-- ============================================================================
-- PHASE 5 (BUG 07): Monthly XP Snapshot, Idempotent Reset & pg_cron Scheduling
-- ============================================================================

CREATE TABLE IF NOT EXISTS public.monthly_xp_snapshots (
  month_key TEXT NOT NULL,
  employee_id TEXT NOT NULL REFERENCES public.employees(id) ON DELETE CASCADE,
  monthly_xp INTEGER NOT NULL,
  lifetime_xp INTEGER NOT NULL,
  level INTEGER NOT NULL,
  captured_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  PRIMARY KEY (month_key, employee_id)
);

COMMENT ON TABLE public.monthly_xp_snapshots IS
  'Historical monthly XP rankings preserved before monthly_xp resets to 0.';

ALTER TABLE public.monthly_xp_snapshots ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON public.monthly_xp_snapshots FROM anon;
REVOKE INSERT, UPDATE, DELETE, TRUNCATE ON public.monthly_xp_snapshots FROM PUBLIC, anon, authenticated;
GRANT SELECT ON public.monthly_xp_snapshots TO authenticated;

DROP POLICY IF EXISTS "hyna_monthly_snapshots_select" ON public.monthly_xp_snapshots;
CREATE POLICY "hyna_monthly_snapshots_select"
  ON public.monthly_xp_snapshots
  FOR SELECT
  TO authenticated
  USING (TRUE);

CREATE TABLE IF NOT EXISTS public.xp_reset_log (
  month_key TEXT PRIMARY KEY,
  employees_reset INTEGER NOT NULL DEFAULT 0,
  status TEXT NOT NULL,
  details TEXT,
  executed_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

COMMENT ON TABLE public.xp_reset_log IS
  'Audit log preventing duplicate monthly XP resets for the same month.';

ALTER TABLE public.xp_reset_log ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON public.xp_reset_log FROM anon;
REVOKE INSERT, UPDATE, DELETE, TRUNCATE ON public.xp_reset_log FROM PUBLIC, anon, authenticated;
GRANT SELECT ON public.xp_reset_log TO authenticated;

DROP POLICY IF EXISTS "hyna_xp_reset_log_admin_select" ON public.xp_reset_log;
CREATE POLICY "hyna_xp_reset_log_admin_select"
  ON public.xp_reset_log
  FOR SELECT
  TO authenticated
  USING (public.hyna_is_admin());

-- Idempotent monthly reset: labels snapshot with the month that just ended (IST),
-- skips if already completed for that month_key, snapshots, resets monthly_xp = 0, and logs.
CREATE OR REPLACE FUNCTION public.reset_monthly_xp()
RETURNS INTEGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, pg_temp
AS $$
DECLARE
  v_month_key TEXT;
  v_count     INTEGER := 0;
BEGIN
  v_month_key := to_char((NOW() AT TIME ZONE 'Asia/Kolkata') - INTERVAL '1 day', 'YYYY-MM');

  IF EXISTS (
    SELECT 1 FROM public.xp_reset_log
    WHERE month_key = v_month_key AND status = 'completed'
  ) THEN
    RETURN 0;
  END IF;

  INSERT INTO public.monthly_xp_snapshots (month_key, employee_id, monthly_xp, lifetime_xp, level)
  SELECT v_month_key, x.employee_id, x.monthly_xp, x.lifetime_xp, x.level
  FROM public.employee_xp x
  ON CONFLICT (month_key, employee_id) DO NOTHING;

  UPDATE public.employee_xp
  SET monthly_xp = 0
  WHERE monthly_xp <> 0;

  GET DIAGNOSTICS v_count = ROW_COUNT;

  INSERT INTO public.xp_reset_log (month_key, employees_reset, status, details)
  VALUES (v_month_key, v_count, 'completed', 'Snapshot saved and monthly_xp reset')
  ON CONFLICT (month_key) DO UPDATE SET
    employees_reset = EXCLUDED.employees_reset,
    status = 'completed',
    details = EXCLUDED.details,
    executed_at = NOW();

  RETURN v_count;
EXCEPTION WHEN OTHERS THEN
  INSERT INTO public.xp_reset_log (month_key, employees_reset, status, details)
  VALUES (COALESCE(v_month_key, to_char(NOW() AT TIME ZONE 'Asia/Kolkata', 'YYYY-MM')), 0, 'error', SQLERRM)
  ON CONFLICT (month_key) DO UPDATE SET
    status = 'error',
    details = EXCLUDED.details,
    executed_at = NOW();
  RETURN 0;
END;
$$;

REVOKE ALL ON FUNCTION public.reset_monthly_xp()
  FROM PUBLIC, anon, authenticated;

-- Schedule pg_cron automatically when pg_cron extension is installed (00:00 IST on the 1st)
DO $$
BEGIN
  IF EXISTS (SELECT 1 FROM pg_extension WHERE extname = 'pg_cron') THEN
    PERFORM cron.unschedule('hyna-reset-monthly-xp')
    WHERE EXISTS (SELECT 1 FROM cron.job WHERE jobname = 'hyna-reset-monthly-xp');

    PERFORM cron.schedule(
      'hyna-reset-monthly-xp',
      '30 18 28-31 * *',
      $cron$
      DO $do$
      BEGIN
        IF (NOW() AT TIME ZONE 'Asia/Kolkata')::date = date_trunc('month', NOW() AT TIME ZONE 'Asia/Kolkata')::date THEN
          PERFORM public.reset_monthly_xp();
        END IF;
      END
      $do$;
      $cron$
    );
  END IF;
EXCEPTION WHEN OTHERS THEN
  RAISE NOTICE 'pg_cron schedule skipped: %', SQLERRM;
END $$;
