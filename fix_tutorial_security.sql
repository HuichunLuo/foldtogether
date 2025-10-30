-- 修复教程表的安全策略
-- 添加教程更新和删除权限

-- 添加教程更新策略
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

-- 添加教程删除策略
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

-- 添加教程步骤表的RLS
ALTER TABLE public.tutorial_steps ENABLE ROW LEVEL SECURITY;

-- 教程步骤查看权限
CREATE POLICY "Tutorial steps are viewable by everyone"
  ON public.tutorial_steps FOR SELECT
  USING (true);

-- 教程步骤创建权限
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

-- 教程步骤更新权限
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

-- 教程步骤删除权限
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

-- 添加点赞表的RLS
ALTER TABLE public.likes ENABLE ROW LEVEL SECURITY;

-- 点赞查看权限
CREATE POLICY "Likes are viewable by everyone"
  ON public.likes FOR SELECT
  USING (true);

-- 点赞创建权限
CREATE POLICY "Users can create their own likes"
  ON public.likes FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

-- 点赞删除权限
CREATE POLICY "Users can delete their own likes"
  ON public.likes FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

-- 添加收藏表的RLS
ALTER TABLE public.favorites ENABLE ROW LEVEL SECURITY;

-- 收藏查看权限
CREATE POLICY "Favorites are viewable by everyone"
  ON public.favorites FOR SELECT
  USING (true);

-- 收藏创建权限
CREATE POLICY "Users can create their own favorites"
  ON public.favorites FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

-- 收藏删除权限
CREATE POLICY "Users can delete their own favorites"
  ON public.favorites FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);
