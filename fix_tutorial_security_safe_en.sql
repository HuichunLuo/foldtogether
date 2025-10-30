-- Safe tutorial security fix - handles existing policies
-- Drop existing policies first, then recreate them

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

-- Enable RLS for tutorial_steps table (if not already enabled)
ALTER TABLE public.tutorial_steps ENABLE ROW LEVEL SECURITY;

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

-- Enable RLS for likes table (if not already enabled)
ALTER TABLE public.likes ENABLE ROW LEVEL SECURITY;

-- Drop existing likes policies (if they exist)
DROP POLICY IF EXISTS "Likes are viewable by everyone" ON public.likes;
DROP POLICY IF EXISTS "Users can create their own likes" ON public.likes;
DROP POLICY IF EXISTS "Users can delete their own likes" ON public.likes;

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

-- Enable RLS for favorites table (if not already enabled)
ALTER TABLE public.favorites ENABLE ROW LEVEL SECURITY;

-- Drop existing favorites policies (if they exist)
DROP POLICY IF EXISTS "Favorites are viewable by everyone" ON public.favorites;
DROP POLICY IF EXISTS "Users can create their own favorites" ON public.favorites;
DROP POLICY IF EXISTS "Users can delete their own favorites" ON public.favorites;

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
