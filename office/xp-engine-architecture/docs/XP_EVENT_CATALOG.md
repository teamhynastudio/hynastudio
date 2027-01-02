# XP Event Catalog

All XP rules are stored in `public.xp_rules` (`office/sql/01_xp_schema.sql`). The table below documents every seeded rule, its configured point value, and its current trigger/integration status.

| Event Code | Category | Label | Points | Requires Approval | Triggering Condition | Current Status | Missing Dependencies |
|---|---|---|---|---|---|---|---|
| `LOGIN_EARLY` | `attendance` | Early Login | `+10` | `FALSE` | `attendance` INSERT with `check_in_time < 09:30:00` (or `is_late = FALSE`) | **Implemented** (`04_xp_triggers.sql`) | None |
| `DAILY_ATTENDANCE` | `attendance` | Daily Attendance | `+15` | `FALSE` | `attendance` INSERT for today's IST date | **Implemented** (`04_xp_triggers.sql`) | None |
| `LATE_LOGIN` | `attendance` | Late Login | `-5` | `FALSE` | `attendance` INSERT with `check_in_time >= 09:30:00` (or `is_late = TRUE`) | **Implemented** (`04_xp_triggers.sql`) | None |
| `TASK_COMPLETED` | `task` | Task Completed | `+50` | `FALSE` | `project_tasks` UPDATE transitioning `status` to `'Completed'` by admin/CEO/manager | **Implemented** (`04_xp_triggers.sql`) | None |
| `TASK_BEFORE_DEADLINE` | `task` | Task Before Deadline | `+20` | `FALSE` | Task completed before deadline | **Seeded only** (not wired) | Deadline comparison in trigger/RPC |
| `TASK_HIGH_QUALITY` | `task` | High Quality Task | `+30` | `TRUE` | Reviewer/admin approves high-quality task | **Seeded only** (not wired) | Approval RPC (`p_approved_by`) |
| `TASK_MISSED_DEADLINE` | `task` | Task Missed Deadline | `-20` | `FALSE` | Task misses deadline | **Seeded only** (not wired) | Deadline-check trigger or scheduled job |

> **Note**: No custom `ADJUST_*` rule is currently seeded in `01_xp_schema.sql`.
