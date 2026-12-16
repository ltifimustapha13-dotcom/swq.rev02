/* Safe Walls Qatar: Cloudflare Pages worker (works with drag-and-drop uploads).
   Serves the site as usual and adds the visitor counter at /api/visits.
   Needs a KV namespace bound to this Pages project with the variable name VISITS.
   Without it the site still works and the counter simply stays hidden. */
// Owner password: set a Cloudflare secret named OWNER_KEY. Without it nobody can see the numbers.
const same = (a, b) => { if (a.length !== b.length || !a) return false; let x = 0; for (let i = 0; i < a.length; i++) x |= a.charCodeAt(i) ^ b.charCodeAt(i); return x === 0; };
const BOT = /bot|crawl|spider|slurp|preview|lighthouse|headless|curl|wget|python|monitor|uptime/i;
const J = (o, s = 200) => new Response(JSON.stringify(o), { status: s, headers: {
  'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff', 'X-Robots-Tag': 'noindex' } });

const SEC = {
  'Content-Security-Policy': "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com data:; img-src 'self' data: blob:; media-src 'self' blob:; connect-src 'self'; object-src 'none'; base-uri 'self'; form-action 'self' https://wa.me; frame-ancestors 'none'; upgrade-insecure-requests",
  'Strict-Transport-Security': 'max-age=31536000; includeSubDomains',
  'X-Content-Type-Options': 'nosniff',
  'X-Frame-Options': 'DENY',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=(), payment=(), usb=(), interest-cohort=()',
  'Cross-Origin-Opener-Policy': 'same-origin'
};

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === '/api/visits' || url.pathname === '/api/visits.php') {
      if (!env.VISITS) return J({ error: 'storage' }, 503);
      const m = request.method;
      if (m !== 'GET' && m !== 'POST') return J({ error: 'method' }, 405);
      const owner = same(request.headers.get('X-Owner-Key') || '', env.OWNER_KEY || '');
      if (m === 'GET' && !owner) { await new Promise(r => setTimeout(r, 400)); return J({ error: 'forbidden' }, 403); }
      const d = (await env.VISITS.get('counter', 'json')) || {};
      const total = Number(d.total) || 0, last = d.last || null;
      const ua = request.headers.get('User-Agent') || '';
      if (m === 'POST' && !owner && ua && !BOT.test(ua)) {
        try { await env.VISITS.put('counter', JSON.stringify({ total: total + 1, last: new Date().toISOString() })); } catch (e) {}
      }
      return owner ? J({ total, last }) : J({ ok: true });
    }
    if (url.pathname.startsWith('/api/')) return new Response('Not found', { status: 404 });
    const res = await env.ASSETS.fetch(request);
    // keep the site's security headers in place (same as the _headers file)
    const out = new Response(res.body, res);
    for (const [k, v] of Object.entries(SEC)) if (!out.headers.has(k)) out.headers.set(k, v);
    return out;
  }
};
