-- Remove test data: Origami Master and related works
-- Run this script in Supabase SQL Editor

-- Step 1: View current Origami Master data
SELECT 
  w.title,
  w.description,
  p.name as author,
  w.created_at
FROM works w
JOIN profiles p ON w.author_id = p.id
WHERE p.name = '折纸大师';

-- Step 2: Delete all works by Origami Master
DELETE FROM works 
WHERE author_id IN (
  SELECT id FROM profiles WHERE name = '折纸大师'
);

-- Step 3: Delete Origami Master profile
DELETE FROM profiles 
WHERE name = '折纸大师';

-- Step 4: Verify deletion
SELECT 
  w.title,
  p.name as author,
  w.created_at
FROM works w
JOIN profiles p ON w.author_id = p.id
ORDER BY w.created_at DESC
LIMIT 10;
