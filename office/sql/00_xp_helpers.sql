-- Minimal helpers for the XP system. Identical to the definitions in supabase_security_migration.sql.

CREATE OR REPLACE FUNCTION public.hyna_is_admin()
RETURNS BOOLEAN
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT LOWER(TRIM(COALESCE(auth.jwt() ->> 'email', ''))) = 'team.hynastudio@gmail.com';
$$;

CREATE OR REPLACE FUNCTION public.hyna_current_employee_id()
RETURNS TEXT
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT id FROM public.employees
  WHERE LOWER(email) = LOWER(COALESCE(auth.jwt() ->> 'email', ''))
  LIMIT 1;
$$;

GRANT EXECUTE ON FUNCTION public.hyna_is_admin() TO authenticated;
GRANT EXECUTE ON FUNCTION public.hyna_current_employee_id() TO authenticated;
