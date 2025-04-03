-- Add category and source columns to conversations table
ALTER TABLE conversations 
ADD COLUMN IF NOT EXISTS category TEXT,
ADD COLUMN IF NOT EXISTS source TEXT;