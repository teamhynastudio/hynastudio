# Open Business Decisions

The following unresolved business and architecture questions require Team Lead or module-owner approval before implementation.

---

## 1. Monthly XP Reset Strategy
- **Question**: Should `employee_xp.monthly_xp` reset through a scheduled job (e.g., `pg_cron` on the 1st of each month) or be calculated dynamically from `xp_ledger` for the current month?
- **Current Behaviour**: `award_xp()` increments `employee_xp.monthly_xp` on every award/deduction, but no reset job exists in `office/sql/`.
- **Possible Approaches**:
  - Option A: Scheduled monthly reset job setting `monthly_xp = 0`.
  - Option B: Compute monthly XP dynamically via `SUM(points)` from `xp_ledger` filtered by `created_at >= date_trunc('month', NOW())`.
- **Owner**: Team Lead & Tharun Krishna
- **Approval Status**: **Pending**

---

## 2. High-Quality Task Approval & Admin Adjustment RPCs
- **Question**: Should `TASK_HIGH_QUALITY` approvals (`requires_approval = TRUE`) and manual admin XP adjustments use dedicated `SECURITY DEFINER` RPCs?
- **Current Behaviour**: `award_xp()` is revoked from `authenticated`, so no client or admin UI can currently approve `TASK_HIGH_QUALITY` or issue manual adjustments.
- **Possible Approaches**:
  - Option A: Create dedicated `SECURITY DEFINER` RPCs that check `public.hyna_is_admin()` and pass `p_approved_by = public.hyna_current_employee_id()`.
  - Option B: Trigger approval via a status/flag update on `project_tasks` handled by a database trigger.
- **Owner**: Team Lead, Tharun Krishna & Thivan
- **Approval Status**: **Pending**

---

## 3. Negative XP Balance Floor
- **Question**: Should `lifetime_xp` and `monthly_xp` be allowed to become negative, or should a zero floor (`0`) apply?
- **Current Behaviour**: `award_xp()` allows `lifetime_xp` and `monthly_xp` to go negative when deductions exceed earned XP (only level calculation clamps via `greatest(v_total, 0)`).
- **Possible Approaches**:
  - Option A: Allow negative balances in `employee_xp` to reflect true net ledger sum.
  - Option B: Clamp `lifetime_xp` and/or `monthly_xp` at `0` using `GREATEST(0, ...)`.
- **Owner**: Team Lead & Tharun Krishna
- **Approval Status**: **Pending**
