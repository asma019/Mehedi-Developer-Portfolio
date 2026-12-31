# Deployment guide

The site is a static Astro build (`dist/`) plus one tiny endpoint, `POST /api/contact`,
for the contact form. Every platform below serves the same `dist/` and exposes the same
endpoint through a small adapter that shares `server/contact-core.mjs` and
`server/email-template.mjs`.

| Platform | Endpoint file | Mail transport | Config file |
|---|---|---|---|
| Cloudflare Workers (Static Assets) | `worker/index.js` | Cloudflare Email Sending binding (`EMAIL`), Resend fallback | `wrangler.toml` |
| Cloudflare Pages | `functions/api/contact.js` | Resend HTTP API | `functions/`, `public/_headers`, `public/_redirects` |
| Vercel | `api/contact.js` | SMTP (nodemailer) or Resend | `vercel.json` |
| Netlify | `netlify/functions/contact.js` | SMTP (nodemailer) or Resend | `netlify.toml` |
| Node server / VPS | `server.mjs` | SMTP (nodemailer) or Resend | `.env` |
| Render | `server.mjs` | SMTP or Resend | `render.yaml` |
| Docker | `server.mjs` | SMTP or Resend | `Dockerfile` |
| Heroku | `server.mjs` | SMTP or Resend | `app.json`, `Procfile` |

If `/api/contact` is not deployed (a static-only host), the form still works: it falls
back to a pre-filled `mailto:` with a copy-message button. Nothing breaks without a backend.

The canonical domain is set in `astro.config.mjs` (`site: "https://mehedims.com"`). Change
it there and rebuild if you fork this for another domain.

## Environment variables

Copy `.env.example` to `.env` for local Node runs; set the same keys in the host's dashboard
for deployments. `.env` is git-ignored and never shipped to the browser.

| Variable | Used by | What it does |
|---|---|---|
| `SMTP_HOST` / `SMTP_PORT` / `SMTP_SECURE` | Node, Vercel, Netlify, Render, Docker, Heroku | SMTP server, port (`587`, or `465` with `SMTP_SECURE=true`) |
| `SMTP_USER` / `SMTP_PASS` | same | SMTP login and password / app password |
| `RESEND_API_KEY` | all platforms | Resend API key - required on Cloudflare Pages; fallback on Workers and Node hosts without SMTP |
| `MAIL_FROM` | all | Sender, e.g. `"Mehedi Hasan <hello@mehedims.com>"` |
| `MAIL_TO` | all | Inbox that receives enquiries (defaults to `hello@mehedims.com`) |
| `PORT` | `server.mjs` only | Port to listen on (default `3000`; most hosts set it themselves) |

SMTP examples:

- **Gmail** - `SMTP_HOST=smtp.gmail.com`, `SMTP_PORT=587`, `SMTP_SECURE=false`, `SMTP_PASS` = a Google App Password.
- **Zoho** - `SMTP_HOST=smtp.zoho.com`, `SMTP_PORT=465`, `SMTP_SECURE=true`.
- **Brevo / SendGrid / Mailgun / your hosting mailbox** - use the SMTP credentials from their dashboard.

Resend: create a key at <https://resend.com> and verify the sending domain. For a quick test
you can send from `onboarding@resend.dev` to the address that owns the Resend account.

---

## Cloudflare Workers (with Cloudflare Email binding)

Recommended on Cloudflare. `wrangler.toml` deploys the Worker with Static Assets and an
Email Sending binding, so mail is sent through Cloudflare itself - no API token required.

1. **Cloudflare dashboard → Workers & Pages → Create → Import a repository** (or use
   `npx wrangler deploy` from the CLI).
   - Build command: `npm run build`
   - Deploy command: `npx wrangler deploy`
2. `wrangler.toml` already sets:
   - `main = "worker/index.js"` and `[assets] directory = "./dist"` with `not_found_handling = "404-page"`.
   - `[[send_email]] name = "EMAIL" remote = true` - exposed to the Worker as `env.EMAIL`.
   - `name = "mehedi-developer-portfolio"` - this must match the Worker name in the
     Cloudflare dashboard, or the Git-connected build refuses to run. Change it to your
     own Worker name after forking.
3. **Verify a sending domain** in Cloudflare (Email → Email Routing / Email Sending) and
   set the Worker variables under Settings → Variables:
   - `MAIL_FROM` - an address on the verified domain, e.g. `Mehedi Hasan <hello@mehedims.com>`
   - `MAIL_TO` - where enquiries should arrive
   - No API token or secret is needed for the binding.
4. Deploy. `POST https://your-domain/api/contact` now sends through the `EMAIL` binding.
5. **Resend fallback:** if you deploy the same Worker without the `send_email` binding, set
   `RESEND_API_KEY` (plus `MAIL_FROM`, `MAIL_TO`) as Worker variables and the Worker sends
   through Resend instead.

Test after deploy:

```bash
curl -i -X POST https://mehedims.com/api/contact \
  -H "Content-Type: application/json" \
  -d '{"name":"Test","email":"you@example.com","need":"VPS setup","message":"Hello from the contact form test."}'
# HTTP/2 200  {"ok":true}
```

Validate the bundle locally without deploying:

```bash
npm run build
npx wrangler deploy --dry-run
# lists the dist assets and "env.EMAIL (unrestricted)  Send Email"
```

Worker limits: the contact handler allows 5 messages per IP per hour (per isolate), checks a
honeypot field and validates name, email and message length before calling the binding.

## Cloudflare Pages

Use this instead of the Worker if you prefer Cloudflare Pages (for example with a Pages
project connected to the same repo).

1. Cloudflare Pages → Connect to Git.
2. Build command `npm run build`, output directory `dist`.
3. `functions/api/contact.js` is picked up automatically and served at `/api/contact`.
   `public/_headers` and `public/_redirects` (old `/case/*` URLs) are applied by Pages.
4. Environment variables: `RESEND_API_KEY`, `MAIL_FROM`, `MAIL_TO`.
   Pages Functions cannot open raw SMTP sockets, so this adapter uses Resend only.

Do not enable both the Workers build and a Pages project for the same domain - pick one.

## Vercel

1. <https://vercel.com/new> → import the repo. `vercel.json` sets the framework (`astro`),
   build command `npm run build`, output `dist`, long-lived cache headers and the old
   `/case/*` redirects.
2. `api/contact.js` is detected automatically and served at `/api/contact` (Node function).
3. Project → Settings → Environment Variables: add either `SMTP_*` or `RESEND_API_KEY`,
   plus `MAIL_FROM` and `MAIL_TO`.
4. Deploy and test the endpoint with the curl command above.

## Netlify

1. Import the repo in Netlify. `netlify.toml` sets the build (`npm run build` → `dist`),
   the functions directory, and the `/api/contact` redirect to `netlify/functions/contact.js`.
2. Site configuration → Environment variables: `SMTP_*` (or `RESEND_API_KEY`), `MAIL_FROM`,
   `MAIL_TO`.
3. Deploy. The function uses SMTP when configured, otherwise Resend.

## Node server / VPS

`server.mjs` serves `dist/` (clean URLs, 308 trailing-slash redirects, security and cache
headers, styled 404) and handles `POST /api/contact` from `resolveSender()`.

```bash
npm ci
npm run build
cp .env.example .env      # fill SMTP_* or RESEND_API_KEY, MAIL_FROM, MAIL_TO
npm start                 # → http://localhost:3000
```

Behind Caddy:

```caddyfile
mehedims.com {
  reverse_proxy 127.0.0.1:3000
}
```

Behind NGINX, proxy `/` to `http://127.0.0.1:3000` with `proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;`
(so the rate limiter sees real visitor IPs). Run it with systemd or PM2 and restart on deploy.
`npm run preview` is Astro's static preview only (no API; the form falls back to `mailto:`).

## Docker

```bash
docker build -t mehedi-portfolio .
docker run -d --name portfolio -p 3000:3000 --env-file .env mehedi-portfolio
```

The multi-stage build compiles the site with Node 22 and ships a slim runtime with only the
production dependency (`nodemailer`), `dist/`, `server.mjs` and `server/`.

## Render

`render.yaml` is a blueprint for a Node web service:

- Build command `npm ci && npm run build`, start command `node server.mjs`.
- Add the `SMTP_*` (or `RESEND_API_KEY`) and `MAIL_FROM` / `MAIL_TO` values in the Render
  dashboard after the first deploy (marked `sync: false` in the blueprint).

## Heroku

`app.json` and `Procfile` (`web: node server.mjs`) are included. Set the config vars
(`SMTP_*`, `MAIL_FROM`, `MAIL_TO`) with `heroku config:set ...`; the Node buildpack installs
dependencies and runs `npm run build` before starting `server.mjs`.

---

## Local testing

```bash
npm run build
npm test          # contact endpoint, adapters, Cloudflare Worker + EMAIL binding (mocked)
npm start         # with .env filled: real server at http://localhost:3000
```

- With no mail credentials in `.env`, `POST /api/contact` answers `503` with a clear
  "Sending is not set up on this server yet" message; nothing is sent and the form shows
  the error inline.
- With `npm run preview` (Astro static preview, no API) the form opens a pre-filled
  `mailto:` and shows the "Your email app should be opening…" panel with a copy button.

## Troubleshooting

| Symptom | Fix |
|---|---|
| 503 "Sending is not set up on this server yet" | No transport configured. Set `SMTP_HOST` / `SMTP_USER` / `SMTP_PASS`, or `RESEND_API_KEY`; on Workers make sure the `EMAIL` binding exists in `wrangler.toml` |
| Cloudflare Worker deploy says the name is wrong | `name` in `wrangler.toml` must match the Worker in the Cloudflare dashboard |
| Cloudflare Worker sends fail on the binding | `MAIL_FROM` must be on a verified sending domain in the Cloudflare account; `MAIL_TO` must be set as a Worker variable |
| Resend 403 / "domain is not verified" | Verify the sending domain in Resend, or use `onboarding@resend.dev` as `MAIL_FROM` for a test |
| Gmail "Username and Password not accepted" | Use a Google App Password for `SMTP_PASS`, not the account password |
| Form shows "Your email app should be opening…" on a deployed site | The page could not reach `/api/contact` (static-only host or wrong platform config). Check the adapter file and build logs |
| 429 "Too many messages" | Rate limit hit (5 per IP per hour per instance). Wait, or email directly |
| Vercel 404 on `/api/contact` | `api/contact.js` must exist at the repo root and be deployed with the project; set the mail env vars and redeploy |
