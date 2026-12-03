CREATE OR REPLACE FUNCTION public.assign_owner_role()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  IF NEW.email IS NOT NULL AND lower(NEW.email) = 'abdelimmo@gmail.com' THEN
    INSERT INTO public.user_roles (user_id, role)
    VALUES (NEW.id, 'admin')
    ON CONFLICT (user_id, role) DO NOTHING;
  END IF;
  RETURN NEW;
END;
$$;

REVOKE ALL ON FUNCTION public.assign_owner_role() FROM PUBLIC, anon;

CREATE TRIGGER on_auth_user_created_assign_owner
AFTER INSERT ON auth.users
FOR EACH ROW EXECUTE FUNCTION public.assign_owner_role();

INSERT INTO public.user_roles (user_id, role)
SELECT id, 'admin' FROM auth.users
WHERE email IS NOT NULL AND lower(email) = 'abdelimmo@gmail.com'
ON CONFLICT (user_id, role) DO NOTHING;