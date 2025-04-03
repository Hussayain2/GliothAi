-- Add custom_view_id column to conversations table
ALTER TABLE conversations ADD COLUMN IF NOT EXISTS custom_view_id INTEGER REFERENCES custom_views(id);

-- Create an index for faster lookups
CREATE INDEX IF NOT EXISTS conversations_custom_view_id_idx ON conversations(custom_view_id);