-- 检查数据库中的具体内容
-- 在 Supabase SQL 编辑器中运行

-- 1. 查看所有作品
SELECT 
  w.id,
  w.title,
  w.description,
  w.image_url,
  p.name as author_name,
  w.views,
  w.tags,
  w.created_at
FROM works w
JOIN profiles p ON w.author_id = p.id
ORDER BY w.created_at DESC;

-- 2. 查看所有作者
SELECT 
  id,
  name,
  avatar_url,
  bio,
  created_at
FROM profiles
ORDER BY created_at DESC;

-- 3. 统计信息
SELECT 
  'Total works:' as info,
  COUNT(*) as count
FROM works
UNION ALL
SELECT 
  'Total profiles:' as info,
  COUNT(*) as count
FROM profiles;
