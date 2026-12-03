DROP POLICY "Public can view property photos" ON storage.objects;

CREATE POLICY "Public can view published property photos" ON storage.objects
FOR SELECT TO anon, authenticated USING (
  bucket_id = 'biens'
  AND EXISTS (
    SELECT 1 FROM public.properties p
    WHERE p.published = true AND storage.objects.name = ANY(p.photo_paths)
  )
);

CREATE POLICY "Admins can view all property photos" ON storage.objects
FOR SELECT TO authenticated USING (
  bucket_id = 'biens' AND public.has_role(auth.uid(), 'admin')
);