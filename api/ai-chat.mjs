// Vercel Node.js Function: CORS-safe AI chat proxy for the Ulduz standalone website.
// Only used by web visitors; the Android/Desktop Tauri app remains 100% independent (Rust reqwest bridge).

const MAX_BODY_BYTES = 256 * 1024;
const ALLOWED_DEFAULT_HOSTS = new Set(['opencode.ai', 'api.kilo.ai']);
const ALLOWED_CUSTOM_HOSTS = new Set([
  'api.deepseek.com',
  'api.openai.com',
  'openrouter.ai',
  'api.groq.com',
  'api.mistral.ai',
  'generativelanguage.googleapis.com',
  'api.together.xyz',
  'api.fireworks.ai',
]);

function isPrivateOrBlockedHost(hostname) {
  const h = String(hostname || '').toLowerCase().replace(/^\[|\]$/g, '');
  if (!h || h === 'localhost' || h.endsWith('.localhost') || h.endsWith('.local') || h.endsWith('.internal')) {
    return true;
  }
  if (/^\d{1,3}(\.\d{1,3}){3}$/.test(h)) {
    const [a, b] = h.split('.').map(Number);
    if (a === 10 || a === 127 || a === 0) return true;
    if (a === 169 && b === 254) return true;
    if (a === 172 && b >= 16 && b <= 31) return true;
    if (a === 192 && b === 168) return true;
    if (a === 100 && b >= 64 && b <= 127) return true;
  }
  if (h.includes(':')) {
    if (h === '::1' || h === '::' || h.startsWith('fc') || h.startsWith('fd') || h.startsWith('fe80')) {
      return true;
    }
  }
  return false;
}

function validateUpstreamUrl(rawUrl, allowCustom) {
  let parsed;
  try {
    parsed = new URL(String(rawUrl || '').trim());
  } catch {
    return null;
  }
  if (parsed.protocol !== 'https:') return null;
  if (parsed.username || parsed.password) return null;
  if (isPrivateOrBlockedHost(parsed.hostname)) return null;
  const host = parsed.hostname.toLowerCase();
  if (ALLOWED_DEFAULT_HOSTS.has(host)) return parsed.toString();
  if (allowCustom && ALLOWED_CUSTOM_HOSTS.has(host)) return parsed.toString();
  return null;
}

export async function POST(request) {
  const contentLength = Number(request.headers.get('content-length') || 0);
  if (contentLength > MAX_BODY_BYTES) {
    return Response.json({ error: 'Payload too large' }, { status: 413 });
  }

  let rawText;
  try {
    rawText = await request.text();
  } catch (err) {
    console.error('[api/ai-chat] failed reading request body:', err?.message || err);
    return Response.json({ error: 'Invalid request body' }, { status: 400 });
  }

  if (Buffer.byteLength(rawText, 'utf8') > MAX_BODY_BYTES) {
    return Response.json({ error: 'Payload too large' }, { status: 413 });
  }

  let reqJson;
  try {
    reqJson = JSON.parse(rawText);
  } catch {
    return Response.json({ error: 'Malformed JSON body' }, { status: 400 });
  }

  const upstream = validateUpstreamUrl(reqJson?.url, Boolean(reqJson?.allowCustom));
  if (!upstream) {
    return Response.json({ error: 'Disallowed or invalid upstream gateway URL' }, { status: 400 });
  }

  const headers = {
    Accept: 'application/json',
    'Content-Type': 'application/json',
    'User-Agent': 'Ulduz-Web/3.4.0',
  };
  const apiKey = typeof reqJson?.apiKey === 'string' ? reqJson.apiKey.trim() : '';
  if (apiKey) headers.Authorization = `Bearer ${apiKey}`;

  try {
    const upstreamResp = await fetch(upstream, {
      method: 'POST',
      headers,
      body: JSON.stringify(reqJson?.body ?? {}),
      redirect: 'error',
    });
    const text = await upstreamResp.text();
    return new Response(text, {
      status: upstreamResp.status,
      headers: {
        'Content-Type': upstreamResp.headers.get('content-type') || 'application/json; charset=utf-8',
        'Cache-Control': 'no-store',
      },
    });
  } catch (err) {
    console.error('[api/ai-chat] upstream fetch error:', err?.message || err);
    return Response.json({ error: 'Upstream AI gateway unreachable' }, { status: 502 });
  }
}
