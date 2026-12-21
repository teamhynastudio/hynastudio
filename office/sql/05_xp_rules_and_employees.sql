-- ============================================================================
-- Hyna Studio – Full XP Rules Catalog & Employee XP Backfill/Trigger
-- Safe to run multiple times in Supabase Dashboard -> SQL Editor (idempotent).
-- ============================================================================

-- 1. Seed remaining XP rules (ON CONFLICT DO NOTHING)
INSERT INTO public.xp_rules (code, category, label, points, requires_approval, active) VALUES
  -- attendance
  ('PERFECT_WEEK', 'attendance', 'Perfect Attendance Week', 100, FALSE, TRUE),
  ('PERFECT_MONTH', 'attendance', 'Perfect Attendance Month', 500, FALSE, TRUE),
  ('ABSENT_NO_NOTICE', 'attendance', 'Absent Without Notice', -30, TRUE, TRUE),
  -- task
  ('TASK_CLIENT_APPROVED', 'task', 'Task Client Approved', 50, TRUE, TRUE),
  ('TASK_REVISION', 'task', 'Task Revision Required', -10, TRUE, TRUE),
  -- learning
  ('MODULE_COMPLETED', 'learning', 'Learning Module Completed', 75, FALSE, TRUE),
  ('ASSESSMENT_PASSED', 'learning', 'Assessment Passed', 40, FALSE, TRUE),
  ('SCORE_ABOVE_90', 'learning', 'Assessment Score Above 90%', 25, FALSE, TRUE),
  ('CERTIFICATION_COMPLETED', 'learning', 'Certification Completed', 150, FALSE, TRUE),
  -- documentation
  ('DOC_UPLOADED', 'documentation', 'Documentation Uploaded', 15, FALSE, TRUE),
  ('DOC_COMPLETED', 'documentation', 'Documentation Completed', 30, FALSE, TRUE),
  ('DOC_APPROVED', 'documentation', 'Documentation Approved', 25, TRUE, TRUE),
  ('DOC_MISSING', 'documentation', 'Documentation Missing', -10, TRUE, TRUE),
  -- development
  ('CODE_PUSHED', 'development', 'Code Pushed', 10, FALSE, TRUE),
  ('PR_MERGED', 'development', 'Pull Request Merged', 40, FALSE, TRUE),
  ('BUG_FIXED', 'development', 'Bug Fixed', 25, FALSE, TRUE),
  ('FEATURE_ADDED', 'development', 'Feature Added', 60, FALSE, TRUE),
  ('PERF_OPTIMISED', 'development', 'Performance Optimised', 40, FALSE, TRUE),
  -- design
  ('UI_SCREEN_COMPLETED', 'design', 'UI Screen Completed', 40, FALSE, TRUE),
  ('DESIGN_APPROVED', 'design', 'Design Approved', 30, TRUE, TRUE),
  ('PROTOTYPE_COMPLETED', 'design', 'Prototype Completed', 50, FALSE, TRUE),
  -- teamwork
  ('HELP_TEAMMATE', 'teamwork', 'Helped Teammate', 20, TRUE, TRUE),
  ('MENTOR_INTERN', 'teamwork', 'Mentored Intern', 50, TRUE, TRUE),
  ('MEETING_ATTENDED', 'teamwork', 'Meeting Attended', 10, FALSE, TRUE),
  ('IDEAS_PRESENTED', 'teamwork', 'Ideas Presented', 20, FALSE, TRUE),
  -- innovation
  ('IDEA_ACCEPTED', 'innovation', 'Idea Accepted', 100, TRUE, TRUE),
  ('PROCESS_IMPROVEMENT', 'innovation', 'Process Improvement', 75, TRUE, TRUE),
  ('AI_AUTOMATION', 'innovation', 'AI Automation Built', 150, TRUE, TRUE),
  -- system (placeholders used by 06_xp_audit_and_validation.sql)
  ('REVERSAL', 'system', 'XP Reversal', 0, FALSE, TRUE),
  ('MANUAL_ADJUSTMENT', 'system', 'Manual XP Adjustment', 0, FALSE, TRUE)
ON CONFLICT (code) DO NOTHING;

-- 2. Backfill employee_xp (0, 0, 1) for every existing employee lacking a row
INSERT INTO public.employee_xp (employee_id, lifetime_xp, monthly_xp, level)
SELECT e.id, 0, 0, 1
FROM public.employees e
WHERE NOT EXISTS (
  SELECT 1 FROM public.employee_xp x WHERE x.employee_id = e.id
)
ON CONFLICT (employee_id) DO NOTHING;

-- 3. Automatically initialize employee_xp when a new employee is inserted
CREATE OR REPLACE FUNCTION public.hyna_init_employee_xp()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  INSERT INTO public.employee_xp (employee_id, lifetime_xp, monthly_xp, level)
  VALUES (NEW.id, 0, 0, 1)
  ON CONFLICT (employee_id) DO NOTHING;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS trg_hyna_employee_init_xp ON public.employees;
CREATE TRIGGER trg_hyna_employee_init_xp
  AFTER INSERT ON public.employees
  FOR EACH ROW
  EXECUTE FUNCTION public.hyna_init_employee_xp();

-- ----------------------------------------------------------------------------
-- Manual verification test block (uncomment to test)
-- ----------------------------------------------------------------------------
-- select category, count(*) from public.xp_rules group by category order by category;
-- select count(*) as missing_xp_rows
-- from public.employees e
-- left join public.employee_xp x on x.employee_id = e.id
-- where x.employee_id is null;
