-- 删除测试作品数据
-- 删除包含测试关键词的作品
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

-- 删除使用 picsum.photos 的测试图片
DELETE FROM works 
WHERE image_url LIKE '%picsum.photos%';

-- 删除使用 i.pravatar.cc 的测试头像
DELETE FROM works 
WHERE image_url LIKE '%i.pravatar.cc%';

-- 显示剩余作品数量
SELECT COUNT(*) as remaining_works FROM works;
