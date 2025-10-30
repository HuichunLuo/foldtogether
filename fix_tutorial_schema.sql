-- Fix Tutorial Schema - Ensure all columns exist
-- Run this script to fix any missing columns

-- Check if description column exists, if not add it
DO $$ 
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM information_schema.columns 
        WHERE table_name = 'tutorials' 
        AND column_name = 'description'
    ) THEN
        ALTER TABLE tutorials ADD COLUMN description TEXT;
    END IF;
END $$;

-- Check if difficulty_level column exists, if not add it
DO $$ 
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM information_schema.columns 
        WHERE table_name = 'tutorials' 
        AND column_name = 'difficulty_level'
    ) THEN
        ALTER TABLE tutorials ADD COLUMN difficulty_level INTEGER CHECK (difficulty_level >= 1 AND difficulty_level <= 5);
    END IF;
END $$;

-- Check if estimated_time column exists, if not add it
DO $$ 
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM information_schema.columns 
        WHERE table_name = 'tutorials' 
        AND column_name = 'estimated_time'
    ) THEN
        ALTER TABLE tutorials ADD COLUMN estimated_time INTEGER;
    END IF;
END $$;

-- Check if materials column exists, if not add it
DO $$ 
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM information_schema.columns 
        WHERE table_name = 'tutorials' 
        AND column_name = 'materials'
    ) THEN
        ALTER TABLE tutorials ADD COLUMN materials TEXT[];
    END IF;
END $$;

-- Check if updated_at column exists, if not add it
DO $$ 
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM information_schema.columns 
        WHERE table_name = 'tutorials' 
        AND column_name = 'updated_at'
    ) THEN
        ALTER TABLE tutorials ADD COLUMN updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW();
    END IF;
END $$;

-- Verify table structure
SELECT column_name, data_type, is_nullable 
FROM information_schema.columns 
WHERE table_name = 'tutorials' 
ORDER BY ordinal_position;
