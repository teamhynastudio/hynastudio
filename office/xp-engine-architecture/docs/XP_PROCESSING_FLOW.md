# XP Processing Flow

All XP mutations execute inside `public.award_xp(p_employee_id, p_rule_code, p_source_type, p_source_id, p_note, p_approved_by)` (`office/sql/02_award_xp.sql`).

```mermaid
flowchart TD
    S["Event Source\n(Trigger / Future RPC)"] --> V["1. Rule Lookup\nSELECT * FROM xp_rules WHERE code = p_rule_code AND active = true"]
    V -->|Not Found| E1["Return {'status': 'error', 'reason': 'rule_not_found'}"]
    V -->|Found| A["2. Approval Check\nIF requires_approval AND p_approved_by IS NULL"]
    A -->|Missing Approver| E2["Return {'status': 'needs_approval'}"]
    A -->|Approved / Not Required| I["3. Ledger Insert\nINSERT INTO xp_ledger ... ON CONFLICT DO NOTHING"]
    I -->|Conflict / Duplicate| E3["Return {'status': 'duplicate'}"]
    I -->|Inserted| B["4. Balance Update\nUPSERT employee_xp (lifetime_xp, monthly_xp)"]
    B --> L["5. Level Recalculation\nSELECT max(level) FROM levels WHERE xp_required <= greatest(v_total, 0)"]
    L --> U["6. Update employee_xp.level & Return {'status': 'awarded', ...}"]
```

---

## Step-by-Step Behaviour

1. **Rule Lookup**: Queries `public.xp_rules` for `code = p_rule_code AND active = true`. Returns `{"status": "error", "reason": "rule_not_found"}` if missing or inactive.
2. **Approval Validation**: If `v_rule.requires_approval` is `TRUE` and `p_approved_by IS NULL`, returns `{"status": "needs_approval"}` without modifying any table. Note: `award_xp()` only checks for non-null `p_approved_by`; it does **not** validate whether `p_approved_by` is an admin or a valid `employees.id`.
3. **Duplicate Protection**: Inserts into `public.xp_ledger` with `ON CONFLICT (employee_id, rule_code, source_type, source_id) DO NOTHING`. If no row is inserted, returns `{"status": "duplicate"}`.
4. **Balance Update**: Upserts `public.employee_xp`, adding `v_rule.points` to both `lifetime_xp` and `monthly_xp`.
5. **Level Recalculation**: Queries `public.levels` for `MAX(level) WHERE xp_required <= GREATEST(v_total, 0)` and updates `employee_xp.level` (defaulting to `1`).
6. **Transaction Consistency & Trigger Error Handling**: All steps inside `award_xp()` run in a single atomic PostgreSQL call. However, both triggers in `04_xp_triggers.sql` wrap `PERFORM public.award_xp(...)` in `EXCEPTION WHEN OTHERS THEN NULL;`, meaning XP failures are silently swallowed so attendance inserts and task updates are not blocked.
