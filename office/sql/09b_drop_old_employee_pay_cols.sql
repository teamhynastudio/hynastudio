-- ============================================================================
-- Hyna Studio – Drop Legacy Pay Columns from public.employees
-- Run ONLY AFTER 09_protect_salary.sql and the updated hyna_supabase.js are
-- live and verified. Aborts if any employee_compensation row is missing or mismatched.
-- ============================================================================

DO $$
DECLARE
  v_emp_cnt      INT;
  v_comp_cnt     INT;
  v_mismatch_cnt INT;
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_schema = 'public' AND table_name = 'employees' AND column_name = 'ctc'
  ) THEN
    RAISE NOTICE 'Legacy pay columns already dropped from public.employees.';
    RETURN;
  END IF;

  SELECT COUNT(*) INTO v_emp_cnt FROM public.employees;
  SELECT COUNT(*) INTO v_comp_cnt FROM public.employee_compensation;

  EXECUTE $chk$
    SELECT COUNT(*)
    FROM public.employees e
    LEFT JOIN public.employee_compensation c ON c.employee_id = e.id
    WHERE c.employee_id IS NULL
       OR c.ctc IS DISTINCT FROM e.ctc
       OR c.monthly_salary IS DISTINCT FROM e.monthly_salary
       OR c.is_paid IS DISTINCT FROM COALESCE(e.is_paid, FALSE)
  $chk$ INTO v_mismatch_cnt;

  IF v_emp_cnt <> v_comp_cnt OR v_mismatch_cnt > 0 THEN
    RAISE EXCEPTION 'Aborting drop: employees=%, employee_compensation=%, mismatches=%',
      v_emp_cnt, v_comp_cnt, v_mismatch_cnt;
  END IF;

  ALTER TABLE public.employees
    DROP COLUMN IF EXISTS ctc,
    DROP COLUMN IF EXISTS monthly_salary,
    DROP COLUMN IF EXISTS is_paid;
END $$;
