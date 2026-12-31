# Design doc - Mehedi Hasan portfolio (2026 rebuild)

## Intent & why

A portfolio for Mehedi Hasan built from the ground up with a premium, engineered feel, using
his own real content and assets from `mehedims.com`. Goal: a site that reads as senior, reliable
and technical - "I build fast websites that stay fast" - and converts visitors into enquiries
(contact form, email, phone, CV, project visits).

## Goals / non-goals

**Goals**
- Signature design language: hairline frame + rivets, electric blue on ink,
  compact radii, blue-tinted shadows, word-by-word reveals, isometric service art, a WebGL sky hero,
  sticky shrinking glass nav + mega menu, floating pill, footer wordmark, marquee, orbit, steps, FAQ, lead card.
- All real content from the old site, re-organised for a portfolio (no fabricated testimonials or metrics).
- Astro 7.5 static build, inline CSS, tiny vanilla JS, fast, accessible, SEO-complete.
- Original artwork, copy and an open font throughout.

**Non-goals**
- No CMS or database, no analytics/trackers; only a small stateless `/api/contact` mail endpoint for the contact form.
- No testimonial section (no real testimonials exist yet).
- No dark mode, no i18n (old site was English-only; BN pages not requested).
- No third-party theme, template or UI kit: every layout is built for this site's content, with
  original sections (work grid, experience, education, notes, case study, article page).

## Approaches considered

1. **Astro 7.5 static, inline CSS, vanilla TS modules** - ships near-zero JS, static pages + RSS,
   easy to host anywhere. **Chosen.**
2. Keep the existing Vite + React SPA and restyle it - would fight Tailwind/motion/three.js,
   heavy client bundle, weaker SEO and no real page URLs. Rejected.
3. Next.js - unnecessary server runtime for a static portfolio; heavier than a static build. Rejected.

## Content (source: old portfolio repo, kept truthful)

- Name: Mehedi Hasan · Web Developer & Support Engineer · Khulna, Bangladesh
- Contact: hello@mehedims.com · +880 1957 594446 · GitHub/asma019 · LinkedIn/mehedims1 · Upwork · Fiverr
- Hero: "I build fast websites that stay fast." + rotating phrases; pill swaps roles
- Stats: 4+ years · 15+ projects · 2 hosting brands · 7 featured projects
- 8 services (frontend, backend, WordPress, performance, hosting, support, product builds, DNS/email), each with a dedicated page at `/services/<id>/` and copy in `servicePages.ts`
- Featured project: Tools.BD + case study (`cases.ts`, unchanged copy)
- 7 projects from `content.ts` (Tools.BD + CodeXSell, AsiaBio Link, BuyAPet UK, Zeely Realty, Diploma ICU, Saajkonna)
- Experience (3 roles, logos), education (diploma, NSDA certificate, languages)
- 4 Notes from `posts.ts` (verbatim; one stale link `/case/tools-bd/` → `/work/tools-bd/`)
- FAQ (4 items), contact copy, socials
- Assets reused: profile photo (transparent cut-out webp, 941×847), 7 project screenshots, 2 company logos, CV PDF

## Design system (as implemented)

- Colours: `--blue #155cee`, `--blue2 #0b46c9`, `--navy #0d1b52`, `--ink #15171c`, `--mut #5a606b`,
  `--line #e4e7ec`, `--soft #f7f8fa`, `--aqua #46cfd6`, `--red #e5484d`, `--ok #12a06a`, footer `#0a1438`.
  Sky: `#1b6fe0 → #8cc6fb 34% → #d9edff 66% → #fff 97%`.
- Type: **Figtree** (OFL) variable 300-900, self-hosted; body 17/1.55; H1 clamp(38,6vw,80) at −0.045em;
  H2 clamp(30,3.5vw,44) at −0.035em; H3 19/600; no uppercase labels.
- Frame: `.w` max 1280 with 1 px side borders; every `.sec`/`.sp` rule has 12 px rivet circles; `.sp` spacers;
  `.dots` 10 px dot grid; `.igr` cursor-following 46 px glow grid with glass tiles.
- Buttons `.b1/.b2/.b3`, `.ar` arrow swap, `.shm` shine, `.pill` shimmer.
- Motion: house curve `cubic-bezier(.22,1,.36,1)`; heading words rise/blur 24 ms stagger; `.rv` blocks 90 ms stagger;
  `.lw` scroll-linked sentence (opacity .2 → 1); counters 1.4 s; marquee 90 s with hover slow-to-12%;
  word-swap 900 ms; steps 3.2 s; orbit tabs 5.5 s + 76 s/118 s rings; FAQ 600 ms grid-rows;
  `prefers-reduced-motion` + `data-still` disable everything.
- Breakpoints: 1060, 860, 760, 700, 640, 560, 380.

## Homepage IA (top → bottom)

Promo bar → floating glass nav (+ mega menu, mobile sheet) → hero (WebGL sky, word pill, rotating H1,
CTAs, note, CV/social links) → stats → scroll statement → tech marquee → services grid (8 + CTA card) →
featured Tools.BD (browser mock + 4 features) → selected work (6 cards + "see all") → photo banner →
about + profile card → process (5 auto steps) → stack (orbit tabs + 32-tile tool wall: 31 tools + CV) → experience →
education → notes (2×2) → FAQ (hover/click accordion) → contact (glow grid, contact tiles, form card) →
footer (contact strip, link columns, giant wordmark) → floating email pill, bottom veil.

Inner pages: page hero `.ph` (sky + crumbs), services index + service pages (see below), work filters, case study
(shot + sticky meta + sections + results), notes index, article (byline, TOC with active highlight, code/quote/list
styles), 404.

## Functionality decisions

- **Contact form:** validates in the browser (name, email, need, message 10+ chars), honeypot field
  (`company-url`), then POSTs JSON to `/api/contact`. Adapters for Node (`server.mjs`, SMTP via
  nodemailer or Resend), Cloudflare Pages (`functions/api/contact.js`, Resend), Netlify
  (`netlify/functions/contact.js`) and Vercel (`api/contact.js`) share `server/contact-core.mjs`
  (rate limit 5/hour/IP, validation, JSON responses) and `server/email-template.mjs` (site-styled HTML +
  text email; visitor as Reply-To). Success shows a "Thanks - message sent." panel with "Send another
  message"; server errors show inline and keep the typed message; if `/api/contact` is missing
  (static preview) or unreachable the form falls back to the prefilled `mailto:` panel with a copy
  button. Env: `.env.example` (`SMTP_*`, `RESEND_API_KEY`, `MAIL_FROM`, `MAIL_TO`, `PORT`).
- **Email privacy:** build-time XOR-91 hex; runtime decode; no plain address in HTML/JS/sitemap/RSS
  (`llms.txt` also avoids it). The mail endpoint keeps the recipient in env (`MAIL_TO`), not in client code.
- **OG images:** generated (1200×630) from `scripts/og.html` for home (`public/og.jpg`), case study, 4 posts and 8 service pages
  (`public/img/og/service-<id>.jpg`); every page references its own in `og:image`.
- **Service art:** procedural, animated isometric SVGs (`scripts/gen-art.mjs`), 4-6.5 KB each, 2:1 platform style. Generated into `src/art/` (inlined, shared through `src/lib/arts.ts`), `public/art/` (standalone with embedded CSS) and `src/styles/art-anim.css` (shared motion system: float, bob, blink, pulse, twinkle, pop, gear spin, needle sway, marching guides, growing bars, cursor click, rising packets, heartbeat, drop, globe rock, hover sparkles). Paused off-screen via `.art.hold`, disabled for reduced motion / `data-still`.
- **Fonts:** Figtree latin + latin-ext woff2 (20 KB + 10 KB), preloaded; metric-adjusted fallback face.
- **Original content and artwork:** all headings, labels, body copy and illustrations were written and drawn for Mehedi.

## Brand refresh (2026-12)

- New logo: an M and an H that share one stem (build + support in one), aqua crossbar as the signature, in a squircle tile.
  Navy tile `#17295f -> #0a1438` on light surfaces; blue tile `#4b8bff -> #155cee -> #0f4fd8` on dark surfaces and app icons.
  Wordmark: lowercase `mehedi hasan` (Figtree 650 / 500, -0.04em) with an aqua cursor dot that blinks on logo hover.
- Replaced everywhere: header, footer, orbit centre, favicon.svg/.ico, apple-touch-icon, icon-192/512/maskable, manifest, and all 14 OG image files (home, case study, 4 Notes, 8 service pages).
  Brand usage notes and source marks live in `docs/brand/`.
- SEO: centralized JSON-LD builders in `src/lib/schema.ts` (Person, WebSite, ProfilePage, FAQPage, ItemList of Services,
  CollectionPage, ItemList of projects, CreativeWork, Blog, BlogPosting, BreadcrumbList); per-page robots + OG/Twitter alt;
  article meta on Notes; `rel="me"` identity links; sitemap with lastmod/changefreq/priority; `llms-full.txt` generated at build;
  fuller RSS; `_redirects` for old `/case/*` URLs.

## Service pages & compact service tiles (2026-12)

- Home "What I do" tiles compacted: padding 22/18px, h3 18.5px, body 15.5px, art max-width 232px (208px mobile),
  tile height about 345-370px (down from about 520px). Each tile is a link to `/services/<id>/` ("Know more").
- New `/services/` index reuses the same tiles (8 + CTA) and `CollectionPage` + `ItemList` + `BreadcrumbList` schema.
- New `/services/<id>/` page per service (8 statically generated from `servicePages.ts`): sky hero with breadcrumbs,
  pill, H1, sub, 3 outcome checks, "Get a quote" + "What's included" buttons → two-column intro with deliverables,
  stack chips and the large animated illustration (380px) → 3×2 "What's included" hairline grid (`.ip`) → five-step
  process (`Steps.astro`, shared with home) → related work cards → related Notes rows → FAQ accordion + "Email me" →
  contact → footer. Schema: `Service` + `BreadcrumbList` + `FAQPage`.
- Navigation: home tiles, mega menu (plus new full-width "Explore all services" row), mobile sheet accordion (plus
  "All services" row), footer Services and Explore columns, `llms.txt` / `llms-full.txt` and sitemap (priority 0.9
  index, 0.8 detail) all point at the new routes. The Services nav trigger gets `aria-current="true"` on service pages.
- Breadcrumbs, active nav state, and OG images (`public/img/og/service-<id>.jpg`) are per service.

## CV, contact mail & avatar (2026-12)

- **CV:** `scripts/cv/cv.html` is a two-page A4 print layout built from the site's design language: framed
  sheet with corner rivets, navy hero band with blue tile + wordmark, portrait in a blue disc, sky accent
  line, 4-stat strip (same numbers as home), section headings with a blue square + hairline, timeline
  experience, selected work 2x3 hairline grid, skill chips, education/certification, languages, footer with
  page numbers and links. Text is Figtree (same woff2, selectable, live links). `scripts/gen-cv.mjs`
  (`npm run cv`) renders it through Playwright Chromium to `public/Mehedi-Hasan-CV.pdf` (tagged, bookmarks,
  fonts + avatar embedded) and refuses to write if a page overflows its frame; it also writes
  `docs/screens/cv-page-1.png` and `cv-page-2.png`. The old CV was a single-column Helvetica PDF with the
  previous purple accent.
- **Contact mail:** every host target gets a working `/api/contact` endpoint (Node server with SMTP or
  Resend, Cloudflare Pages Function with Resend, Netlify and Vercel functions); pure static hosts fall back
  to `mailto:`. `server.mjs` also serves `dist/` with clean URLs, 308 slash redirects, security headers,
  cache headers and the styled 404. `.env` is git-ignored; `.env.example` documents Gmail / Zoho / Resend.
- **Avatar:** the circular avatars (floating email pill, about card, article byline) use a dedicated square
  `public/img/people/mehedi-avatar-sm.webp` (256x256, transparent, face centred, 10% headroom, ~8 KB),
  while `public/img/people/mehedi-avatar.webp` (800x800) is kept for print in the CV. `profile.avatar` in
  `site.ts`; CSS crop hacks removed.
- **Photo banner:** the cut-out portrait fills the blue right column edge to edge (width 100%, height auto,
  bottom aligned, top padding for headroom; columns 1.3fr / 0.7fr) so no blue strip shows beside the shoulders.
  The name badge sits bottom-left over the suit. At 860px and below the column stacks and the photo is capped
  at 440px and centred.

## Skill refresh & speed pass (2027-01)

- **Hosting skills up front:** the Hosting orbit tab is now AlmaLinux + PowerDNS with the caption "Production servers
  and PowerDNS clusters I actually operate - AlmaLinux is my favourite." The tool wall grew to 31 tools + the CV tile
  (32 tiles: 8 columns on desktop and tablet with column layout, 4 on mobile) adding AlmaLinux, PowerDNS, Debian,
  CloudPanel, WHMCS, Let's Encrypt, Ghost and Bash, with new brand icons in `public/tech/`.
- **Copy:** hosting and DNS service pages now lead with AlmaLinux / PowerDNS clusters (included cards, deliverables,
  stack chips, new PowerDNS-cluster FAQs, OG chips + regenerated OG images), the support stack, Zorn Ventures
  experience bullet, about focus, Person `knowsAbout`, `llms.txt` and the CV skills row follow. The CV's 800 px avatar
  is kept for print.
- **Speed:** project screenshots converted from JPEG to WebP (1280x800 q80, 846 KB to 294 KB total); web avatars use a
  256 px WebP (8 KB instead of 43 KB); homepage inline HTML is about 40 KB transferred, zero layout shift and no long
  tasks under a 4x CPU / Slow 4G lab run.
- **Responsive audit:** all 18 pages at 320, 360, 390, 480, 600, 768, 900, 1024, 1180, 1280, 1440 and 1920 px - no
  horizontal overflow, no broken images, no console errors.

## Email template redesign (2027-01)

- **Site-style notification email:** `server/email-template.mjs` now mirrors the website - sky-tinted
  page background, navy hero with the dot-grid texture (`public/email/dots.png`), blue logo tile
  (`public/email/mark-blue.png` via `docs/brand/logo-mark-blue.svg`) and wordmark, glass "CONTACT FORM"
  pill, big "New project enquiry" heading with a blue accent word, sky accent line, white sheet with
  blue-square eyebrows and rivet hairlines, blue-accented message block, gradient Reply card and the
  navy footer with wordmark, role and site link. Plain-text version and preheader updated too.
- **One-click reply:** the previous Cloudflare binding used `reply_to`, which Cloudflare ignores (its
  Workers API field is `replyTo`, an `{ email, name }` object) - so Reply addressed `no-reply@mehedims.com`.
  `server/send-email-binding.mjs` now sends `replyTo: { email, name }` and converts `Name <email>` values
  for `from`/`to` into EmailAddress objects. SMTP uses `replyTo: "Name <email>"`, Resend uses
  `reply_to: "Name <email>"`. The email also includes a mailto "Reply to {name}" button and shows the
  visitor's address in the footer. Tests assert `replyTo` on every transport.

## Open source, CI & deployment (2027-01)

- **Repository:** the site is public under the MIT license at `asma019/Mehedi-Developer-Portfolio`.
  README carries badges, 37 screenshots (top of site, homepage sections, inner pages, mobile, CV),
  pages, tech stack, quick start, contact form matrix, per-platform deploy steps (Cloudflare Workers,
  Cloudflare Pages, Vercel, Netlify, Render, Docker, Node/VPS, Heroku), editing guide, structure,
  quality checks, contributing and security sections. `docs/DEPLOYMENT.md` has the long-form
  per-platform guide and troubleshooting.
- **Cloudflare Workers:** `wrangler.toml` + `worker/index.js` + `server/send-email-binding.mjs` use
  Static Assets from `dist`, `not_found_handling = "404-page"` and a `[[send_email]] name = "EMAIL"`
  binding (same Worker name and compatibility date as the previous deployment). Mail goes through
  `env.EMAIL.send()` with the branded template; a Resend fallback works when the binding is absent.
  Validated with `npx wrangler deploy --dry-run`.
- **Other adapters:** `functions/api/contact.js` (Cloudflare Pages), `api/contact.js` + `vercel.json`
  (Vercel), `netlify/functions/contact.js` + `netlify.toml`, `server.mjs` (Node/VPS), `render.yaml`,
  multi-stage `Dockerfile`, `Procfile` + `app.json` (Heroku). `.env.example` covers SMTP, Resend and the
  Cloudflare Email binding.
- **Tests & CI:** `tests/contact.test.mjs` (8 tests, `node --test`) covers validation, honeypot, rate
  limit, header-injection flattening, Resend payload, Cloudflare `EMAIL` binding, Worker routing and the
  Pages/Netlify/Vercel adapters. `.github/workflows/ci.yml` runs install, tests and build on every push
  and PR. Runtime dependencies: only `nodemailer`; Astro, sitemap and Playwright are dev dependencies.

## What's left / future (optional, not blocking)

- Before launch: fill `.env` (or the host dashboard) with real SMTP, Resend or Cloudflare Email binding
  credentials so `/api/contact` delivers mail.
- Add real testimonials when available (a marquee strip fits the existing `.posts`/`.rr` pattern).
- Analytics: none by design; the old site's tracker was intentionally not carried over.
- Deploy DNS + confirm final domain; submit sitemap; refresh CV PDF when content changes.
- Optional: more case studies (data model ready in `src/data/cases.ts` → `/work/<slug>/` auto-generates).
- Optional: replace Figtree with a licensed Google Sans if Mehedi holds a license.
