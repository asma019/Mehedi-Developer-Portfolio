/**
 * Dedicated content for the eight service pages at /services/<id>/.
 * `id` matches the matching entry in `services` (src/data/site.ts) and the
 * illustration in src/art/<id>.svg and public/art/<id>.svg.
 */
export type ServiceFaq = { q: string; a: string };

export type ServicePageContent = {
  id: string;
  metaTitle: string;
  metaDescription: string;
  heroTitle: string;
  heroSub: string;
  outcomes: string[];
  introTitle: string;
  intro: string[];
  deliverables: string[];
  included: { icon: string; title: string; text: string }[];
  stack: string[];
  related: string[];
  notes?: string[];
  faqs: ServiceFaq[];
  ogTitle: string;
  ogChips: string[];
};

export const servicePages: Record<string, ServicePageContent> = {
  frontend: {
    id: "frontend",
    metaTitle: "Frontend Development - React, Next.js & TypeScript | Mehedi Hasan",
    metaDescription:
      "Frontend development with React, Next.js and TypeScript - fast, accessible interfaces that feel effortless on every screen. Remote, worldwide.",
    heroTitle: "Frontend development that feels effortless on every screen.",
    heroSub:
      "I build React and Next.js interfaces with TypeScript and Tailwind CSS - fast, accessible and easy for your team to maintain after launch.",
    outcomes: ["Responsive from 360px to wide desktop", "Keyboard and screen-reader friendly", "Core Web Vitals treated as a feature"],
    introTitle: "Interfaces built to be used, <hl>not just looked at</hl>.",
    intro: [
      "A good frontend is more than a pretty first screen. It is the form that validates before the user hits submit, the navigation that works with a keyboard, and the page that still feels quick on a mid-range phone.",
      "I work TypeScript-first, turn repeated patterns into small components, and connect everything to your real API - so the design in Figma and the product in production stay close.",
    ],
    deliverables: [
      "Component-based build in React or Next.js",
      "Responsive layouts tested on real breakpoints",
      "Accessible states, labels and focus handling",
      "Handover notes your developers can follow",
    ],
    included: [
      { icon: "layout", title: "UI systems & components", text: "Reusable React components with consistent spacing, states and tokens." },
      { icon: "code", title: "Next.js applications", text: "Marketing sites, dashboards and web apps with clean routing and data fetching." },
      { icon: "layers", title: "TypeScript-first", text: "Typed props, API responses and shared models so bugs are caught early." },
      { icon: "bolt", title: "API integration", text: "REST and GraphQL wiring, loading states, error handling and optimistic updates." },
      { icon: "gauge", title: "Performance budgets", text: "Images, fonts, scripts and rendering checked against Core Web Vitals." },
      { icon: "users", title: "Accessibility", text: "Keyboard navigation, focus rings, semantic HTML and ARIA only where it is needed." },
    ],
    stack: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Figma", "REST & GraphQL"],
    related: ["Tools.BD", "AsiaBio Link", "CodeXSell"],
    faqs: [
      {
        q: "Can you work on an existing React codebase?",
        a: "Yes. I start by reading the code, running it locally and listing what is fragile. Then we agree on a small first task before anything bigger.",
      },
      {
        q: "Do you design as well as build?",
        a: "I work from an existing Figma file or design in the browser as we go. For bigger products I team up with a designer and turn their file into a tested component system.",
      },
      {
        q: "What do you need to start?",
        a: "The design or a description of the screens, API access or mock data, and one person who can answer questions quickly. You get a short plan and a timeline back.",
      },
    ],
    ogTitle: "Frontend development that feels effortless on every screen.",
    ogChips: ["React", "Next.js", "TypeScript", "Tailwind CSS"],
  },

  backend: {
    id: "backend",
    metaTitle: "Backend & API Development - Laravel, Go, Node.js | Mehedi Hasan",
    metaDescription:
      "Backend and API development in Laravel, Go, Node.js and Python with MySQL, PostgreSQL and Redis - built to stay maintainable after launch.",
    heroTitle: "Backends and APIs that stay maintainable after launch.",
    heroSub:
      "I design the data, write the API and wire the admin side in Laravel, Go, Node.js or Python - with the database and cache chosen for the job.",
    outcomes: ["Schema and API documented", "Migrations and seed data included", "Cached and indexed where it matters"],
    introTitle: "The part users never see is the part that <hl>decides how the product feels</hl>.",
    intro: [
      "A slow query or a missing index shows up as a spinner in the interface. So does an API that returns everything at once. I model the data first, then build endpoints around real screens and jobs.",
      "You get code another developer can open in six months: clear names, migrations, seed data, environment notes and automated checks where they pay off.",
    ],
    deliverables: [
      "Database schema and migrations",
      "Documented REST API",
      "Auth, roles and admin access",
      "Deployment notes and environment setup",
    ],
    included: [
      { icon: "server", title: "REST APIs", text: "Predictable endpoints with validation, pagination, clear errors and versioning when needed." },
      { icon: "layers", title: "Laravel applications", text: "Eloquent models, queues, policies, admin panels and scheduled jobs." },
      { icon: "bolt", title: "Go services", text: "Concurrent DNS, network and high-throughput services, like the engine behind Tools.BD." },
      { icon: "layout", title: "Node.js & Python", text: "APIs, automation scripts, scrapers and data processing jobs." },
      { icon: "boxes", title: "Database design", text: "Normalised MySQL or PostgreSQL schemas, indexes and migrations that behave in production." },
      { icon: "gauge", title: "Caching & queues", text: "Redis caching, background jobs and rate limits that keep response times low." },
    ],
    stack: ["Laravel", "PHP", "Go", "Node.js", "Python", "PostgreSQL", "MySQL", "Redis"],
    related: ["Tools.BD", "CodeXSell", "Zeely Realty"],
    faqs: [
      {
        q: "Which stack will you pick for my project?",
        a: "It depends on the shape of the work. Laravel for content-heavy business apps, Go for concurrent network services, Node.js or Python for integrations and automation. I explain the trade-offs in plain language before we commit.",
      },
      {
        q: "Can you take over an existing backend?",
        a: "Yes. I read the code and database first, map the risky parts and write down a short plan. The first task is usually a small fix or feature that proves the workflow.",
      },
      {
        q: "Do you handle deployment?",
        a: "I can. Most projects ship on a VPS with NGINX or Caddy, with Redis, a database backup schedule and a simple deploy script or CI workflow.",
      },
    ],
    ogTitle: "Backends and APIs that stay maintainable after launch.",
    ogChips: ["Laravel", "Go", "Node.js", "PostgreSQL"],
  },

  wordpress: {
    id: "wordpress",
    metaTitle: "WordPress Development & WooCommerce | Mehedi Hasan",
    metaDescription:
      "Custom WordPress themes, WooCommerce stores and CMS work that is easy to edit and hard to break - built, maintained and handed over with docs.",
    heroTitle: "WordPress sites that are easy to edit and hard to break.",
    heroSub:
      "Custom themes, WooCommerce stores and content platforms without page-builder bloat. Built for speed, security and the people who update it every day.",
    outcomes: ["Custom theme, not a bloated template", "WooCommerce ready when you sell", "Editor guides and handover notes"],
    introTitle: "A CMS your team can <hl>actually use</hl>.",
    intro: [
      "WordPress powers a huge part of the web, and most of it is slow because of how it is put together. I build lean custom themes with sensible fields, so editors see only what matters and the front end ships minimal code.",
      "When a site already exists, I clean it up rather than rebuild from zero: remove unused plugins, fix the theme, tighten caching and make the admin screens obvious.",
    ],
    deliverables: [
      "Custom theme with reusable blocks",
      "Content migration and redirects",
      "Plugin cleanup and security basics",
      "A short editor guide with screenshots",
    ],
    included: [
      { icon: "layers", title: "Custom themes", text: "Hand-coded templates with the fields your content team actually uses." },
      { icon: "boxes", title: "WooCommerce", text: "Product pages, checkout flow, delivery rules and speed tuning for shops." },
      { icon: "gauge", title: "Caching & LiteSpeed", text: "Page cache, object cache and asset rules configured properly, not just switched on." },
      { icon: "shield", title: "Security & maintenance", text: "Updates, backups and hardening with a simple recovery plan." },
      { icon: "file", title: "Content migration", text: "Posts, products, media and URLs moved over with redirects in place." },
      { icon: "users", title: "Editor training", text: "A walkthrough and a written guide so your team can publish with confidence." },
    ],
    stack: ["WordPress", "WooCommerce", "LiteSpeed", "Cloudflare", "cPanel", "Ghost"],
    related: ["BuyAPet UK", "Diploma ICU", "Saajkonna"],
    notes: ["smoother-project-handoffs"],
    faqs: [
      {
        q: "Do you build with page builders or custom themes?",
        a: "Custom themes by default. They are faster, safer and cheaper to maintain. If your team already works inside Elementor or a block library, I can work with that too.",
      },
      {
        q: "Will I be able to edit the site myself?",
        a: "Yes, that is part of the job. You get a clean admin, a walkthrough and a short guide for the edits you make most often.",
      },
      {
        q: "Can you fix a slow or messy existing site?",
        a: "Usually. I start with an audit - what is slow, what is unused, what is risky - then fix the highest-impact items first instead of rebuilding everything.",
      },
    ],
    ogTitle: "WordPress sites that are easy to edit and hard to break.",
    ogChips: ["WordPress", "WooCommerce", "LiteSpeed", "Cloudflare"],
  },

  speed: {
    id: "speed",
    metaTitle: "WordPress Speed Optimization & Core Web Vitals | Mehedi Hasan",
    metaDescription:
      "Speed optimization for WordPress and WooCommerce - measure first, then fix caching, images, assets and hosting in the order that moves Core Web Vitals.",
    heroTitle: "Faster pages, measured before and after.",
    heroSub:
      "I audit a slow site, find the two or three things that actually cost time, and fix them in order - with a short written summary of what changed.",
    outcomes: ["Baseline numbers before any change", "Cheap wins first, in the right order", "One-page report of what moved"],
    introTitle: "Speed work is <hl>cheap fixes first,</hl> done in the right order.",
    intro: [
      "Most slow sites are not slow for an exotic reason. They are slow because two or three boring problems stack up: uncached PHP, huge images, too many scripts and a database full of clutter.",
      "I measure with PageSpeed Insights and real field data (Core Web Vitals), fix the server and cache first, then images, assets and the database - and show the before and after so you can see what the work bought.",
    ],
    deliverables: [
      "Before-and-after lab and field numbers",
      "Caching stack configured and tested",
      "Image, CSS and JS clean-up",
      "A one-page summary of what changed",
    ],
    included: [
      { icon: "search", title: "Performance audit", text: "Lab and field data reviewed separately: TTFB, LCP, INP and CLS, with a short priority list." },
      { icon: "server", title: "Server & caching", text: "LiteSpeed Cache, FastCGI cache, Redis object cache and a clean TTFB." },
      { icon: "layers", title: "Images", text: "WebP or AVIF, correct display sizes, lazy-loading below the fold and an eager hero." },
      { icon: "bolt", title: "Assets", text: "Defer, delay or remove CSS and JS that blocks rendering, plugin by plugin." },
      { icon: "boxes", title: "Database", text: "Expired transients, autoload bloat, stuck cron locks and revisions cleaned up." },
      { icon: "gauge", title: "Core Web Vitals", text: "Field metrics watched after the fix, with the largest remaining issue named honestly." },
    ],
    stack: ["Core Web Vitals", "LiteSpeed Cache", "Cloudflare", "Redis", "WebP & AVIF", "NGINX", "Caddy"],
    related: ["Saajkonna", "BuyAPet UK", "Diploma ICU"],
    notes: ["wordpress-performance-audits"],
    faqs: [
      {
        q: "How does a speed project start?",
        a: "Share the URL and the page that matters most. I record a baseline, send a short audit with priorities, and we agree on the first round of fixes.",
      },
      {
        q: "Do you promise a 100 PageSpeed score?",
        a: "No, and be careful with anyone who does. Third-party scripts, ads and pixels affect the score. I target real Core Web Vitals in the field and a clearly better lab result.",
      },
      {
        q: "Can you speed up a site that is not WordPress?",
        a: "Yes. Next.js, React, Laravel and plain PHP sites all benefit from the same order: server, cache, images, assets, database.",
      },
    ],
    ogTitle: "Faster pages, measured before and after.",
    ogChips: ["Core Web Vitals", "LiteSpeed", "Cloudflare", "Redis"],
  },

  hosting: {
    id: "hosting",
    metaTitle: "Hosting & Server Setup - VPS, NGINX, Caddy | Mehedi Hasan",
    metaDescription:
      "VPS setup, web servers, PowerDNS clusters, control panels and migrations on AlmaLinux, Ubuntu and Debian - configured, documented and operated properly.",
    heroTitle: "Servers and hosting configured, documented and looked after.",
    heroSub:
      "AlmaLinux (my favourite), Ubuntu or Debian with NGINX or Caddy, PowerDNS clusters, caching, backups and SSL - set up so your site loads fast and your team knows how to run it.",
    outcomes: ["Hardened AlmaLinux and Linux servers", "PowerDNS clusters, backups and SSL renewal", "Migration with no downtime window"],
    introTitle: "Reliable hosting is <hl>configuration plus documentation</hl>.",
    intro: [
      "I work on hosting every day: supporting SatisfyHost and BengalCloud customers at Zorn Ventures, and operating the AlmaLinux servers, PowerDNS clusters, DNS and email behind the scenes.",
      "That experience goes into every setup. You get a server that is hardened, monitored and documented - with sensible defaults for PHP, the database, the web server and the cache.",
    ],
    deliverables: [
      "Server built, hardened and updated",
      "Web server, PHP and database tuned",
      "PowerDNS cluster, backups and SSL with auto-renewal",
      "Access inventory and runbook",
    ],
    included: [
      { icon: "server", title: "VPS setup", text: "AlmaLinux (my favourite), Ubuntu or Debian with a non-root user, firewall and automatic updates." },
      { icon: "bolt", title: "Web servers", text: "NGINX or Caddy with HTTPS, HTTP/3 and reverse-proxy rules done cleanly." },
      { icon: "boxes", title: "Panels & billing", text: "cPanel, CloudPanel and WHMCS configured for hosting businesses." },
      { icon: "globe", title: "PowerDNS & SSL", text: "PowerDNS clusters with primary and secondary nameservers and zone management, plus Cloudflare and Let's Encrypt SSL renewing on their own." },
      { icon: "shield", title: "Backups & monitoring", text: "Scheduled off-site backups and uptime checks with a simple restore test." },
      { icon: "layers", title: "Migrations", text: "Sites, mail and databases moved over with a checked rollback plan." },
    ],
    stack: ["AlmaLinux", "Ubuntu", "Debian", "NGINX", "Caddy", "PowerDNS", "Cloudflare", "Docker", "cPanel", "CloudPanel", "WHMCS", "DigitalOcean"],
    related: ["Tools.BD", "Saajkonna", "BuyAPet UK"],
    faqs: [
      {
        q: "Which Linux distribution do you recommend?",
        a: "AlmaLinux is my favourite - RHEL-compatible, rock solid with cPanel and CloudPanel. Ubuntu LTS suits most app projects and Debian is great for lean boxes. I set up the one your team knows best.",
      },
      {
        q: "Can you set up and manage a PowerDNS cluster?",
        a: "Yes. I build and operate PowerDNS authoritative clusters - primary and secondary name servers, zone templates, safe migrations and DNSSEC where it is needed.",
      },
      {
        q: "Can you migrate my site without downtime?",
        a: "Yes. I lower DNS TTLs ahead of time, stage the copy, test it on the new server, then switch and watch both sides until the change has propagated.",
      },
      {
        q: "Do you offer ongoing server care?",
        a: "Yes - updates, monitoring, backups and fixes are part of my technical support service. Many hosting jobs turn into a small monthly plan.",
      },
    ],
    ogTitle: "Servers and hosting configured, documented and looked after.",
    ogChips: ["AlmaLinux", "PowerDNS", "NGINX", "Caddy", "Cloudflare"],
  },

  support: {
    id: "support",
    metaTitle: "Technical Support - Hosting, DNS & WordPress Help | Mehedi Hasan",
    metaDescription:
      "Hosting, DNS, email and WordPress support from a real support engineer - clear answers, reproducible fixes and tickets that actually end.",
    heroTitle: "Hosting problems, answered clearly and fixed properly.",
    heroSub:
      "I work hosting support every day. You get a reply that asks for the right information, finds the cause, and leaves you with a working service and a short note of what happened.",
    outcomes: ["A reproducible answer, not a guess", "Fix verified on your side and mine", "Short summary with preventive steps"],
    introTitle: "Good support turns <hl>\"it doesn't work\"</hl> into a solved ticket.",
    intro: [
      "I am the Technical Support Engineer for SatisfyHost and BengalCloud at Zorn Ventures: VPS and shared hosting, DNS, email deliverability and migrations. I know where the logs are and what usually breaks.",
      "With freelancing clients I also look after WordPress and WooCommerce sites - so whether the problem is a plugin, a certificate, a record or a full disk, you have one number to call.",
    ],
    deliverables: [
      "Root cause explained in plain words",
      "Fix applied and verified, not just attempted",
      "A short checklist to stop it returning",
      "Documented access and handover notes",
    ],
    included: [
      { icon: "headset", title: "Hosting & cloud troubleshooting", text: "VPS and shared hosting errors traced through logs, limits and config." },
      { icon: "globe", title: "DNS & email deliverability", text: "SPF, DKIM, DMARC, MX, blacklists and propagation diagnosed properly." },
      { icon: "layers", title: "Migrations", text: "Hosting moves, domain transfers and mailbox relocations handled end to end." },
      { icon: "layout", title: "WordPress & WooCommerce fixes", text: "White screens, failed updates, checkout errors and plugin conflicts sorted." },
      { icon: "file", title: "Runbooks & documentation", text: "The fix written down so the next person does not start from zero." },
      { icon: "users", title: "Handover & training", text: "A walkthrough of what changed and how to check it yourself." },
    ],
    stack: ["PowerDNS", "DNS", "SPF · DKIM · DMARC", "AlmaLinux", "cPanel & WHM", "WHMCS", "NGINX", "Caddy", "Cloudflare"],
    related: ["Saajkonna", "BuyAPet UK", "Diploma ICU"],
    notes: ["reproducible-support-questions", "smoother-project-handoffs", "dns-records-that-matter"],
    faqs: [
      {
        q: "What should I include in a support request?",
        a: "What you expected, what happened instead, the exact error text, the URL and when it started. A screenshot helps. My note on reproducible support questions lists the full checklist.",
      },
      {
        q: "Do you work in my timezone?",
        a: "I am in Khulna, Bangladesh (GMT+6) and work asynchronously with clients worldwide. Urgent outages are handled as soon as I see the alert.",
      },
      {
        q: "Can you support my clients' sites for me?",
        a: "Yes. I already work behind hosting brands, so white-label support for agencies and hosts is normal. We agree on response expectations and documentation first.",
      },
    ],
    ogTitle: "Hosting problems, answered clearly and fixed properly.",
    ogChips: ["DNS", "Email", "cPanel", "Linux"],
  },

  product: {
    id: "product",
    metaTitle: "Full Product Builds - Laravel, Go & Next.js | Mehedi Hasan",
    metaDescription:
      "Full product builds from idea to launch: marketplaces, SaaS tools and platforms with Laravel, Go, Next.js, PostgreSQL and Redis.",
    heroTitle: "From idea to a working product, end to end.",
    heroSub:
      "Marketplaces, SaaS tools and internal platforms - scoped, designed, built, deployed and handed over as one system, like Tools.BD and CodeXSell.",
    outcomes: ["One plan for product, data and build", "Admin panel and roles included", "Deployed and documented at handover"],
    introTitle: "A product is <hl>many pieces that must agree</hl>.",
    intro: [
      "A product page, a checkout, a member area, an admin panel and a billing rule are not separate tasks - they all talk to the same data. I plan the whole system first so each part lands in the right order.",
      "I have launched my own products end to end, from the Tools.BD network utilities in Go to Laravel SaaS platforms. That experience is what you hire when you bring me a product idea.",
    ],
    deliverables: [
      "Written scope, data model and timeline",
      "Working build deployed to your server",
      "Admin panel, roles and billing rules",
      "Handover call and documentation",
    ],
    included: [
      { icon: "search", title: "Product scoping", text: "User flows, data model and a written plan before any production code." },
      { icon: "layers", title: "Laravel platforms", text: "Marketplaces, memberships, download quotas and admin panels." },
      { icon: "bolt", title: "Go services", text: "Concurrent network tools and APIs where speed is the feature." },
      { icon: "layout", title: "Next.js front ends", text: "Server-rendered pages, dashboards and customer account areas." },
      { icon: "boxes", title: "Payments & access", text: "Subscriptions, role-based access and content gating wired to real providers." },
      { icon: "server", title: "Deployment & ops", text: "Caddy or NGINX, PostgreSQL or MySQL, Redis, backups and SSL - ready on day one." },
    ],
    stack: ["Laravel", "Next.js", "React", "Go", "PostgreSQL", "MySQL", "Redis", "Caddy"],
    related: ["Tools.BD", "CodeXSell", "Zeely Realty"],
    faqs: [
      {
        q: "How do we start a product build?",
        a: "Describe the problem and who it is for. I reply with questions, then a written scope: user flows, data model and a phased plan before we commit to building.",
      },
      {
        q: "How long does a build take?",
        a: "Timeline depends on scope: a focused product can ship in a few weeks, larger platforms take longer. After scoping you get a phased timeline, and each phase ends with something you can click and test.",
      },
      {
        q: "Can you maintain the product after launch?",
        a: "Yes. Many clients keep a small monthly plan for updates and fixes, with new features quoted separately.",
      },
    ],
    ogTitle: "From idea to a working product, end to end.",
    ogChips: ["Laravel", "Go", "Next.js", "PostgreSQL"],
  },

  dns: {
    id: "dns",
    metaTitle: "Domains, DNS & Email Setup - SPF, DKIM, DMARC | Mehedi Hasan",
    metaDescription:
      "Domain, DNS, PowerDNS clusters and email setup done properly: A, MX and TXT records, SPF, DKIM and DMARC, migrations and zero-downtime cutovers.",
    heroTitle: "Domains, DNS and email that actually arrive.",
    heroSub:
      "PowerDNS clusters, records and email set up and explained properly - SPF, DKIM and DMARC verified, and migrations planned so nothing goes missing while DNS propagates.",
    outcomes: ["PowerDNS cluster setup and clean records", "SPF, DKIM and DMARC verified", "TTL lowered and rollback ready"],
    introTitle: "Most \"email is broken\" tickets are <hl>one record away from fixed</hl>.",
    intro: [
      "I run DNS, PowerDNS clusters and email behind hosting brands and build DNS tools for a living. I have seen how a single missing TXT value, a wrong priority or a cached negative answer can waste an afternoon.",
      "So I work methodically: inventory the current zone, plan the new records, lower TTLs, make the change in one window and verify from more than one location before calling it done.",
    ],
    deliverables: [
      "PowerDNS cluster or zone plan you can read",
      "SPF, DKIM and DMARC records verified",
      "TTL plan and zero-downtime cutover",
      "Plain-language summary of what changed",
    ],
    included: [
      { icon: "globe", title: "Domain & DNS setup", text: "A, AAAA, CNAME, MX, TXT, SRV and CAA records, with Cloudflare or PowerDNS." },
      { icon: "shield", title: "Email authentication", text: "SPF, DKIM and DMARC configured and tested against real mailboxes." },
      { icon: "search", title: "Deliverability audit", text: "Records, blacklists, reverse DNS and headers reviewed when mail lands in spam." },
      { icon: "layers", title: "DNS migrations", text: "Registrar transfers and nameserver moves with a clear rollback plan." },
      { icon: "server", title: "PowerDNS clusters", text: "Primary and secondary clusters, hidden primaries, zone templates and moves for cPanel, CloudPanel and WHMCS setups." },
      { icon: "bolt", title: "Verification", text: "Multiple resolvers checked before and after, not just your browser cache." },
    ],
    stack: ["PowerDNS", "Cloudflare", "AlmaLinux", "SPF", "DKIM", "DMARC", "DNS", "cPanel", "WHMCS", "Tools.BD"],
    related: ["Tools.BD", "Diploma ICU", "AsiaBio Link"],
    notes: ["dns-records-that-matter"],
    faqs: [
      {
        q: "Do you set up and manage PowerDNS clusters?",
        a: "Yes. I run PowerDNS clusters in production for hosting brands: primary and secondary name servers, hidden primaries, zone templates, safe migrations and DNSSEC where it is needed.",
      },
      {
        q: "Can you move my domain without downtime?",
        a: "Yes. Lower the TTL a day ahead, prepare every record on the new DNS first, copy the zone carefully, then switch. Old and new answers stay valid until caches expire.",
      },
      {
        q: "Why do my emails land in spam?",
        a: "Usually it is authentication: a missing or broken SPF record, DKIM not signing, or no DMARC policy. Sometimes it is reputation or reverse DNS. I check the records and headers, then fix the cause.",
      },
      {
        q: "Do you set up SPF, DKIM and DMARC?",
        a: "Yes - including the reporting address and the correct selector for your mail provider, then a test to prove it passes.",
      },
    ],
    ogTitle: "Domains, DNS and email that actually arrive.",
    ogChips: ["PowerDNS", "AlmaLinux", "SPF", "DKIM", "DMARC"],
  },
};

export const serviceSlugs = Object.keys(servicePages);
