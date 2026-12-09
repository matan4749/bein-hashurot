// Cloudflare Worker: מעביר בקשות מהאתר ל-Gemini, והמפתח נשאר סודי.
// משתני סביבה: GEMINI_KEY (סוד), ALLOWED_ORIGIN (למשל https://matan4749.github.io), MODEL (לא חובה)
export default {
  async fetch(req, env) {
    const origin = req.headers.get('Origin') || '';
    const allowed = (env.ALLOWED_ORIGIN || 'https://matan4749.github.io').split(',').map(s => s.trim());
    const cors = {
      'Access-Control-Allow-Origin': allowed.includes(origin) ? origin : allowed[0],
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'content-type',
      'Vary': 'Origin'
    };
    if (req.method === 'OPTIONS') return new Response(null, { headers: cors });
    if (req.method !== 'POST' || !allowed.includes(origin)) return new Response('forbidden', { status: 403, headers: cors });

    let body;
    try { body = await req.json(); } catch { return new Response('bad json', { status: 400, headers: cors }); }
    const prompt = String(body.prompt || '');
    if (!prompt || prompt.length > 400000) return new Response('bad prompt', { status: 400, headers: cors });
    const maxTokens = Math.min(Number(body.maxTokens) || 6000, 24000);
    const temperature = Math.min(Math.max(Number(body.temperature) || 0.7, 0), 1.5);
    const model = env.MODEL || 'gemini-flash-latest';

    const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
      method: 'POST',
      headers: { 'content-type': 'application/json', 'x-goog-api-key': env.GEMINI_KEY },
      body: JSON.stringify({ contents: [{ role: 'user', parts: [{ text: prompt }] }], generationConfig: { maxOutputTokens: maxTokens, temperature } })
    });
    if (!r.ok) return new Response(await r.text(), { status: r.status, headers: cors });
    const j = await r.json();
    const text = (j.candidates?.[0]?.content?.parts || []).map(p => p.text || '').join('');
    return new Response(JSON.stringify({ text }), { headers: { ...cors, 'content-type': 'application/json' } });
  }
};
