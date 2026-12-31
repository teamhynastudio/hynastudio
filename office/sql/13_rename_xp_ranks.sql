-- ============================================================================
-- HYNA STUDIO: Rename XP ranks in public.levels
-- Updates rank names by level without altering XP thresholds, XP points,
-- user roles, permissions, or salary logic.
-- Note: public.employee_xp and public.monthly_xp_snapshots store integer
-- `level` only (no rank strings), and public.xp_leaderboard joins
-- public.levels dynamically by level.
-- ============================================================================

UPDATE public.levels SET rank = v.rank
FROM (
  VALUES
    (1,  'Trainee'),
    (2,  'Junior Developer'),
    (3,  'Developer'),
    (4,  'Senior Developer'),
    (5,  'Team Lead'),
    (6,  'Technical Lead'),
    (7,  'Specialist'),
    (8,  'Expert'),
    (9,  'Engineering Manager'),
    (10, 'Head of Engineering')
) AS v(level, rank)
WHERE public.levels.level = v.level
  AND public.levels.rank IS DISTINCT FROM v.rank;

-- Verification query (read-only):
-- SELECT level, xp_required, rank FROM public.levels ORDER BY level;
