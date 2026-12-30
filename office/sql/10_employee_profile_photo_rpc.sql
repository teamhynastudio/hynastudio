BEGIN;

-- Allows an authenticated employee to update ONLY their own profile (including photoDataUrl)
-- inside public.company_settings.extra._employee_profiles without granting write access
-- to any other employee's profile or to company-wide settings.
CREATE OR REPLACE FUNCTION public.hyna_update_my_employee_profile(p_profile JSONB)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = pg_catalog, public, pg_temp
AS $$
DECLARE
  v_employee_id TEXT;
  v_email TEXT;
  v_photo TEXT;
  v_extra JSONB;
  v_profiles JSONB;
  v_merged JSONB;
BEGIN
  IF auth.uid() IS NULL THEN
    RETURN jsonb_build_object('ok', FALSE, 'error', 'unauthenticated');
  END IF;

  IF p_profile IS NULL OR jsonb_typeof(p_profile) <> 'object' THEN
    RETURN jsonb_build_object('ok', FALSE, 'error', 'invalid_profile_payload');
  END IF;

  v_employee_id := public.hyna_current_employee_id();
  v_email := LOWER(COALESCE(auth.jwt() ->> 'email', ''));

  IF v_employee_id IS NULL THEN
    RETURN jsonb_build_object('ok', FALSE, 'error', 'employee_record_not_found');
  END IF;

  v_photo := COALESCE(p_profile ->> 'photoDataUrl', '');
  IF v_photo <> '' THEN
    IF LENGTH(v_photo) > 350000 THEN
      RETURN jsonb_build_object('ok', FALSE, 'error', 'photo_too_large');
    END IF;
    IF v_photo !~* '^(data:image/(jpeg|jpg|png|webp);base64,|https://|storage://)' THEN
      RETURN jsonb_build_object('ok', FALSE, 'error', 'invalid_photo_format');
    END IF;
  END IF;

  INSERT INTO public.company_settings (id, company_name, tagline, shift_policy, extra)
  VALUES ('default', 'Hyna Studio', 'Product Engineering, Cloud & Agentic AI Studio', '"09:00 AM"'::jsonb, '{}'::jsonb)
  ON CONFLICT (id) DO NOTHING;

  SELECT COALESCE(extra, '{}'::jsonb)
  INTO v_extra
  FROM public.company_settings
  WHERE id = 'default'
  FOR UPDATE;

  v_profiles := COALESCE(v_extra -> '_employee_profiles', '{}'::jsonb);
  IF jsonb_typeof(v_profiles) <> 'object' THEN
    v_profiles := '{}'::jsonb;
  END IF;

  v_merged := COALESCE(v_profiles -> v_employee_id, '{}'::jsonb) || p_profile || jsonb_build_object(
    'employeeId', v_employee_id,
    'email', COALESCE(NULLIF(LOWER(COALESCE(p_profile ->> 'email', '')), ''), v_email),
    'updatedAt', NOW()::TEXT
  );

  v_profiles := jsonb_set(v_profiles, ARRAY[v_employee_id], v_merged, TRUE);
  IF v_email <> '' THEN
    v_profiles := jsonb_set(v_profiles, ARRAY[v_email], v_merged, TRUE);
  END IF;

  v_extra := jsonb_set(v_extra, ARRAY['_employee_profiles'], v_profiles, TRUE);

  UPDATE public.company_settings
  SET extra = v_extra
  WHERE id = 'default';

  RETURN jsonb_build_object('ok', TRUE, 'employee_id', v_employee_id, 'profile', v_merged);
END;
$$;

REVOKE ALL ON FUNCTION public.hyna_update_my_employee_profile(JSONB) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.hyna_update_my_employee_profile(JSONB) TO authenticated;

COMMIT;

NOTIFY pgrst, 'reload schema';
