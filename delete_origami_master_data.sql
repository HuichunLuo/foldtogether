-- 删除"折纸大师"相关的所有测试数据
-- 在 Supabase SQL 编辑器中运行此脚本

-- 1. 首先查看当前数据
SELECT 'Before cleanup:' as status;
SELECT COUNT(*) as works_count FROM works;
SELECT COUNT(*) as profiles_count FROM profiles;

-- 2. 删除"折纸大师"作者的所有作品
DELETE FROM works 
WHERE author_id IN (
  SELECT id FROM profiles 
  WHERE name = '折纸大师'
);

-- 3. 删除"折纸大师"作者资料
DELETE FROM profiles 
WHERE name = '折纸大师';

-- 4. 删除其他测试作者和作品
DELETE FROM works 
WHERE author_id IN (
  SELECT id FROM profiles 
  WHERE name IN (
    '纸艺师',
    '创意达人', 
    '手工爱好者',
    '艺术创作者',
    'Mock Author'
  )
);

DELETE FROM profiles 
WHERE name IN (
  '纸艺师',
  '创意达人', 
  '手工爱好者',
  '艺术创作者',
  'Mock Author'
);

-- 5. 删除使用测试图片URL的作品
DELETE FROM works 
WHERE image_url LIKE '%picsum.photos%' 
   OR image_url LIKE '%i.pravatar.cc%'
   OR image_url LIKE '%pravatar.cc%';

-- 6. 删除特定标题的测试作品
DELETE FROM works 
WHERE title IN (
  '樱花折纸',
  '千纸鹤', 
  '莲花折纸',
  '蝴蝶折纸',
  '龙形折纸',
  '玫瑰花',
  '小船',
  '星星',
  '心形',
  '兔子',
  '猫咪'
);

-- 7. 显示清理结果
SELECT 'After cleanup:' as status;
SELECT COUNT(*) as remaining_works FROM works;
SELECT COUNT(*) as remaining_profiles FROM profiles;

-- 8. 显示剩余的作品（如果有的话）
SELECT 
  w.title,
  w.description,
  p.name as author_name,
  w.created_at
FROM works w
JOIN profiles p ON w.author_id = p.id
ORDER BY w.created_at DESC
LIMIT 10;
