-- Grant admin role automatically to the configured admin email.
-- NOTE: Password management is handled by Supabase Auth (never store plain text passwords in app code).

DO $$
DECLARE
  v_admin_email text := 'ojwangcalvince97@gmail.com';
BEGIN
  -- Backfill: if profile already exists for this email, ensure admin role is present.
  INSERT INTO public.user_roles (user_id, role)
  SELECT p.user_id, 'admin'::public.app_role
  FROM public.profiles p
  WHERE lower(p.email) = lower(v_admin_email)
    AND NOT EXISTS (
      SELECT 1
      FROM public.user_roles ur
      WHERE ur.user_id = p.user_id
        AND ur.role = 'admin'::public.app_role
    );
END $$;

CREATE OR REPLACE FUNCTION public.assign_admin_role_for_configured_email()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  IF lower(NEW.email) = lower('ojwangcalvince97@gmail.com') THEN
    INSERT INTO public.user_roles (user_id, role)
    VALUES (NEW.user_id, 'admin'::public.app_role)
    ON CONFLICT (user_id, role) DO NOTHING;
  END IF;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS trg_assign_admin_role_for_configured_email ON public.profiles;

CREATE TRIGGER trg_assign_admin_role_for_configured_email
AFTER INSERT OR UPDATE OF email ON public.profiles
FOR EACH ROW
EXECUTE FUNCTION public.assign_admin_role_for_configured_email();
