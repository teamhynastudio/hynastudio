-- ============================================================================
-- Hyna Studio — Complete Admin & Employee Backend Schema + RLS (Idempotent)
-- Safe to run multiple times in Supabase SQL Editor.
-- Covers all 16 core tables used by office/hyna_supabase.js + XP cascade fix.
-- ============================================================================

-- 1. Helper Functions
CREATE OR REPLACE FUNCTION public.hyna_is_admin()
RETURNS BOOLEAN
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT COALESCE(
    (auth.jwt() -> 'app_metadata' ->> 'role') IN ('ceo', 'admin')
    OR LOWER(COALESCE(auth.jwt() ->> 'email', '')) IN (
      'ceo@hynastudio.com',
      'admin@hynastudio.com',
      'vigneshvelappan73051@gmail.com'
    ),
    FALSE
  );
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

-- 2. Core Tables (CREATE IF NOT EXISTS + ADD MISSING COLUMNS)

CREATE TABLE IF NOT EXISTS public.employees (
  id TEXT PRIMARY KEY,
  initials TEXT,
  name TEXT NOT NULL,
  email TEXT UNIQUE,
  designation TEXT,
  department TEXT,
  role TEXT DEFAULT 'employee',
  role_badge TEXT,
  capacity INTEGER DEFAULT 40,
  availability TEXT DEFAULT 'Available',
  joined TEXT,
  badge TEXT,
  ctc TEXT,
  monthly_salary TEXT,
  is_paid BOOLEAN DEFAULT FALSE,
  avatar_bg TEXT,
  avatar_color TEXT
);

CREATE TABLE IF NOT EXISTS public.projects (
  id TEXT PRIMARY KEY,
  key TEXT,
  name TEXT NOT NULL,
  description TEXT,
  icon TEXT,
  start_date TEXT,
  deadline TEXT,
  amount NUMERIC DEFAULT 0,
  status TEXT DEFAULT 'active',
  project_type TEXT,
  assignment_type TEXT,
  client_name TEXT,
  health TEXT,
  priority TEXT,
  lead_id TEXT,
  lead_name TEXT,
  allocated_count INTEGER DEFAULT 0,
  progress INTEGER DEFAULT 0,
  total_modules INTEGER DEFAULT 0,
  completed_modules INTEGER DEFAULT 0,
  docs JSONB DEFAULT '[]'::jsonb,
  completed_at TIMESTAMPTZ,
  created_by TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.project_members (
  id TEXT PRIMARY KEY,
  project_id TEXT REFERENCES public.projects(id) ON DELETE CASCADE,
  employee_id TEXT REFERENCES public.employees(id) ON DELETE CASCADE,
  role TEXT,
  weekly_capacity INTEGER DEFAULT 40,
  assigned_by TEXT,
  assigned_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.project_modules (
  id TEXT PRIMARY KEY,
  project_id TEXT REFERENCES public.projects(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  description TEXT,
  xp_reward INTEGER DEFAULT 0,
  deadline TEXT,
  sort_order INTEGER DEFAULT 0
);

CREATE TABLE IF NOT EXISTS public.module_assignments (
  id TEXT PRIMARY KEY,
  project_id TEXT REFERENCES public.projects(id) ON DELETE CASCADE,
  module_id TEXT REFERENCES public.project_modules(id) ON DELETE CASCADE,
  employee_id TEXT REFERENCES public.employees(id) ON DELETE CASCADE,
  is_completed BOOLEAN DEFAULT FALSE,
  completed_at TIMESTAMPTZ,
  completed_by TEXT,
  assigned_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.project_tasks (
  id TEXT PRIMARY KEY,
  project_id TEXT REFERENCES public.projects(id) ON DELETE CASCADE,
  summary TEXT NOT NULL,
  type TEXT DEFAULT 'Task',
  priority TEXT DEFAULT 'Medium',
  assignee TEXT,
  status TEXT DEFAULT 'To Do'
);

CREATE TABLE IF NOT EXISTS public.project_milestones (
  id TEXT PRIMARY KEY,
  project_id TEXT REFERENCES public.projects(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  due_date TEXT,
  status TEXT DEFAULT 'Pending',
  created_by TEXT
);

CREATE TABLE IF NOT EXISTS public.project_risks (
  id TEXT PRIMARY KEY,
  project_id TEXT REFERENCES public.projects(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  impact TEXT DEFAULT 'Medium',
  likelihood TEXT DEFAULT 'Medium',
  status TEXT DEFAULT 'Open',
  created_by TEXT
);

CREATE TABLE IF NOT EXISTS public.project_audit_trail (
  id TEXT PRIMARY KEY,
  project_id TEXT REFERENCES public.projects(id) ON DELETE CASCADE,
  actor_name TEXT,
  action TEXT NOT NULL,
  logged_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.project_doc_files (
  id TEXT PRIMARY KEY,
  project_id TEXT REFERENCES public.projects(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  kind TEXT,
  url TEXT,
  added_by TEXT,
  size_label TEXT
);

CREATE TABLE IF NOT EXISTS public.attendance (
  id TEXT PRIMARY KEY,
  employee_id TEXT REFERENCES public.employees(id) ON DELETE CASCADE,
  employee_name TEXT,
  employee_email TEXT,
  att_date TEXT NOT NULL,
  check_in_time TEXT,
  status TEXT,
  is_late BOOLEAN DEFAULT FALSE,
  shift_expected TEXT,
  recorded_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.leave_requests (
  id TEXT PRIMARY KEY,
  employee_id TEXT REFERENCES public.employees(id) ON DELETE CASCADE,
  employee_name TEXT,
  employee_email TEXT,
  leave_type TEXT,
  start_date TEXT,
  end_date TEXT,
  days NUMERIC DEFAULT 1,
  reason TEXT,
  status TEXT DEFAULT 'Pending',
  submitted_at TIMESTAMPTZ DEFAULT NOW(),
  decided_at TIMESTAMPTZ,
  decided_by TEXT
);

CREATE TABLE IF NOT EXISTS public.xp_transactions (
  id TEXT PRIMARY KEY,
  employee_id TEXT REFERENCES public.employees(id) ON DELETE CASCADE,
  project_id TEXT,
  module_id TEXT,
  amount INTEGER DEFAULT 0,
  reason TEXT
);

CREATE TABLE IF NOT EXISTS public.broadcasts (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  message TEXT NOT NULL,
  author TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.company_settings (
  id TEXT PRIMARY KEY,
  company_name TEXT,
  tagline TEXT,
  shift_policy JSONB DEFAULT '{}'::jsonb,
  extra JSONB DEFAULT '{}'::jsonb
);

CREATE TABLE IF NOT EXISTS public.ceo_profile (
  id TEXT PRIMARY KEY,
  profile JSONB DEFAULT '{}'::jsonb
);

-- Ensure any missing columns on pre-existing tables are added safely
ALTER TABLE public.projects
  ADD COLUMN IF NOT EXISTS completed_modules INTEGER DEFAULT 0,
  ADD COLUMN IF NOT EXISTS total_modules INTEGER DEFAULT 0,
  ADD COLUMN IF NOT EXISTS docs JSONB DEFAULT '[]'::jsonb,
  ADD COLUMN IF NOT EXISTS completed_at TIMESTAMPTZ;

ALTER TABLE public.project_modules
  ADD COLUMN IF NOT EXISTS sort_order INTEGER DEFAULT 0,
  ADD COLUMN IF NOT EXISTS deadline TEXT,
  ADD COLUMN IF NOT EXISTS xp_reward INTEGER DEFAULT 0;

ALTER TABLE public.module_assignments
  ADD COLUMN IF NOT EXISTS completed_by TEXT,
  ADD COLUMN IF NOT EXISTS completed_at TIMESTAMPTZ,
  ADD COLUMN IF NOT EXISTS assigned_at TIMESTAMPTZ DEFAULT NOW();

-- 3. Fix xp_ledger append-only trigger so employee deletions cascade cleanly
DO $$
BEGIN
  IF to_regclass('public.xp_ledger') IS NOT NULL THEN
    CREATE OR REPLACE FUNCTION public.hyna_xp_ledger_immutable()
    RETURNS TRIGGER
    LANGUAGE plpgsql
    AS $fn$
    BEGIN
      IF TG_OP = 'DELETE' AND NOT EXISTS (
        SELECT 1 FROM public.employees e WHERE e.id = OLD.employee_id
      ) THEN
        RETURN OLD;
      END IF;
      RAISE EXCEPTION 'xp_ledger is append-only; % is not allowed', TG_OP;
    END;
    $fn$;
  END IF;
END $$;

-- 4. Enable RLS & Grants on all 16 tables
DO $$
DECLARE
  t TEXT;
  all_tables TEXT[] := ARRAY[
    'employees',
    'projects',
    'project_members',
    'project_modules',
    'module_assignments',
    'project_tasks',
    'project_milestones',
    'project_risks',
    'project_audit_trail',
    'project_doc_files',
    'attendance',
    'leave_requests',
    'xp_transactions',
    'broadcasts',
    'company_settings',
    'ceo_profile'
  ];
BEGIN
  FOREACH t IN ARRAY all_tables LOOP
    EXECUTE format('GRANT SELECT, INSERT, UPDATE, DELETE ON public.%I TO authenticated;', t);
    EXECUTE format('ALTER TABLE public.%I ENABLE ROW LEVEL SECURITY;', t);
  END LOOP;
END $$;

-- 5. Clean RLS Policies (Admin full CRUD + Employee scoped access)

-- employees
DROP POLICY IF EXISTS "hyna_employees_select" ON public.employees;
DROP POLICY IF EXISTS "hyna_employees_admin_all" ON public.employees;
DROP POLICY IF EXISTS "hyna_employees_self_update" ON public.employees;
CREATE POLICY "hyna_employees_select" ON public.employees FOR SELECT TO authenticated USING (TRUE);
CREATE POLICY "hyna_employees_admin_all" ON public.employees FOR ALL TO authenticated USING (public.hyna_is_admin()) WITH CHECK (public.hyna_is_admin());
CREATE POLICY "hyna_employees_self_update" ON public.employees FOR UPDATE TO authenticated USING (id = public.hyna_current_employee_id()) WITH CHECK (id = public.hyna_current_employee_id());

-- projects (authenticated members can update project progress when moving tasks; admin has full CRUD)
DROP POLICY IF EXISTS "hyna_projects_select" ON public.projects;
DROP POLICY IF EXISTS "hyna_projects_admin_all" ON public.projects;
DROP POLICY IF EXISTS "hyna_projects_emp_insert" ON public.projects;
DROP POLICY IF EXISTS "hyna_projects_emp_update" ON public.projects;
CREATE POLICY "hyna_projects_select" ON public.projects FOR SELECT TO authenticated USING (TRUE);
CREATE POLICY "hyna_projects_admin_all" ON public.projects FOR ALL TO authenticated USING (public.hyna_is_admin()) WITH CHECK (public.hyna_is_admin());
CREATE POLICY "hyna_projects_emp_insert" ON public.projects FOR INSERT TO authenticated WITH CHECK (TRUE);
CREATE POLICY "hyna_projects_emp_update" ON public.projects FOR UPDATE TO authenticated USING (TRUE) WITH CHECK (TRUE);

-- project_members
DROP POLICY IF EXISTS "hyna_pm_select" ON public.project_members;
DROP POLICY IF EXISTS "hyna_pm_admin_all" ON public.project_members;
CREATE POLICY "hyna_pm_select" ON public.project_members FOR SELECT TO authenticated USING (TRUE);
CREATE POLICY "hyna_pm_admin_all" ON public.project_members FOR ALL TO authenticated USING (public.hyna_is_admin()) WITH CHECK (public.hyna_is_admin());

-- project_modules
DROP POLICY IF EXISTS "hyna_pmod_select" ON public.project_modules;
DROP POLICY IF EXISTS "hyna_pmod_admin_all" ON public.project_modules;
CREATE POLICY "hyna_pmod_select" ON public.project_modules FOR SELECT TO authenticated USING (TRUE);
CREATE POLICY "hyna_pmod_admin_all" ON public.project_modules FOR ALL TO authenticated USING (public.hyna_is_admin()) WITH CHECK (public.hyna_is_admin());

-- module_assignments (employees can read all & update their own completion)
DROP POLICY IF EXISTS "hyna_ma_select" ON public.module_assignments;
DROP POLICY IF EXISTS "hyna_ma_admin_all" ON public.module_assignments;
DROP POLICY IF EXISTS "hyna_ma_emp_update" ON public.module_assignments;
CREATE POLICY "hyna_ma_select" ON public.module_assignments FOR SELECT TO authenticated USING (TRUE);
CREATE POLICY "hyna_ma_admin_all" ON public.module_assignments FOR ALL TO authenticated USING (public.hyna_is_admin()) WITH CHECK (public.hyna_is_admin());
CREATE POLICY "hyna_ma_emp_update" ON public.module_assignments FOR UPDATE TO authenticated USING (employee_id = public.hyna_current_employee_id()) WITH CHECK (employee_id = public.hyna_current_employee_id());

-- project_tasks (employees need both INSERT and UPDATE for Supabase upsert ON CONFLICT)
DROP POLICY IF EXISTS "hyna_ptasks_select" ON public.project_tasks;
DROP POLICY IF EXISTS "hyna_ptasks_admin_all" ON public.project_tasks;
DROP POLICY IF EXISTS "hyna_ptasks_emp_write" ON public.project_tasks;
DROP POLICY IF EXISTS "hyna_ptasks_emp_insert" ON public.project_tasks;
CREATE POLICY "hyna_ptasks_select" ON public.project_tasks FOR SELECT TO authenticated USING (TRUE);
CREATE POLICY "hyna_ptasks_admin_all" ON public.project_tasks FOR ALL TO authenticated USING (public.hyna_is_admin()) WITH CHECK (public.hyna_is_admin());
CREATE POLICY "hyna_ptasks_emp_insert" ON public.project_tasks FOR INSERT TO authenticated WITH CHECK (TRUE);
CREATE POLICY "hyna_ptasks_emp_write" ON public.project_tasks FOR UPDATE TO authenticated USING (TRUE) WITH CHECK (TRUE);

-- project_milestones
DROP POLICY IF EXISTS "hyna_pmiles_select" ON public.project_milestones;
DROP POLICY IF EXISTS "hyna_pmiles_admin_all" ON public.project_milestones;
CREATE POLICY "hyna_pmiles_select" ON public.project_milestones FOR SELECT TO authenticated USING (TRUE);
CREATE POLICY "hyna_pmiles_admin_all" ON public.project_milestones FOR ALL TO authenticated USING (public.hyna_is_admin()) WITH CHECK (public.hyna_is_admin());

-- project_risks
DROP POLICY IF EXISTS "hyna_prisks_select" ON public.project_risks;
DROP POLICY IF EXISTS "hyna_prisks_admin_all" ON public.project_risks;
CREATE POLICY "hyna_prisks_select" ON public.project_risks FOR SELECT TO authenticated USING (TRUE);
CREATE POLICY "hyna_prisks_admin_all" ON public.project_risks FOR ALL TO authenticated USING (public.hyna_is_admin()) WITH CHECK (public.hyna_is_admin());

-- project_audit_trail (needs both INSERT and UPDATE for Supabase upsert ON CONFLICT)
DROP POLICY IF EXISTS "hyna_pat_select" ON public.project_audit_trail;
DROP POLICY IF EXISTS "hyna_pat_insert" ON public.project_audit_trail;
DROP POLICY IF EXISTS "hyna_pat_update" ON public.project_audit_trail;
DROP POLICY IF EXISTS "hyna_pat_admin_all" ON public.project_audit_trail;
CREATE POLICY "hyna_pat_select" ON public.project_audit_trail FOR SELECT TO authenticated USING (TRUE);
CREATE POLICY "hyna_pat_insert" ON public.project_audit_trail FOR INSERT TO authenticated WITH CHECK (TRUE);
CREATE POLICY "hyna_pat_update" ON public.project_audit_trail FOR UPDATE TO authenticated USING (TRUE) WITH CHECK (TRUE);
CREATE POLICY "hyna_pat_admin_all" ON public.project_audit_trail FOR ALL TO authenticated USING (public.hyna_is_admin()) WITH CHECK (public.hyna_is_admin());

-- project_doc_files
DROP POLICY IF EXISTS "hyna_pdocs_select" ON public.project_doc_files;
DROP POLICY IF EXISTS "hyna_pdocs_insert" ON public.project_doc_files;
DROP POLICY IF EXISTS "hyna_pdocs_admin_all" ON public.project_doc_files;
CREATE POLICY "hyna_pdocs_select" ON public.project_doc_files FOR SELECT TO authenticated USING (TRUE);
CREATE POLICY "hyna_pdocs_insert" ON public.project_doc_files FOR INSERT TO authenticated WITH CHECK (TRUE);
CREATE POLICY "hyna_pdocs_admin_all" ON public.project_doc_files FOR ALL TO authenticated USING (public.hyna_is_admin()) WITH CHECK (public.hyna_is_admin());

-- attendance (employees can read/insert/update their own attendance; admin has full CRUD)
DROP POLICY IF EXISTS "hyna_att_select" ON public.attendance;
DROP POLICY IF EXISTS "hyna_att_emp_insert" ON public.attendance;
DROP POLICY IF EXISTS "hyna_att_emp_update" ON public.attendance;
DROP POLICY IF EXISTS "hyna_att_admin_all" ON public.attendance;
CREATE POLICY "hyna_att_select" ON public.attendance FOR SELECT TO authenticated USING (public.hyna_is_admin() OR employee_id = public.hyna_current_employee_id());
CREATE POLICY "hyna_att_emp_insert" ON public.attendance FOR INSERT TO authenticated WITH CHECK (public.hyna_is_admin() OR employee_id = public.hyna_current_employee_id());
CREATE POLICY "hyna_att_emp_update" ON public.attendance FOR UPDATE TO authenticated USING (public.hyna_is_admin() OR employee_id = public.hyna_current_employee_id()) WITH CHECK (public.hyna_is_admin() OR employee_id = public.hyna_current_employee_id());
CREATE POLICY "hyna_att_admin_all" ON public.attendance FOR DELETE TO authenticated USING (public.hyna_is_admin());

-- leave_requests (employees can read/insert/update their own leaves; admin has full CRUD)
DROP POLICY IF EXISTS "hyna_lr_select" ON public.leave_requests;
DROP POLICY IF EXISTS "hyna_lr_emp_insert" ON public.leave_requests;
DROP POLICY IF EXISTS "hyna_lr_emp_update" ON public.leave_requests;
DROP POLICY IF EXISTS "hyna_lr_admin_all" ON public.leave_requests;
CREATE POLICY "hyna_lr_select" ON public.leave_requests FOR SELECT TO authenticated USING (public.hyna_is_admin() OR employee_id = public.hyna_current_employee_id());
CREATE POLICY "hyna_lr_emp_insert" ON public.leave_requests FOR INSERT TO authenticated WITH CHECK (public.hyna_is_admin() OR employee_id = public.hyna_current_employee_id());
CREATE POLICY "hyna_lr_emp_update" ON public.leave_requests FOR UPDATE TO authenticated USING (public.hyna_is_admin() OR employee_id = public.hyna_current_employee_id()) WITH CHECK (public.hyna_is_admin() OR employee_id = public.hyna_current_employee_id());
CREATE POLICY "hyna_lr_admin_all" ON public.leave_requests FOR DELETE TO authenticated USING (public.hyna_is_admin());

-- xp_transactions
DROP POLICY IF EXISTS "hyna_xpt_select" ON public.xp_transactions;
DROP POLICY IF EXISTS "hyna_xpt_admin_all" ON public.xp_transactions;
CREATE POLICY "hyna_xpt_select" ON public.xp_transactions FOR SELECT TO authenticated USING (public.hyna_is_admin() OR employee_id = public.hyna_current_employee_id());
CREATE POLICY "hyna_xpt_admin_all" ON public.xp_transactions FOR ALL TO authenticated USING (public.hyna_is_admin()) WITH CHECK (public.hyna_is_admin());

-- broadcasts
DROP POLICY IF EXISTS "hyna_bcast_select" ON public.broadcasts;
DROP POLICY IF EXISTS "hyna_bcast_admin_all" ON public.broadcasts;
CREATE POLICY "hyna_bcast_select" ON public.broadcasts FOR SELECT TO authenticated USING (TRUE);
CREATE POLICY "hyna_bcast_admin_all" ON public.broadcasts FOR ALL TO authenticated USING (public.hyna_is_admin()) WITH CHECK (public.hyna_is_admin());

-- company_settings
DROP POLICY IF EXISTS "hyna_cs_select" ON public.company_settings;
DROP POLICY IF EXISTS "hyna_cs_admin_all" ON public.company_settings;
CREATE POLICY "hyna_cs_select" ON public.company_settings FOR SELECT TO authenticated USING (TRUE);
CREATE POLICY "hyna_cs_admin_all" ON public.company_settings FOR ALL TO authenticated USING (public.hyna_is_admin()) WITH CHECK (public.hyna_is_admin());

-- ceo_profile
DROP POLICY IF EXISTS "hyna_ceo_select" ON public.ceo_profile;
DROP POLICY IF EXISTS "hyna_ceo_admin_all" ON public.ceo_profile;
CREATE POLICY "hyna_ceo_select" ON public.ceo_profile FOR SELECT TO authenticated USING (TRUE);
CREATE POLICY "hyna_ceo_admin_all" ON public.ceo_profile FOR ALL TO authenticated USING (public.hyna_is_admin()) WITH CHECK (public.hyna_is_admin());
