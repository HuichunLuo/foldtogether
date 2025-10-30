-- 检查当前数据库中的作品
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
ORDER BY created_at DESC
LIMIT 20;
