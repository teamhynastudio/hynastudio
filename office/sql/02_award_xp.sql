-- Ensure 01_xp_schema.sql has been run (creates public.xp_ledger)
do $$
begin
  if to_regclass('public.xp_ledger') is null then
    raise exception 'public.xp_ledger does not exist. Run office/sql/01_xp_schema.sql first.';
  end if;
end $$;

-- approver is an employee, so approved_by must be TEXT like employees.id
-- Only alter when not already TEXT (avoids view-dependency error once xp_history exists).
do $$
begin
  if exists (
    select 1
    from information_schema.columns
    where table_schema = 'public'
      and table_name = 'xp_ledger'
      and column_name = 'approved_by'
      and data_type <> 'text'
  ) then
    execute 'alter table public.xp_ledger alter column approved_by type text using approved_by::text';
  end if;
end $$;

do $$
begin
  if to_regprocedure('public.hyna_is_xp_approver(text)') is not null then
    raise notice 'Hardened award_xp dependencies detected (06/07); skipping legacy 02_award_xp overwrite.';
    return;
  end if;

  execute $fn$
    create or replace function public.award_xp(
      p_employee_id text,
      p_rule_code text,
      p_source_type text,
      p_source_id text,
      p_note text default null,
      p_approved_by text default null
    ) returns jsonb
    language plpgsql
    security definer
    set search_path = public
    as $body$
    declare
      v_rule public.xp_rules%rowtype;
      v_total int;
      v_level int;
    begin
      select * into v_rule from public.xp_rules
       where code = p_rule_code and active = true;
      if not found then
        return jsonb_build_object('status','error','reason','rule_not_found');
      end if;

      if v_rule.requires_approval and p_approved_by is null then
        return jsonb_build_object('status','needs_approval');
      end if;

      insert into public.xp_ledger
        (employee_id, rule_code, points, source_type, source_id, note, approved_by)
      values
        (p_employee_id, p_rule_code, v_rule.points, p_source_type, p_source_id, p_note, p_approved_by)
      on conflict (employee_id, rule_code, source_type, source_id) do nothing;

      if not found then
        return jsonb_build_object('status','duplicate');
      end if;

      insert into public.employee_xp (employee_id, lifetime_xp, monthly_xp)
      values (p_employee_id, v_rule.points, v_rule.points)
      on conflict (employee_id) do update
        set lifetime_xp = public.employee_xp.lifetime_xp + v_rule.points,
            monthly_xp  = public.employee_xp.monthly_xp + v_rule.points
      returning lifetime_xp into v_total;

      select max(level) into v_level from public.levels
       where xp_required <= greatest(v_total, 0);

      update public.employee_xp
         set level = coalesce(v_level, 1)
       where employee_id = p_employee_id;

      return jsonb_build_object(
        'status','awarded','points',v_rule.points,
        'lifetime_xp',v_total,'level',coalesce(v_level,1));
    end;
    $body$;
  $fn$;
end $$;

-- only trusted server-side code may call the engine
revoke all on function public.award_xp(text,text,text,text,text,text)
  from public, anon, authenticated;

-- ----------------------------------------------------------------------------
-- Manual verification test block (uncomment and replace <EMPLOYEE_ID> to test)
-- ----------------------------------------------------------------------------
-- select public.award_xp('<EMPLOYEE_ID>','TASK_COMPLETED','task','test-1');
-- select public.award_xp('<EMPLOYEE_ID>','TASK_COMPLETED','task','test-1'); -- expected: {"status": "duplicate"}
