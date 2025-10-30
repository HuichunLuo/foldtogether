-- Tutorial Schema for Origami App
-- Clean version without Chinese comments

-- Tutorials table
CREATE TABLE IF NOT EXISTS tutorials (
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

-- Tutorial steps table
CREATE TABLE IF NOT EXISTS tutorial_steps (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  tutorial_id UUID NOT NULL REFERENCES tutorials(id) ON DELETE CASCADE,
  step_number INTEGER NOT NULL,
  title VARCHAR(255),
  description TEXT,
  image_url TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create indexes
CREATE INDEX IF NOT EXISTS idx_tutorials_work_id ON tutorials(work_id);
CREATE INDEX IF NOT EXISTS idx_tutorial_steps_tutorial_id ON tutorial_steps(tutorial_id);
CREATE INDEX IF NOT EXISTS idx_tutorial_steps_step_number ON tutorial_steps(tutorial_id, step_number);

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
