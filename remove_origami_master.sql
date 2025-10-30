-- 专门删除"折纸大师"相关数据的脚本
-- 在 Supabase SQL 编辑器中运行

-- 1. 查看当前"折纸大师"的数据
SELECT 'Current 折纸大师 data:' as info;
SELECT 
  w.title,
  w.description,
  p.name as author,
  w.created_at
FROM works w
JOIN profiles p ON w.author_id = p.id
WHERE p.name = '折纸大师';

-- 2. 删除"折纸大师"的所有作品
DELETE FROM works 
WHERE author_id IN (
  SELECT id FROM profiles WHERE name = '折纸大师'
);

-- 3. 删除"折纸大师"的作者资料
DELETE FROM profiles 
WHERE name = '折纸大师';

-- 4. 确认删除结果
SELECT 'After deletion:' as info;
SELECT 
  w.title,
  p.name as author
FROM works w
JOIN profiles p ON w.author_id = p.id
ORDER BY w.created_at DESC
LIMIT 10;
