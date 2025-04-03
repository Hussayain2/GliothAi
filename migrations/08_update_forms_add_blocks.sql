-- Add blocks column to forms table
ALTER TABLE forms ADD COLUMN IF NOT EXISTS blocks JSONB DEFAULT '[]';

-- Add templateId column to forms table for template references
ALTER TABLE forms ADD COLUMN IF NOT EXISTS template_id INTEGER REFERENCES forms(id);

-- Update existing forms to have an empty blocks array if not already set
UPDATE forms SET blocks = '[]' WHERE blocks IS NULL;

-- Add index on template_id for faster lookups
CREATE INDEX IF NOT EXISTS idx_forms_template_id ON forms(template_id);