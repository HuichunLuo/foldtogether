-- 创建Supabase Storage存储桶用于存储折纸作品图片
-- 请在 Supabase 仪表板 → SQL Editor 中运行此脚本

-- 创建存储桶
INSERT INTO storage.buckets (id, name, public)
VALUES ('origami-images', 'origami-images', true);

-- 设置存储桶策略 - 允许所有人查看图片
CREATE POLICY "Anyone can view origami images"
ON storage.objects FOR SELECT
USING (bucket_id = 'origami-images');

-- 设置存储桶策略 - 只允许认证用户上传图片
CREATE POLICY "Authenticated users can upload origami images"
ON storage.objects FOR INSERT
TO authenticated
WITH CHECK (bucket_id = 'origami-images');

-- 设置存储桶策略 - 只允许认证用户更新自己的图片
CREATE POLICY "Users can update their own origami images"
ON storage.objects FOR UPDATE
TO authenticated
USING (bucket_id = 'origami-images' AND auth.uid()::text = (storage.foldername(name))[1]);

-- 设置存储桶策略 - 只允许认证用户删除自己的图片
CREATE POLICY "Users can delete their own origami images"
ON storage.objects FOR DELETE
TO authenticated
USING (bucket_id = 'origami-images' AND auth.uid()::text = (storage.foldername(name))[1]);

-- 成功消息
SELECT 'Storage bucket created successfully!' as message;
