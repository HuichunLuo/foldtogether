-- Quick cleanup: Remove Origami Master only
DELETE FROM works 
WHERE author_id IN (
  SELECT id FROM profiles WHERE name = '折纸大师'
);

DELETE FROM profiles 
WHERE name = '折纸大师';
