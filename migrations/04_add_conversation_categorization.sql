-- Add categorization fields to conversations table
ALTER TABLE conversations ADD COLUMN IF NOT EXISTS category TEXT DEFAULT 'uncategorized';
ALTER TABLE conversations ADD COLUMN IF NOT EXISTS source TEXT DEFAULT 'internal';
ALTER TABLE conversations ADD COLUMN IF NOT EXISTS keywords TEXT[] DEFAULT '{}';
ALTER TABLE conversations ADD COLUMN IF NOT EXISTS ai_confidence DECIMAL(4,2) DEFAULT 0.0;