-- Create custom_views table
CREATE TABLE IF NOT EXISTS custom_views (
  id SERIAL PRIMARY KEY,
  user_id INTEGER NOT NULL REFERENCES users(id),
  name TEXT NOT NULL,
  icon TEXT DEFAULT 'folder',
  color TEXT DEFAULT '#FFFFFF',
  filters JSONB NOT NULL,
  is_default BOOLEAN DEFAULT FALSE,
  sort_order INTEGER DEFAULT 0,
  created_at TIMESTAMP NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMP NOT NULL DEFAULT NOW()
);

-- Add index on user_id for faster retrieval
CREATE INDEX IF NOT EXISTS custom_views_user_id_idx ON custom_views(user_id);

-- Insert some default views for each user
INSERT INTO custom_views (user_id, name, icon, color, filters, is_default, sort_order)
SELECT 
  id, 
  'Sales', 
  'briefcase', 
  '#4F46E5',
  '{"category": "sales"}',
  FALSE,
  1
FROM users;

INSERT INTO custom_views (user_id, name, icon, color, filters, is_default, sort_order)
SELECT 
  id, 
  'New Customers', 
  'user-plus', 
  '#10B981',
  '{"keywords": ["new", "inquiry", "first"]}',
  FALSE,
  2
FROM users;

INSERT INTO custom_views (user_id, name, icon, color, filters, is_default, sort_order)
SELECT 
  id, 
  'Finance', 
  'dollar-sign', 
  '#F59E0B',
  '{"category": "finance", "keywords": ["invoice", "payment", "bill"]}',
  FALSE,
  3
FROM users;