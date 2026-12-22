-- ============================================================================
-- Hyna Studio – Lock Protected Columns on public.employees (Standalone)
-- Can be applied independently of the XP system migrations.
-- Safe to run multiple times in Supabase Dashboard -> SQL Editor (idempotent).
--
-- Non-admin self-profile allowlist (ONLY columns a non-admin may change on
-- their own row):
--   name, initials, availability, avatar_bg, avatar_color
-- Every other column (id, email, role, role_badge, badge, joined, designation,
-- department, capacity, legacy pay columns if still present, plus any column
-- added in the future) is blocked for non-admins.
-- Note: Pay columns (ctc, monthly_salary, is_paid) live in admin-only
-- public.employee_compensation (09_protect_salary.sql).
-- ============================================================================

-- 1. Ensure RLS is enabled and TRUNCATE is revoked
ALTER TABLE public.employees ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON public.employees FROM anon;
REVOKE TRUNCATE ON public.employees FROM PUBLIC, anon, authenticated;

-- 2. Ensure hyna_is_admin() exists if applied standalone
DO $$
BEGIN
  IF to_regprocedure('public.hyna_is_admin()') IS NULL THEN
    EXECUTE $fn$
      CREATE FUNCTION public.hyna_is_admin()
      RETURNS BOOLEAN
      LANGUAGE sql
      STABLE
      SECURITY DEFINER
      SET search_path = public, pg_temp
      AS $body$
        SELECT COALESCE(
          (auth.jwt() -> 'app_metadata' ->> 'role') IN ('ceo', 'admin')
          OR LOWER(COALESCE(auth.jwt() ->> 'email', '')) IN ('ceo@hynastudio.com', 'admin@hynastudio.com', 'vigneshvelappan73051@gmail.com'),
          FALSE
        );
      $body$;
    $fn$;
    GRANT EXECUTE ON FUNCTION public.hyna_is_admin() TO authenticated;
  END IF;
END $$;

-- 3. Column-level allowlist guard trigger for non-admin updates
CREATE OR REPLACE FUNCTION public.hyna_employees_protect_columns()
RETURNS TRIGGER
LANGUAGE plpgsql
SET search_path = public, pg_temp
AS $$
DECLARE
  v_allowlist CONSTANT text[] := ARRAY[
    'name',
    'initials',
    'availability',
    'avatar_bg',
    'avatar_color'
  ];
BEGIN
  -- Allow privileged SQL Editor / migration sessions with no JWT
  IF auth.uid() IS NULL AND session_user IN ('postgres', 'supabase_admin', 'service_role') THEN
    RETURN NEW;
  END IF;

  -- Allow verified admins/CEOs
  IF public.hyna_is_admin() THEN
    RETURN NEW;
  END IF;

  -- For all non-admins, reject if ANY column outside the allowlist changed
  -- (automatically covers future columns added to public.employees).
  IF (to_jsonb(NEW) - v_allowlist) IS DISTINCT FROM (to_jsonb(OLD) - v_allowlist) THEN
    RAISE EXCEPTION 'Only admins may modify protected employee columns'
      USING ERRCODE = '42501';
  END IF;

  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS trg_hyna_employees_protect_columns ON public.employees;
CREATE TRIGGER trg_hyna_employees_protect_columns
  BEFORE UPDATE ON public.employees
  FOR EACH ROW
  EXECUTE FUNCTION public.hyna_employees_protect_columns();
