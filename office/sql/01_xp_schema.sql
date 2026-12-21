-- ============================================================================
-- Hyna Studio – XP System Database Foundation
-- Target employees table: public.employees (primary key: id TEXT)
-- Safe to run multiple times in Supabase Dashboard -> SQL Editor (idempotent).
-- Note: public.xp_ledger is append-only (no UPDATE or DELETE logic).
-- ============================================================================

-- 1. XP Rules
-- Defines each XP-earning or XP-deducting rule, its category, point value,
-- whether admin/reviewer approval is required, and whether the rule is active.
CREATE TABLE IF NOT EXISTS public.xp_rules (
  code TEXT PRIMARY KEY,
  category TEXT NOT NULL,
  label TEXT NOT NULL,
  points INTEGER NOT NULL,
  requires_approval BOOLEAN NOT NULL DEFAULT FALSE,
  active BOOLEAN NOT NULL DEFAULT TRUE
);

COMMENT ON TABLE public.xp_rules IS
  'Catalog of XP rules (attendance, task, etc.), point deltas, and approval flags.';

-- 2. Levels
-- Defines the progression ladder mapping level numbers and minimum lifetime XP
-- thresholds to employee rank titles.
CREATE TABLE IF NOT EXISTS public.levels (
  level INTEGER PRIMARY KEY,
  xp_required INTEGER NOT NULL,
  rank TEXT NOT NULL
);

COMMENT ON TABLE public.levels IS
  'XP progression ladder mapping level numbers and XP thresholds to rank names.';

-- 3. XP Transactions (Append-Only Ledger)
-- Immutable audit log of every XP award or deduction per employee and source
-- event. Duplicate protection is enforced via UNIQUE (employee_id, rule_code, source_type, source_id).
CREATE TABLE IF NOT EXISTS public.xp_ledger (
  id BIGSERIAL PRIMARY KEY,
  employee_id TEXT NOT NULL REFERENCES public.employees(id) ON DELETE CASCADE,
  rule_code TEXT NOT NULL REFERENCES public.xp_rules(code),
  points INTEGER NOT NULL,
  source_type TEXT NOT NULL,
  source_id TEXT NOT NULL,
  note TEXT,
  approved_by TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  CONSTRAINT xp_ledger_unique_event UNIQUE (employee_id, rule_code, source_type, source_id)
);

COMMENT ON TABLE public.xp_ledger IS
  'Append-only ledger of XP awards and deductions with duplicate-event protection.';

-- 4. Employee XP Summary
-- Stores each employee''s current lifetime XP, monthly XP, and level.
CREATE TABLE IF NOT EXISTS public.employee_xp (
  employee_id TEXT PRIMARY KEY REFERENCES public.employees(id) ON DELETE CASCADE,
  lifetime_xp INTEGER NOT NULL DEFAULT 0,
  monthly_xp INTEGER NOT NULL DEFAULT 0,
  level INTEGER NOT NULL DEFAULT 1
);

COMMENT ON TABLE public.employee_xp IS
  'Current lifetime XP, monthly XP, and level summary per employee.';

-- 5. Seed Levels (1-10)
INSERT INTO public.levels (level, xp_required, rank) VALUES
  (1, 0, 'Trainee'),
  (2, 250, 'Associate'),
  (3, 600, 'Developer'),
  (4, 1200, 'Senior Developer'),
  (5, 2000, 'Team Lead'),
  (6, 3500, 'Specialist'),
  (7, 5000, 'Expert'),
  (8, 7500, 'Elite'),
  (9, 10000, 'Master'),
  (10, 15000, 'Legend')
ON CONFLICT (level) DO NOTHING;

-- 6. Seed XP Rules (Attendance & Task)
INSERT INTO public.xp_rules (code, category, label, points, requires_approval, active) VALUES
  ('LOGIN_EARLY', 'attendance', 'Early Login', 10, FALSE, TRUE),
  ('DAILY_ATTENDANCE', 'attendance', 'Daily Attendance', 15, FALSE, TRUE),
  ('LATE_LOGIN', 'attendance', 'Late Login', -5, FALSE, TRUE),
  ('TASK_COMPLETED', 'task', 'Task Completed', 50, FALSE, TRUE),
  ('TASK_BEFORE_DEADLINE', 'task', 'Task Before Deadline', 20, FALSE, TRUE),
  ('TASK_HIGH_QUALITY', 'task', 'High Quality Task', 30, TRUE, TRUE),
  ('TASK_MISSED_DEADLINE', 'task', 'Task Missed Deadline', -20, FALSE, TRUE)
ON CONFLICT (code) DO NOTHING;
