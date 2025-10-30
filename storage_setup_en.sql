-- Create Supabase Storage bucket for origami images
-- Run this script in Supabase Dashboard → SQL Editor

-- Create storage bucket
INSERT INTO storage.buckets (id, name, public)
VALUES ('origami-images', 'origami-images', true);

-- Set bucket policy - Allow everyone to view images
CREATE POLICY "Anyone can view origami images"
ON storage.objects FOR SELECT
USING (bucket_id = 'origami-images');

-- Set bucket policy - Allow authenticated users to upload images
CREATE POLICY "Authenticated users can upload origami images"
ON storage.objects FOR INSERT
TO authenticated
WITH CHECK (bucket_id = 'origami-images');

-- Set bucket policy - Allow users to update their own images
CREATE POLICY "Users can update their own origami images"
ON storage.objects FOR UPDATE
TO authenticated
USING (bucket_id = 'origami-images' AND auth.uid()::text = (storage.foldername(name))[1]);

-- Set bucket policy - Allow users to delete their own images
CREATE POLICY "Users can delete their own origami images"
ON storage.objects FOR DELETE
TO authenticated
USING (bucket_id = 'origami-images' AND auth.uid()::text = (storage.foldername(name))[1]);

-- Success message
SELECT 'Storage bucket created successfully!' as message;
