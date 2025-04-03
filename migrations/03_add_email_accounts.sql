-- Create the email_accounts table
CREATE TABLE IF NOT EXISTS email_accounts (
  id SERIAL PRIMARY KEY,
  user_id INTEGER NOT NULL REFERENCES users(id),
  email TEXT NOT NULL,
  host TEXT NOT NULL,
  port INTEGER NOT NULL,
  username TEXT NOT NULL,
  password TEXT NOT NULL,
  use_ssl BOOLEAN DEFAULT TRUE,
  active BOOLEAN DEFAULT TRUE,
  last_sync_time TIMESTAMP,
  display_name TEXT,
  connection_status TEXT DEFAULT 'disconnected',
  error TEXT,
  created_at TIMESTAMP DEFAULT NOW() NOT NULL,
  updated_at TIMESTAMP DEFAULT NOW() NOT NULL
);

-- Index for faster lookups
CREATE INDEX IF NOT EXISTS email_accounts_user_id_idx ON email_accounts(user_id);