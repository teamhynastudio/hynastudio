# XP Integration Contracts

This document defines the coordination boundaries between **Module 01 (XP Engine Architecture — Arshiya)** and the rest of the team.

---

## 1. Tharun Krishna — Database & XP Engine Foundation
- **Ownership**: `office/sql/` schemas, `public.award_xp()`, `public.levels`, `public.xp_rules`, and RLS policies (`03_xp_rls.sql`).
- **Implemented**: `award_xp()`, `xp_ledger`, `employee_xp`, `levels`, `xp_rules`, and `SELECT`-only RLS.
- **Proposed Coordination**:
  - Any new `xp_rules` (e.g., admin adjustment rules) or `award_xp()` updates (such as zero-floor clamping) must be implemented by Tharun in `office/sql/`.

---

## 2. Linciya — Attendance & Task Management
- **Implemented Event Sources** (`04_xp_triggers.sql`):
  - **Attendance (`INSERT` on `public.attendance`)**:
    - Inputs: `NEW.employee_id`, `NEW.att_date`, `NEW.check_in_time`, `NEW.is_late`.
    - Processing: Fires `DAILY_ATTENDANCE` (`+15`) and `LOGIN_EARLY` (`+10`) or `LATE_LOGIN` (`-5`) with `source_type = 'attendance'`, `source_id = NEW.att_date::text`.
  - **Task Completion (`UPDATE` on `public.project_tasks`)**:
    - Inputs: `NEW.status = 'Completed'`, `NEW.assignee`, `NEW.id`.
    - Processing: Resolves single matching employee and fires `TASK_COMPLETED` (`+50`) with `source_type = 'task'`, `source_id = NEW.id::text`.
- **Proposed Future Task Events** (*Not Yet Implemented*):
  - `TASK_BEFORE_DEADLINE` (`+20`) and `TASK_MISSED_DEADLINE` (`-20`) require deadline comparison logic in `project_tasks` triggers or a scheduled check.

---

## 3. Thivan — Admin Panel & System Integration
- **Implemented**: `office/hyna_supabase.js` currently reads `xp_transactions` (legacy).
- **Proposed Interfaces** (*Not Yet Implemented*):
  - **High-Quality Task Approval RPC**: A `SECURITY DEFINER` RPC (e.g., `approve_task_quality_xp(p_employee_id, p_task_id, p_note)`) that verifies `hyna_is_admin()`, passes `p_approved_by = hyna_current_employee_id()`, and calls `award_xp(..., 'TASK_HIGH_QUALITY', ...)`.
  - **Admin Manual Adjustment RPC**: A `SECURITY DEFINER` RPC for admin-only XP adjustments with audit `note` and `approved_by`.
  - **Shared Client Support**: Adding `employee_xp`, `levels`, `xp_ledger`, and `xp_rules` to `ALLOWLIST_DTOS` in `office/hyna_supabase.js`.
