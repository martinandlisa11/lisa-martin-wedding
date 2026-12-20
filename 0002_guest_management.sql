CREATE TABLE IF NOT EXISTS guests (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  household_name TEXT NOT NULL,
  email TEXT NOT NULL DEFAULT '',
  token TEXT NOT NULL UNIQUE,
  max_guests INTEGER NOT NULL DEFAULT 1 CHECK(max_guests BETWEEN 1 AND 20),
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')),
  updated_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now'))
);
CREATE INDEX IF NOT EXISTS idx_guests_token ON guests(token);
CREATE TABLE IF NOT EXISTS admin_sessions (
  id TEXT PRIMARY KEY,
  expires_at INTEGER NOT NULL,
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now'))
);
CREATE INDEX IF NOT EXISTS idx_admin_sessions_expiry ON admin_sessions(expires_at);
ALTER TABLE rsvps ADD COLUMN guest_id INTEGER REFERENCES guests(id);
CREATE UNIQUE INDEX IF NOT EXISTS idx_rsvps_guest_id ON rsvps(guest_id);
