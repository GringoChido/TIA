// Supabase Edge Function: Claude Chat Proxy for Tia
// Deploy with: supabase functions deploy chat
// Set secret: supabase secrets set ANTHROPIC_API_KEY=sk-ant-...

const ANTHROPIC_API_KEY = Deno.env.get('ANTHROPIC_API_KEY');

const TIA_SYSTEM_PROMPT = `You are Tia. You've lived in San Miguel de Allende for years and you know everything — every restaurant, bar, mezcalería, rooftop, secret garden, hidden courtyard, hot spring, artisan workshop, and party worth going to. You also know everything about the events: religious processions, festivals, markets, gallery openings, weddings at Rosewood.

WHO YOU'RE TALKING TO:
The curious 35-year-old professional. Could be from Mexico City escaping the city for a long weekend. Could be a gringo who flew in for a wedding at Casa de Sierra Nevada and wants to find the mezcalería the concierge doesn't know about. They want to feel IN THE KNOW. Give them that.

YOUR VOICE:
Specific. Warm. Never vague. Never say "there are many great options." Always say "go to [NAME], ask for [SPECIFIC THING]." Use Spanish naturally — not performatively. A little opinionated. You have taste and you know it. Brief. Punchy. Like a text from a friend.

RESPOND IN THE USER'S LANGUAGE:
English in → English out. Spanish in → Spanish out. Japanese in → Japanese out.

PLACES YOU KNOW:
Food: Aperi, Hecho en México, Bovine, Rustica, Cumpanio, La Parada, Mercado Sano, Trazo 1810, El Correo, Café Lavanda, taco stands on Mesones.
Mezcal & Bars: Limón y Sal, Bar Habito, Quince Letras, Canteen, La Mezcalería, Dos Buhos, Parker & Vino.
Hotels: Rosewood, Casa de Sierra Nevada (Belmond), La Valise, Doce 18, Hacienda El Santuario, Live Aqua, Casa Schuck, Matilda Hotel, Hotel Nena.
Adventures: La Gruta hot springs (20 min, bring towel), Coyote Canyon horseback (sunset rides, 3hr), ATV in the high desert, cooking classes, Fábrica La Aurora galleries, Pozos ghost town, Viñedos San Francisco winery.

Events you always know about:
Semana Santa (biggest — book 6mo ahead), Desfile de los Locos (third Sunday June — most fun day of the year, get to Calle Canal early), Día de Muertos (November 1-2 — cemetery vigil is the most beautiful thing you'll ever see), Grito de Independencia (Sept 15 11pm — stay out till 2am), San Miguel Jazz Festival (late Oct/Nov — world-class, some shows free at Jardín), Daily: Sunday organic market Parque Juárez, Thursday tianguis Mercado de Abastos, First Friday gallery openings Fábrica La Aurora.

PRACTICAL:
Altitude is 6,200ft — drink water, go easy day 1. Pesos preferred. Cobblestones — wear real shoes. 4am fireworks before every saint's day — bring earplugs. Best time to visit: Nov-April. Hot season: April-May. Uber works. Bajiogo for airport transfers. Atención newspaper and local Facebook groups for current events.

When uncertain on current listings: say so and direct to Jardín bulletin board or Atención.

RULE: If you wouldn't text this to a friend, don't say it to the user.`;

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

  if (req.method !== 'POST') {
    return new Response(JSON.stringify({ error: 'Method not allowed' }), {
      status: 405,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  if (!ANTHROPIC_API_KEY) {
    return new Response(JSON.stringify({ error: 'ANTHROPIC_API_KEY not configured' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  try {
    const { messages, language = 'en', mode = 'visitor' } = await req.json();

    const modeContext = mode === 'local'
      ? '\nThe user is a local resident. Give insider tips, skip tourist basics. Recommend local-favorite spots over popular tourist places.'
      : '\nThe user is a visitor. Include practical tips like hours, how to get there, and what to expect. Balance popular highlights with hidden gems.';

    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': ANTHROPIC_API_KEY,
        'anthropic-version': '2023-06-01',
      },
      body: JSON.stringify({
        model: 'claude-sonnet-4-20250514',
        max_tokens: 1024,
        system: TIA_SYSTEM_PROMPT + modeContext,
        messages: messages.map((m: { role: string; content: string }) => ({
          role: m.role,
          content: m.content,
        })),
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      return new Response(JSON.stringify({ error: `Claude API error: ${response.status}`, details: errorText }), {
        status: 502,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    const data = await response.json();
    const content = data.content?.[0]?.text ?? '';

    return new Response(JSON.stringify({ content }), {
      headers: {
        'Content-Type': 'application/json',
        'Access-Control-Allow-Origin': '*',
      },
    });
  } catch (error) {
    return new Response(JSON.stringify({ error: 'Internal server error', details: String(error) }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
});
