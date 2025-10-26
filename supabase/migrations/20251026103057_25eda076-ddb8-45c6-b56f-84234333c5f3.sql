-- Create storage bucket for works
INSERT INTO storage.buckets (id, name, public)
VALUES ('works', 'works', true);

-- Create storage policies for works bucket
CREATE POLICY "Anyone can view works"
  ON storage.objects FOR SELECT
  USING (bucket_id = 'works');

CREATE POLICY "Authenticated users can upload works"
  ON storage.objects FOR INSERT
  TO authenticated
  WITH CHECK (bucket_id = 'works' AND auth.uid()::text = (storage.foldername(name))[1]);

CREATE POLICY "Users can update their own works"
  ON storage.objects FOR UPDATE
  TO authenticated
  USING (bucket_id = 'works' AND auth.uid()::text = (storage.foldername(name))[1]);

CREATE POLICY "Users can delete their own works"
  ON storage.objects FOR DELETE
  TO authenticated
  USING (bucket_id = 'works' AND auth.uid()::text = (storage.foldername(name))[1]);