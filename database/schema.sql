-- Initial relational model for a future D1-backed offer ledger.
CREATE TABLE IF NOT EXISTS search_profiles (
  id TEXT PRIMARY KEY,
  criteria_json TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS offers (
  id TEXT PRIMARY KEY,
  search_profile_id TEXT NOT NULL REFERENCES search_profiles(id),
  kind TEXT NOT NULL CHECK (kind IN ('package', 'separate')),
  supplier_id TEXT NOT NULL,
  canonical_hotel_id TEXT,
  offer_json TEXT NOT NULL,
  total_price_minor INTEGER,
  currency TEXT NOT NULL DEFAULT 'EUR',
  searched_at TEXT NOT NULL,
  verified_at TEXT,
  expires_at TEXT,
  verification_status TEXT NOT NULL CHECK (verification_status IN ('indicative', 'searched', 'verified', 'expired')),
  evidence_json TEXT NOT NULL DEFAULT '{}'
);

CREATE INDEX IF NOT EXISTS idx_offers_profile ON offers(search_profile_id, kind);
CREATE INDEX IF NOT EXISTS idx_offers_freshness ON offers(verification_status, expires_at);
