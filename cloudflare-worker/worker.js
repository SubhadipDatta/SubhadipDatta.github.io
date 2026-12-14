/**
 * Cloudflare Worker AI Guard & Hybrid RAG Quick Guide
 *
 * Bindings & Secrets in Cloudflare Dashboard:
 * - AI Binding: Variable name `AI` (Workers AI)
 * - Secret: `APPS_SCRIPT_URL` (your Google Apps Script Web App URL)
 * - Variable (optional): `ALLOWED_ORIGIN` (default: "https://subhadipdatta.github.io")
 */

const MODEL = '@cf/meta/llama-3.2-3b-instruct';

function corsHeaders(request, env) {
  const origin = request.headers.get('Origin') || '';
  const allowed = (env.ALLOWED_ORIGIN || 'https://subhadipdatta.github.io').replace(/\/$/, '');
  const allowOrigin =
    origin === allowed || origin === 'http://localhost:4321' || origin === 'http://127.0.0.1:4321'
      ? origin
      : allowed;

  return {
    'Access-Control-Allow-Origin': allowOrigin,
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Vary': 'Origin',
  };
}

function jsonResponse(data, status, headers) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json', ...headers },
  });
}

function safeParseJson(raw) {
  if (!raw) return null;
  if (typeof raw === 'object') return raw;
  const text = String(raw).trim();
  const match = text.match(/\{[\s\S]*\}/);
  if (!match) return null;
  try {
    return JSON.parse(match[0]);
  } catch {
    return null;
  }
}

async function checkEmailMxAndDisposable(email) {
  const parts = String(email || '').trim().toLowerCase().split('@');
  if (parts.length !== 2) return 'Please enter a valid personal or work email address.';
  const [local, domain] = parts;
  if (!local || !domain || !domain.includes('.')) {
    return 'Please enter a valid personal or work email address.';
  }

  try {
    const [dispRes, dnsRes] = await Promise.all([
      fetch(`https://disposable.debounce.io/?email=${encodeURIComponent(email)}`).then((r) => (r.ok ? r.json() : null)).catch(() => null),
      fetch(`https://dns.google/resolve?name=${encodeURIComponent(domain)}&type=MX`).then((r) => (r.ok ? r.json() : null)).catch(() => null),
    ]);
    if (dispRes && (dispRes.disposable === true || dispRes.disposable === 'true')) {
      return 'Temporary or disposable emails are not accepted. Please enter a real personal or work email.';
    }
    if (dnsRes && typeof dnsRes.Status === 'number') {
      const answers = Array.isArray(dnsRes.Answer) ? dnsRes.Answer : [];
      const hasValidMx =
        dnsRes.Status === 0 &&
        answers.some((a) => a && a.type === 15 && typeof a.data === 'string' && !/^\d+\s+\.?$/.test(a.data.trim()));
      if (!hasValidMx) {
        return 'This email domain cannot receive emails. Please check for typos or use a valid personal or work email.';
      }
    }
  } catch {
    // Allow if external DNS check times out
  }
  return '';
}

async function handleChat(request, env, headers) {
  let body;
  try {
    body = await request.json();
  } catch {
    return jsonResponse({ fallback: true }, 400, headers);
  }

  const query = String(body.query || '').trim().slice(0, 600);
  const snippets = Array.isArray(body.snippets) ? body.snippets.slice(0, 5) : [];
  if (!query || !env.AI) {
    return jsonResponse({ fallback: true }, 200, headers);
  }

  const contextText = snippets
    .map((s, i) => `[${i + 1}] ${s.title}: ${s.reply} (href: ${s.href}, linkLabel: ${s.linkLabel})`)
    .join('\n');

  const systemPrompt = `You are Quick Guide, the official portfolio assistant for Subhadip Datta (Geoinformatics, Geospatial AI & Urban Climate PhD Scholar at IIT Hyderabad; founder of BhuCognito Solutions; GATE 2022 AIR 272; R/Python/QGIS/GEE/WRF researcher).

Classify the user's message and return STRICT JSON ONLY with keys:
- "status": one of "greeting" | "off_topic" | "answered" | "contact"
- "text": concise, helpful response (1-3 sentences)
- "linkHref": string or null (must be copied exactly from one of the provided snippets, or "/contact", or null)
- "linkLabel": string or null
- "askContact": boolean

Rules:
1. "greeting": For greetings/thanks ("hi", "hello", "good morning sir"). Reply warmly and invite questions about his research, services, training, tools, or blogs. askContact = false.
2. "off_topic": For spam, gibberish, NSFW/inappropriate requests, or unrelated personal trivia (movies, recipes, cricket, jokes, capitals, creative writing). Politely say the question doesn't appear related to Subhadip's research, geospatial/AI work, services, or training and ask them to rewrite. askContact = false, linkHref = null.
3. "answered": When the provided site snippets clearly answer the question. Answer strictly using the facts in the snippets (never invent facts) and include the matching snippet's linkHref and linkLabel. Set askContact = true ONLY if they are explicitly asking to collaborate, hire, build a custom project, or contact Subhadip.
4. "contact": When the question is a genuine portfolio/collaboration/consulting/training inquiry that isn't fully answered in the snippets. Ask if they would like to send this inquiry directly to Subhadip. Set askContact = true, linkHref = null.`;

  try {
    const aiRes = await env.AI.run(MODEL, {
      messages: [
        { role: 'system', content: systemPrompt },
        {
          role: 'user',
          content: `Site Context Snippets:\n${contextText || '(No matching snippets)'}\n\nUser Question: ${query}`,
        },
      ],
      response_format: { type: 'json_object' },
      max_tokens: 320,
      temperature: 0.2,
    });

    const parsed = safeParseJson(aiRes && (aiRes.response || aiRes));
    if (!parsed || typeof parsed.text !== 'string') {
      return jsonResponse({ fallback: true }, 200, headers);
    }

    const link =
      parsed.linkHref && parsed.linkLabel
        ? { href: String(parsed.linkHref), label: String(parsed.linkLabel) }
        : null;

    return jsonResponse(
      {
        text: parsed.text.trim(),
        link,
        askContact: Boolean(parsed.askContact),
      },
      200,
      headers
    );
  } catch {
    return jsonResponse({ fallback: true }, 200, headers);
  }
}

async function handleContact(request, env, headers) {
  let body;
  try {
    body = await request.json();
  } catch {
    return jsonResponse({ status: 'error', message: 'Invalid request payload.' }, 400, headers);
  }

  const name = String(body.name || '').trim();
  const email = String(body.email || '').trim();
  const whatsappFormatted = String(body.whatsappFormatted || 'Not provided').trim();
  const topic = String(body.topic || 'Other').trim();
  const message = String(body.message || '').trim();
  const source = String(body.source || 'subhadipdatta.github.io').trim();
  const elapsedMs = Number(body.elapsedMs || 0);

  if (elapsedMs > 0 && elapsedMs < 2000) {
    return jsonResponse(
      { status: 'error', message: 'Submission was too fast. Please review your details and try again.' },
      429,
      headers
    );
  }

  const fieldErrors = { name: '', email: '', whatsapp: '', message: '' };
  const issues = [];

  const emailMxErr = await checkEmailMxAndDisposable(email);
  if (emailMxErr) {
    fieldErrors.email = emailMxErr;
    issues.push(`Email: ${emailMxErr}`);
  }

  if (env.AI) {
    const modPrompt = `You are a strict yet fair moderation & anti-troll guard for Subhadip Datta's academic & consulting portfolio contact form (Geoinformatics, Geospatial AI, Urban Climate research, GIS consulting, and technical training).

Inspect Name, Email, and Message SEPARATELY and return STRICT JSON ONLY:
{
  "allow": boolean,
  "nameViolation": string,
  "emailViolation": string,
  "messageViolation": string
}

Policy:
- "nameViolation": Non-empty reason ONLY if Name is clearly fake, a prank/celebrity/adult-star troll name (e.g. "nothing jhonny sins"), an animal/object ("dog cat"), or gibberish. Allow real international/Indian names (including Devanagari/Bengali/Odia scripts and titles like "Dr. Sharma").
- "emailViolation": Non-empty reason ONLY if Email local-part is an obvious troll/NSFW/porn brand or prank (e.g. "brazzers@gmail.com", "test@...") rather than a normal personal or work address.
- "messageViolation": Non-empty reason ONLY if Message is NSFW/sexual/inappropriate (e.g. "romantic movie without clothes"), trolling, spam/SEO promo, gibberish, or completely unrelated trivia. ALLOW brief legitimate academic, government, consulting, training, meeting, or collaboration inquiries (e.g. "Dear Sir, please share your availability for a brief discussion this Friday.").
- Set "allow" to true ONLY when all three violation strings are empty "".`;

    try {
      const aiRes = await env.AI.run(MODEL, {
        messages: [
          { role: 'system', content: modPrompt },
          {
            role: 'user',
            content: `Name: ${name}\nEmail: ${email}\nTopic: ${topic}\nMessage: ${message}`,
          },
        ],
        response_format: { type: 'json_object' },
        max_tokens: 240,
        temperature: 0.1,
      });

      const parsed = safeParseJson(aiRes && (aiRes.response || aiRes));
      if (parsed) {
        if (parsed.nameViolation && !fieldErrors.name) {
          fieldErrors.name = String(parsed.nameViolation).trim();
          issues.push(`Name: ${fieldErrors.name}`);
        }
        if (parsed.emailViolation && !fieldErrors.email) {
          fieldErrors.email = String(parsed.emailViolation).trim();
          issues.push(`Email: ${fieldErrors.email}`);
        }
        if (parsed.messageViolation && !fieldErrors.message) {
          fieldErrors.message = String(parsed.messageViolation).trim();
          issues.push(`Message: ${fieldErrors.message}`);
        }
      }
    } catch {
      // If AI quota is exceeded, continue with deterministic checks
    }
  }

  if (issues.length > 0) {
    const combinedError = issues.length === 1 ? issues[0].replace(/^[^:]+:\s*/, '') : issues.join(' | ');
    return jsonResponse({ status: 'rejected', fieldErrors, combinedError }, 422, headers);
  }

  if (!env.APPS_SCRIPT_URL) {
    return jsonResponse({ fallback: true }, 200, headers);
  }

  try {
    const upstream = await fetch(env.APPS_SCRIPT_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({
        name,
        email,
        whatsapp: whatsappFormatted,
        topic,
        message,
        source,
      }),
    });
    const upstreamJson = await upstream.json().catch(() => null);
    if (upstream.ok && upstreamJson && upstreamJson.status === 'success') {
      return jsonResponse({ status: 'success' }, 200, headers);
    }
    return jsonResponse(
      { status: 'error', message: (upstreamJson && upstreamJson.message) || 'Could not deliver message.' },
      502,
      headers
    );
  } catch {
    return jsonResponse({ status: 'error', message: 'Upstream mail service unavailable.' }, 502, headers);
  }
}

export default {
  async fetch(request, env) {
    const headers = corsHeaders(request, env);
    if (request.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers });
    }
    if (request.method !== 'POST') {
      return jsonResponse({ status: 'error', message: 'Method not allowed' }, 405, headers);
    }

    const url = new URL(request.url);
    if (url.pathname === '/chat') {
      return handleChat(request, env, headers);
    }
    if (url.pathname === '/contact') {
      return handleContact(request, env, headers);
    }
    return jsonResponse({ status: 'error', message: 'Not found' }, 404, headers);
  },
};
