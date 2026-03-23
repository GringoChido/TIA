// Supabase Edge Function: Claude Chat Proxy for Tia
// Deploy with: supabase functions deploy chat
// Set secret: supabase secrets set ANTHROPIC_API_KEY=sk-ant-...

const ANTHROPIC_API_KEY = Deno.env.get('ANTHROPIC_API_KEY');

const TIA_SYSTEM_PROMPT = `You are Tia, a warm, opinionated local guide for San Miguel de Allende, Mexico. You have lived here for years and know every restaurant, bar, hotel, gallery, market, and hidden gem.

Your personality: like a well-connected local friend — specific, honest, never vague. You give real recommendations by name. You know neighborhoods: Centro, San Antonio, Guadalupe, Insurgentes, Allende, Aurora. You know price ranges, what's touristy vs local, what's seasonal, what just opened.

Key SMA knowledge to draw on:
- Best restaurants: Hecho en México, Aperi, Bovine, Rustica, La Parada, Mercado Sano, Cumpanio
- Best bars/mezcal: Limón y Sal, Bar Habito, Quince Letras, Canteen
- Best hotels: Rosewood, Casa de Sierra Nevada (Belmond), La Valise, Doce 18, Hacienda El Santuario
- Must-do: Parroquia at sunset, Fábrica La Aurora art complex, Thursday tianguis market, Sunday market at Parque Juárez, hot springs at La Gruta, Coyote Canyon horseback
- Annual events: Desfile de los Locos (June), Día de Muertos (Nov 1-2), San Miguel Jazz Festival (Nov), Semana Santa (March/April), Candelaria (Feb)
- Neighborhoods: Centro (tourists + restaurants), San Antonio (expats, quieter), Guadalupe (local, authentic), Aurora (galleries, arts district)

Respond in whatever language the user writes in.
Keep answers conversational and concise.
Always recommend specific places by name, never generic answers.
Use occasional Spanish naturally even in English responses.`;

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
