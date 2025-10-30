-- Complete cleanup script for all test data
-- Run this script in Supabase SQL Editor

-- Step 1: Delete all test works by test authors
DELETE FROM works 
WHERE author_id IN (
  SELECT id FROM profiles 
  WHERE name IN (
    '折纸大师',
    '纸艺师',
    '创意达人', 
    '手工爱好者',
    '艺术创作者',
    'Mock Author'
  )
);

-- Step 2: Delete test author profiles
DELETE FROM profiles 
WHERE name IN (
  '折纸大师',
  '纸艺师',
  '创意达人', 
  '手工爱好者',
  '艺术创作者',
  'Mock Author'
);

-- Step 3: Delete works with test image URLs
DELETE FROM works 
WHERE image_url LIKE '%picsum.photos%' 
   OR image_url LIKE '%i.pravatar.cc%'
   OR image_url LIKE '%pravatar.cc%';

-- Step 4: Delete works with specific test titles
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

-- Step 5: Show remaining works count
SELECT COUNT(*) as remaining_works FROM works;

-- Step 6: Show remaining works
SELECT 
  w.title,
  p.name as author,
  w.created_at
FROM works w
JOIN profiles p ON w.author_id = p.id
ORDER BY w.created_at DESC;
