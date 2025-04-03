-- Add new columns to conversations table
ALTER TABLE conversations
ADD COLUMN IF NOT EXISTS category TEXT DEFAULT 'uncategorized',
ADD COLUMN IF NOT EXISTS source TEXT DEFAULT 'internal',
ADD COLUMN IF NOT EXISTS keywords TEXT[],
ADD COLUMN IF NOT EXISTS ai_confidence DECIMAL(4,2) DEFAULT 0.0;