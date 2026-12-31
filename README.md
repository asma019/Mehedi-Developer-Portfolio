<div align="center">

# mehedi hasan.

**A fast, premium personal portfolio for Mehedi Hasan - Web Developer & Support Engineer.**

[![Live site](https://img.shields.io/badge/live-mehedims.com-155cee?style=for-the-badge)](https://mehedims.com)
[![CI](https://github.com/asma019/Mehedi-Developer-Portfolio/actions/workflows/ci.yml/badge.svg)](https://github.com/asma019/Mehedi-Developer-Portfolio/actions/workflows/ci.yml)
[![Astro](https://img.shields.io/badge/Astro-7.5-ff5d01?style=for-the-badge&logo=astro&logoColor=white)](https://astro.build)
[![Node](https://img.shields.io/badge/Node-%3E%3D22.23.4-339933?style=for-the-badge&logo=node.js&logoColor=white)](package.json)
[![License](https://img.shields.io/badge/license-MIT-2ea44f?style=for-the-badge)](LICENSE)

[Live site](https://mehedims.com) · [Services](https://mehedims.com/services/) · [Work](https://mehedims.com/work/) · [Notes](https://mehedims.com/blog/) · [CV](https://mehedims.com/Mehedi-Hasan-CV.pdf)

</div>

![Home page](docs/screens/home-hero.png)

I build fast websites that stay fast - the frontend, the WordPress performance and the
hosting, DNS and support that keep them reliable long after launch. This repo is that
portfolio: a static Astro site with hand-written CSS, no UI framework, a working contact
form that sends real email on every major host, and a two-page CV generated from HTML.

## Table of contents

- [Highlights](#highlights)
- [Screenshots](#screenshots)
- [Pages](#pages)
- [Tech stack](#tech-stack)
- [Quick start](#quick-start)
- [Contact form and email](#contact-form-and-email)
- [Deploy options](#deploy-options)
- [Editing content](#editing-content)
- [Project structure](#project-structure)
- [Quality checks](#quality-checks)
- [Contributing](#contributing)
- [Security](#security)
- [License](#license)
- [Credits](#credits)

## Highlights

- **18 static pages** - home, services index, 8 dedicated service pages, work index,
  Tools.BD case study, notes index, 4 articles and a styled 404. Plus RSS, sitemap,
  `llms.txt` and `llms-full.txt`.
- **A contact form that actually sends** - `POST /api/contact` with validation, a honeypot
  and a rate limit (5 per IP per hour). Adapters for Cloudflare Workers (Cloudflare Email
  Sending binding), Cloudflare Pages, Vercel, Netlify, Render, Docker, Heroku and any Node
  host; SMTP via nodemailer or Resend. The notification email is styled like the site and
  sets the visitor as Reply-To, so one click on Reply answers them directly. On a
  static-only host the form falls back to a pre-filled `mailto:` with a copy button.
- **Original design system** - hairline blueprint frame with rivets, navy-to-electric-blue
  palette, Figtree type, word-by-word reveals, hand-built animated isometric SVG
  illustrations, a WebGL cloud-sky hero with a CSS fallback, orbit + tool wall, mega menu,
  mobile sheet and view transitions. Every illustration, icon, layout and line of copy in
  this repo was made for this site.
- **SEO complete** - unique titles and descriptions, canonical URLs, Open Graph + Twitter
  cards with per-page 1200x630 images, JSON-LD (`Person`, `WebSite`, `ProfilePage`,
  `Service`, `FAQPage`, `CollectionPage`, `CreativeWork`, `Blog`, `BlogPosting`,
  `BreadcrumbList`), sitemap with priorities, robots, RSS and `llms.txt`.
- **CV generator** - `scripts/cv/cv.html` (A4, two pages, brand header, timeline, selected
  work, skills, education) rendered to `public/Mehedi-Hasan-CV.pdf` with Playwright
  Chromium (`npm run cv`). Tagged PDF with bookmarks, embedded fonts, live links, and it
  refuses to write if a page overflows.
- **Fast and responsive** - inline CSS per page, ~11 KB boot script, lazy images with
  dimensions, WebP screenshots, no trackers. Audited on all 18 pages from 320 px to 1920 px:
  no horizontal overflow, no broken images. Local lab run (Chromium, 4x CPU throttle,
  ~1.6 Mbps / 150 ms): home LCP ~0.5 s, CLS 0, no long tasks.

## Screenshots

### Top of the site

| Home hero | Mega menu |
|:---:|:---:|
| <img src="docs/screens/home-hero.png" alt="Home hero with WebGL sky, big headline and calls to action" width="100%"> | <img src="docs/screens/mega-menu.png" alt="Services mega menu with eight service links" width="100%"> |
| **What I do** | **Hosting service page** |
| <img src="docs/screens/home-services.png" alt="Compact service tiles with animated isometric illustrations" width="100%"> | <img src="docs/screens/service-hosting.png" alt="Hosting and servers service page hero" width="100%"> |
| **Photo banner** | **Toolbox: Hosting tab** |
| <img src="docs/screens/home-banner.png" alt="Photo banner with cut-out portrait on a blue panel" width="100%"> | <img src="docs/screens/home-stack-hosting.png" alt="Toolbox orbit with AlmaLinux, PowerDNS and the Hosting tab selected" width="100%"> |
| **Tools.BD case study** | **Notes article** |
| <img src="docs/screens/case-tools-bd.png" alt="Tools.BD case study page" width="100%"> | <img src="docs/screens/article.png" alt="Notes article page with table of contents" width="100%"> |
| **Services index** | **Work index** |
| <img src="docs/screens/services-index.png" alt="Services index page" width="100%"> | <img src="docs/screens/work-index.png" alt="Work index with filter chips and project cards" width="100%"> |

### Homepage, section by section

| Featured Tools.BD | Selected work |
|:---:|:---:|
| <img src="docs/screens/home-featured.png" alt="Featured Tools.BD section with browser mock" width="100%"> | <img src="docs/screens/home-work.png" alt="Selected work grid with project screenshots" width="100%"> |
| **About + profile card** | **Process: 5 steps** |
| <img src="docs/screens/home-about.png" alt="About section with profile card and avatar" width="100%"> | <img src="docs/screens/home-process.png" alt="Five-step process section" width="100%"> |
| **Toolbox + tool wall** | **Experience** |
| <img src="docs/screens/home-stack-backend.png" alt="Stack orbit and 32-tile tool wall" width="100%"> | <img src="docs/screens/home-experience.png" alt="Experience timeline with company logos" width="100%"> |
| **Education** | **Notes** |
| <img src="docs/screens/home-education.png" alt="Education and certification section" width="100%"> | <img src="docs/screens/home-notes.png" alt="Notes preview grid" width="100%"> |
| **FAQ** | **Contact** |
| <img src="docs/screens/home-faq.png" alt="FAQ accordion" width="100%"> | <img src="docs/screens/home-contact.png" alt="Contact section with form and contact tiles" width="100%"> |
| **Message sent state** | **Server error state** |
| <img src="docs/screens/contact-sent.png" alt="Contact form success panel after sending" width="100%"> | <img src="docs/screens/contact-error.png" alt="Contact form inline error with the message kept" width="100%"> |
| **Footer** | |
| <img src="docs/screens/home-footer.png" alt="Footer with contact strip, link columns and giant wordmark" width="100%"> | |

### Inner pages

| DNS service page | Frontend service page |
|:---:|:---:|
| <img src="docs/screens/service-dns.png" alt="Domains, DNS and email service page" width="100%"> | <img src="docs/screens/service-page.png" alt="Frontend development service page hero" width="100%"> |
| **Service intro + illustration** | **What's included grid** |
| <img src="docs/screens/service-intro.png" alt="Service intro with deliverables, chips and animated illustration" width="100%"> | <img src="docs/screens/service-included.png" alt="Six included cards in a hairline grid" width="100%"> |
| **Notes index** | |
| <img src="docs/screens/blog-index.png" alt="Notes index page" width="100%"> | |

### Mobile (390 px)

| Home hero | Photo banner |
|:---:|:---:|
| <img src="docs/screens/mobile-hero.png" alt="Home page on a phone" width="100%"> | <img src="docs/screens/mobile-banner.png" alt="Photo banner on a phone" width="100%"> |
| **Menu drawer** | **Services accordion** |
| <img src="docs/screens/mobile-sheet.png" alt="Mobile menu drawer" width="100%"> | <img src="docs/screens/mobile-sheet-services.png" alt="Mobile services accordion with All services link" width="100%"> |
| **Service page** | **Services index** |
| <img src="docs/screens/mobile-service.png" alt="Mobile service page included cards" width="100%"> | <img src="docs/screens/mobile-services.png" alt="Mobile services index" width="100%"> |
| **Toolbox** | |
| <img src="docs/screens/mobile-stack.png" alt="Mobile toolbox orbit" width="100%"> | |

### Email notification

The enquiry email is styled like the site and sets the visitor as Reply-To, so Gmail's (or any client's) Reply button answers them directly. It also carries a one-click "Reply to ..." mailto button.

<p align="center">
  <img src="docs/screens/email-enquiry.png" alt="Contact form email notification with Reply-To and a Reply button" width="560">
</p>

### CV

<p align="center">
  <img src="docs/screens/cv-page-1.png" alt="CV page 1" width="360">
  &nbsp;&nbsp;
  <img src="docs/screens/cv-page-2.png" alt="CV page 2" width="360">
</p>

All 38 reference captures live in [`docs/screens/`](docs/screens/).

## Pages

| Route | What it is |
|---|---|
| `/` | Hero, stats, statement, tech marquee, 8 compact service tiles + CTA, featured Tools.BD, selected work, photo banner, about + profile card, 5-step process, stack orbit + tool wall, experience, education, notes, FAQ, contact form, footer |
| `/services/` | Services index - 8 tiles with animated illustrations |
| `/services/<slug>/` | Dedicated page per service: hero with outcomes, intro + large animated illustration, deliverables, 6 "What's included" cards, process, related work, related notes, FAQ, contact |
| `/work/` | All 7 projects with filter chips (All · Full-stack · WordPress · Platform · Performance) |
| `/work/tools-bd/` | Tools.BD case study (problem → what it does → how it's built → results) |
| `/blog/` | Notes index (4 posts) |
| `/blog/<slug>/` | Article with sticky "On this page" TOC and reading highlight |
| `/Mehedi-Hasan-CV.pdf` | Two-page CV PDF generated from `scripts/cv/cv.html` |
| `/rss.xml` | RSS feed for Notes |
| `/404.html` | Friendly not-found page |

Service pages: `/services/frontend/`, `/backend/`, `/wordpress/`, `/speed/`, `/hosting/`,
`/support/`, `/product/`, `/dns/`.

## Tech stack

| Layer | Choice |
|---|---|
| Framework | **Astro 7.5** static output (`output: "static"`) + `@astrojs/sitemap` |
| Styles | Hand-written CSS, **one inline `<style>` per page** (`build.inlineStylesheets: "always"`) |
| Scripts | Vanilla TypeScript modules, lazy-loaded with `IntersectionObserver`; **no React/Vue/Svelte** |
| Fonts | [Figtree](https://fonts.google.com/specimen/Figtree) variable (OFL), self-hosted, preloaded |
| Icons & art | Hand-drawn 24 px icon set, generated animated isometric SVGs, brand marks from Simple Icons |
| Mail | [nodemailer](https://nodemailer.com/) (SMTP), Resend HTTP API, Cloudflare Email Sending binding |
| PDF | Playwright Chromium via `scripts/gen-cv.mjs` |
| Tests | Node's built-in test runner (`node --test`), no extra test deps |
| Hosting | Cloudflare Workers/Pages, Vercel, Netlify, Render, Docker, Heroku, any Node host |

Runtime requirement: **Node >= 22.23.4**.

## Quick start

```bash
git clone https://github.com/asma019/Mehedi-Developer-Portfolio.git
cd Mehedi-Developer-Portfolio
npm install

npm run dev        # dev server with HMR → http://localhost:4321
npm run build      # static build → dist/
npm run preview    # static preview → http://localhost:4325 (form falls back to mailto)
npm test           # contact endpoint + platform adapter tests
npm start          # Node server: dist/ + POST /api/contact → http://localhost:3000
npm run cv         # regenerate public/Mehedi-Hasan-CV.pdf + docs/screens/cv-page-*.png
```

- `npm run cv` needs a Chromium build once: `npx playwright install chromium`.
- `npm start` reads `.env` (copy `.env.example`); without mail credentials the API answers
  `503` with a clear "not set up" message instead of failing silently.

## Contact form and email

The form validates in the browser, then `POST`s JSON to `/api/contact`. The endpoint:

- validates name, email, need and a message of 10+ characters,
- ignores submissions that fill the hidden honeypot (`company-url`, sent as `website`),
- rate-limits to 5 messages per IP per hour (per instance),
- sends a site-styled HTML + plain-text email: navy dot-grid hero with the blue logo tile
  and wordmark, hairline rules with rivets, blue square eyebrows, a message block, a
  gradient Reply button and the navy footer,
- sets the visitor as Reply-To (Cloudflare binding `replyTo`, Resend `reply_to`, SMTP
  `Reply-To`) so a single click on Reply answers them directly - the email also has a
  pre-filled `mailto:` Reply button,
- returns JSON (`{ ok: true }` or `{ ok: false, error }`).

| Where it runs | Adapter | Transport | Set in dashboard |
|---|---|---|---|
| **Cloudflare Workers** (Static Assets) | `worker/index.js` + `wrangler.toml` | Cloudflare Email Sending binding (`EMAIL`), Resend fallback | `MAIL_FROM`, `MAIL_TO` (binding needs no token) |
| **Cloudflare Pages** | `functions/api/contact.js` | Resend HTTP API | `RESEND_API_KEY`, `MAIL_FROM`, `MAIL_TO` |
| **Vercel** | `api/contact.js` + `vercel.json` | SMTP (nodemailer) or Resend | `SMTP_*` or `RESEND_API_KEY`, `MAIL_FROM`, `MAIL_TO` |
| **Netlify** | `netlify/functions/contact.js` + `netlify.toml` | SMTP or Resend | same |
| **Render / Node / VPS / Docker / Heroku** | `server.mjs` (`npm start`) | SMTP or Resend | `.env` or `SMTP_*` / `RESEND_API_KEY` |

If no backend is reachable (Astro preview, or a static-only host), the form opens the
visitor's mail app with a pre-filled message and shows a "copy message" panel.

Cloudflare's `wrangler.toml` declares the sending binding and the Worker, so the default
Cloudflare deploy sends mail through Cloudflare itself without an API token:

```toml
[[send_email]]
name = "EMAIL"
remote = true
```

`.env.example` lists all keys with Gmail App Password, Zoho, Brevo, SendGrid, Mailgun and
Resend examples. Step-by-step platform instructions and troubleshooting live in
**[docs/DEPLOYMENT.md](docs/DEPLOYMENT.md)**.

## Deploy options

The build is fully static (`dist/`) and every major host is pre-wired. Pick one per domain.

### Cloudflare Workers (with Cloudflare Email binding) - recommended

1. Verify your sending domain in Cloudflare (Email Routing / Email Sending).
2. Connect the repo in **Cloudflare Workers Builds**: build command `npm run build`,
   deploy command `npx wrangler deploy`. Or deploy from the CLI after `npm run build`:
   `npx wrangler deploy`.
3. `wrangler.toml` sets static assets from `dist`, the styled 404 page and the `EMAIL`
   binding. Set Worker variables `MAIL_FROM` (address on the verified domain) and
   `MAIL_TO`. No API token is needed.
4. `name = "mehedi-developer-portfolio"` must match the Worker name in the Cloudflare
   dashboard - change it after forking.

Prefer Resend? Remove the `[[send_email]]` block and add `RESEND_API_KEY` (plus
`MAIL_FROM`, `MAIL_TO`) as Worker variables; the Worker falls back to Resend automatically.

### Cloudflare Pages

Connect the repo in Cloudflare Pages, build command `npm run build`, output directory
`dist`. `functions/api/contact.js` is served at `/api/contact` automatically;
`public/_headers` and `public/_redirects` apply. Set `RESEND_API_KEY`, `MAIL_FROM` and
`MAIL_TO`. Pages Functions cannot open raw SMTP sockets, so this adapter uses Resend only.

### Vercel

Import the repo at [vercel.com/new](https://vercel.com/new). `vercel.json` locks the Astro
framework preset, build command, cache headers and the old `/case/*` redirects.
`api/contact.js` is deployed as a Node function at `/api/contact`. Add either `SMTP_*`
(`SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASS`) or `RESEND_API_KEY`,
plus `MAIL_FROM` and `MAIL_TO`, in Project → Settings → Environment Variables, then
redeploy.

### Netlify

Import the repo. `netlify.toml` sets the build (`npm run build` → `dist`), the functions
directory, the `/api/contact` redirect to `netlify/functions/contact.js` and the old
`/case/*` redirects. Add `SMTP_*` (or `RESEND_API_KEY`), `MAIL_FROM` and `MAIL_TO` under
Site configuration → Environment variables.

### Render

`render.yaml` is a blueprint for a Node web service: build `npm ci && npm run build`,
start `node server.mjs`. After the first deploy, add `SMTP_*` (or `RESEND_API_KEY`),
`MAIL_FROM` and `MAIL_TO` in the Render dashboard.

### Docker

```bash
docker build -t mehedi-portfolio .
docker run -d --name portfolio -p 3000:3000 --env-file .env mehedi-portfolio
```

The multi-stage build compiles the site on Node 22 and ships a slim runtime with `dist/`,
`server.mjs`, `server/` and only the production dependency (`nodemailer`).

### Node / VPS

```bash
npm ci && npm run build
cp .env.example .env    # SMTP_* or RESEND_API_KEY, MAIL_FROM, MAIL_TO
npm start               # http://localhost:3000
```

Put Caddy or NGINX in front for TLS and pass `X-Forwarded-For` (so the rate limiter sees
real visitor IPs). A Caddyfile is one block:

```caddyfile
mehedims.com {
  reverse_proxy 127.0.0.1:3000
}
```

`server.mjs` serves `dist/` with clean URLs, 308 trailing-slash redirects, security
headers, cache headers and the styled 404.

### Heroku

`app.json` and `Procfile` (`web: node server.mjs`) are included. Create the app, set the
config vars and push:

```bash
heroku create
heroku config:set SMTP_HOST=smtp.example.com SMTP_PORT=587 SMTP_SECURE=false \
  SMTP_USER=you@example.com SMTP_PASS=your-app-password \
  MAIL_FROM="Mehedi Hasan <hello@mehedims.com>" MAIL_TO=hello@mehedims.com
git push heroku main
```

The Node buildpack installs dependencies and runs `npm run build` before starting
`server.mjs`.

### After deploying

Test the endpoint once with a real address:

```bash
curl -i -X POST https://mehedims.com/api/contact \
  -H "Content-Type: application/json" \
  -d '{"name":"Test","email":"you@example.com","need":"VPS setup","message":"Hello from the contact form test."}'
# HTTP/2 200  {"ok":true}
```

Per-platform details, environment variable tables and a troubleshooting table are in
**[docs/DEPLOYMENT.md](docs/DEPLOYMENT.md)**.

## Editing content

Almost everything editable lives in **`src/data/`**:

- `site.ts` - hero, stats, services, featured project, projects, about, process, stack,
  experience, education, FAQ, contact copy, footer, profile, email parts.
- `servicePages.ts` - the copy for each `/services/<id>/` page (keyed by the service `id`).
- `posts.ts` - the notes (typed blocks: `p`, `h2`, `list`, `code`, `quote`).
- `cases.ts` - case studies (currently Tools.BD).

Other things worth knowing:

- **Design tokens** are at the top of `src/styles/base.css` (`--blue`, `--ink`, `--line`, ...).
- **Service illustrations:** edit `scripts/gen-art.mjs` and run `node scripts/gen-art.mjs`
  to regenerate `src/art/*.svg`, `public/art/*.svg` and `src/styles/art-anim.css`.
- **CV:** edit `scripts/cv/cv.html`, run `npm run cv`.
- **Avatars:** `public/img/people/mehedi.webp` is the transparent cut-out for the banner;
  circular avatars use `public/img/people/mehedi-avatar-sm.webp` (`profile.avatar`). The
  CV keeps the 800 px `mehedi-avatar.webp` for print.
- **Project screenshots:** WebP, 1280x800, in `public/img/screens/`.
- **OG images:** `scripts/og.html` holds the template (copy it into `dist/` and open it with
  query params to capture new ones); existing images live in `public/og.jpg` and
  `public/img/og/`.

## Project structure

```
portfolio/
├─ astro.config.mjs         site, inline stylesheets, prefetch, sitemap
├─ server.mjs               Node server: dist/ + POST /api/contact
├─ server/                  contact-core.mjs, email-template.mjs, send-smtp.mjs,
│                           send-resend.mjs, send-email-binding.mjs, mailer.mjs
├─ worker/index.js          Cloudflare Worker (static assets + EMAIL binding)
├─ wrangler.toml            Cloudflare Workers config (assets, 404-page, send_email)
├─ functions/api/contact.js Cloudflare Pages Function (Resend)
├─ api/contact.js           Vercel Function (SMTP / Resend)
├─ netlify/functions/contact.js  + netlify.toml
├─ vercel.json, render.yaml, Dockerfile, Procfile, app.json
├─ .env.example             SMTP / Resend / address config
├─ tests/contact.test.mjs   endpoint, adapters, Worker + EMAIL binding tests
├─ public/                  fonts, art, tech icons, screenshots, og, CV, email (logo + dot tile),
│                           favicons, manifest, robots.txt, llms.txt, _headers, _redirects
├─ scripts/
│  ├─ gen-art.mjs           animated isometric service illustration generator
│  ├─ gen-cv.mjs            renders scripts/cv/cv.html → public/Mehedi-Hasan-CV.pdf
│  ├─ cv/cv.html            CV layout source (A4, 2 pages, Figtree, print CSS)
│  ├─ og.html               OG image template (1200x630)
│  └─ mobile-preview.html   390 px two-iframe QA harness
├─ src/
│  ├─ art/                  generated inline SVGs for the service cards
│  ├─ components/           Header, Footer, Contact, Icon, Logo, Arrow, Words, Steps, Cards...
│  ├─ data/                 site.ts, servicePages.ts, posts.ts, cases.ts
│  ├─ layouts/Base.astro    meta, OG/Twitter, JSON-LD, chrome, scripts
│  ├─ lib/                  schema.ts (JSON-LD), arts.ts, email.ts (XOR), text.ts, md.ts
│  ├─ pages/                index, services/, work/, blog/, rss.xml.ts, llms-full.txt.ts, 404
│  ├─ scripts/              main.ts + lazy modules (sky, word-swap, steps, orbit, faq, filter, form...)
│  └─ styles/               base.css, home.css, pages.css, art-anim.css (generated)
├─ docs/                    DEPLOYMENT.md, DESIGN.md, brand/, screens/ (38 reference captures)
├─ .github/workflows/ci.yml
└─ LICENSE (MIT)
```

## Quality checks

Built into the repo:

- `npm test` - 8 tests covering validation, honeypot, rate limiting, header-injection
  flattening, the Resend payload, the Cloudflare `EMAIL` binding, the Worker's
  `/api/contact` route, and the Cloudflare Pages / Netlify / Vercel adapters.
- `npx wrangler deploy --dry-run` - validates the Worker bundle, static assets and the
  `EMAIL` binding without deploying.
- Responsive audit across 18 pages × 12 widths (320, 360, 390, 480, 600, 768, 900, 1024,
  1180, 1280, 1440, 1920 px): no document overflow, no broken images, no console errors
  (apart from the expected 404 status on the 404 page).
- `prefers-reduced-motion` disables every animation and auto-run; `data-still` on `<html>`
  does the same for screenshots and tests.
- CI (`.github/workflows/ci.yml`) runs `npm ci`, `npm test` and `npm run build` on every
  push and pull request.

## Contributing

Contributions, fixes and ideas are welcome. This is a personal portfolio, so content (name,
projects, notes, CV, photos) belongs to Mehedi - code, accessibility, performance and
deployment improvements are fair game.

1. **Open an issue first** for anything larger than a small fix, so the change can be
   discussed before you spend time on it.
2. Fork the repo and create a branch: `git checkout -b feat/short-description`.
3. Install and run locally: `npm install`, `npm run dev`.
4. Make your change. Keep the existing style:
   - no UI framework and no CSS framework - hand-written CSS with design tokens;
   - content edits go in `src/data/`, not hardcoded in templates;
   - keep the plain email address out of HTML/JS (templates use the XOR hex helper);
   - use plain `-` instead of em or en dashes in copy and docs;
   - every animation must respect `prefers-reduced-motion` and `data-still`;
   - if you add a form endpoint or adapter, keep the shared `server/contact-core.mjs` handler.
5. Check your work: `npm test`, `npm run build`, and click through the page at desktop and
   phone widths (no horizontal overflow).
6. Commit, push your branch and open a pull request. Include a screenshot or short note for
   visual changes and mention which platform you tested the contact endpoint on.

Ideas that would fit well: another real case study, a new note under `src/data/posts.ts`,
extra accessibility polish, or another hosting adapter that uses `server/contact-core.mjs`.

Please do not commit real credentials, `.env` files or client data. For personal content
changes, open an issue first.

## Security

- Please **do not** report security issues in public issues. Use GitHub's private
  vulnerability reporting on the Security tab, or the contact form at
  [mehedims.com](https://mehedims.com/#contact).
- Never commit `.env` or real SMTP / Resend credentials; `.env` is git-ignored and
  `.env.example` is the template.
- The contact endpoint validates and rate-limits input and protects against header
  injection; keep the honeypot field and the rate limit when adapting it.
- The email address is never shipped as plain text in the site's HTML or JS bundles; it is
  encoded at build time and decoded in the browser.

## License

[MIT](LICENSE) © Mehedi Hasan.

The code is open source - fork it, learn from it, adapt it. If you deploy your own version,
replace the personal content first: name, photos, CV, project screenshots, case studies,
notes and contact details.

## Credits

- Fonts: [Figtree](https://fonts.google.com/specimen/Figtree) (SIL Open Font License).
- Tech logos: [Simple Icons](https://simpleicons.org/) brand marks, used nominatively;
  PowerDNS mark drawn from its wordmark dots, CloudPanel mark from its public logo, WHMCS
  logomark and LiteSpeed mark from their public sites.
- Project names, screenshots and client work (Tools.BD, CodeXSell, AsiaBio Link, BuyAPet UK,
  Zeely Realty, Diploma ICU, Saajkonna) belong to their respective owners / Mehedi's work.
- Everything else - layout, design system, illustrations, icons, copy and code - is original
  to this project.
