-- Complete Tutorial Schema Rebuild
-- This script will drop and recreate the tutorial tables

-- Drop existing tables (in correct order due to foreign keys)
DROP TABLE IF EXISTS tutorial_steps CASCADE;
DROP TABLE IF EXISTS tutorials CASCADE;

-- Recreate tutorials table
CREATE TABLE tutorials (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  work_id UUID NOT NULL REFERENCES works(id) ON DELETE CASCADE,
  title VARCHAR(255) NOT NULL,
  description TEXT,
  difficulty_level INTEGER CHECK (difficulty_level >= 1 AND difficulty_level <= 5),
  estimated_time INTEGER,
  materials TEXT[],
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Recreate tutorial steps table
CREATE TABLE tutorial_steps (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  tutorial_id UUID NOT NULL REFERENCES tutorials(id) ON DELETE CASCADE,
  step_number INTEGER NOT NULL,
  title VARCHAR(255),
  description TEXT,
  image_url TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create indexes
CREATE INDEX idx_tutorials_work_id ON tutorials(work_id);
CREATE INDEX idx_tutorial_steps_tutorial_id ON tutorial_steps(tutorial_id);
CREATE INDEX idx_tutorial_steps_step_number ON tutorial_steps(tutorial_id, step_number);

-- Enable Row Level Security
ALTER TABLE tutorials ENABLE ROW LEVEL SECURITY;
ALTER TABLE tutorial_steps ENABLE ROW LEVEL SECURITY;

-- Tutorials table policies
CREATE POLICY "Anyone can view tutorials" ON tutorials
  FOR SELECT USING (true);

CREATE POLICY "Users can create tutorials for their own works" ON tutorials
  FOR INSERT WITH CHECK (
    EXISTS (
      SELECT 1 FROM works 
      WHERE works.id = tutorials.work_id 
      AND works.author_id = auth.uid()
    )
  );

CREATE POLICY "Users can update their own tutorials" ON tutorials
  FOR UPDATE USING (
    EXISTS (
      SELECT 1 FROM works 
      WHERE works.id = tutorials.work_id 
      AND works.author_id = auth.uid()
    )
  );

CREATE POLICY "Users can delete their own tutorials" ON tutorials
  FOR DELETE USING (
    EXISTS (
      SELECT 1 FROM works 
      WHERE works.id = tutorials.work_id 
      AND works.author_id = auth.uid()
    )
  );

-- Tutorial steps table policies
CREATE POLICY "Anyone can view tutorial steps" ON tutorial_steps
  FOR SELECT USING (true);

CREATE POLICY "Users can create tutorial steps for their own tutorials" ON tutorial_steps
  FOR INSERT WITH CHECK (
    EXISTS (
      SELECT 1 FROM works 
      JOIN tutorials ON tutorials.work_id = works.id
      WHERE tutorials.id = tutorial_steps.tutorial_id 
      AND works.author_id = auth.uid()
    )
  );

CREATE POLICY "Users can update their own tutorial steps" ON tutorial_steps
  FOR UPDATE USING (
    EXISTS (
      SELECT 1 FROM works 
      JOIN tutorials ON tutorials.work_id = works.id
      WHERE tutorials.id = tutorial_steps.tutorial_id 
      AND works.author_id = auth.uid()
    )
  );

CREATE POLICY "Users can delete their own tutorial steps" ON tutorial_steps
  FOR DELETE USING (
    EXISTS (
      SELECT 1 FROM works 
      JOIN tutorials ON tutorials.work_id = works.id
      WHERE tutorials.id = tutorial_steps.tutorial_id 
      AND works.author_id = auth.uid()
    )
  );

-- Verify tables were created correctly
SELECT 'tutorials' as table_name, column_name, data_type, is_nullable 
FROM information_schema.columns 
WHERE table_name = 'tutorials' 
ORDER BY ordinal_position

UNION ALL

SELECT 'tutorial_steps' as table_name, column_name, data_type, is_nullable 
FROM information_schema.columns 
WHERE table_name = 'tutorial_steps' 
ORDER BY ordinal_position;
