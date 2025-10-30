-- 清理测试数据脚本
-- 删除所有测试作品

-- 1. 删除测试作品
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

-- 2. 删除使用测试图片URL的作品
DELETE FROM works 
WHERE image_url LIKE '%picsum.photos%' 
   OR image_url LIKE '%i.pravatar.cc%'
   OR image_url LIKE '%pravatar.cc%';

-- 3. 删除测试用户（如果存在）
DELETE FROM profiles 
WHERE name IN (
  '折纸大师',
  '纸艺师', 
  '创意达人',
  '手工爱好者',
  '艺术创作者',
  'Mock Author'
);

-- 4. 显示清理结果
SELECT 
  '清理完成' as status,
  (SELECT COUNT(*) FROM works) as remaining_works,
  (SELECT COUNT(*) FROM profiles) as remaining_profiles;
