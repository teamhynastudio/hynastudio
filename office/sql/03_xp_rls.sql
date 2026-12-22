-- ============================================================================
-- Hyna Studio – XP System Row Level Security (RLS)
-- Reuses existing helpers from supabase_security_migration.sql:
--   - public.hyna_is_admin() RETURNS BOOLEAN
--   - public.hyna_current_employee_id() RETURNS TEXT
-- Safe to run multiple times in Supabase Dashboard -> SQL Editor (idempotent).
-- All writes go exclusively through the SECURITY DEFINER public.award_xp(...)
-- function; no INSERT/UPDATE/DELETE policies exist for any client role.
-- ============================================================================

-- 0. Ensure helper functions exist (matches 00_xp_helpers.sql / supabase_security_migration.sql)
DO $$
BEGIN
  IF to_regprocedure('public.hyna_is_admin()') IS NULL THEN
    EXECUTE $fn$
      CREATE FUNCTION public.hyna_is_admin()
      RETURNS BOOLEAN
      LANGUAGE sql
      STABLE
      SECURITY DEFINER
      SET search_path = public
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

  IF to_regprocedure('public.hyna_current_employee_id()') IS NULL THEN
    EXECUTE $fn$
      CREATE FUNCTION public.hyna_current_employee_id()
      RETURNS TEXT
      LANGUAGE sql
      STABLE
      SECURITY DEFINER
      SET search_path = public
      AS $body$
        SELECT id FROM public.employees
        WHERE LOWER(email) = LOWER(COALESCE(auth.jwt() ->> 'email', ''))
        LIMIT 1;
      $body$;
    $fn$;
    GRANT EXECUTE ON FUNCTION public.hyna_current_employee_id() TO authenticated;
  END IF;
END $$;

-- 1. Enable RLS on all XP tables
ALTER TABLE public.xp_rules ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.levels ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.xp_ledger ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.employee_xp ENABLE ROW LEVEL SECURITY;

-- 2. Revoke anonymous access and all client write privileges
REVOKE ALL ON public.xp_rules FROM anon;
REVOKE ALL ON public.levels FROM anon;
REVOKE ALL ON public.xp_ledger FROM anon;
REVOKE ALL ON public.employee_xp FROM anon;

REVOKE INSERT, UPDATE, DELETE ON public.xp_rules FROM anon, authenticated;
REVOKE INSERT, UPDATE, DELETE ON public.levels FROM anon, authenticated;
REVOKE INSERT, UPDATE, DELETE ON public.xp_ledger FROM anon, authenticated;
REVOKE INSERT, UPDATE, DELETE ON public.employee_xp FROM anon, authenticated;

GRANT SELECT ON public.xp_rules TO authenticated;
GRANT SELECT ON public.levels TO authenticated;
GRANT SELECT ON public.xp_ledger TO authenticated;
GRANT SELECT ON public.employee_xp TO authenticated;

-- 3. Drop existing policies (idempotent)
DROP POLICY IF EXISTS "hyna_xp_rules_select_auth" ON public.xp_rules;
DROP POLICY IF EXISTS "hyna_levels_select_auth" ON public.levels;
DROP POLICY IF EXISTS "hyna_xp_ledger_select_scoped" ON public.xp_ledger;
DROP POLICY IF EXISTS "hyna_employee_xp_select_auth" ON public.employee_xp;

-- 4. SELECT-only RLS policies
CREATE POLICY "hyna_xp_rules_select_auth"
  ON public.xp_rules
  FOR SELECT
  TO authenticated
  USING (TRUE);

CREATE POLICY "hyna_levels_select_auth"
  ON public.levels
  FOR SELECT
  TO authenticated
  USING (TRUE);

CREATE POLICY "hyna_xp_ledger_select_scoped"
  ON public.xp_ledger
  FOR SELECT
  TO authenticated
  USING (public.hyna_is_admin() OR employee_id = public.hyna_current_employee_id());

-- Tradeoff: Any authenticated user can read all employee_xp rows so team/company
-- leaderboards work without a separate RPC. Only non-sensitive columns exist on
-- this table (employee_id, lifetime_xp, monthly_xp, level), so no PII or
-- salary/compensation data is exposed.
CREATE POLICY "hyna_employee_xp_select_auth"
  ON public.employee_xp
  FOR SELECT
  TO authenticated
  USING (TRUE);
