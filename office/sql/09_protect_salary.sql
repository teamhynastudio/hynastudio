-- ============================================================================
-- Hyna Studio – Move Employee Pay Columns to Admin-Only Table
-- Moves ctc, monthly_salary, and is_paid into public.employee_compensation
-- with admin-only RLS and zero anon/non-admin access.
-- Safe to run multiple times in Supabase Dashboard -> SQL Editor (idempotent).
-- Note: Run 09b_drop_old_employee_pay_cols.sql ONLY AFTER deploying the new
-- portal and verifying row counts and values match.
-- ============================================================================

-- 1. Create admin-only compensation table
CREATE TABLE IF NOT EXISTS public.employee_compensation (
  employee_id TEXT PRIMARY KEY REFERENCES public.employees(id) ON DELETE CASCADE,
  ctc TEXT,
  monthly_salary TEXT,
  is_paid BOOLEAN NOT NULL DEFAULT FALSE,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

COMMENT ON TABLE public.employee_compensation IS
  'Admin-only employee compensation and payroll status (ctc, monthly_salary, is_paid).';

-- 2. Enable RLS & lock down permissions (admins only, no anon, no TRUNCATE)
ALTER TABLE public.employee_compensation ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON public.employee_compensation FROM PUBLIC, anon;
REVOKE TRUNCATE ON public.employee_compensation FROM PUBLIC, anon, authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.employee_compensation TO authenticated;

DROP POLICY IF EXISTS "hyna_emp_comp_admin_all" ON public.employee_compensation;
CREATE POLICY "hyna_emp_comp_admin_all"
  ON public.employee_compensation
  FOR ALL
  TO authenticated
  USING (public.hyna_is_admin())
  WITH CHECK (public.hyna_is_admin());

-- 3. Restore table-level SELECT on public.employees so PostgREST ON CONFLICT DO UPDATE
-- works cleanly for admins (08_lock_employees.sql protects columns on UPDATE).
GRANT SELECT ON public.employees TO authenticated;

-- Clean up previous RPC approach if present on test project
DROP FUNCTION IF EXISTS public.hyna_get_employee_compensation();

-- 4. Copy existing compensation values from public.employees (when legacy columns exist)
DO $$
BEGIN
  IF EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_schema = 'public' AND table_name = 'employees' AND column_name = 'ctc'
  ) THEN
    EXECUTE $copy$
      INSERT INTO public.employee_compensation (employee_id, ctc, monthly_salary, is_paid)
      SELECT id, ctc, monthly_salary, COALESCE(is_paid, FALSE)
      FROM public.employees
      ON CONFLICT (employee_id) DO NOTHING;
    $copy$;
  END IF;
END $$;

-- 5. Verification query (run after 09 to confirm counts & values match before 09b):
-- SELECT
--   (SELECT COUNT(*) FROM public.employees) AS employees_count,
--   (SELECT COUNT(*) FROM public.employee_compensation) AS comp_count,
--   (SELECT COUNT(*) FROM public.employees e
--    LEFT JOIN public.employee_compensation c ON c.employee_id = e.id
--    WHERE c.employee_id IS NULL
--       OR c.ctc IS DISTINCT FROM e.ctc
--       OR c.monthly_salary IS DISTINCT FROM e.monthly_salary
--       OR c.is_paid IS DISTINCT FROM COALESCE(e.is_paid, FALSE)) AS mismatch_count;
