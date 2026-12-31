/**
 * Contact-form handler shared by every backend adapter (Node server, Netlify,
 * Vercel, Cloudflare Pages). Web-standard Request/Response only, so the same
 * code runs on Node and on edge runtimes.
 *
 * POST JSON: { name, email, need?, message, website? }
 *   website is a honeypot - bots fill it, people never see it.
 */

const RATE_LIMIT = 5; // messages per IP...
const RATE_WINDOW = 60 * 60 * 1000; // ...per hour
const MAX_BODY = 20_000; // characters of JSON
const hits = new Map(); // ip -> timestamps (per instance; resets on cold start)

function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
    },
  });
}

function clientIp(explicit) {
  return String(explicit || "unknown").slice(0, 80);
}

function rateLimited(ip) {
  const now = Date.now();
  const list = (hits.get(ip) || []).filter((t) => now - t < RATE_WINDOW);
  if (list.length >= RATE_LIMIT) {
    hits.set(ip, list);
    return true;
  }
  list.push(now);
  hits.set(ip, list);
  // Keep the map from growing without bound on long-lived servers.
  if (hits.size > 5000) {
    for (const [key, times] of hits) {
      if (!times.some((t) => now - t < RATE_WINDOW)) hits.delete(key);
    }
  }
  return false;
}

/** Strip CR/LF and trim, so values cannot inject extra mail headers. */
const clean = (value, max) =>
  String(value ?? "")
    .replace(/[\r\n]+/g, " ")
    .trim()
    .slice(0, max);

/**
 * @param {Request} request
 * @param {(m: { name: string, email: string, need: string, message: string }) => Promise<void>} sendMail
 * @param {{ ip?: string }} [opts]
 */
export async function handleContact(request, sendMail, opts = {}) {
  if (request.method !== "POST") {
    return json({ ok: false, error: "Method not allowed." }, 405);
  }

  const ip = clientIp(opts.ip);
  if (rateLimited(ip)) {
    return json({ ok: false, error: "Too many messages - please try again later or email me directly." }, 429);
  }

  let raw;
  try {
    raw = await request.text();
  } catch {
    return json({ ok: false, error: "Invalid request body." }, 400);
  }
  if (raw.length > MAX_BODY) {
    return json({ ok: false, error: "That message is too long. Please email me directly." }, 413);
  }

  let body;
  try {
    body = JSON.parse(raw);
  } catch {
    return json({ ok: false, error: "Invalid request body." }, 400);
  }

  const name = clean(body?.name, 120);
  const email = clean(body?.email, 200);
  const need = clean(body?.need, 120);
  const message = String(body?.message ?? "").replace(/\r\n/g, "\n").trim();
  const website = String(body?.website ?? "").trim();

  // Honeypot: bots fill every field. Pretend success, send nothing.
  if (website) return json({ ok: true });

  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
  if (!name || !emailOk || message.length < 10) {
    return json(
      { ok: false, error: "Please add your name, a valid email and a message (at least 10 characters)." },
      400,
    );
  }
  if (message.length > 6000) {
    return json({ ok: false, error: "That message is too long. Please email me directly." }, 413);
  }

  try {
    await sendMail({ name, email, need, message });
    return json({ ok: true });
  } catch (err) {
    if (err?.code === "MAIL_NOT_CONFIGURED") {
      console.error("Contact form:", err.message);
      return json(
        { ok: false, error: "Sending is not set up on this server yet - please email me directly." },
        503,
      );
    }
    console.error("Contact form error:", err?.message || err);
    return json(
      { ok: false, error: "Message could not be sent right now. Please email me directly." },
      500,
    );
  }
}
