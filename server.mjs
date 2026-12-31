/**
 * Production server for VPS / any Node host (and local testing of the real
 * contact form). Serves the built site from dist/ and handles:
 *
 *   POST /api/contact  ->  sends the enquiry via SMTP (nodemailer) or Resend
 *
 * Start: npm run build && npm start       (reads .env, PORT default 3000)
 * Env:   SMTP_* / MAIL_FROM / MAIL_TO  or  RESEND_API_KEY   (see .env.example)
 */
import http from "node:http";
import { readFile, stat } from "node:fs/promises";
import { extname, join, normalize, sep } from "node:path";
import { fileURLToPath } from "node:url";
import { handleContact } from "./server/contact-core.mjs";
import { resolveSender, mailerName } from "./server/mailer.mjs";

const ROOT = fileURLToPath(new URL(".", import.meta.url));
const DIST = join(ROOT, "dist");
const PORT = Number(process.env.PORT) || 3000;

/* Load .env for local runs (real environment variables win). */
try {
  const env = await readFile(join(ROOT, ".env"), "utf8");
  for (const line of env.split(/\r?\n/)) {
    const m = line.match(/^\s*(?:export\s+)?([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*)\s*$/);
    if (!m) continue;
    let value = m[2].trim();
    if ((value.startsWith('"') && value.endsWith('"')) || (value.startsWith("'") && value.endsWith("'"))) {
      value = value.slice(1, -1);
    }
    if (!(m[1] in process.env)) process.env[m[1]] = value;
  }
} catch {
  /* no .env - fine, use the host's environment */
}

const SECURITY_HEADERS = {
  "X-Content-Type-Options": "nosniff",
  "X-Frame-Options": "DENY",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "Permissions-Policy": "camera=(), microphone=(), geolocation=()",
};

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".map": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".avif": "image/avif",
  ".ico": "image/x-icon",
  ".woff2": "font/woff2",
  ".woff": "font/woff",
  ".pdf": "application/pdf",
  ".txt": "text/plain; charset=utf-8",
  ".xml": "application/xml; charset=utf-8",
  ".webmanifest": "application/manifest+json",
  ".mp4": "video/mp4",
};

function cacheFor(pathname) {
  if (pathname.startsWith("/_astro/")) return "public, max-age=31536000, immutable";
  if (/^\/(fonts|img|art|tech|soc)\//.test(pathname)) return "public, max-age=604800";
  if (/\.(png|jpe?g|webp|avif|svg|ico|pdf|woff2?)$/i.test(pathname)) return "public, max-age=604800";
  return "public, max-age=3600";
}

const extOf = (p) => extname(p).toLowerCase();

/** Resolve a URL path to a file inside dist/, without letting it escape. */
function safePath(pathname) {
  const clean = pathname.replace(/\\/g, "/").replace(/\0/g, "");
  const target = normalize(join(DIST, clean));
  if (target !== DIST && !target.startsWith(DIST + sep)) return null;
  return target;
}

async function fileAt(path) {
  try {
    const s = await stat(path);
    return s.isFile() ? s : null;
  } catch {
    return null;
  }
}

function sendStatic(req, res, pathname, status = 200) {
  const file = safePath(pathname);
  if (!file) return sendText(res, 400, "Bad request");
  return serveFile(req, res, file, status);
}

async function serveFile(req, res, file, status = 200) {
  let data;
  try {
    data = await readFile(file);
  } catch {
    return send404(req, res);
  }
  const type = MIME[extOf(file)] || "application/octet-stream";
  const isHtml = type.startsWith("text/html");
  res.writeHead(status, {
    ...SECURITY_HEADERS,
    "Content-Type": type,
    "Content-Length": data.length,
    "Cache-Control": isHtml ? "no-cache" : cacheFor("/" + file.slice(DIST.length + 1).replace(/\\/g, "/")),
  });
  res.end(req.method === "HEAD" ? undefined : data);
}

function send404(req, res) {
  return serveFile(req, res, join(DIST, "404.html"), 404).catch(() => sendText(res, 404, "Not found"));
}

function sendText(res, status, text) {
  res.writeHead(status, { ...SECURITY_HEADERS, "Content-Type": "text/plain; charset=utf-8" });
  res.end(text);
}

function sendJson(res, status, data) {
  const body = JSON.stringify(data);
  res.writeHead(status, {
    ...SECURITY_HEADERS,
    "Content-Type": "application/json; charset=utf-8",
    "Content-Length": Buffer.byteLength(body),
    "Cache-Control": "no-store",
  });
  res.end(body);
}

async function readBody(req, limit) {
  const chunks = [];
  let size = 0;
  for await (const chunk of req) {
    size += chunk.length;
    if (size > limit) return null;
    chunks.push(chunk);
  }
  return Buffer.concat(chunks);
}

const server = http.createServer(async (req, res) => {
  try {
    const url = new URL(req.url || "/", `http://${req.headers.host || "localhost"}`);
    let pathname;
    try {
      pathname = decodeURIComponent(url.pathname);
    } catch {
      return sendText(res, 400, "Bad request");
    }

    /* ── Contact API ─────────────────────────────────────────── */
    if (pathname === "/api/contact") {
      if (req.method !== "POST") {
        res.setHeader("Allow", "POST");
        return sendJson(res, 405, { ok: false, error: "Method not allowed." });
      }
      const raw = await readBody(req, 24_000);
      if (raw === null) return sendJson(res, 413, { ok: false, error: "That message is too long. Please email me directly." });

      const request = new Request("http://localhost/api/contact", {
        method: "POST",
        headers: { "Content-Type": req.headers["content-type"] || "application/json" },
        body: raw,
      });
      const ip = String(req.headers["x-forwarded-for"] || "").split(",")[0].trim() || req.socket.remoteAddress || "unknown";
      const result = await handleContact(request, resolveSender(process.env), { ip });
      const body = await result.text();
      res.writeHead(result.status, {
        ...SECURITY_HEADERS,
        "Content-Type": "application/json; charset=utf-8",
        "Cache-Control": "no-store",
      });
      res.end(body);
      return;
    }

    /* ── Static site ─────────────────────────────────────────── */
    if (req.method !== "GET" && req.method !== "HEAD") {
      res.setHeader("Allow", "GET, HEAD");
      return sendText(res, 405, "Method not allowed");
    }

    let path = pathname;
    if (path !== "/" && path.endsWith("/")) {
      const file = safePath(join(path, "index.html"));
      if (file && (await fileAt(file))) return serveFile(req, res, file);
      return send404(req, res);
    }

    if (path === "/") {
      const file = join(DIST, "index.html");
      if (await fileAt(file)) return serveFile(req, res, file);
      return sendText(res, 503, "Build the site first: npm run build");
    }

    const direct = safePath(path);
    if (direct && (await fileAt(direct))) {
      // Extensionless clean URL with a matching directory -> canonical slash
      if (!extOf(path)) {
        const dirIndex = safePath(join(path, "index.html"));
        if (dirIndex && (await fileAt(dirIndex))) {
          res.writeHead(308, { ...SECURITY_HEADERS, Location: `${path}/${url.search}` });
          res.end();
          return;
        }
      }
      return serveFile(req, res, direct);
    }

    const dirIndex = safePath(join(path, "index.html"));
    if (dirIndex && (await fileAt(dirIndex))) {
      res.writeHead(308, { ...SECURITY_HEADERS, Location: `${path}/${url.search}` });
      res.end();
      return;
    }

    return send404(req, res);
  } catch (err) {
    console.error("Server error:", err?.message || err);
    if (!res.headersSent) sendText(res, 500, "Internal server error");
    else res.end();
  }
});

server.listen(PORT, () => {
  console.log(`Portfolio server running on http://localhost:${PORT}`);
  console.log(`Contact mail transport: ${mailerName(process.env)}${mailerName(process.env) === "not configured" ? " (set SMTP_* or RESEND_API_KEY in .env)" : ""}`);
});
