# XP Transaction Contract (`public.xp_ledger`)

`public.xp_ledger` (`office/sql/01_xp_schema.sql`) is the **append-only** audit log of all XP awards and deductions. No `UPDATE` or `DELETE` RLS policies exist for any client role. Note: `employee_id` has `ON DELETE CASCADE`, so deleting an employee from `public.employees` will cascade-delete their `xp_ledger` and `employee_xp` rows.

---

## Field Specification

| Column | Type | Nullable | Constraints / Default | Purpose |
|---|---|---|---|---|
| `id` | `BIGSERIAL` | No | `PRIMARY KEY` | Unique sequential transaction identifier |
| `employee_id` | `TEXT` | No | `REFERENCES public.employees(id) ON DELETE CASCADE` | Target employee receiving/losing XP |
| `rule_code` | `TEXT` | No | `REFERENCES public.xp_rules(code)` | Rule that triggered the transaction |
| `points` | `INTEGER` | No | — | Point delta copied from `xp_rules.points` at award time |
| `source_type` | `TEXT` | No | — | Origin category (e.g., `'attendance'`, `'task'`) |
| `source_id` | `TEXT` | No | — | Unique source record ID (e.g., `att_date::text`, `task.id::text`) |
| `note` | `TEXT` | Yes | `NULL` | Optional human-readable context or reason |
| `approved_by` | `TEXT` | Yes | `NULL` (altered to `TEXT` in `02_award_xp.sql`) | Employee ID of approver when `requires_approval = TRUE` |
| `created_at` | `TIMESTAMPTZ` | No | `DEFAULT NOW()` | UTC timestamp of transaction creation |

---

## Idempotency & Unique Event Constraint

```sql
CONSTRAINT xp_ledger_unique_event UNIQUE (employee_id, rule_code, source_type, source_id)
```

- Prevents duplicate XP awards for the same `(employee_id, rule_code, source_type, source_id)` tuple.
- Inside `award_xp()`, `ON CONFLICT (employee_id, rule_code, source_type, source_id) DO NOTHING` safely ignores duplicates and returns `{"status": "duplicate"}` without altering `employee_xp`.

---

## Fields / Behaviours Needing Team Confirmation
- **Manual Admin Adjustments**: Whether `source_type = 'adjustment'` with a unique `source_id` (e.g., UUID) and a dedicated `xp_rules` entry will be used.
- **Transaction Classification**: Frontend/reporting consumers currently distinguish **Earned**, **Deducted**, and **Adjusted**; confirm if a dedicated `transaction_type` column or `source_type` convention should be standardized.
