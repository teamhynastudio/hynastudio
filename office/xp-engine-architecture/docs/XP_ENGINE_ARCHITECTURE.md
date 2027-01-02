# XP Engine Architecture

## 1. Architecture Overview

The Hyna Studio XP Engine is a **database-centric, PostgreSQL-enforced** processing system hosted on Supabase. All authoritative XP mutations, balance updates, and level calculations occur server-side inside `public.award_xp()` (`office/sql/02_award_xp.sql`). Clients and frontend modules are strictly **read-only** consumers via Supabase PostgREST and Row Level Security (RLS).

```mermaid
flowchart LR
    subgraph Sources["Event Sources"]
        A["Attendance INSERT\n(trg_hyna_xp_attendance_insert)"]
        T["Project Tasks UPDATE\n(trg_hyna_xp_task_completed)"]
        P["Proposed: Admin / Approval RPCs"]
    end

    subgraph Engine["PostgreSQL XP Engine (SECURITY DEFINER)"]
        E["public.award_xp(...)"]
        R["public.xp_rules"]
        L["public.levels"]
    end

    subgraph Storage["Authoritative State"]
        XL["public.xp_ledger\n(Append-Only)"]
        EX["public.employee_xp\n(Lifetime, Monthly, Level)"]
    end

    A --> E
    T --> E
    P -.-> E
    E --> R
    E --> XL
    E --> EX
    E --> L
```

---

## 2. Component Responsibilities

| Component | Location | Responsibility | Status |
|---|---|---|---|
| **XP Rules Catalog** | `public.xp_rules` (`01_xp_schema.sql`) | Stores rule `code`, `category`, `label`, `points`, `requires_approval`, `active` | Implemented in SQL |
| **Levels Ladder** | `public.levels` (`01_xp_schema.sql`) | Maps `level` (1–10) and `xp_required` thresholds to `rank` titles | Implemented in SQL |
| **XP Ledger** | `public.xp_ledger` (`01_xp_schema.sql`) | Append-only audit log with duplicate-event protection | Implemented in SQL |
| **Employee XP Summary** | `public.employee_xp` (`01_xp_schema.sql`) | Stores `lifetime_xp`, `monthly_xp`, and `level` per employee | Implemented in SQL |
| **XP Engine Function** | `public.award_xp()` (`02_award_xp.sql`) | Validates rules, enforces idempotency, updates ledger, balances, and level | Implemented in SQL |
| **Event Triggers** | `04_xp_triggers.sql` | Fires `award_xp()` on `attendance` INSERT and `project_tasks` UPDATE | Implemented in SQL |
| **RLS & Access Control** | `03_xp_rls.sql` | Enforces `SELECT`-only for `authenticated`; revokes all client writes | Implemented in SQL |
| **Admin / Approval RPCs** | *Not yet created* | Manual adjustments and `requires_approval` rule approvals | **Proposed** |

---

## 3. Security & Auditability

- **Single Write Entry Point**: `public.award_xp()` is `SECURITY DEFINER` with `EXECUTE` revoked from `public`, `anon`, and `authenticated`. Only database triggers or future `SECURITY DEFINER` RPCs can invoke it.
- **No Client-Side Calculation**: Frontend modules must never calculate XP balances, award points, or maintain a second balance store.
- **Data Isolation**: `public.xp_ledger` RLS policy `hyna_xp_ledger_select_scoped` restricts reads to `public.hyna_is_admin() OR employee_id = public.hyna_current_employee_id()`.
