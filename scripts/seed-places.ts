/**
 * TIA. — Comprehensive SMA Business Seed Script
 *
 * Pulls real data from Google Places API for every business in Tia's
 * knowledge base, enriches with hand-written Tia notes in EN/ES/JA,
 * then inserts into Supabase.
 *
 * Usage: npx tsx scripts/seed-places.ts
 */

const SUPABASE_URL = 'https://wtnyqnjwvrqmivgwxewt.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_0LGunMYnEbdiFKN1akGOmA_q9Ph3lsU';
const PLACES_FUNCTION = `${SUPABASE_URL}/functions/v1/places`;

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// COMPLETE TIA KNOWLEDGE BASE
// Every place she knows, with rich trilingual editorial notes
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

type PlaceSeed = {
  searchQuery: string;
  name: string;
  category: 'eat' | 'drink' | 'do' | 'stay';
  neighborhood: string;
  tiaNoteEn: string;
  tiaNoteEs: string;
  tiaNoteJa: string;
  tiaApproved: boolean;
  tags: string[];
  priceRange: 1 | 2 | 3 | 4;
  emoji: string;
};

// ──────────────────────────────────────
// RESTAURANTS (eat)
// ──────────────────────────────────────

const restaurants: PlaceSeed[] = [
  {
    searchQuery: 'Aperi restaurant San Miguel de Allende',
    name: 'Aperi',
    category: 'eat',
    neighborhood: 'Centro',
    tiaNoteEn: 'The best special occasion meal in San Miguel, full stop. Chef Matteo Salas runs a farm-to-table tasting menu that changes weekly based on what\'s growing. The space is intimate — maybe 30 seats — and every course is a surprise. Reserve at least a week ahead. This is the one dinner you don\'t skip.',
    tiaNoteEs: 'La mejor comida para ocasión especial en San Miguel, punto. El chef Matteo Salas tiene un menú de degustación de la granja a la mesa que cambia cada semana. El espacio es íntimo — quizás 30 asientos — y cada platillo es una sorpresa. Reserva con al menos una semana de anticipación.',
    tiaNoteJa: 'サンミゲルで最高のスペシャルディナー。シェフのマテオ・サラスが毎週変わるファーム・トゥ・テーブルのテイスティングメニューを提供。30席ほどの親密な空間で、すべてのコースがサプライズ。最低1週間前に予約を。',
    tiaApproved: true,
    tags: ['fine-dining', 'farm-to-table', 'tasting-menu', 'date-night', 'special-occasion'],
    priceRange: 4,
    emoji: '🍽️',
  },
  {
    searchQuery: 'Hecho en Mexico restaurant San Miguel de Allende',
    name: 'Hecho en México',
    category: 'eat',
    neighborhood: 'Centro',
    tiaNoteEn: 'The mole here is unreal — possibly the best in town. This is where locals actually eat, not the tourist traps around the Jardín. The courtyard is gorgeous and the portions are generous. Order the mole negro, the chiles en nogada when in season, and don\'t sleep on the mezcal list. Cash preferred.',
    tiaNoteEs: 'El mole aquí es irreal — posiblemente el mejor de la ciudad. Aquí es donde realmente comen los locales, no en las trampas turísticas del Jardín. El patio es hermoso y las porciones generosas. Pide el mole negro, los chiles en nogada cuando es temporada, y no ignores la carta de mezcal.',
    tiaNoteJa: 'ここのモレは信じられないほど美味しい — おそらく町で最高。観光客向けではなく、地元の人が実際に食べる場所。中庭が美しく、量もたっぷり。モレ・ネグロを注文して。メスカルリストも見逃さないで。',
    tiaApproved: true,
    tags: ['mexican', 'mole', 'local-favorite', 'courtyard', 'traditional'],
    priceRange: 2,
    emoji: '🫔',
  },
  {
    searchQuery: 'Bovine restaurant San Miguel de Allende',
    name: 'Bovine',
    category: 'eat',
    neighborhood: 'Centro',
    tiaNoteEn: 'Best burger in San Miguel — and I say that without irony. Yes, it\'s gringo-friendly, but the quality is legit. The rooftop has a killer Parroquia view, the craft beer selection is solid, and the truffle fries are dangerously good. Great for when you need a break from mole.',
    tiaNoteEs: 'La mejor hamburguesa de San Miguel — y lo digo sin ironía. Sí, es amigable para gringos, pero la calidad es legítima. La terraza tiene una vista increíble de la Parroquia, la selección de cerveza artesanal es buena, y las papas con trufa son peligrosamente buenas.',
    tiaNoteJa: 'サンミゲルで最高のバーガー。屋上からパロキアの素晴らしい景色、クラフトビールのセレクションも充実。トリュフフライが危険なほど美味しい。モレに疲れた時の最高の選択肢。',
    tiaApproved: true,
    tags: ['burgers', 'rooftop', 'views', 'craft-beer', 'casual'],
    priceRange: 3,
    emoji: '🍔',
  },
  {
    searchQuery: 'Rustica restaurant San Miguel de Allende',
    name: 'Rustica',
    category: 'eat',
    neighborhood: 'Centro',
    tiaNoteEn: 'The most beautiful breakfast spot in town. Al fresco dining in a sun-drenched courtyard with climbing bougainvillea everywhere. The eggs are perfectly done, the chilaquiles are elite, and the fresh juice is worth the trip alone. Get there before 10am on weekends or prepare to wait.',
    tiaNoteEs: 'El lugar de desayuno más bonito de la ciudad. Comida al aire libre en un patio lleno de sol con bugambilias por todos lados. Los huevos están perfectos, los chilaquiles son de élite, y el jugo fresco vale la pena por sí solo. Llega antes de las 10am los fines de semana.',
    tiaNoteJa: '町で最も美しい朝食スポット。ブーゲンビリアに囲まれた日当たりの良い中庭でのアルフレスコダイニング。卵は完璧、チラキレスは最高級、フレッシュジュースだけでも来る価値あり。週末は10時前に。',
    tiaApproved: true,
    tags: ['breakfast', 'brunch', 'courtyard', 'al-fresco', 'instagram'],
    priceRange: 3,
    emoji: '🌿',
  },
  {
    searchQuery: 'Cumpanio bakery cafe San Miguel de Allende',
    name: 'Cumpanio',
    category: 'eat',
    neighborhood: 'Centro',
    tiaNoteEn: 'Best coffee and pastries in Centro, always packed for a reason. They roast their own beans and the sourdough bread is incredible — people line up for it. The courtyard seating is charming but limited. Get there early, grab a cortado and an almond croissant, and feel smug about your morning.',
    tiaNoteEs: 'El mejor café y pan en Centro, siempre lleno por algo. Tuestan sus propios granos y el pan de masa madre es increíble — la gente hace fila. El patio es encantador pero limitado. Llega temprano, pide un cortado y un croissant de almendra.',
    tiaNoteJa: 'セントロで最高のコーヒーとペストリー。自家焙煎の豆とサワードウブレッドが素晴らしい。中庭の席は魅力的だけど限りあり。早めに行って、コルタドとアーモンドクロワッサンを。',
    tiaApproved: true,
    tags: ['coffee', 'bakery', 'breakfast', 'sourdough', 'pastries'],
    priceRange: 2,
    emoji: '☕',
  },
  {
    searchQuery: 'La Parada restaurant San Miguel de Allende',
    name: 'La Parada',
    category: 'eat',
    neighborhood: 'Centro',
    tiaNoteEn: 'Peruvian-Mexican fusion that shouldn\'t work but absolutely does. The ceviche is bright and perfect, the causa is addictive, and the pisco sours flow freely. Always a good time — the energy here is high and the crowd is a great mix of locals and visitors who know what\'s up.',
    tiaNoteEs: 'Fusión peruano-mexicana que no debería funcionar pero absolutamente funciona. El ceviche es brillante y perfecto, la causa es adictiva, y los pisco sours fluyen libremente. Siempre buen ambiente — la energía es alta y la mezcla de locales y visitantes es perfecta.',
    tiaNoteJa: 'ペルーとメキシコの融合料理。セビーチェは完璧、カウサは中毒性あり、ピスコサワーが止まらない。いつもエネルギッシュな雰囲気で、地元の人と旅行者のミックスが最高。',
    tiaApproved: true,
    tags: ['peruvian', 'fusion', 'ceviche', 'lively', 'cocktails'],
    priceRange: 3,
    emoji: '🐟',
  },
  {
    searchQuery: 'Mercado Sano organic market restaurant San Miguel de Allende',
    name: 'Mercado Sano',
    category: 'eat',
    neighborhood: 'Centro',
    tiaNoteEn: 'Organic market restaurant that locals genuinely love — not just the health-conscious expat crowd. The bowls are hearty, the juices are actually good (not watered down), and everything is sourced from local farms. Great lunch spot. The market section sells organic produce, local honey, and artisan goods.',
    tiaNoteEs: 'Restaurante de mercado orgánico que los locales genuinamente aman. Los bowls son abundantes, los jugos realmente buenos, y todo viene de granjas locales. Excelente para almorzar. La sección de mercado vende productos orgánicos, miel local y artesanías.',
    tiaNoteJa: '地元の人に本当に愛されているオーガニックマーケットレストラン。ボウルはボリューム満点、ジュースは本当に美味しい。すべて地元農場から。ランチに最適。マーケットセクションでは有機農産物やローカルハニーも。',
    tiaApproved: true,
    tags: ['organic', 'healthy', 'market', 'local-farms', 'lunch'],
    priceRange: 2,
    emoji: '🥗',
  },
  {
    searchQuery: 'Trazo 1810 restaurant San Miguel de Allende',
    name: 'Trazo 1810',
    category: 'eat',
    neighborhood: 'Centro',
    tiaNoteEn: 'A hotel restaurant that\'s actually worth going to on its own. The courtyard setting is stunning — colonial arches, candlelight, the whole scene. The menu is contemporary Mexican done right, and the cocktail program is one of the best in town. Perfect for a date night that feels like an occasion.',
    tiaNoteEs: 'Un restaurante de hotel que vale la pena por sí mismo. El patio es impresionante — arcos coloniales, velas, todo el escenario. El menú es mexicano contemporáneo bien hecho, y el programa de cócteles es de los mejores de la ciudad. Perfecto para una cita romántica.',
    tiaNoteJa: 'ホテルレストランだが、単独で行く価値あり。コロニアルアーチとキャンドルライトの美しい中庭。現代メキシコ料理が上品で、カクテルプログラムは町で最高レベル。デートナイトに最適。',
    tiaApproved: true,
    tags: ['contemporary-mexican', 'cocktails', 'hotel-restaurant', 'date-night', 'courtyard'],
    priceRange: 4,
    emoji: '🕯️',
  },
  {
    searchQuery: 'Nomada restaurant Doce 18 San Miguel de Allende',
    name: 'Nomada',
    category: 'eat',
    neighborhood: 'Centro',
    tiaNoteEn: 'Inside the Doce 18 hotel, Nomada has pop-up energy with staying power. The menu is creative, seasonal, and never boring — think octopus tostada with black garlic, or duck with mole amarillo. The interior is gorgeous art-deco-meets-rustic. Come hungry and order more than you think you need.',
    tiaNoteEs: 'Dentro del hotel Doce 18, Nomada tiene energía de pop-up con permanencia. El menú es creativo, estacional y nunca aburrido — piensa en tostada de pulpo con ajo negro, o pato con mole amarillo. El interior es precioso art déco con rústico.',
    tiaNoteJa: 'Doce 18ホテル内のノマダは、ポップアップのようなエネルギー。メニューは創造的で季節感があり、退屈しない。黒ニンニクのタコストスターダやモレ・アマリージョのダックなど。アールデコとラスティックが融合した美しい内装。',
    tiaApproved: true,
    tags: ['creative', 'seasonal', 'art-deco', 'hotel-restaurant', 'contemporary'],
    priceRange: 3,
    emoji: '🐙',
  },
  {
    searchQuery: 'El Correo restaurant San Miguel de Allende',
    name: 'El Correo',
    category: 'eat',
    neighborhood: 'Centro',
    tiaNoteEn: 'Where locals eat lunch. Not fancy, not trying to be. Traditional Mexican food done honestly — comida corrida (set lunch menu) for under 100 pesos. The mole is homestyle, the tortillas are handmade, and the horchata is ice cold. This is the real San Miguel, not the Instagram version.',
    tiaNoteEs: 'Donde los locales comen. No es fancy, ni pretende serlo. Comida mexicana tradicional honesta — comida corrida por menos de 100 pesos. El mole es casero, las tortillas hechas a mano, y la horchata bien fría. Este es el San Miguel real, no el de Instagram.',
    tiaNoteJa: '地元の人がランチを食べる場所。おしゃれではないが、その必要もない。正直な伝統メキシコ料理 — 100ペソ以下のコミダ・コリダ（日替わりランチ）。手作りトルティーヤとキンキンに冷えたオルチャータ。インスタ映えではなく、本物のサンミゲル。',
    tiaApproved: true,
    tags: ['traditional', 'cheap-eats', 'local', 'comida-corrida', 'lunch'],
    priceRange: 1,
    emoji: '🇲🇽',
  },
  {
    searchQuery: 'Cafe Lavanda San Miguel de Allende',
    name: 'Café Lavanda',
    category: 'eat',
    neighborhood: 'Centro',
    tiaNoteEn: 'Cash only, lavender everything, and absolutely charming. This tiny café does lavender lattes, lavender pastries, lavender lemonade — you get the idea. It\'s on a quiet side street and feels like a secret. The garden seating is magical. Don\'t come in a rush; this place runs on its own clock.',
    tiaNoteEs: 'Solo efectivo, lavanda en todo, y absolutamente encantador. Este pequeño café hace lattes de lavanda, pasteles de lavanda, limonada de lavanda. Está en una calle tranquila y se siente como un secreto. El jardín es mágico. No vengas con prisa.',
    tiaNoteJa: '現金のみ、ラベンダーがテーマの魅力的なカフェ。ラベンダーラテ、ラベンダーペストリー、ラベンダーレモネード。静かな脇道にあり、秘密の場所のよう。ガーデン席は魔法のよう。急いでいる時は来ないで。',
    tiaApproved: true,
    tags: ['cafe', 'lavender', 'charming', 'cash-only', 'garden'],
    priceRange: 2,
    emoji: '💜',
  },
];

// ──────────────────────────────────────
// BARS & MEZCAL (drink)
// ──────────────────────────────────────

const bars: PlaceSeed[] = [
  {
    searchQuery: 'Limon y Sal mezcal bar San Miguel de Allende',
    name: 'Limón y Sal',
    category: 'drink',
    neighborhood: 'Centro',
    tiaNoteEn: 'THE mezcal bar in San Miguel. Small, intimate, and the bartenders actually know their stuff — they\'ll walk you through the difference between espadín and tobalá like a sommelier. Ask for the mezcal flight curated to your taste. The vibe is low-key, no pretension, just great spirits and good conversation.',
    tiaNoteEs: 'EL bar de mezcal en San Miguel. Pequeño, íntimo, y los bartenders realmente saben — te explican la diferencia entre espadín y tobalá como un sommelier. Pide el vuelo de mezcal personalizado. El ambiente es relajado, sin pretensiones, solo buenos destilados y buena conversación.',
    tiaNoteJa: 'サンミゲルのメスカルバー。小さくて親密で、バーテンダーがエスパディンとトバラの違いをソムリエのように教えてくれる。好みに合わせたメスカルフライトを注文して。低キーで気取らない、素晴らしいスピリッツと良い会話の場所。',
    tiaApproved: true,
    tags: ['mezcal', 'cocktails', 'intimate', 'expert-bartenders', 'tasting'],
    priceRange: 3,
    emoji: '🥃',
  },
  {
    searchQuery: 'Bar Habito San Miguel de Allende',
    name: 'Bar Habito',
    category: 'drink',
    neighborhood: 'Insurgentes',
    tiaNoteEn: 'Great cocktails, cool crowd, and just far enough from Centro to feel like a local discovery. The Insurgentes neighborhood location gives it an edge the tourist bars don\'t have. The bartenders are creative — let them make you something off-menu. Thursday and Friday nights are the move.',
    tiaNoteEs: 'Buenos cócteles, gente cool, y lo suficientemente lejos del Centro para sentirse como un descubrimiento local. La ubicación en Insurgentes le da una ventaja que los bares turísticos no tienen. Los bartenders son creativos — déjalos hacerte algo fuera del menú.',
    tiaNoteJa: '素晴らしいカクテルとクールな客層。セントロから少し離れたインスルヘンテス地区にあり、地元の発見のよう。バーテンダーが創造的 — メニュー外のカクテルを作ってもらって。木曜と金曜の夜がベスト。',
    tiaApproved: true,
    tags: ['cocktails', 'cool-crowd', 'off-centro', 'creative-drinks', 'nightlife'],
    priceRange: 3,
    emoji: '🍸',
  },
  {
    searchQuery: 'Quince Letras rooftop bar San Miguel de Allende',
    name: 'Quince Letras',
    category: 'drink',
    neighborhood: 'Centro',
    tiaNoteEn: 'The rooftop sunset spot. Get here by 5pm or you won\'t get a good table — this is not negotiable. The view of the Parroquia turning gold at sunset is one of the best things you\'ll see in Mexico. Cocktails are solid but you\'re really here for the view. Order a mezcal negroni and just be present.',
    tiaNoteEs: 'El lugar del atardecer en la azotea. Llega antes de las 5pm o no tendrás buena mesa — esto no es negociable. La vista de la Parroquia volviéndose dorada al atardecer es de lo mejor que verás en México. Los cócteles son buenos pero vienes por la vista.',
    tiaNoteJa: '屋上のサンセットスポット。17時までに来ないと良い席は取れない — これは交渉の余地なし。パロキアが黄金に輝くサンセットはメキシコで最も美しい景色の一つ。メスカルネグローニを注文して、ただ存在を感じて。',
    tiaApproved: true,
    tags: ['rooftop', 'sunset', 'views', 'parroquia-view', 'cocktails'],
    priceRange: 3,
    emoji: '🌅',
  },
  {
    searchQuery: 'Canteen bar San Miguel de Allende',
    name: 'Canteen',
    category: 'drink',
    neighborhood: 'Centro',
    tiaNoteEn: 'The expat bar where everyone ends up at some point. It\'s lively, it\'s loud, and it\'s a guaranteed good time. Great spot for a big night out — the crowd is fun, the drinks are strong, and they have live music on weekends. Not the most authentic Mexican experience, but sometimes you just want a party.',
    tiaNoteEs: 'El bar de expats donde todos terminan en algún momento. Es animado, ruidoso, y garantiza un buen rato. Perfecto para una gran noche — la gente es divertida, los tragos fuertes, y hay música en vivo los fines de semana. No es la experiencia más mexicana, pero a veces solo quieres fiesta.',
    tiaNoteJa: 'みんなが最終的にたどり着くエクスパットバー。にぎやかで楽しい夜を保証。週末はライブミュージック。最もメキシコ的な体験ではないが、パーティーしたい時はここ。',
    tiaApproved: true,
    tags: ['expat-bar', 'lively', 'live-music', 'nightlife', 'party'],
    priceRange: 2,
    emoji: '🎉',
  },
  {
    searchQuery: 'La Mezcaleria San Miguel de Allende',
    name: 'La Mezcalería',
    category: 'drink',
    neighborhood: 'Centro',
    tiaNoteEn: 'Exactly what it sounds like — a temple to mezcal with experts behind the bar. They carry small-batch producers you won\'t find anywhere else. The space is moody and beautiful. Ask them about the wild agave mezcals — that\'s where it gets really interesting. Serious mezcal education happens here.',
    tiaNoteEs: 'Exactamente lo que suena — un templo al mezcal con expertos detrás de la barra. Tienen productores de lotes pequeños que no encontrarás en otro lugar. El espacio es atmosférico y hermoso. Pregunta por los mezcales de agave silvestre.',
    tiaNoteJa: '名前の通り、メスカルの神殿。バーの後ろにはエキスパート。他では見つからない小ロット生産者のメスカルを扱う。ワイルドアガベのメスカルについて聞いてみて — そこから本当に面白くなる。',
    tiaApproved: true,
    tags: ['mezcal', 'expert', 'small-batch', 'education', 'atmospheric'],
    priceRange: 3,
    emoji: '🌵',
  },
  {
    searchQuery: 'Dos Buhos bar San Miguel de Allende',
    name: 'Dos Búhos',
    category: 'drink',
    neighborhood: 'Guadalupe',
    tiaNoteEn: 'A neighborhood bar in Guadalupe that\'s as local as it gets. Cheap mezcal, no tourists, plastic chairs, maybe a dog wandering through. This is the real Mexico bar experience. The owner knows everyone by name. If you want to understand San Miguel beyond the colonial Centro bubble, start here.',
    tiaNoteEs: 'Un bar de barrio en Guadalupe tan local como se puede. Mezcal barato, sin turistas, sillas de plástico, quizás un perro paseando. Esta es la experiencia real de un bar mexicano. El dueño conoce a todos por nombre. Si quieres entender San Miguel más allá del Centro colonial, empieza aquí.',
    tiaNoteJa: 'グアダルーペ地区の超ローカルなバー。安いメスカル、観光客ゼロ、プラスチックの椅子、犬が歩き回る。これが本当のメキシコのバー体験。オーナーは全員の名前を知っている。セントロの外のサンミゲルを知りたいなら、ここから。',
    tiaApproved: true,
    tags: ['local', 'cheap', 'authentic', 'neighborhood-bar', 'no-tourists'],
    priceRange: 1,
    emoji: '🦉',
  },
  {
    searchQuery: 'Parker and Vino wine bar San Miguel de Allende',
    name: 'Parker & Vino',
    category: 'drink',
    neighborhood: 'Centro',
    tiaNoteEn: 'The wine bar for when you need a quieter, more refined evening. Great selection of Mexican and international wines, knowledgeable staff, and a cozy atmosphere perfect for dates. The cheese board is solid. No mezcal-fueled chaos here — just good wine and good conversation.',
    tiaNoteEs: 'El bar de vinos para cuando necesitas una noche más tranquila y refinada. Gran selección de vinos mexicanos e internacionales, personal conocedor, y una atmósfera acogedora perfecta para citas. La tabla de quesos es buena.',
    tiaNoteJa: '落ち着いた洗練された夜のためのワインバー。メキシコと国際ワインの素晴らしいセレクション。デートに最適な居心地の良い雰囲気。チーズボードもおすすめ。',
    tiaApproved: true,
    tags: ['wine-bar', 'date-night', 'quiet', 'refined', 'cheese'],
    priceRange: 3,
    emoji: '🍷',
  },
];

// ──────────────────────────────────────
// HOTELS (stay)
// ──────────────────────────────────────

const hotels: PlaceSeed[] = [
  {
    searchQuery: 'Rosewood San Miguel de Allende hotel',
    name: 'Rosewood San Miguel',
    category: 'stay',
    neighborhood: 'Centro',
    tiaNoteEn: 'THE hotel in San Miguel. The rooftop bar Luna has the single best Parroquia view in town — even if you\'re not staying here, come for sunset drinks. The rooms are impeccable, the service is Rosewood-level perfect, and the spa is world-class. Special occasion splurge that\'s worth every peso.',
    tiaNoteEs: 'EL hotel de San Miguel. El bar en la azotea Luna tiene la mejor vista de la Parroquia — aunque no te hospedes, ven al atardecer. Las habitaciones son impecables, el servicio es perfecto nivel Rosewood, y el spa es de clase mundial.',
    tiaNoteJa: 'サンミゲルのホテル。屋上バーLunaからのパロキアの眺めは町で最高。宿泊しなくても、サンセットドリンクに来る価値あり。部屋は完璧、サービスはローズウッドレベル、スパは世界クラス。',
    tiaApproved: true,
    tags: ['luxury', 'rooftop-bar', 'spa', 'parroquia-view', 'world-class'],
    priceRange: 4,
    emoji: '🏨',
  },
  {
    searchQuery: 'Casa de Sierra Nevada Belmond San Miguel de Allende',
    name: 'Casa de Sierra Nevada',
    category: 'stay',
    neighborhood: 'Centro',
    tiaNoteEn: 'Belmond does colonial Mexico beautifully. Multiple historic houses connected across several blocks — you walk through Centro streets to get from your room to the restaurant, which is kind of magical. The Andanza restaurant is excellent. Classic SMA romance. The cooking school is a hidden gem.',
    tiaNoteEs: 'Belmond hace el México colonial hermosamente. Múltiples casas históricas conectadas por varias cuadras — caminas por las calles del Centro para ir de tu habitación al restaurante, lo cual es mágico. El restaurante Andanza es excelente. Romance clásico de SMA.',
    tiaNoteJa: 'ベルモンドがコロニアル・メキシコを美しく表現。複数の歴史的な家がブロックにまたがって繋がり、部屋からレストランまでセントロの街を歩く魔法のような体験。アンダンサレストランは絶品。料理学校も隠れた宝石。',
    tiaApproved: true,
    tags: ['luxury', 'historic', 'colonial', 'romantic', 'cooking-school'],
    priceRange: 4,
    emoji: '🏰',
  },
  {
    searchQuery: 'La Valise hotel San Miguel de Allende',
    name: 'La Valise',
    category: 'stay',
    neighborhood: 'Centro',
    tiaNoteEn: 'The best design hotel in San Miguel. Only 6 rooms, each one completely unique and stunning. The attention to detail is obsessive — custom furniture, local art, perfect lighting. It feels like staying in a design magazine. Intimate and personal in a way big hotels can never be. Book months ahead.',
    tiaNoteEs: 'El mejor hotel de diseño en San Miguel. Solo 6 habitaciones, cada una completamente única e impresionante. La atención al detalle es obsesiva — muebles personalizados, arte local, iluminación perfecta. Se siente como hospedarte en una revista de diseño. Reserva con meses de anticipación.',
    tiaNoteJa: 'サンミゲル最高のデザインホテル。わずか6室、それぞれ完全にユニークで素晴らしい。カスタム家具、ローカルアート、完璧なライティング。デザイン雑誌に泊まるような体験。数ヶ月前に予約を。',
    tiaApproved: true,
    tags: ['design-hotel', 'boutique', 'intimate', 'art', 'unique-rooms'],
    priceRange: 4,
    emoji: '✨',
  },
  {
    searchQuery: 'Doce 18 Concept House hotel San Miguel de Allende',
    name: 'Doce 18',
    category: 'stay',
    neighborhood: 'Centro',
    tiaNoteEn: 'Art deco meets rustic Mexican and it works perfectly. The location is unbeatable — right on the Jardín. The concept house idea means every corner is curated with local art and design. Nomada restaurant downstairs is excellent. Cool, creative, and the kind of hotel that gives you stories to tell.',
    tiaNoteEs: 'Art déco se encuentra con rústico mexicano y funciona perfectamente. La ubicación es inmejorable — justo en el Jardín. El concepto de casa significa que cada rincón está curado con arte y diseño local. El restaurante Nomada abajo es excelente.',
    tiaNoteJa: 'アールデコとラスティックなメキシコが完璧に融合。ハルディンに面した最高のロケーション。コンセプトハウスとして、あらゆるコーナーがローカルアートとデザインでキュレーション。下のレストランNomaが素晴らしい。',
    tiaApproved: true,
    tags: ['art-deco', 'design', 'jardin-location', 'concept-house', 'creative'],
    priceRange: 4,
    emoji: '🎭',
  },
  {
    searchQuery: 'Hacienda El Santuario hotel San Miguel de Allende',
    name: 'Hacienda El Santuario',
    category: 'stay',
    neighborhood: 'Outside Centro',
    tiaNoteEn: 'A peaceful hacienda escape outside the Centro bustle. The spa is the star — massages in candlelit stone rooms, temazcal ceremonies, the works. Beautiful grounds with gardens and a chapel. Perfect if you want the SMA experience without the cobblestone crowds. They run a shuttle to Centro.',
    tiaNoteEs: 'Un escape tranquilo de hacienda fuera del bullicio del Centro. El spa es la estrella — masajes en cuartos de piedra con velas, ceremonias de temazcal. Hermosos jardines y una capilla. Perfecto si quieres la experiencia SMA sin las multitudes. Tienen shuttle al Centro.',
    tiaNoteJa: 'セントロの喧騒から離れた平和なアシエンダ。スパが主役 — キャンドルライトの石の部屋でのマッサージ、テマスカルセレモニー。美しい庭園とチャペル。セントロへのシャトルあり。',
    tiaApproved: true,
    tags: ['hacienda', 'spa', 'peaceful', 'temazcal', 'gardens'],
    priceRange: 4,
    emoji: '🧖',
  },
  {
    searchQuery: 'Live Aqua Urban Resort San Miguel de Allende',
    name: 'Live Aqua',
    category: 'stay',
    neighborhood: 'Centro',
    tiaNoteEn: 'The modern, family-friendly option. Big pool, contemporary design, and all the amenities you\'d expect from a resort. It\'s not as charming as the boutique hotels, but if you\'re traveling with kids or want reliable comfort, this delivers. The rooftop pool area is great.',
    tiaNoteEs: 'La opción moderna y familiar. Gran piscina, diseño contemporáneo, y todas las amenidades que esperarías de un resort. No es tan encantador como los hoteles boutique, pero si viajas con niños o quieres comodidad confiable, cumple. La piscina en la azotea es genial.',
    tiaNoteJa: '家族向けのモダンな選択肢。大きなプール、コンテンポラリーデザイン、リゾートに期待する全てのアメニティ。ブティックホテルほど魅力的ではないが、子供連れや快適さを求めるなら最適。屋上プールエリアが素晴らしい。',
    tiaApproved: true,
    tags: ['modern', 'family-friendly', 'pool', 'resort', 'rooftop-pool'],
    priceRange: 3,
    emoji: '🏊',
  },
  {
    searchQuery: 'Casa Schuck boutique hotel San Miguel de Allende',
    name: 'Casa Schuck',
    category: 'stay',
    neighborhood: 'Centro',
    tiaNoteEn: 'A beautiful boutique hotel with the most incredible garden courtyard in town. Personal service that makes you feel like a house guest, not a hotel guest. The rooms are individually decorated with Mexican art. Breakfast in the garden is one of the loveliest mornings you\'ll have in SMA.',
    tiaNoteEs: 'Un hermoso hotel boutique con el jardín más increíble de la ciudad. Servicio personal que te hace sentir como invitado de casa, no de hotel. Las habitaciones están decoradas individualmente con arte mexicano. El desayuno en el jardín es de las mañanas más lindas en SMA.',
    tiaNoteJa: '町で最も素晴らしいガーデンコートヤードを持つ美しいブティックホテル。ホテルの客ではなく、家のゲストのようなパーソナルサービス。庭での朝食はSMAで最も素敵な朝の一つ。',
    tiaApproved: true,
    tags: ['boutique', 'garden', 'personal-service', 'art', 'breakfast'],
    priceRange: 3,
    emoji: '🌺',
  },
  {
    searchQuery: 'Matilda Hotel San Miguel de Allende',
    name: 'Matilda Hotel',
    category: 'stay',
    neighborhood: 'Centro',
    tiaNoteEn: 'Chic and design-forward with a rooftop pool that\'s hard to leave. The contemporary art collection throughout the hotel is museum-quality. The restaurant Moxi is one of the best in town. If you want modern luxury without the colonial aesthetic, Matilda is your answer.',
    tiaNoteEs: 'Chic y vanguardista en diseño con una piscina en la azotea de la que es difícil irse. La colección de arte contemporáneo es de calidad de museo. El restaurante Moxi es de los mejores de la ciudad. Si quieres lujo moderno sin la estética colonial, Matilda es tu respuesta.',
    tiaNoteJa: 'シックでデザイン重視の、離れがたい屋上プール付きホテル。ホテル全体の現代アートコレクションは美術館レベル。レストランMoxiは町でトップクラス。コロニアル様式ではなくモダンラグジュアリーを求めるなら。',
    tiaApproved: true,
    tags: ['design', 'rooftop-pool', 'contemporary-art', 'chic', 'modern-luxury'],
    priceRange: 4,
    emoji: '🎨',
  },
  {
    searchQuery: 'Hotel Nena San Miguel de Allende',
    name: 'Hotel Nena',
    category: 'stay',
    neighborhood: 'Centro',
    tiaNoteEn: 'Newer hotel that nails the value-meets-style sweet spot. Rooms are stylish without being pretentious, the location is central, and the price won\'t make you wince. The terrace bar is a nice surprise. Best option if you want to stay somewhere cool without the four-star price tag.',
    tiaNoteEs: 'Hotel más nuevo que clava el punto dulce de valor y estilo. Las habitaciones son estilosas sin ser pretenciosas, la ubicación es central, y el precio no te hará hacer muecas. El bar terraza es una grata sorpresa. Mejor opción si quieres algo cool sin precio de cuatro estrellas.',
    tiaNoteJa: '新しいホテルで、コスパとスタイルの完璧なバランス。部屋はスタイリッシュだが気取らない。テラスバーは嬉しいサプライズ。4つ星の価格なしでクールな場所に泊まりたいなら最適。',
    tiaApproved: true,
    tags: ['value', 'stylish', 'newer', 'central', 'terrace-bar'],
    priceRange: 2,
    emoji: '🌟',
  },
];

// ──────────────────────────────────────
// THINGS TO DO (do)
// ──────────────────────────────────────

const thingsToDo: PlaceSeed[] = [
  {
    searchQuery: 'Parroquia de San Miguel Arcangel church',
    name: 'Parroquia de San Miguel Arcángel',
    category: 'do',
    neighborhood: 'Centro',
    tiaNoteEn: 'The icon of San Miguel — that pink neo-Gothic spire you see in every photo. Go at sunset, this is non-negotiable. Watch the stone turn from pink to gold to deep amber as the light changes. Sit on a bench in the Jardín with an ice cream and just witness it. Free. Priceless.',
    tiaNoteEs: 'El ícono de San Miguel — esa aguja neogótica rosa que ves en cada foto. Ve al atardecer, esto no es negociable. Mira cómo la piedra cambia de rosa a dorado a ámbar profundo. Siéntate en una banca del Jardín con un helado y simplemente obsérvalo. Gratis. Invaluable.',
    tiaNoteJa: 'サンミゲルのアイコン — 写真で必ず見るピンクのネオゴシック尖塔。サンセットに行くこと、これは絶対。石がピンクから金色、そして深い琥珀色に変わるのを見て。ハルディンのベンチに座ってアイスクリームを食べながら。無料。プライスレス。',
    tiaApproved: true,
    tags: ['landmark', 'sunset', 'free', 'must-see', 'photography'],
    priceRange: 1,
    emoji: '⛪',
  },
  {
    searchQuery: 'Fabrica La Aurora art galleries San Miguel de Allende',
    name: 'Fábrica La Aurora',
    category: 'do',
    neighborhood: 'Aurora',
    tiaNoteEn: 'A former textile factory turned into 100+ galleries and studios. This is the cultural heart of SMA\'s art scene. Go on the first Friday of the month for gallery openings with free wine and a chance to meet the artists. The range is huge — from tourist watercolors to genuinely great contemporary work. Plan 2-3 hours minimum.',
    tiaNoteEs: 'Una antigua fábrica textil convertida en más de 100 galerías y estudios. El corazón cultural de la escena artística de SMA. Ve el primer viernes del mes para inauguraciones con vino gratis y oportunidad de conocer artistas. Planea mínimo 2-3 horas.',
    tiaNoteJa: 'かつての織物工場が100以上のギャラリーとスタジオに。SMAのアートシーンの文化的中心地。毎月第一金曜日のオープニングでは無料ワインとアーティストとの交流。最低2-3時間の予定を。',
    tiaApproved: true,
    tags: ['art', 'galleries', 'first-friday', 'culture', 'studios'],
    priceRange: 1,
    emoji: '🎨',
  },
  {
    searchQuery: 'Jardin Principal main square San Miguel de Allende',
    name: 'Jardín Principal',
    category: 'do',
    neighborhood: 'Centro',
    tiaNoteEn: 'The heart of everything in San Miguel. Every path in this city leads back to the Jardín eventually. Sit on a bench under the laurel trees, buy an elote from the corn lady, watch the balloon sellers and mariachis. It\'s the living room of the city. Come in the morning, come at sunset, come at night. Free forever.',
    tiaNoteEs: 'El corazón de todo en San Miguel. Cada camino en esta ciudad lleva de vuelta al Jardín. Siéntate en una banca bajo los laureles, compra un elote, mira a los vendedores de globos y mariachis. Es la sala de la ciudad. Ven en la mañana, al atardecer, en la noche. Gratis siempre.',
    tiaNoteJa: 'サンミゲルのすべての中心。月桂樹の下のベンチに座り、エロテ（焼きとうもろこし）を買い、風船売りとマリアッチを眺めて。この街のリビングルーム。朝も、夕暮れも、夜も。永遠に無料。',
    tiaApproved: true,
    tags: ['landmark', 'free', 'plaza', 'people-watching', 'heart-of-city'],
    priceRange: 1,
    emoji: '🌳',
  },
  {
    searchQuery: 'La Gruta hot springs spa San Miguel de Allende',
    name: 'La Gruta Hot Springs',
    category: 'do',
    neighborhood: 'Outside town',
    tiaNoteEn: 'Underground cave pool fed by natural hot springs — it\'s as magical as it sounds. About 45 minutes from Centro. Go on a weekday to avoid the crowds that descend on weekends. The cave pool is the whole point — warm, steamy, lit by natural light filtering through the rock. Skip the outdoor pools, head straight to the grotto.',
    tiaNoteEs: 'Piscina subterránea en cueva alimentada por aguas termales naturales — tan mágico como suena. A 45 minutos del Centro. Ve entre semana para evitar las multitudes del fin de semana. La cueva es lo importante — cálida, vaporosa, iluminada por luz natural. Sáltate las piscinas exteriores, ve directo a la gruta.',
    tiaNoteJa: '天然温泉が流れ込む地下洞窟プール — 聞くだけで魔法のよう。セントロから約45分。平日に行って週末の混雑を避けて。洞窟プールがメイン — 温かく、蒸気に包まれ、岩から差し込む自然光に照らされる。屋外プールはスキップして、グロットへ直行。',
    tiaApproved: true,
    tags: ['hot-springs', 'nature', 'cave-pool', 'relaxation', 'day-trip'],
    priceRange: 2,
    emoji: '♨️',
  },
  {
    searchQuery: 'Coyote Canyon Adventures horseback San Miguel de Allende',
    name: 'Coyote Canyon Adventures',
    category: 'do',
    neighborhood: 'Outside town',
    tiaNoteEn: 'Horseback riding through the desert canyon landscape outside San Miguel, finishing with a ride back into Centro at sunset. That final stretch — riding a horse through cobblestone streets as the sun drops behind the Parroquia — is genuinely cinematic. Book the sunset ride specifically. Best 3 hours you\'ll spend here.',
    tiaNoteEs: 'Cabalgata por el paisaje de cañón desértico fuera de San Miguel, terminando con una cabalgata de regreso al Centro al atardecer. Ese último tramo — cabalgando por calles empedradas mientras el sol cae detrás de la Parroquia — es genuinamente cinematográfico. Reserva el paseo del atardecer.',
    tiaNoteJa: 'サンミゲル郊外の砂漠キャニオンを馬で駆け抜け、サンセットにセントロに戻る乗馬体験。最後の区間 — パロキアの後ろに日が沈む中、石畳の街を馬で行く — は本当に映画のよう。サンセットライドを指定して予約を。',
    tiaApproved: true,
    tags: ['horseback', 'sunset', 'adventure', 'desert', 'cinematic'],
    priceRange: 3,
    emoji: '🐎',
  },
  {
    searchQuery: 'Instituto Allende art school San Miguel de Allende',
    name: 'Instituto Allende',
    category: 'do',
    neighborhood: 'San Antonio',
    tiaNoteEn: 'Historic art school in a gorgeous colonial building with beautiful gardens. Open to visitors — just walk in. The murals inside are worth seeing, and you can often watch students painting in the courtyard. The campus itself feels like a peaceful escape from Centro\'s energy. Free to visit.',
    tiaNoteEs: 'Escuela de arte histórica en un hermoso edificio colonial con jardines preciosos. Abierto a visitantes — solo entra. Los murales adentro valen la pena, y a menudo puedes ver a estudiantes pintando en el patio. El campus se siente como un escape pacífico del Centro. Visita gratuita.',
    tiaNoteJa: '美しいコロニアル建築と庭園を持つ歴史的なアートスクール。訪問者も入場可 — そのまま入って。内部の壁画は必見で、中庭で学生が絵を描いているのも見られる。セントロのエネルギーからの平和な逃避場所。入場無料。',
    tiaApproved: true,
    tags: ['art-school', 'historic', 'gardens', 'murals', 'free'],
    priceRange: 1,
    emoji: '🏫',
  },
  {
    searchQuery: 'Vinedos San Francisco winery San Miguel de Allende',
    name: 'Viñedos San Francisco',
    category: 'do',
    neighborhood: 'Outside town',
    tiaNoteEn: 'A vineyard 20 minutes outside town where you can have lunch in the actual fields. Mexican wine is having a moment, and this place shows why. The tasting is fun, the grounds are beautiful, and eating lunch surrounded by grapevines with the Guanajuato mountains in the background is unforgettable.',
    tiaNoteEs: 'Un viñedo a 20 minutos de la ciudad donde puedes comer en los campos. El vino mexicano está teniendo su momento, y este lugar muestra por qué. La cata es divertida, los terrenos son hermosos, y comer rodeado de viñedos con las montañas de Guanajuato de fondo es inolvidable.',
    tiaNoteJa: '町から20分のブドウ園。実際の畑でランチができる。メキシコワインの今を体験。テイスティングは楽しく、敷地は美しく、ブドウの木に囲まれてグアナフアトの山々を背景にランチするのは忘れられない体験。',
    tiaApproved: true,
    tags: ['vineyard', 'wine-tasting', 'lunch', 'day-trip', 'scenic'],
    priceRange: 3,
    emoji: '🍇',
  },
  {
    searchQuery: 'Mercado de Artesanias handicrafts market San Miguel de Allende',
    name: 'Mercado de Artesanías',
    category: 'do',
    neighborhood: 'Centro',
    tiaNoteEn: 'The handicrafts market for textiles, ceramics, tin art, and Oaxacan wood carvings. Prices are negotiable — start at 60% of the asking price and meet in the middle. The quality varies wildly, so look carefully. Best buys: hand-embroidered textiles, Talavera pottery, and tin mirrors. Avoid the mass-produced stuff.',
    tiaNoteEs: 'El mercado de artesanías para textiles, cerámica, hojalata y alebrijes oaxaqueños. Los precios son negociables — empieza al 60% del precio y encuentra el punto medio. La calidad varía mucho, así que mira con cuidado. Mejores compras: textiles bordados a mano, cerámica Talavera y espejos de hojalata.',
    tiaNoteJa: 'テキスタイル、陶器、ブリキアート、オアハカの木彫りの工芸品市場。価格は交渉可能 — 言い値の60%から始めて、中間で落ち着いて。品質はピンキリなので注意深く。おすすめ：手刺繍テキスタイル、タラベラ陶器、ブリキの鏡。',
    tiaApproved: true,
    tags: ['shopping', 'handicrafts', 'textiles', 'ceramics', 'souvenirs'],
    priceRange: 2,
    emoji: '🧵',
  },
  {
    searchQuery: 'Mineral de Pozos ghost town Guanajuato',
    name: 'Mineral de Pozos',
    category: 'do',
    neighborhood: 'Day trip',
    tiaNoteEn: 'A half-abandoned mining town 45 minutes from SMA that feels frozen in time. Pre-Hispanic ruins, crumbling haciendas, almost no tourists. Walk through the old mine shafts, explore the ruins, eat at one of the three restaurants in the whole town. This is Mexico that most visitors never see. Pure magic. Go on a weekday.',
    tiaNoteEs: 'Un pueblo minero semi-abandonado a 45 minutos de SMA congelado en el tiempo. Ruinas prehispánicas, haciendas en ruinas, casi sin turistas. Camina por los viejos pozos mineros, explora las ruinas, come en uno de los tres restaurantes del pueblo. México que la mayoría de visitantes nunca ve.',
    tiaNoteJa: 'SMAから45分の半分放棄された鉱山町。時が止まったよう。先スペイン期の遺跡、崩れかけのアシエンダ、観光客はほぼゼロ。古い鉱山を歩き、遺跡を探検し、町に3軒しかないレストランで食事。ほとんどの旅行者が見ないメキシコ。純粋な魔法。',
    tiaApproved: true,
    tags: ['ghost-town', 'ruins', 'day-trip', 'off-beaten-path', 'photography'],
    priceRange: 1,
    emoji: '🏚️',
  },
];

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// GOOGLE PLACES ENRICHMENT
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

type GooglePlaceResult = {
  googlePlaceId: string;
  name: string;
  address: string;
  lat: number;
  lng: number;
  rating: number;
  priceLevel: number;
  types: string[];
  photoReference?: string;
};

const searchPlace = async (query: string): Promise<GooglePlaceResult | null> => {
  try {
    const res = await fetch(PLACES_FUNCTION, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
      },
      body: JSON.stringify({ action: 'search', query }),
    });
    const data = await res.json();
    return data.places?.[0] ?? null;
  } catch (err) {
    console.error(`  ⚠ Search failed for "${query}":`, err);
    return null;
  }
};

const getPlaceDetail = async (placeId: string): Promise<Record<string, unknown> | null> => {
  try {
    const res = await fetch(PLACES_FUNCTION, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
      },
      body: JSON.stringify({ action: 'detail', placeId }),
    });
    const data = await res.json();
    return data.place ?? null;
  } catch (err) {
    console.error(`  ⚠ Detail failed for "${placeId}":`, err);
    return null;
  }
};

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// SUPABASE INSERT
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

const insertPlace = async (place: Record<string, unknown>): Promise<boolean> => {
  try {
    const res = await fetch(`${SUPABASE_URL}/rest/v1/places`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
        apikey: SUPABASE_ANON_KEY,
        Prefer: 'return=minimal',
      },
      body: JSON.stringify(place),
    });
    if (!res.ok) {
      const errText = await res.text();
      console.error(`  ✗ Insert failed:`, errText);
      return false;
    }
    return true;
  } catch (err) {
    console.error(`  ✗ Insert error:`, err);
    return false;
  }
};

const insertEvent = async (event: Record<string, unknown>): Promise<boolean> => {
  try {
    const res = await fetch(`${SUPABASE_URL}/rest/v1/events`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
        apikey: SUPABASE_ANON_KEY,
        Prefer: 'return=minimal',
      },
      body: JSON.stringify(event),
    });
    if (!res.ok) {
      const errText = await res.text();
      console.error(`  ✗ Event insert failed:`, errText);
      return false;
    }
    return true;
  } catch (err) {
    console.error(`  ✗ Event insert error:`, err);
    return false;
  }
};

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// EVENTS SEED DATA
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

const events = [
  // WEEKLY RECURRING
  { name_en: 'Sunday Organic Market at Parque Juárez', name_es: 'Mercado Orgánico Dominical en Parque Juárez', name_ja: 'パルケ・フアレス日曜オーガニックマーケット', description_en: 'Best morning in SMA. Local vendors selling organic produce, artisan goods, fresh juices, and incredible breakfast options. Live music, dogs everywhere, families — the perfect Sunday.', description_es: 'La mejor mañana en SMA. Vendedores locales con productos orgánicos, artesanías, jugos frescos y opciones increíbles de desayuno. Música en vivo, perros, familias — el domingo perfecto.', description_ja: 'SMAで最高の朝。地元の有機農産物、職人の品、フレッシュジュース、素晴らしい朝食。ライブミュージック、犬、家族連れ — 完璧な日曜日。', date: '2026-03-29', time: '08:00', end_time: '14:00', location_name: 'Parque Juárez', address: 'Calle Aldama, Centro', category: 'markets', is_free: true, recurring: true },
  { name_en: 'Thursday Tianguis at Mercado de Abastos', name_es: 'Tianguis del Jueves en Mercado de Abastos', name_ja: '木曜ティアンギス（メルカド・デ・アバストス）', description_en: 'The real local market — massive, chaotic, and authentic. Cheap produce, street food, handmade goods, and zero tourists. This is where San Miguel actually shops. Go hungry, bring cash, wear comfortable shoes.', description_es: 'El verdadero mercado local — masivo, caótico y auténtico. Productos baratos, comida callejera, artesanías, y cero turistas. Aquí es donde San Miguel realmente compra. Ve con hambre, lleva efectivo.', description_ja: '本物のローカルマーケット — 巨大でカオスで本格的。安い農産物、ストリートフード、手作り品、観光客ゼロ。サンミゲルが実際に買い物する場所。', date: '2026-03-27', time: '07:00', end_time: '15:00', location_name: 'Mercado de Abastos', address: 'Calle Lucas Balderas', category: 'markets', is_free: true, recurring: true },
  { name_en: 'First Friday Gallery Openings — Fábrica La Aurora', name_es: 'Inauguraciones del Primer Viernes — Fábrica La Aurora', name_ja: '第一金曜ギャラリーオープニング — ファブリカ・ラ・アウロラ', description_en: '100+ galleries open their doors with new exhibitions, free wine, and the chance to meet artists. The best free cultural event in town. Start at 5pm, work your way through, and end with dinner in the Aurora neighborhood.', description_es: 'Más de 100 galerías abren sus puertas con nuevas exposiciones, vino gratis, y la oportunidad de conocer artistas. El mejor evento cultural gratuito de la ciudad. Empieza a las 5pm.', description_ja: '100以上のギャラリーが新しい展覧会をオープン。無料ワインとアーティストとの交流。町で最高の無料文化イベント。17時から始めて、ディナーで締めくくり。', date: '2026-04-03', time: '17:00', end_time: '21:00', location_name: 'Fábrica La Aurora', address: 'Calzada de la Aurora', category: 'art', is_free: true, recurring: true },
  // SEMANA SANTA 2026
  { name_en: 'Semana Santa — Palm Sunday Procession', name_es: 'Semana Santa — Procesión del Domingo de Ramos', name_ja: 'セマナ・サンタ — 聖枝祭の行列', description_en: 'The beginning of Holy Week. Processions through Centro carrying palm fronds and crosses. The entire city transforms. Book accommodation 6 months ahead — this is the biggest event of the year.', description_es: 'El inicio de la Semana Santa. Procesiones por el Centro con palmas y cruces. La ciudad entera se transforma. Reserva hospedaje con 6 meses de anticipación — es el evento más grande del año.', description_ja: '聖週間の始まり。ヤシの葉と十字架を持ったセントロの行列。街全体が変容する。宿泊は6ヶ月前に予約を — 年最大のイベント。', date: '2026-03-29', time: '10:00', end_time: '14:00', location_name: 'Parroquia de San Miguel Arcángel', address: 'Centro', category: 'culture', is_free: true, recurring: false },
  { name_en: 'Semana Santa — Viernes Santo Silent Procession', name_es: 'Semana Santa — Procesión Silenciosa del Viernes Santo', name_ja: 'セマナ・サンタ — 聖金曜日の沈黙の行列', description_en: 'The most moving thing you will ever witness in San Miguel. A massive silent candlelit procession through cobblestone streets on Good Friday night. Thousands walk in silence. Unforgettable. Non-negotiable.', description_es: 'Lo más conmovedor que verás en San Miguel. Una procesión masiva silenciosa con velas por las calles empedradas el Viernes Santo por la noche. Miles caminan en silencio. Inolvidable. No negociable.', description_ja: 'サンミゲルで最も感動的な体験。聖金曜日の夜、石畳の街を何千人もがキャンドルを持って静かに行進する。忘れられない。絶対に見るべき。', date: '2026-04-03', time: '20:00', end_time: '23:00', location_name: 'Centro Histórico', address: 'Starting at Parroquia', category: 'culture', is_free: true, recurring: false },
  // UPCOMING FESTIVALS
  { name_en: 'Desfile de los Locos', name_es: 'Desfile de los Locos', name_ja: 'デスフィレ・デ・ロス・ロコス（狂人のパレード）', description_en: 'THE most fun event in San Miguel. A massive parade of people in wild costumes throwing candy at the crowd, floats, music, total joyous chaos. Third Sunday of June. Get to Calle Canal by 10am for a good spot. Locals go absolutely wild. Do not miss this.', description_es: 'EL evento más divertido de San Miguel. Un desfile masivo de gente con disfraces locos lanzando dulces, carros alegóricos, música, caos total. Tercer domingo de junio. Llega a Calle Canal a las 10am. Los locales se vuelven locos. No te lo pierdas.', description_ja: 'サンミゲルで最も楽しいイベント。ワイルドなコスチュームの人々がキャンディを投げる大パレード。6月第3日曜日。カジェ・カナルに10時までに到着して良い場所を確保。絶対に見逃さないで。', date: '2026-06-21', time: '10:00', end_time: '15:00', location_name: 'Calle Canal to Centro', address: 'Calle Canal', category: 'festivals', is_free: true, recurring: false },
  { name_en: 'Día de Muertos — Catrina Parade & Cemetery Vigil', name_es: 'Día de Muertos — Desfile de Catrinas y Vigilia', name_ja: '死者の日 — カトリーナパレードと墓地の夜通し', description_en: 'SMA does Día de Muertos beautifully. Elaborate ofrendas throughout the city, a stunning Desfile de Catrinas parade, and an incredibly moving cemetery vigil on Nov 1 with candles, marigolds, and music. Book 3 months ahead.', description_es: 'SMA celebra Día de Muertos hermosamente. Ofrendas elaboradas, un impresionante Desfile de Catrinas, y una vigilia conmovedora en el cementerio el 1 de noviembre con velas, cempasúchil y música. Reserva con 3 meses de anticipación.', description_ja: 'SMAの死者の日は美しい。街中の精巧なオフレンダ、カトリーナパレード、11月1日のキャンドルとマリーゴールドに包まれた感動的な墓地での夜通し。3ヶ月前に予約を。', date: '2026-11-01', time: '16:00', end_time: '23:59', location_name: 'Centro & Panteón Municipal', address: 'Centro', category: 'festivals', is_free: true, recurring: false },
  // LIVE MUSIC & CULTURE
  { name_en: 'Live Jazz at Jardín Principal', name_es: 'Jazz en Vivo en el Jardín Principal', name_ja: 'ハルディン・プリンシパルでライブジャズ', description_en: 'Free live jazz in the main square. Bring a blanket, grab an ice cream from a cart, and enjoy. This is the kind of evening that makes you understand why people move to San Miguel.', description_es: 'Jazz en vivo gratis en la plaza principal. Trae una cobija, compra un helado del carrito, y disfruta. Este tipo de noche te hace entender por qué la gente se muda a San Miguel.', description_ja: 'メイン広場での無料ライブジャズ。ブランケットを持って、屋台のアイスクリームを買って楽しんで。サンミゲルに人々が移住する理由が分かる夜。', date: '2026-03-28', time: '19:00', end_time: '21:00', location_name: 'Jardín Principal', address: 'Centro', category: 'music', is_free: true, recurring: true },
  { name_en: 'Mezcal Tasting — Small Batch Oaxacan Producers', name_es: 'Cata de Mezcal — Productores Oaxaqueños de Lotes Pequeños', name_ja: 'メスカルテイスティング — オアハカ小規模生産者', description_en: 'Guided tasting of 5 small-batch mezcals from Oaxaca with expert commentary on production and terroir. Learn the difference between espadín, tobalá, and wild agave. Intimate setting, limited to 12 people.', description_es: 'Cata guiada de 5 mezcales artesanales de Oaxaca con comentarios expertos sobre producción y terroir. Aprende la diferencia entre espadín, tobalá y agave silvestre. Ambiente íntimo, limitado a 12 personas.', description_ja: 'オアハカの5種類の小ロットメスカルのガイド付きテイスティング。エスパディン、トバラ、ワイルドアガベの違いを学ぶ。12人限定の親密な場。', date: '2026-04-05', time: '18:00', end_time: '20:00', location_name: 'Limón y Sal', address: 'Calle Umaran 7, Centro', category: 'food', is_free: false, price: '$650 MXN', recurring: false },
  { name_en: 'Traditional Mole Cooking Workshop', name_es: 'Taller de Cocina de Mole Tradicional', name_ja: '伝統モレ料理ワークショップ', description_en: 'Learn to make authentic mole from a local chef. Starts with a market visit to source ingredients, then 3 hours of hands-on cooking, and finish with a feast of your creation. Includes all ingredients and a mezcal pairing.', description_es: 'Aprende a hacer mole auténtico con un chef local. Empieza con visita al mercado, 3 horas de cocina práctica, y termina con un festín de tu creación. Incluye ingredientes y maridaje de mezcal.', description_ja: '地元シェフから本格的なモレの作り方を学ぶ。市場訪問から始まり、3時間の実践的な料理、そして自分の作品での宴会。材料とメスカルペアリング込み。', date: '2026-04-11', time: '10:00', end_time: '14:00', location_name: 'Mercado Sano', address: 'Calle Hernández Macías, Centro', category: 'food', is_free: false, price: '$1,500 MXN', recurring: false },
  { name_en: 'Sunset Yoga at Mirador', name_es: 'Yoga al Atardecer en el Mirador', name_ja: 'ミラドールでサンセットヨガ', description_en: 'Outdoor yoga with panoramic views of the city as the sun sets. All levels welcome. The combination of movement, mountain air, and that golden light is genuinely transformative. Bring your own mat or rent one for 50 pesos.', description_es: 'Yoga al aire libre con vistas panorámicas al atardecer. Todos los niveles. La combinación de movimiento, aire de montaña y esa luz dorada es genuinamente transformadora. Trae tu tapete o renta uno por 50 pesos.', description_ja: '日没とともにパノラマビューを楽しむ屋外ヨガ。全レベル対象。動き、山の空気、黄金の光の組み合わせは本当に心を動かす。マット持参またはレンタル50ペソ。', date: '2026-03-26', time: '17:30', end_time: '18:30', location_name: 'Mirador', address: 'Calle Recreo, Centro', category: 'culture', is_free: false, price: '$200 MXN', recurring: true },
  { name_en: 'Full Moon Rooftop Party', name_es: 'Fiesta de Luna Llena en Azotea', name_ja: 'フルムーン屋上パーティー', description_en: 'Monthly full moon gathering on a rooftop overlooking the Parroquia. DJ, mezcal, dancing under the moonlight. The view of the church spire against a full moon is breathtaking. One of those only-in-SMA experiences.', description_es: 'Reunión mensual de luna llena en una azotea con vista a la Parroquia. DJ, mezcal, bailar bajo la luz de la luna. La vista de la Parroquia contra la luna llena es impresionante. Una experiencia que solo pasa en SMA.', description_ja: 'パロキアを見下ろす屋上での毎月のフルムーンパーティー。DJ、メスカル、月明かりの下でダンス。満月とパロキアの尖塔の景色は息をのむ美しさ。SMAならではの体験。', date: '2026-04-12', time: '20:00', end_time: '01:00', location_name: 'Quince Letras Rooftop', address: 'Calle Correo 29, Centro', category: 'music', is_free: false, price: '$300 MXN', recurring: true },
];

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// DISCOVERY: FIND ADDITIONAL PLACES BY CATEGORY
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

const discoveryQueries = [
  { query: 'best restaurants San Miguel de Allende', category: 'eat' as const, neighborhood: 'Centro' },
  { query: 'best cafes coffee shops San Miguel de Allende', category: 'eat' as const, neighborhood: 'Centro' },
  { query: 'best bars nightlife San Miguel de Allende', category: 'drink' as const, neighborhood: 'Centro' },
  { query: 'best art galleries San Miguel de Allende', category: 'do' as const, neighborhood: 'Centro' },
  { query: 'best boutique hotels San Miguel de Allende', category: 'stay' as const, neighborhood: 'Centro' },
  { query: 'things to do activities San Miguel de Allende', category: 'do' as const, neighborhood: 'Centro' },
];

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// MAIN SEED FUNCTION
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

const allKnownPlaces = [...restaurants, ...bars, ...hotels, ...thingsToDo];

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

const seedPlaces = async () => {
  console.log('\n╔══════════════════════════════════════════════╗');
  console.log('║  TIA. — San Miguel de Allende Seed Script    ║');
  console.log('║  Populating the complete local knowledge base ║');
  console.log('╚══════════════════════════════════════════════╝\n');

  let successCount = 0;
  let failCount = 0;
  const seenGoogleIds = new Set<string>();

  // ── PHASE 1: Seed all curated places with Google enrichment ──
  console.log(`\n━━━ PHASE 1: Seeding ${allKnownPlaces.length} curated Tia-approved places ━━━\n`);

  for (const place of allKnownPlaces) {
    console.log(`🔍 Searching: ${place.name}...`);

    const googleResult = await searchPlace(place.searchQuery);
    await delay(300); // rate limiting

    let detail: Record<string, unknown> | null = null;
    if (googleResult?.googlePlaceId) {
      detail = await getPlaceDetail(googleResult.googlePlaceId);
      await delay(300);
      seenGoogleIds.add(googleResult.googlePlaceId);
    }

    const record = {
      google_place_id: googleResult?.googlePlaceId ?? null,
      name: place.name,
      category: place.category,
      neighborhood: place.neighborhood,
      tia_note_en: place.tiaNoteEn,
      tia_note_es: place.tiaNoteEs,
      tia_note_ja: place.tiaNoteJa,
      tia_approved: place.tiaApproved,
      tags: place.tags,
      price_range: place.priceRange,
      emoji: place.emoji,
      lat: googleResult?.lat ?? null,
      lng: googleResult?.lng ?? null,
      address: (detail?.address as string) ?? googleResult?.address ?? null,
      phone: (detail?.phone as string) ?? null,
      website: (detail?.website as string) ?? null,
      hours: (detail?.hours as string[])?.join(' | ') ?? null,
      image_url: googleResult?.photoReference
        ? `https://maps.googleapis.com/maps/api/place/photo?maxwidth=800&photo_reference=${googleResult.photoReference}&key=AIzaSyDG9rfXT47FxeJD0rWAxlKIb80rtZWOAXU`
        : null,
    };

    const ok = await insertPlace(record);
    if (ok) {
      console.log(`  ✓ ${place.name} — ${place.category} — ${place.neighborhood}${googleResult ? ' (Google enriched)' : ''}`);
      successCount++;
    } else {
      console.log(`  ✗ ${place.name} — FAILED`);
      failCount++;
    }
  }

  // ── PHASE 2: Discover additional places ──
  console.log(`\n━━━ PHASE 2: Discovering additional places via Google search ━━━\n`);

  for (const dq of discoveryQueries) {
    console.log(`🔍 Discovering: "${dq.query}"...`);

    try {
      const res = await fetch(PLACES_FUNCTION, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
        },
        body: JSON.stringify({ action: 'search', query: dq.query }),
      });
      const data = await res.json();
      const results = (data.places ?? []) as GooglePlaceResult[];

      for (const result of results.slice(0, 5)) {
        if (seenGoogleIds.has(result.googlePlaceId)) {
          console.log(`  → Skipping ${result.name} (already seeded)`);
          continue;
        }
        seenGoogleIds.add(result.googlePlaceId);

        await delay(300);
        const detail = await getPlaceDetail(result.googlePlaceId);

        const record = {
          google_place_id: result.googlePlaceId,
          name: result.name,
          category: dq.category,
          neighborhood: dq.neighborhood,
          tia_note_en: null,
          tia_note_es: null,
          tia_note_ja: null,
          tia_approved: false,
          tags: result.types?.slice(0, 5) ?? [],
          price_range: result.priceLevel ?? 2,
          emoji: dq.category === 'eat' ? '🍴' : dq.category === 'drink' ? '🍹' : dq.category === 'stay' ? '🛏️' : '📌',
          lat: result.lat,
          lng: result.lng,
          address: (detail?.address as string) ?? result.address,
          phone: (detail?.phone as string) ?? null,
          website: (detail?.website as string) ?? null,
          hours: (detail?.hours as string[])?.join(' | ') ?? null,
          image_url: result.photoReference
            ? `https://maps.googleapis.com/maps/api/place/photo?maxwidth=800&photo_reference=${result.photoReference}&key=AIzaSyDG9rfXT47FxeJD0rWAxlKIb80rtZWOAXU`
            : null,
        };

        const ok = await insertPlace(record);
        if (ok) {
          console.log(`  ✓ ${result.name} (discovered) — ${dq.category}`);
          successCount++;
        } else {
          failCount++;
        }
      }
    } catch (err) {
      console.error(`  ⚠ Discovery query failed:`, err);
    }
    await delay(500);
  }

  // ── PHASE 3: Seed events ──
  console.log(`\n━━━ PHASE 3: Seeding ${events.length} events ━━━\n`);

  let eventSuccess = 0;
  for (const event of events) {
    const ok = await insertEvent(event);
    if (ok) {
      console.log(`  ✓ ${event.name_en} — ${event.date} — ${event.category}${event.is_free ? ' (FREE)' : ''}`);
      eventSuccess++;
    } else {
      console.log(`  ✗ ${event.name_en} — FAILED`);
    }
  }

  // ── SUMMARY ──
  console.log('\n╔══════════════════════════════════════════════╗');
  console.log('║  SEED COMPLETE                                ║');
  console.log('╠══════════════════════════════════════════════╣');
  console.log(`║  Places inserted: ${successCount}                          `);
  console.log(`║  Places failed:   ${failCount}                          `);
  console.log(`║  Events inserted: ${eventSuccess}                          `);
  console.log(`║  Total records:   ${successCount + eventSuccess}                          `);
  console.log('╚══════════════════════════════════════════════╝\n');
};

seedPlaces().catch(console.error);
