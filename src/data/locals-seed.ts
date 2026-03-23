// Sample data for all Locals sections — real SMA content

export const sampleRentals = [
  { id: 'r1', type: 'long-term' as const, propertyType: 'CASA', priceUsd: 2200, bedrooms: 3, bathrooms: 2, furnished: true, petFriendly: true, pool: false, neighborhood: 'Centro', walkToJardin: 8, description: 'Stunning colonial home on quiet Centro street. Remodeled kitchen, two terraces, original tile floors. Morning light floods the courtyard. Washer/dryer included. Available May 1st.', contactWhatsapp: '+524151234567', listedBy: 'SMA Realty', isOwnerDirect: false },
  { id: 'r2', type: 'long-term' as const, propertyType: 'DEPTO', priceUsd: 1100, bedrooms: 1, bathrooms: 1, furnished: true, petFriendly: false, pool: true, neighborhood: 'San Antonio', walkToJardin: 15, description: 'Modern 1BR apartment in quiet San Antonio. Shared rooftop pool with Parroquia views. Fiber internet included. Walking distance to Fábrica La Aurora. Perfect for remote workers.', contactWhatsapp: '+524159876543', listedBy: 'Maria Gonzalez', isOwnerDirect: true },
  { id: 'r3', type: 'vacation' as const, propertyType: 'CASA', priceUsd: 180, bedrooms: 2, bathrooms: 2, furnished: true, petFriendly: true, pool: true, neighborhood: 'Centro', walkToJardin: 5, description: 'Beautiful 2BR colonial with private heated pool and rooftop terrace. Parroquia views from the terrace. Full kitchen, daily cleaning available. 5 min walk to Jardín. Min 3 nights.', contactWhatsapp: '+524157654321', listedBy: 'Casa SMA Vacation', isOwnerDirect: false },
  { id: 'r4', type: 'long-term' as const, propertyType: 'STUDIO', priceUsd: 750, bedrooms: 0, bathrooms: 1, furnished: true, petFriendly: false, pool: false, neighborhood: 'Guadalupe', walkToJardin: 20, description: 'Cozy furnished studio in authentic Guadalupe neighborhood. Local taquerías and Wednesday market steps away. Basic but clean. Best value in SMA for long-term. Internet included.', contactWhatsapp: '+524152345678', listedBy: 'Roberto Mendez', isOwnerDirect: true },
];

export const sampleServices = [
  { id: 's1', providerName: 'Carlos Vega', category: 'HANDYMAN', languages: ['es', 'en'], description: 'General home repairs, plumbing, electrical, painting. 15 years experience in colonial homes. Understands old plumbing systems and cantera stone work. Reliable, shows up on time.', priceRange: 2 as const, citywide: true, verified: true, contactWhatsapp: '+524151112233', ratingAvg: 4.8, ratingCount: 47 },
  { id: 's2', providerName: 'Ana Torres — Immigration', category: 'IMMIGRATION', languages: ['es', 'en'], description: 'Residente Temporal and Permanente visa processing. RFC registration. CURP assistance. INM appointments. 8 years helping expats navigate Mexican immigration. Fluent English.', priceRange: 2 as const, citywide: true, verified: true, contactWhatsapp: '+524153344556', ratingAvg: 4.9, ratingCount: 82 },
  { id: 's3', providerName: 'Miguel Hernández Electric', category: 'ELECTRICISTA', languages: ['es'], description: 'Licensed electrician specializing in colonial home wiring upgrades. CFE meter installation. Solar panel setup. Emergency service available. Speaks some English.', priceRange: 2 as const, citywide: true, verified: true, contactWhatsapp: '+524155566778', ratingAvg: 4.6, ratingCount: 31 },
  { id: 's4', providerName: 'Sandra Chen — Tax & Accounting', category: 'ACCOUNTING', languages: ['es', 'en'], description: 'US expat tax returns + Mexican RFC obligations. Dual-country tax specialist. SAT compliance. Monthly bookkeeping for small businesses. Also handles IMSS enrollment.', priceRange: 3 as const, citywide: true, verified: true, contactWhatsapp: '+524157788990', ratingAvg: 4.7, ratingCount: 56 },
  { id: 's5', providerName: 'TotalPlay Installer — Pedro', category: 'TECH/INTERNET', languages: ['es'], description: 'Authorized TotalPlay fiber installer. Same-day installation when available. Also does Izzi and Telmex. Router setup, WiFi mesh systems, Starlink mounting. Knows every neighborhood.', priceRange: 1 as const, citywide: true, verified: false, contactWhatsapp: '+524159900112', ratingAvg: 4.4, ratingCount: 23 },
];

export const samplePets = [
  { id: 'p1', section: 'adopt' as const, name: 'Luna', species: 'Dog', breed: 'Mixed — Lab/Shepherd', age: '~2 years', description: 'Sweet, calm girl rescued from the carretera. Great with kids and other dogs. House-trained, spayed, vaccinated. Needs a forever home with a yard or terrace.', rescueOrg: 'Amigos de los Animales SMA', contact: '+524151234500' },
  { id: 'p2', section: 'adopt' as const, name: 'Pancho', species: 'Cat', breed: 'Orange tabby', age: '~1 year', description: 'The friendliest cat in SMA. Found in Guadalupe, now neutered and vaccinated. Loves laps, follows you around. Indoor/outdoor. Comes with his own blanket.', rescueOrg: 'El Arca Animal Rescue', contact: '+524159876500' },
  { id: 'p3', section: 'lost' as const, name: 'Max — LOST DOG', species: 'Dog', breed: 'Golden Retriever', age: '5 years', description: 'Missing since March 20 from San Antonio neighborhood near Instituto Allende. Wearing blue collar with tags. Very friendly. Please call immediately if seen. REWARD offered.', rescueOrg: '', contact: '+524153456789' },
];

export const samplePosts = [
  { id: 'c1', type: 'sale' as const, title: 'Moving sale — furniture, kitchen items, art', description: 'Leaving SMA April 15. Sofa, dining table (seats 6), kitchen appliances, framed local art, books. Everything must go. Come by Calle Recreo any afternoon this week.', neighborhood: 'Centro', contact: '+524151122334', hoursAgo: 2 },
  { id: 'c2', type: 'rides' as const, title: 'Ride to León BJX airport — Thursday March 27', description: 'Leaving Centro at 6am for a 9:30am flight. Happy to split Bajiogo cost with 1-2 people heading the same direction. Can fit 2 large suitcases.', neighborhood: 'Centro', contact: '+524155566778', hoursAgo: 5 },
  { id: 'c3', type: 'wanted' as const, title: 'Looking for Spanish tutor — intermediate level', description: 'Want to improve my conversational Spanish. Twice a week, 1 hour sessions. Preferably near Centro or online. Budget: 200-300 pesos/hour. Gracias!', neighborhood: 'Centro', contact: '+524157788990', hoursAgo: 8 },
  { id: 'c4', type: 'free' as const, title: 'Free: 20+ clay pots, various sizes', description: 'Redoing the garden. Beautiful Dolores Hidalgo clay pots, some painted, all good condition. Pick up in Aurora neighborhood. First come first served.', neighborhood: 'Aurora', contact: '+524159900112', hoursAgo: 12 },
];

export const sampleForSale = [
  { id: 'fs1', type: 'CASA COLONIAL', price: 485000, sqm: 320, beds: 4, baths: 3, neighborhood: 'Centro', style: 'colonial', features: ['Rooftop', 'Garden', 'Pool'], agent: 'Century 21 SMA' },
  { id: 'fs2', type: 'CONDOMINIO', price: 195000, sqm: 95, beds: 2, baths: 2, neighborhood: 'San Antonio', style: 'modern', features: ['Pool', 'Parking'], agent: 'Remax Colonial' },
  { id: 'fs3', type: 'TERRENO', price: 120000, sqm: 450, beds: 0, baths: 0, neighborhood: 'Atascadero', style: 'modern', features: ['Mountain views'], agent: 'SMA Realty' },
];

export const sampleJobs = [
  { id: 'j1', title: 'English Teacher — Part Time', company: 'Academia Hispano Americana', type: 'Part-time', pay: '$250-350 MXN/hr', langs: 'Native English required', desc: 'Teaching conversational English to adults. Morning and evening classes available. TEFL certification preferred but not required.' },
  { id: 'j2', title: 'Real Estate Agent — Bilingual', company: 'Century 21 SMA', type: 'Full-time', pay: 'Commission-based', langs: 'Fluent EN + ES', desc: 'Licensed or willing to get licensed. Knowledge of SMA neighborhoods essential. Car required. Existing client base a plus.' },
  { id: 'j3', title: 'Volunteer: Dog Walker', company: 'Amigos de los Animales', type: 'Volunteer', pay: 'Volunteer', langs: 'Any', desc: 'Walk rescue dogs 3x/week mornings. Meet at the shelter at 8am. Great way to meet the community and get exercise on cobblestones.' },
];

export const newcomerChecklist = [
  { id: 'n1', task: 'Get a CURP number', detail: 'Required for most official processes. Free at INM office.' },
  { id: 'n2', task: 'Open a Mexican bank account', detail: 'Banorte or HSBC are expat-friendly. Bring passport + proof of address.' },
  { id: 'n3', task: 'Find a notario for residency paperwork', detail: 'Required for Residente Temporal/Permanente.' },
  { id: 'n4', task: 'Register with your embassy', detail: 'US: step.state.gov. Canada: travel.gc.ca.' },
  { id: 'n5', task: 'Get internet installed', detail: 'TotalPlay fiber is best. Izzi and Telmex also available.' },
  { id: 'n6', task: 'Find a Spanish tutor', detail: 'Academia Hispano Americana or private tutors.' },
  { id: 'n7', task: 'Join the Sunday brunch group', detail: 'Meet other newcomers. Check VisitSanMiguel.com.' },
  { id: 'n8', task: 'Get a local SIM card', detail: 'Telcel has best coverage in SMA. Buy at OXXO.' },
];

export const sampleGroups = [
  { name: 'Sunday Brunch Group', freq: 'Weekly · Sundays 11am', loc: 'Various restaurants', lang: 'EN' },
  { name: 'Tuesday Coworking', freq: 'Weekly · Tuesdays 10am-1pm', loc: 'Visitor Center', lang: 'EN/ES' },
  { name: 'Hash House Harriers', freq: 'Weekly · Saturdays 4pm', loc: 'Rotating start points', lang: 'EN' },
  { name: 'Language Exchange', freq: 'Weekly · Thursdays 6pm', loc: 'Café Lavanda', lang: 'EN/ES' },
  { name: 'SMA Photography Walks', freq: 'Monthly · First Saturday', loc: 'Jardín Principal', lang: 'EN/ES' },
];

export const serviceCategories = ['ALL', 'HANDYMAN', 'ELECTRICISTA', 'IMMIGRATION', 'ACCOUNTING', 'TECH/INTERNET', 'PLOMERO', 'LIMPIEZA'];
