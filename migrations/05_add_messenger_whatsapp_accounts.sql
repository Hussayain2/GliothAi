-- Add WhatsApp accounts table
CREATE TABLE IF NOT EXISTS whatsapp_accounts (
  id SERIAL PRIMARY KEY,
  user_id INTEGER NOT NULL REFERENCES users(id),
  phone_number TEXT NOT NULL,
  api_key TEXT NOT NULL,
  account_sid TEXT NOT NULL,
  display_name TEXT,
  active BOOLEAN DEFAULT TRUE,
  connection_status TEXT DEFAULT 'disconnected',
  error TEXT,
  last_sync_time TIMESTAMP,
  created_at TIMESTAMP NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMP NOT NULL DEFAULT NOW()
);

-- Add Messenger accounts table
CREATE TABLE IF NOT EXISTS messenger_accounts (
  id SERIAL PRIMARY KEY,
  user_id INTEGER NOT NULL REFERENCES users(id),
  page_id TEXT NOT NULL,
  access_token TEXT NOT NULL,
  page_name TEXT NOT NULL,
  display_name TEXT,
  active BOOLEAN DEFAULT TRUE,
  connection_status TEXT DEFAULT 'disconnected',
  error TEXT,
  last_sync_time TIMESTAMP,
  created_at TIMESTAMP NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMP NOT NULL DEFAULT NOW()
);