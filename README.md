<div align="center">

# mehedi hasan.

**A fast, premium personal portfolio for Mehedi Hasan - Web Developer & Support Engineer.**

[![Live site](https://img.shields.io/badge/live-mehedims.com-155cee?style=for-the-badge)](https://mehedims.com)
[![CI](https://github.com/asma019/Mehedi-Developer-Portfolio/actions/workflows/ci.yml/badge.svg)](https://github.com/asma019/Mehedi-Developer-Portfolio/actions/workflows/ci.yml)
[![Astro](https://img.shields.io/badge/Astro-7.5-ff5d01?style=for-the-badge&logo=astro&logoColor=white)](https://astro.build)
[![License](https://img.shields.io/badge/license-MIT-2ea44f?style=for-the-badge)](LICENSE)

[Live site](https://mehedims.com) · [Services](https://mehedims.com/services/) · [Work](https://mehedims.com/work/) · [Notes](https://mehedims.com/blog/) · [CV](https://mehedims.com/Mehedi-Hasan-CV.pdf)

</div>

![Home page](docs/screens/home-hero.png)

I build fast websites that stay fast - the frontend, the WordPress performance and the
hosting, DNS and support that keep them reliable long after launch. This repo is that
portfolio: a static Astro site, hand-written CSS, no UI framework, a working contact form
that sends real email on every major host, and a two-page CV generated from HTML.

## Highlights

- **18 static pages** - home, services index, 8 dedicated service pages, work index,
  Tools.BD case study, notes index, 4 articles and a styled 404. Plus RSS, sitemap,
  `llms.txt` and `llms-full.txt`.
- **A contact form that actually sends** - `POST /api/contact` with validation, a honeypot
  and a rate limit (5 per IP per hour). Adapters for Cloudflare Workers (Cloudflare Email
  Sending binding), Cloudflare Pages, Vercel, Netlify, Render, Docker and any Node host;
  SMTP via nodemailer or Resend. On a static-only host the form falls back to a pre-filled
  `mailto:` with a copy button.
- **Design system of its own** - hairline blueprint frame with rivets, navy-to-electric-blue
  palette, Figtree, word-by-word reveals, animated isometric SVG illustrations, a WebGL
  cloud-sky hero with a CSS fallback, orbit + tool wall, mega menu, mobile sheet and view
  transitions. Modelled on the feel of [cart.care](https://cart.care/); no assets or copy
  were taken from it.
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

| Home hero | Mega menu |
|:---:|:---:|
| <img src="docs/screens/home-hero.png" alt="Home hero with WebGL sky, big headline and calls to action" width="100%"> | <img src="docs/screens/mega-menu.png" alt="Services mega menu with eight service links" width="100%"> |
| **What I do** | **Hosting service page** |
| <img src="docs/screens/home-services.png" alt="Compact service tiles with animated isometric illustrations" width="100%"> | <img src="docs/screens/service-hosting.png" alt="Hosting and servers service page hero" width="100%"> |
| **Photo banner** | **Toolbox orbit and tool wall** |
| <img src="docs/screens/home-banner.png" alt="Photo banner with cut-out portrait on a blue panel" width="100%"> | <img src="docs/screens/home-stack-backend.png" alt="Stack orbit and 32-tile tool wall" width="100%"> |
| **Tools.BD case study** | **Notes article** |
| <img src="docs/screens/case-tools-bd.png" alt="Tools.BD case study page" width="100%"> | <img src="docs/screens/article.png" alt="Notes article page with table of contents" width="100%"> |
| **Mobile** | **Contact form sent state** |
| <img src="docs/screens/mobile-services.png" alt="Service page and services index at 390 px" width="100%"> | <img src="docs/screens/contact-sent.png" alt="Contact form success panel after sending" width="100%"> |

### CV

<p align="center">
  <img src="docs/screens/cv-page-1.png" alt="CV page 1" width="360">
  &nbsp;&nbsp;
  <img src="docs/screens/cv-page-2.png" alt="CV page 2" width="360">
</p>

More captures live in [`docs/screens/`](docs/screens/) - every page, mobile views, the
drawer, the service pages, the contact states and the CV.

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
| Icons & art | Hand-drawn 24 px icon set, 8 generated animated isometric SVGs, brand marks from Simple Icons |
| Mail | [nodemailer](https://nodemailer.com/) (SMTP), Resend HTTP API, Cloudflare Email Sending binding |
| PDF | Playwright Chromium via `scripts/gen-cv.mjs` |
| Tests | Node's built-in test runner (`node --test`), no extra test deps |
| Hosting | Cloudflare Workers/Pages, Vercel, Netlify, Render, Docker, any Node host |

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

## Contact form & email

The form validates in the browser, then `POST`s JSON to `/api/contact`. The endpoint:

- validates name, email, need and a message of 10+ characters,
- ignores submissions that fill the hidden honeypot (`company-url`, sent as `website`),
- rate-limits to 5 messages per IP per hour (per instance),
- sends a branded HTML + plain-text email with the visitor as reply-to,
- returns JSON (`{ ok: true }` or `{ ok: false, error }`).

| Where it runs | Adapter | Transport | Set in dashboard |
|---|---|---|---|
| **Cloudflare Workers** (Static Assets) | `worker/index.js` + `wrangler.toml` | Cloudflare Email Sending binding (`EMAIL`), Resend fallback | `MAIL_FROM`, `MAIL_TO` (binding needs no token) |
| **Cloudflare Pages** | `functions/api/contact.js` | Resend HTTP API | `RESEND_API_KEY`, `MAIL_FROM`, `MAIL_TO` |
| **Vercel** | `api/contact.js` + `vercel.json` | SMTP (nodemailer) or Resend | `SMTP_*` or `RESEND_API_KEY`, `MAIL_FROM`, `MAIL_TO` |
| **Netlify** | `netlify/functions/contact.js` + `netlify.toml` | SMTP or Resend | same |
| **Node / VPS / Render / Docker / Heroku** | `server.mjs` (`npm start`) | SMTP or Resend | `.env` or `SMTP_*` / `RESEND_API_KEY` |

Cloudflare's `wrangler.toml` declares the sending binding and the Worker, so the default
Cloudflare deploy sends mail through Cloudflare itself without an API token:

```toml
[[send_email]]
name = "EMAIL"
remote = true
```

If no backend is reachable (Astro preview, or a static-only host), the form opens the
visitor's mail app with a pre-filled message and shows a "copy message" panel.

Step-by-step instructions for every platform, environment variable tables and
troubleshooting live in **[docs/DEPLOYMENT.md](docs/DEPLOYMENT.md)**. `.env.example` lists
the SMTP (Gmail App Password, Zoho, Brevo, SendGrid, Mailgun) and Resend options.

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

## Deploy

The site builds fully static into `dist/`. Every platform is pre-wired:

- **Cloudflare Workers** - build `npm run build`, deploy `npx wrangler deploy`.
  `wrangler.toml` sets static assets, the `404-page` handler and the `EMAIL` binding.
- **Cloudflare Pages** - build `npm run build`, output `dist`; `functions/api/contact.js`,
  `public/_headers` and `public/_redirects` are picked up automatically.
- **Vercel** - import the repo; `vercel.json` sets the Astro framework preset, cache headers
  and old `/case/*` redirects; `api/contact.js` is deployed as a Node function.
- **Netlify** - `netlify.toml` sets build, functions, `/api/contact` redirect and headers.
- **Render** - `render.yaml` blueprint for `node server.mjs`.
- **Docker** - multi-stage `Dockerfile`; `docker run -p 3000:3000 --env-file .env ...`.
- **Any Node host** - `npm ci && npm run build && npm start`.

CI (`.github/workflows/ci.yml`) installs, runs the tests and builds the site on every push
and pull request. The Cloudflare Worker bundle is validated with
`npx wrangler deploy --dry-run`.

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
├─ public/                  fonts, art, tech icons, screenshots, og, CV, favicons, manifest,
│                           robots.txt, llms.txt, _headers, _redirects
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
├─ docs/                    DEPLOYMENT.md, DESIGN.md, brand/, screens/ (34 reference captures)
├─ .github/workflows/ci.yml
└─ LICENSE (MIT)
```

## Quality checks

Built into the repo:

- `npm test` - 8 tests covering validation, honeypot, rate limiting, header-injection
  flattening, the Resend payload, the Cloudflare `EMAIL` binding, the Worker's
  `/api/contact` route, and the Cloudflare Pages / Netlify / Vercel adapters.
- Responsive audit across 18 pages × 12 widths (320, 360, 390, 480, 600, 768, 900, 1024,
  1180, 1280, 1440, 1920 px): no document overflow, no broken images, no console errors
  (apart from the expected 404 status on the 404 page).
- `prefers-reduced-motion` disables every animation and auto-run; `data-still` on `<html>`
  does the same for screenshots and tests.

## License

[MIT](LICENSE) © Mehedi Hasan.

The code is open source - fork it, learn from it, adapt it. If you deploy your own version,
replace the personal content first: name, photos, CV, project screenshots, case studies,
notes and contact details. The design reference is [cart.care](https://cart.care/); no
assets or copy from it are included here.

## Credits

- Fonts: [Figtree](https://fonts.google.com/specimen/Figtree) (SIL Open Font License).
- Tech logos: [Simple Icons](https://simpleicons.org/) brand marks, used nominatively;
  PowerDNS mark drawn from its wordmark dots, CloudPanel mark from its public logo,
  WHMCS logomark and LiteSpeed mark from their public sites.
- Project names, screenshots and client work (Tools.BD, CodeXSell, AsiaBio Link, BuyAPet UK,
  Zeely Realty, Diploma ICU, Saajkonna) belong to their respective owners / Mehedi's work.
