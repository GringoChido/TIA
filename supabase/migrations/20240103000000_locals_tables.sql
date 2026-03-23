-- TIA. Locals Tab — Community Tables

-- Rentals
CREATE TABLE rentals (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  type TEXT NOT NULL CHECK (type IN ('long-term', 'vacation')),
  property_type TEXT NOT NULL CHECK (property_type IN ('casa', 'depto', 'studio', 'room')),
  price_usd INTEGER NOT NULL,
  bedrooms INTEGER DEFAULT 0,
  bathrooms INTEGER DEFAULT 1,
  furnished BOOLEAN DEFAULT false,
  pet_friendly BOOLEAN DEFAULT false,
  pool BOOLEAN DEFAULT false,
  neighborhood TEXT,
  walk_to_jardin_minutes INTEGER,
  description TEXT,
  contact_whatsapp TEXT,
  contact_email TEXT,
  listed_by TEXT,
  is_owner_direct BOOLEAN DEFAULT false,
  photos TEXT[] DEFAULT '{}',
  active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- For Sale
CREATE TABLE for_sale (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  property_type TEXT,
  price_usd INTEGER NOT NULL,
  size_sqm INTEGER,
  bedrooms INTEGER DEFAULT 0,
  bathrooms INTEGER DEFAULT 0,
  neighborhood TEXT,
  year_built TEXT,
  style TEXT CHECK (style IN ('colonial', 'modern')),
  features TEXT[] DEFAULT '{}',
  agent_name TEXT,
  agency_name TEXT,
  photos TEXT[] DEFAULT '{}',
  description TEXT,
  contact_whatsapp TEXT,
  contact_email TEXT,
  active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Pets
CREATE TABLE pets (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  section TEXT NOT NULL CHECK (section IN ('adopt', 'lost', 'found', 'services')),
  name TEXT,
  species TEXT,
  breed TEXT,
  age TEXT,
  description TEXT,
  last_seen_neighborhood TEXT,
  date_posted DATE DEFAULT CURRENT_DATE,
  contact TEXT,
  rescue_org TEXT,
  photo_url TEXT,
  resolved BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Services
CREATE TABLE services (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  provider_name TEXT NOT NULL,
  category TEXT NOT NULL,
  languages TEXT[] DEFAULT '{}',
  description TEXT,
  services_offered TEXT[] DEFAULT '{}',
  price_range INTEGER CHECK (price_range BETWEEN 1 AND 3),
  citywide BOOLEAN DEFAULT true,
  neighborhood TEXT,
  verified BOOLEAN DEFAULT false,
  contact_whatsapp TEXT,
  contact_email TEXT,
  contact_phone TEXT,
  rating_avg NUMERIC(2,1) DEFAULT 0,
  rating_count INTEGER DEFAULT 0,
  active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Community Posts
CREATE TABLE community_posts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  type TEXT NOT NULL CHECK (type IN ('sale', 'free', 'wanted', 'rides', 'housing', 'general')),
  title TEXT NOT NULL,
  description TEXT,
  neighborhood TEXT,
  contact TEXT,
  posted_by_user_id UUID,
  expires_at TIMESTAMPTZ,
  active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Indexes
CREATE INDEX idx_rentals_type ON rentals(type);
CREATE INDEX idx_rentals_neighborhood ON rentals(neighborhood);
CREATE INDEX idx_for_sale_neighborhood ON for_sale(neighborhood);
CREATE INDEX idx_pets_section ON pets(section);
CREATE INDEX idx_services_category ON services(category);
CREATE INDEX idx_community_type ON community_posts(type);

-- RLS
ALTER TABLE rentals ENABLE ROW LEVEL SECURITY;
ALTER TABLE for_sale ENABLE ROW LEVEL SECURITY;
ALTER TABLE pets ENABLE ROW LEVEL SECURITY;
ALTER TABLE services ENABLE ROW LEVEL SECURITY;
ALTER TABLE community_posts ENABLE ROW LEVEL SECURITY;

-- Public read, open insert for all locals tables
CREATE POLICY "Rentals public read" ON rentals FOR SELECT USING (true);
CREATE POLICY "Rentals public insert" ON rentals FOR INSERT WITH CHECK (true);
CREATE POLICY "For sale public read" ON for_sale FOR SELECT USING (true);
CREATE POLICY "For sale public insert" ON for_sale FOR INSERT WITH CHECK (true);
CREATE POLICY "Pets public read" ON pets FOR SELECT USING (true);
CREATE POLICY "Pets public insert" ON pets FOR INSERT WITH CHECK (true);
CREATE POLICY "Services public read" ON services FOR SELECT USING (true);
CREATE POLICY "Services public insert" ON services FOR INSERT WITH CHECK (true);
CREATE POLICY "Community posts public read" ON community_posts FOR SELECT USING (true);
CREATE POLICY "Community posts public insert" ON community_posts FOR INSERT WITH CHECK (true);
