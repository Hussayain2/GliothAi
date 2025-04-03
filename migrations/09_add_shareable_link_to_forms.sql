-- Add shareableLink column to forms table
ALTER TABLE forms ADD COLUMN IF NOT EXISTS shareable_link TEXT;

-- Create an index on the shareableLink column for faster lookups
CREATE INDEX IF NOT EXISTS idx_forms_shareable_link ON forms(shareable_link);

-- Generate unique shareable links for existing forms that don't have one
UPDATE forms 
SET shareable_link = 'form-' || extract(epoch from created_at)::bigint || '-' || md5(random()::text)
WHERE shareable_link IS NULL;