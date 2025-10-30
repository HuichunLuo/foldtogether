-- 修复存储安全策略
-- 添加 origami-images bucket 的安全策略

-- 创建 origami-images bucket（如果不存在）
INSERT INTO storage.buckets (id, name, public)
VALUES ('origami-images', 'origami-images', true)
ON CONFLICT (id) DO NOTHING;

-- origami-images bucket 查看权限
CREATE POLICY "Anyone can view origami images"
  ON storage.objects FOR SELECT
  USING (bucket_id = 'origami-images');

-- origami-images bucket 上传权限
CREATE POLICY "Authenticated users can upload origami images"
  ON storage.objects FOR INSERT
  TO authenticated
  WITH CHECK (bucket_id = 'origami-images');

-- origami-images bucket 更新权限
CREATE POLICY "Users can update their own origami images"
  ON storage.objects FOR UPDATE
  TO authenticated
  USING (bucket_id = 'origami-images');

-- origami-images bucket 删除权限
CREATE POLICY "Users can delete their own origami images"
  ON storage.objects FOR DELETE
  TO authenticated
  USING (bucket_id = 'origami-images');
