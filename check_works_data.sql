-- 检查数据库中的作品数据
SELECT 
  id,
  title,
  description,
  image_url,
  author_id,
  views,
  tags,
  created_at
FROM works 
ORDER BY created_at DESC;
