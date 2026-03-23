// Supabase Edge Function: Google Places API Proxy
// Deploy with: supabase functions deploy places
// Set secret: supabase secrets set GOOGLE_PLACES_API_KEY=AIza...

const GOOGLE_PLACES_API_KEY = Deno.env.get('GOOGLE_PLACES_API_KEY');
const BASE_URL = 'https://maps.googleapis.com/maps/api/place';

Deno.serve(async (req: Request) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', {
      headers: {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'POST, OPTIONS',
        'Access-Control-Allow-Headers': 'Content-Type, Authorization',
      },
    });
  }

  if (!GOOGLE_PLACES_API_KEY) {
    return new Response(JSON.stringify({ error: 'GOOGLE_PLACES_API_KEY not configured' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  try {
    const { action, query, type, placeId, location, radius = 5000 } = await req.json();

    if (action === 'search') {
      const params = new URLSearchParams({
        query: query ?? 'restaurants in San Miguel de Allende',
        key: GOOGLE_PLACES_API_KEY,
      });
      if (type) params.set('type', type);
      if (location) params.set('location', location);
      if (radius) params.set('radius', String(radius));

      const response = await fetch(`${BASE_URL}/textsearch/json?${params}`);
      const data = await response.json();

      const places = (data.results ?? []).map((r: Record<string, unknown>) => ({
        googlePlaceId: r.place_id,
        name: r.name,
        address: r.formatted_address,
        lat: (r.geometry as Record<string, Record<string, number>>)?.location?.lat,
        lng: (r.geometry as Record<string, Record<string, number>>)?.location?.lng,
        rating: r.rating,
        priceLevel: r.price_level,
        types: r.types,
        photoReference: ((r.photos as Array<Record<string, string>>) ?? [])[0]?.photo_reference,
      }));

      return new Response(JSON.stringify({ places }), {
        headers: { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' },
      });
    }

    if (action === 'detail') {
      if (!placeId) {
        return new Response(JSON.stringify({ error: 'placeId required' }), {
          status: 400,
          headers: { 'Content-Type': 'application/json' },
        });
      }

      const params = new URLSearchParams({
        place_id: placeId,
        fields: 'name,formatted_address,formatted_phone_number,website,opening_hours,geometry,rating,price_level,photos,types',
        key: GOOGLE_PLACES_API_KEY,
      });

      const response = await fetch(`${BASE_URL}/details/json?${params}`);
      const data = await response.json();
      const r = data.result ?? {};

      const detail = {
        googlePlaceId: placeId,
        name: r.name,
        address: r.formatted_address,
        phone: r.formatted_phone_number,
        website: r.website,
        hours: r.opening_hours?.weekday_text,
        isOpen: r.opening_hours?.open_now,
        lat: r.geometry?.location?.lat,
        lng: r.geometry?.location?.lng,
        rating: r.rating,
        priceLevel: r.price_level,
        types: r.types,
        photoReference: (r.photos ?? [])[0]?.photo_reference,
      };

      return new Response(JSON.stringify({ place: detail }), {
        headers: { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' },
      });
    }

    return new Response(JSON.stringify({ error: 'Invalid action. Use "search" or "detail".' }), {
      status: 400,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (error) {
    return new Response(JSON.stringify({ error: 'Internal server error', details: String(error) }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
});
