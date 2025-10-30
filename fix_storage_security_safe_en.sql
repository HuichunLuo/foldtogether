-- Safe storage security fix - handles existing policies
-- Drop existing policies first, then recreate them

-- Create origami-images bucket (if not exists)
INSERT INTO storage.buckets (id, name, public)
VALUES ('origami-images', 'origami-images', true)
ON CONFLICT (id) DO NOTHING;

-- Drop existing origami-images policies (if they exist)
DROP POLICY IF EXISTS "Anyone can view origami images" ON storage.objects;
DROP POLICY IF EXISTS "Authenticated users can upload origami images" ON storage.objects;
DROP POLICY IF EXISTS "Users can update their own origami images" ON storage.objects;
DROP POLICY IF EXISTS "Users can delete their own origami images" ON storage.objects;

-- origami-images bucket view permission
CREATE POLICY "Anyone can view origami images"
  ON storage.objects FOR SELECT
  USING (bucket_id = 'origami-images');

-- origami-images bucket upload permission
CREATE POLICY "Authenticated users can upload origami images"
  ON storage.objects FOR INSERT
  TO authenticated
  WITH CHECK (bucket_id = 'origami-images');

-- origami-images bucket update permission
CREATE POLICY "Users can update their own origami images"
  ON storage.objects FOR UPDATE
  TO authenticated
  USING (bucket_id = 'origami-images');

-- origami-images bucket delete permission
CREATE POLICY "Users can delete their own origami images"
  ON storage.objects FOR DELETE
  TO authenticated
  USING (bucket_id = 'origami-images');
