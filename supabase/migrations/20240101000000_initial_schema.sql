-- TIA. Database Schema
-- San Miguel de Allende Local Guide App

-- Places: curated/cached place data
CREATE TABLE places (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  google_place_id TEXT UNIQUE,
  name TEXT NOT NULL,
  category TEXT NOT NULL CHECK (category IN ('eat', 'drink', 'do', 'stay')),
  neighborhood TEXT,
  tia_note_en TEXT,
  tia_note_es TEXT,
  tia_note_ja TEXT,
  tia_approved BOOLEAN DEFAULT false,
  tags TEXT[] DEFAULT '{}',
  price_range INTEGER CHECK (price_range BETWEEN 1 AND 4),
  emoji TEXT,
  lat DOUBLE PRECISION,
  lng DOUBLE PRECISION,
  address TEXT,
  phone TEXT,
  website TEXT,
  hours TEXT,
  image_url TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Events
CREATE TABLE events (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name_en TEXT NOT NULL,
  name_es TEXT,
  name_ja TEXT,
  description_en TEXT,
  description_es TEXT,
  description_ja TEXT,
  date DATE NOT NULL,
  time TIME NOT NULL,
  end_time TIME,
  location_name TEXT,
  address TEXT,
  category TEXT NOT NULL CHECK (category IN ('music', 'art', 'food', 'markets', 'festivals', 'culture', 'workshop')),
  is_free BOOLEAN DEFAULT false,
  price TEXT,
  recurring BOOLEAN DEFAULT false,
  image_url TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- User preferences (anonymous auth)
CREATE TABLE user_preferences (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL,
  mode TEXT DEFAULT 'visitor' CHECK (mode IN ('visitor', 'local')),
  language TEXT DEFAULT 'en' CHECK (language IN ('en', 'es', 'ja')),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(user_id)
);

-- Saved places
CREATE TABLE saved_places (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL,
  place_id UUID NOT NULL REFERENCES places(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(user_id, place_id)
);

-- Saved events
CREATE TABLE saved_events (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL,
  event_id UUID NOT NULL REFERENCES events(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(user_id, event_id)
);

-- Indexes
CREATE INDEX idx_places_category ON places(category);
CREATE INDEX idx_places_neighborhood ON places(neighborhood);
CREATE INDEX idx_places_tia_approved ON places(tia_approved);
CREATE INDEX idx_events_date ON events(date);
CREATE INDEX idx_events_category ON events(category);
CREATE INDEX idx_saved_places_user ON saved_places(user_id);
CREATE INDEX idx_saved_events_user ON saved_events(user_id);

-- Row Level Security
ALTER TABLE places ENABLE ROW LEVEL SECURITY;
ALTER TABLE events ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_preferences ENABLE ROW LEVEL SECURITY;
ALTER TABLE saved_places ENABLE ROW LEVEL SECURITY;
ALTER TABLE saved_events ENABLE ROW LEVEL SECURITY;

-- Public read for places and events
CREATE POLICY "Places are viewable by everyone" ON places FOR SELECT USING (true);
CREATE POLICY "Events are viewable by everyone" ON events FOR SELECT USING (true);

-- User preferences: own data only
CREATE POLICY "Users can view own preferences" ON user_preferences FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert own preferences" ON user_preferences FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can update own preferences" ON user_preferences FOR UPDATE USING (auth.uid() = user_id);

-- Saved places: own data only
CREATE POLICY "Users can view own saved places" ON saved_places FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can save places" ON saved_places FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can unsave places" ON saved_places FOR DELETE USING (auth.uid() = user_id);

-- Saved events: own data only
CREATE POLICY "Users can view own saved events" ON saved_events FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can save events" ON saved_events FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can unsave events" ON saved_events FOR DELETE USING (auth.uid() = user_id);
