CREATE TYPE public.app_role AS ENUM ('admin', 'moderator', 'user');

CREATE TABLE public.user_roles (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  role public.app_role NOT NULL,
  UNIQUE (user_id, role)
);
GRANT SELECT ON public.user_roles TO authenticated;
GRANT ALL ON public.user_roles TO service_role;
ALTER TABLE public.user_roles ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can read their own roles" ON public.user_roles
FOR SELECT TO authenticated USING (auth.uid() = user_id);

CREATE OR REPLACE FUNCTION public.has_role(_user_id uuid, _role public.app_role)
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.user_roles
    WHERE user_id = _user_id AND role = _role
  )
$$;
REVOKE EXECUTE ON FUNCTION public.has_role(uuid, public.app_role) FROM public, anon;
GRANT EXECUTE ON FUNCTION public.has_role(uuid, public.app_role) TO authenticated, service_role;

CREATE TABLE public.properties (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  category text NOT NULL,
  status text NOT NULL DEFAULT 'loti',
  zone text NOT NULL,
  surface_value numeric NOT NULL,
  surface_unit text NOT NULL DEFAULT 'm²',
  rooms integer,
  bathrooms integer,
  price bigint NOT NULL,
  description text NOT NULL,
  documents text NOT NULL DEFAULT '',
  contact_name text NOT NULL DEFAULT 'ABDEL IMMO',
  contact_phone text NOT NULL DEFAULT '73772344',
  photo_paths text[] NOT NULL DEFAULT '{}',
  featured boolean NOT NULL DEFAULT false,
  published boolean NOT NULL DEFAULT false,
  created_at timestamp with time zone NOT NULL DEFAULT now()
);
GRANT SELECT ON public.properties TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.properties TO authenticated;
GRANT ALL ON public.properties TO service_role;
ALTER TABLE public.properties ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Public can view published properties" ON public.properties
FOR SELECT TO anon, authenticated USING (published = true);
CREATE POLICY "Admins can view all properties" ON public.properties
FOR SELECT TO authenticated USING (public.has_role(auth.uid(), 'admin'));
CREATE POLICY "Admins can create properties" ON public.properties
FOR INSERT TO authenticated WITH CHECK (public.has_role(auth.uid(), 'admin'));
CREATE POLICY "Admins can update properties" ON public.properties
FOR UPDATE TO authenticated
USING (public.has_role(auth.uid(), 'admin'))
WITH CHECK (public.has_role(auth.uid(), 'admin'));
CREATE POLICY "Admins can delete properties" ON public.properties
FOR DELETE TO authenticated USING (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Public can view property photos" ON storage.objects
FOR SELECT TO anon, authenticated USING (bucket_id = 'biens');
CREATE POLICY "Admins can upload owned property photos" ON storage.objects
FOR INSERT TO authenticated WITH CHECK (
  bucket_id = 'biens'
  AND public.has_role(auth.uid(), 'admin')
  AND owner_id = auth.uid()::text
);
CREATE POLICY "Admins can delete property photos" ON storage.objects
FOR DELETE TO authenticated USING (
  bucket_id = 'biens' AND public.has_role(auth.uid(), 'admin')
);