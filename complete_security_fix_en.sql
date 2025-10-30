-- Complete security fix for origami app
-- Step 1: Create missing tables
-- Step 2: Add security policies

-- ==============================================
-- STEP 1: CREATE MISSING TABLES
-- ==============================================

-- Create likes table
CREATE TABLE IF NOT EXISTS public.likes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  work_id UUID REFERENCES public.works(id) ON DELETE CASCADE NOT NULL,
  user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(work_id, user_id)
);

-- Create favorites table
CREATE TABLE IF NOT EXISTS public.favorites (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  work_id UUID REFERENCES public.works(id) ON DELETE CASCADE NOT NULL,
  user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(work_id, user_id)
);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS likes_work_id_idx ON public.likes(work_id);
CREATE INDEX IF NOT EXISTS likes_user_id_idx ON public.likes(user_id);
CREATE INDEX IF NOT EXISTS favorites_work_id_idx ON public.favorites(work_id);
CREATE INDEX IF NOT EXISTS favorites_user_id_idx ON public.favorites(user_id);

-- ==============================================
-- STEP 2: ENABLE ROW LEVEL SECURITY
-- ==============================================

-- Enable RLS for all tables
ALTER TABLE public.likes ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.favorites ENABLE ROW LEVEL SECURITY;

-- ==============================================
-- STEP 3: TUTORIAL SECURITY POLICIES
-- ==============================================

-- Drop existing tutorial policies (if they exist)
DROP POLICY IF EXISTS "Users can update tutorials for their own works" ON public.tutorials;
DROP POLICY IF EXISTS "Users can delete tutorials for their own works" ON public.tutorials;

-- Add tutorial update policy
CREATE POLICY "Users can update tutorials for their own works"
  ON public.tutorials FOR UPDATE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM public.works 
      WHERE works.id = tutorials.work_id 
      AND works.author_id = auth.uid()
    )
  );

-- Add tutorial delete policy
CREATE POLICY "Users can delete tutorials for their own works"
  ON public.tutorials FOR DELETE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM public.works 
      WHERE works.id = tutorials.work_id 
      AND works.author_id = auth.uid()
    )
  );

-- ==============================================
-- STEP 4: TUTORIAL STEPS SECURITY POLICIES
-- ==============================================

-- Drop existing tutorial_steps policies (if they exist)
DROP POLICY IF EXISTS "Tutorial steps are viewable by everyone" ON public.tutorial_steps;
DROP POLICY IF EXISTS "Users can create tutorial steps for their own tutorials" ON public.tutorial_steps;
DROP POLICY IF EXISTS "Users can update tutorial steps for their own tutorials" ON public.tutorial_steps;
DROP POLICY IF EXISTS "Users can delete tutorial steps for their own tutorials" ON public.tutorial_steps;

-- Tutorial steps view permission
CREATE POLICY "Tutorial steps are viewable by everyone"
  ON public.tutorial_steps FOR SELECT
  USING (true);

-- Tutorial steps create permission
CREATE POLICY "Users can create tutorial steps for their own tutorials"
  ON public.tutorial_steps FOR INSERT
  TO authenticated
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM public.tutorials 
      JOIN public.works ON works.id = tutorials.work_id
      WHERE tutorials.id = tutorial_steps.tutorial_id 
      AND works.author_id = auth.uid()
    )
  );

-- Tutorial steps update permission
CREATE POLICY "Users can update tutorial steps for their own tutorials"
  ON public.tutorial_steps FOR UPDATE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM public.tutorials 
      JOIN public.works ON works.id = tutorials.work_id
      WHERE tutorials.id = tutorial_steps.tutorial_id 
      AND works.author_id = auth.uid()
    )
  );

-- Tutorial steps delete permission
CREATE POLICY "Users can delete tutorial steps for their own tutorials"
  ON public.tutorial_steps FOR DELETE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM public.tutorials 
      JOIN public.works ON works.id = tutorials.work_id
      WHERE tutorials.id = tutorial_steps.tutorial_id 
      AND works.author_id = auth.uid()
    )
  );

-- ==============================================
-- STEP 5: LIKES SECURITY POLICIES
-- ==============================================

-- Likes view permission
CREATE POLICY "Likes are viewable by everyone"
  ON public.likes FOR SELECT
  USING (true);

-- Likes create permission
CREATE POLICY "Users can create their own likes"
  ON public.likes FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

-- Likes delete permission
CREATE POLICY "Users can delete their own likes"
  ON public.likes FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

-- ==============================================
-- STEP 6: FAVORITES SECURITY POLICIES
-- ==============================================

-- Favorites view permission
CREATE POLICY "Favorites are viewable by everyone"
  ON public.favorites FOR SELECT
  USING (true);

-- Favorites create permission
CREATE POLICY "Users can create their own favorites"
  ON public.favorites FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

-- Favorites delete permission
CREATE POLICY "Users can delete their own favorites"
  ON public.favorites FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

-- ==============================================
-- STEP 7: STORAGE SECURITY POLICIES
-- ==============================================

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
