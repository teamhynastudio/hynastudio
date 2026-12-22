-- ============================================================================
-- Hyna Studio – XP Audit, Validation, Reversals, Manual Adjustments & Monthly Reset
-- Safe to run multiple times in Supabase Dashboard -> SQL Editor (idempotent).
-- Note: No dedicated team-lead column/helper exists in public.employees or
-- supabase_security_migration.sql, so hyna_is_xp_approver() checks admin/CEO only.
-- ============================================================================

-- 1. Extend xp_ledger with reversal_of and reason + single-reversal index
ALTER TABLE public.xp_ledger
  ADD COLUMN IF NOT EXISTS reversal_of BIGINT REFERENCES public.xp_ledger(id);

ALTER TABLE public.xp_ledger
  ADD COLUMN IF NOT EXISTS reason TEXT;

CREATE UNIQUE INDEX IF NOT EXISTS xp_ledger_unique_reversal_of
  ON public.xp_ledger (reversal_of)
  WHERE reversal_of IS NOT NULL;

-- 2. Approver check helper (admin/CEO/manager role or admin/CEO email allowlist)
CREATE OR REPLACE FUNCTION public.hyna_is_xp_approver(p_id TEXT)
RETURNS BOOLEAN
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.employees e
    WHERE e.id = p_id
      AND (
        LOWER(COALESCE(e.role, '')) IN ('ceo', 'admin', 'manager')
        OR LOWER(COALESCE(e.email, '')) IN (
          'ceo@hynastudio.com',
          'admin@hynastudio.com',
          'vigneshvelappan73051@gmail.com'
        )
      )
  );
$$;

-- 3. Recalculate employee level from levels table using greatest(lifetime_xp, 0)
CREATE OR REPLACE FUNCTION public.recalc_employee_level(p_employee_id TEXT)
RETURNS INTEGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_total INT;
  v_level INT;
BEGIN
  SELECT lifetime_xp INTO v_total
  FROM public.employee_xp
  WHERE employee_id = p_employee_id;

  IF NOT FOUND THEN
    RETURN 1;
  END IF;

  SELECT COALESCE(MAX(level), 1) INTO v_level
  FROM public.levels
  WHERE xp_required <= GREATEST(v_total, 0);

  UPDATE public.employee_xp
  SET level = v_level
  WHERE employee_id = p_employee_id;

  RETURN v_level;
END;
$$;

-- 4. Replace award_xp with employee existence & approver validation
CREATE OR REPLACE FUNCTION public.award_xp(
  p_employee_id TEXT,
  p_rule_code TEXT,
  p_source_type TEXT,
  p_source_id TEXT,
  p_note TEXT DEFAULT NULL,
  p_approved_by TEXT DEFAULT NULL
) RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_rule  public.xp_rules%ROWTYPE;
  v_total INT;
  v_level INT;
BEGIN
  IF NOT EXISTS (SELECT 1 FROM public.employees WHERE id = p_employee_id) THEN
    RETURN jsonb_build_object('status', 'error', 'reason', 'unknown_employee');
  END IF;

  IF p_approved_by IS NOT NULL AND NOT public.hyna_is_xp_approver(p_approved_by) THEN
    RETURN jsonb_build_object('status', 'error', 'reason', 'invalid_approver');
  END IF;

  SELECT * INTO v_rule
  FROM public.xp_rules
  WHERE code = p_rule_code AND active = TRUE;

  IF NOT FOUND THEN
    RETURN jsonb_build_object('status', 'error', 'reason', 'rule_not_found');
  END IF;

  IF v_rule.requires_approval AND p_approved_by IS NULL THEN
    RETURN jsonb_build_object('status', 'needs_approval');
  END IF;

  INSERT INTO public.xp_ledger
    (employee_id, rule_code, points, source_type, source_id, note, approved_by)
  VALUES
    (p_employee_id, p_rule_code, v_rule.points, p_source_type, p_source_id, p_note, p_approved_by)
  ON CONFLICT (employee_id, rule_code, source_type, source_id) DO NOTHING;

  IF NOT FOUND THEN
    RETURN jsonb_build_object('status', 'duplicate');
  END IF;

  INSERT INTO public.employee_xp (employee_id, lifetime_xp, monthly_xp)
  VALUES (p_employee_id, v_rule.points, v_rule.points)
  ON CONFLICT (employee_id) DO UPDATE
    SET lifetime_xp = public.employee_xp.lifetime_xp + v_rule.points,
        monthly_xp  = public.employee_xp.monthly_xp + v_rule.points
  RETURNING lifetime_xp INTO v_total;

  v_level := public.recalc_employee_level(p_employee_id);

  RETURN jsonb_build_object(
    'status', 'awarded',
    'points', v_rule.points,
    'lifetime_xp', v_total,
    'level', v_level
  );
END;
$$;

REVOKE ALL ON FUNCTION public.award_xp(TEXT, TEXT, TEXT, TEXT, TEXT, TEXT)
  FROM PUBLIC, anon, authenticated;

-- 5 & 6. Reverse XP and Manual XP adjustment
-- Guarded so re-running 06 after 07_xp_fixes.sql does not overwrite the hardened
-- session-actor implementations of reverse_xp and manual_adjust_xp.
DO $$
BEGIN
  IF to_regprocedure('public.hyna_xp_ledger_no_truncate()') IS NOT NULL THEN
    RAISE NOTICE '07_xp_fixes detected; skipping legacy reverse_xp and manual_adjust_xp overwrite.';
    RETURN;
  END IF;

  EXECUTE $fn$
    CREATE OR REPLACE FUNCTION public.reverse_xp(
      p_transaction_id BIGINT,
      p_reason TEXT,
      p_actor TEXT
    ) RETURNS JSONB
    LANGUAGE plpgsql
    SECURITY DEFINER
    SET search_path = public
    AS $body$
    DECLARE
      v_orig  public.xp_ledger%ROWTYPE;
      v_total INT;
      v_level INT;
      v_new_id BIGINT;
    BEGIN
      IF p_reason IS NULL OR TRIM(p_reason) = '' THEN
        RETURN jsonb_build_object('status', 'error', 'reason', 'reason_required');
      END IF;

      IF p_actor IS NULL OR NOT public.hyna_is_xp_approver(p_actor) THEN
        RETURN jsonb_build_object('status', 'error', 'reason', 'invalid_approver');
      END IF;

      SELECT * INTO v_orig
      FROM public.xp_ledger
      WHERE id = p_transaction_id;

      IF NOT FOUND THEN
        RETURN jsonb_build_object('status', 'error', 'reason', 'transaction_not_found');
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
        (v_orig.employee_id, 'REVERSAL', -v_orig.points, 'reversal', p_transaction_id::text, p_transaction_id, TRIM(p_reason), p_actor)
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
        'level', v_level
      );
    END;
    $body$;
  $fn$;

  EXECUTE $fn$
    CREATE OR REPLACE FUNCTION public.manual_adjust_xp(
      p_employee_id TEXT,
      p_points INT,
      p_reason TEXT,
      p_actor TEXT
    ) RETURNS JSONB
    LANGUAGE plpgsql
    SECURITY DEFINER
    SET search_path = public
    AS $body$
    DECLARE
      v_total  INT;
      v_level  INT;
      v_new_id BIGINT;
    BEGIN
      IF p_reason IS NULL OR TRIM(p_reason) = '' THEN
        RETURN jsonb_build_object('status', 'error', 'reason', 'reason_required');
      END IF;

      IF p_actor IS NULL OR NOT public.hyna_is_xp_approver(p_actor) THEN
        RETURN jsonb_build_object('status', 'error', 'reason', 'invalid_approver');
      END IF;

      IF NOT EXISTS (SELECT 1 FROM public.employees WHERE id = p_employee_id) THEN
        RETURN jsonb_build_object('status', 'error', 'reason', 'unknown_employee');
      END IF;

      INSERT INTO public.xp_ledger
        (employee_id, rule_code, points, source_type, source_id, reason, approved_by)
      VALUES
        (p_employee_id, 'MANUAL_ADJUSTMENT', p_points, 'manual', gen_random_uuid()::text, TRIM(p_reason), p_actor)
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
        'level', v_level
      );
    END;
    $body$;
  $fn$;

  -- 7. Revoke execute on reverse_xp and manual_adjust_xp from clients (pre-07)
  REVOKE ALL ON FUNCTION public.reverse_xp(BIGINT, TEXT, TEXT)
    FROM PUBLIC, anon, authenticated;
  REVOKE ALL ON FUNCTION public.manual_adjust_xp(TEXT, INT, TEXT, TEXT)
    FROM PUBLIC, anon, authenticated;
END $$;

-- 8. Enforce strict append-only immutability on xp_ledger
-- Direct UPDATE/DELETE is always blocked; DELETE is only permitted when
-- triggered by ON DELETE CASCADE after the parent public.employees row is gone.
CREATE OR REPLACE FUNCTION public.hyna_xp_ledger_immutable()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
BEGIN
  IF TG_OP = 'DELETE' AND NOT EXISTS (
    SELECT 1 FROM public.employees e WHERE e.id = OLD.employee_id
  ) THEN
    RETURN OLD;
  END IF;
  RAISE EXCEPTION 'xp_ledger is append-only; % is not allowed', TG_OP;
END;
$$;

DROP TRIGGER IF EXISTS trg_hyna_xp_ledger_immutable ON public.xp_ledger;
CREATE TRIGGER trg_hyna_xp_ledger_immutable
  BEFORE UPDATE OR DELETE ON public.xp_ledger
  FOR EACH ROW
  EXECUTE FUNCTION public.hyna_xp_ledger_immutable();

-- 9. XP History view (security_invoker = true so RLS on xp_ledger applies)
CREATE OR REPLACE VIEW public.xp_history
WITH (security_invoker = true) AS
SELECT
  t.id,
  t.employee_id,
  r.label AS rule_label,
  r.category,
  t.points,
  t.source_type,
  t.source_id,
  t.note,
  t.reason,
  t.approved_by,
  t.created_at
FROM public.xp_ledger t
JOIN public.xp_rules r ON r.code = t.rule_code;

GRANT SELECT ON public.xp_history TO authenticated;

-- 10. Monthly XP reset (guarded so 06 does not overwrite 07_xp_fixes.sql)
DO $$
BEGIN
  IF to_regprocedure('public.hyna_xp_ledger_no_truncate()') IS NOT NULL THEN
    RAISE NOTICE '07_xp_fixes detected; skipping legacy reset_monthly_xp overwrite.';
    RETURN;
  END IF;

  EXECUTE $fn$
    CREATE OR REPLACE FUNCTION public.reset_monthly_xp()
    RETURNS INTEGER
    LANGUAGE plpgsql
    SECURITY DEFINER
    SET search_path = public
    AS $body$
    DECLARE
      v_count INTEGER;
    BEGIN
      UPDATE public.employee_xp
      SET monthly_xp = 0
      WHERE monthly_xp <> 0;

      GET DIAGNOSTICS v_count = ROW_COUNT;
      RETURN v_count;
    END;
    $body$;
  $fn$;

  REVOKE ALL ON FUNCTION public.reset_monthly_xp()
    FROM PUBLIC, anon, authenticated;
END $$;

-- Optional pg_cron schedule for 00:00 IST (18:30 UTC on the last day of the month):
-- SELECT cron.schedule(
--   'hyna-reset-monthly-xp',
--   '30 18 28-31 * *',
--   $$
--   DO $do$
--   BEGIN
--     IF (NOW() AT TIME ZONE 'Asia/Kolkata')::date = date_trunc('month', NOW() AT TIME ZONE 'Asia/Kolkata')::date THEN
--       PERFORM public.reset_monthly_xp();
--     END IF;
--   END
--   $do$;
--   $$
-- );

-- ----------------------------------------------------------------------------
-- Manual verification test block (uncomment and replace IDs to test)
-- ----------------------------------------------------------------------------
-- -- 1. Verify approver & unknown_employee validation:
-- select public.award_xp('non_existent_id', 'TASK_COMPLETED', 'task', 't-0');
-- select public.award_xp('<EMPLOYEE_ID>', 'TASK_HIGH_QUALITY', 'task', 't-1', null, '<NON_ADMIN_ID>');
--
-- -- 2. Test manual adjustment & reversal:
-- select public.manual_adjust_xp('<EMPLOYEE_ID>', 25, 'Sprint demo bonus', '<ADMIN_ID>');
-- select public.reverse_xp(<TRANSACTION_ID>, 'Entered by mistake', '<ADMIN_ID>');
--
-- -- 3. Verify append-only trigger blocks UPDATE/DELETE:
-- -- update public.xp_ledger set points = 999 where id = <TRANSACTION_ID>;
--
-- -- 4. Verify xp_history view:
-- select * from public.xp_history where employee_id = '<EMPLOYEE_ID>' order by created_at desc;
