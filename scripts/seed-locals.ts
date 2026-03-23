/**
 * TIA. — Seed Locals tables with sample data
 * Usage: npx tsx scripts/seed-locals.ts
 */

const SUPABASE_URL = 'https://wtnyqnjwvrqmivgwxewt.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_0LGunMYnEbdiFKN1akGOmA_q9Ph3lsU';

const insert = async (table: string, rows: Record<string, unknown>[]) => {
  for (const row of rows) {
    const res = await fetch(`${SUPABASE_URL}/rest/v1/${table}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${SUPABASE_ANON_KEY}`, apikey: SUPABASE_ANON_KEY, Prefer: 'return=minimal' },
      body: JSON.stringify(row),
    });
    if (!res.ok) {
      const err = await res.text();
      console.log(`  ✗ ${table}: ${err}`);
    } else {
      console.log(`  ✓ ${table}: ${(row as Record<string, string>).provider_name ?? (row as Record<string, string>).title ?? (row as Record<string, string>).name ?? (row as Record<string, string>).property_type ?? 'ok'}`);
    }
  }
};

const seed = async () => {
  console.log('\n━━━ Seeding Locals tables ━━━\n');

  await insert('rentals', [
    { type: 'long-term', property_type: 'casa', price_usd: 2200, bedrooms: 3, bathrooms: 2, furnished: true, pet_friendly: true, pool: false, neighborhood: 'Centro', walk_to_jardin_minutes: 8, description: 'Stunning colonial home on quiet Centro street. Remodeled kitchen, two terraces, original tile floors.', contact_whatsapp: '+524151234567', listed_by: 'SMA Realty', is_owner_direct: false },
    { type: 'long-term', property_type: 'depto', price_usd: 1100, bedrooms: 1, bathrooms: 1, furnished: true, pet_friendly: false, pool: true, neighborhood: 'San Antonio', walk_to_jardin_minutes: 15, description: 'Modern 1BR apartment in quiet San Antonio. Shared rooftop pool with Parroquia views. Fiber internet included.', contact_whatsapp: '+524159876543', listed_by: 'Maria Gonzalez', is_owner_direct: true },
    { type: 'vacation', property_type: 'casa', price_usd: 180, bedrooms: 2, bathrooms: 2, furnished: true, pet_friendly: true, pool: true, neighborhood: 'Centro', walk_to_jardin_minutes: 5, description: 'Beautiful 2BR colonial with private heated pool and rooftop terrace. Parroquia views.', contact_whatsapp: '+524157654321', listed_by: 'Casa SMA Vacation', is_owner_direct: false },
    { type: 'long-term', property_type: 'studio', price_usd: 750, bedrooms: 0, bathrooms: 1, furnished: true, pet_friendly: false, pool: false, neighborhood: 'Guadalupe', walk_to_jardin_minutes: 20, description: 'Cozy furnished studio in authentic Guadalupe neighborhood. Best value in SMA.', contact_whatsapp: '+524152345678', listed_by: 'Roberto Mendez', is_owner_direct: true },
  ]);

  await insert('services', [
    { provider_name: 'Carlos Vega', category: 'HANDYMAN', languages: ['es', 'en'], description: 'General home repairs, plumbing, electrical, painting. 15 years experience in colonial homes.', price_range: 2, citywide: true, verified: true, contact_whatsapp: '+524151112233', rating_avg: 4.8, rating_count: 47 },
    { provider_name: 'Ana Torres — Immigration', category: 'IMMIGRATION', languages: ['es', 'en'], description: 'Residente Temporal/Permanente visa processing. RFC, CURP, INM appointments. 8 years experience.', price_range: 2, citywide: true, verified: true, contact_whatsapp: '+524153344556', rating_avg: 4.9, rating_count: 82 },
    { provider_name: 'Miguel Hernández Electric', category: 'ELECTRICISTA', languages: ['es'], description: 'Licensed electrician specializing in colonial home wiring. CFE meter installation. Solar panel setup.', price_range: 2, citywide: true, verified: true, contact_whatsapp: '+524155566778', rating_avg: 4.6, rating_count: 31 },
    { provider_name: 'Sandra Chen — Tax', category: 'ACCOUNTING', languages: ['es', 'en'], description: 'US expat tax returns + Mexican RFC. Dual-country specialist. SAT compliance. Monthly bookkeeping.', price_range: 3, citywide: true, verified: true, contact_whatsapp: '+524157788990', rating_avg: 4.7, rating_count: 56 },
    { provider_name: 'TotalPlay Installer — Pedro', category: 'TECH/INTERNET', languages: ['es'], description: 'Authorized TotalPlay fiber installer. Also Izzi, Telmex, Starlink. Same-day when available.', price_range: 1, citywide: true, verified: false, contact_whatsapp: '+524159900112', rating_avg: 4.4, rating_count: 23 },
  ]);

  await insert('pets', [
    { section: 'adopt', name: 'Luna', species: 'Dog', breed: 'Mixed Lab/Shepherd', age: '~2 years', description: 'Sweet calm girl rescued from the carretera. Great with kids and dogs. Spayed, vaccinated.', rescue_org: 'Amigos de los Animales SMA', contact: '+524151234500' },
    { section: 'adopt', name: 'Pancho', species: 'Cat', breed: 'Orange tabby', age: '~1 year', description: 'Friendliest cat in SMA. Neutered, vaccinated. Loves laps.', rescue_org: 'El Arca Animal Rescue', contact: '+524159876500' },
    { section: 'lost', name: 'Max — LOST DOG', species: 'Dog', breed: 'Golden Retriever', age: '5 years', description: 'Missing since March 20 from San Antonio near Instituto Allende. Blue collar with tags. REWARD.', contact: '+524153456789' },
  ]);

  await insert('community_posts', [
    { type: 'sale', title: 'Moving sale — furniture, kitchen items, art', description: 'Leaving SMA April 15. Sofa, dining table, kitchen appliances, framed local art. Everything must go.', neighborhood: 'Centro', contact: '+524151122334' },
    { type: 'rides', title: 'Ride to León BJX airport — Thursday March 27', description: 'Leaving Centro at 6am for 9:30am flight. Split Bajiogo cost. Can fit 2 large suitcases.', neighborhood: 'Centro', contact: '+524155566778' },
    { type: 'wanted', title: 'Looking for Spanish tutor — intermediate', description: 'Twice a week, 1hr sessions. Near Centro or online. Budget: 200-300 pesos/hour.', neighborhood: 'Centro', contact: '+524157788990' },
    { type: 'free', title: 'Free: 20+ clay pots, various sizes', description: 'Dolores Hidalgo clay pots, some painted, all good condition. Pick up in Aurora.', neighborhood: 'Aurora', contact: '+524159900112' },
  ]);

  console.log('\n✓ Locals seed complete\n');
};

seed().catch(console.error);
