/**
 * ─────────────────────────────────────────────────────────────────
 *  ALL PORTFOLIO CONTENT LIVES HERE
 *  Edit this one file to update text, links, services and projects.
 * ─────────────────────────────────────────────────────────────────
 */

// Email is stored in parts and never shipped as plain text in the HTML:
// templates encode it with src/lib/email.ts and the browser decodes it at
// runtime (XOR key 91) before wiring up links and form handlers.
export const emailParts = { user: "hello", domain: "mehedims.com" };
export const getEmail = () => `${emailParts.user}@${emailParts.domain}`;

export const profile = {
  name: "Mehedi Hasan",
  firstName: "Mehedi",
  role: "Web Developer & Support Engineer",
  tagline: "I build fast websites that stay fast.",
  photo: "/img/people/mehedi.webp",
  avatar: "/img/people/mehedi-avatar-sm.webp",
  availability: "Available for freelance projects",
  location: "Khulna, Bangladesh",
  phone: "+880 1957 594446",
  phoneHref: "+8801957594446",
  website: "mehedims.com",
  websiteUrl: "https://mehedims.com",
  cv: "/Mehedi-Hasan-CV.pdf",
};

export const socials = [
  { label: "GitHub", href: "https://github.com/asma019", icon: "github" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/mehedims1/", icon: "linkedin" },
  { label: "Upwork", href: "https://upwork.com/freelancers/~01f39b319379efc4d6", icon: "upwork" },
  { label: "Fiverr", href: "https://www.fiverr.com/mehedims1", icon: "fiverr" },
] as const;

export const promoBar = {
  long: "Available for freelance projects - remote, worldwide",
  short: "Available for freelance work",
  cta: { label: "Hire Me", href: "/#contact" },
};

export const hero = {
  swaps: ["Web Developer", "Support Engineer", "WordPress Performance", "Hosting & VPS"],
  line1: "I build fast websites",
  rotating: ["that stay fast.", "that stay online.", "that earn trust.", "you can run yourself."],
  sub: "I’m a web developer and support engineer from Khulna, Bangladesh. I build the frontend, tune WordPress and run the hosting and cloud behind it - so your site stays fast long after launch.",
  primaryCta: { label: "View my work", href: "#work" },
  secondaryCta: { label: "Get in touch", href: "#contact" },
  note: "Available for freelance projects · Based in Khulna, Bangladesh",
  links: [
    { label: "Download CV", href: "/Mehedi-Hasan-CV.pdf", icon: "download", external: false },
    { label: "GitHub", href: "https://github.com/asma019", icon: "github", external: true },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/mehedims1/", icon: "linkedin", external: true },
    { label: "Upwork", href: "https://upwork.com/freelancers/~01f39b319379efc4d6", icon: "upwork", external: true },
  ],
};

export const stats = [
  { value: "4+", label: "Years of experience" },
  { value: "15+", label: "Projects delivered" },
  { value: "2", label: "Hosting brands supported" },
  { value: "7", label: "Featured projects" },
];

export const statement = {
  /** Words wrapped in **double asterisks** get the blue emphasis. */
  text: "Most websites launch and slowly fall apart. **I build the frontend, tune the server and handle the hosting and support** - so your site keeps loading fast long after launch day.",
};

export const marquee = {
  title: "Technologies I work with <hl>every day</hl>",
  items: [
    { name: "React", icon: "react" },
    { name: "Next.js", icon: "nextjs" },
    { name: "TypeScript", icon: "typescript" },
    { name: "Tailwind CSS", icon: "tailwind" },
    { name: "Node.js", icon: "nodejs" },
    { name: "Go", icon: "go" },
    { name: "Laravel", icon: "laravel" },
    { name: "PHP", icon: "php" },
    { name: "Python", icon: "python" },
    { name: "MySQL", icon: "mysql" },
    { name: "PostgreSQL", icon: "postgresql" },
    { name: "Redis", icon: "redis" },
    { name: "WordPress", icon: "wordpress" },
    { name: "WooCommerce", icon: "woocommerce" },
    { name: "Cloudflare", icon: "cloudflare" },
    { name: "NGINX", icon: "nginx" },
    { name: "Caddy", icon: "caddy" },
    { name: "Ubuntu", icon: "ubuntu" },
    { name: "Docker", icon: "docker" },
    { name: "GitHub", icon: "github" },
  ],
};

export type Service = {
  id: string;
  title: string;
  text: string;
  icon: string;
  art: string;
  group: string;
  blurb: string;
};

export const servicesIntro = {
  eyebrow: "What I do",
  title: "Websites, servers and the <hl>support</hl> in between",
  sub: "From the interface down to the server it runs on. Start with the one thing you need today - add the rest when the business asks for it.",
};

export const services: Service[] = [
  {
    id: "frontend",
    title: "Frontend Development",
    text: "Interfaces in React, Next.js and TypeScript that feel effortless on every screen.",
    icon: "layout",
    art: "/art/frontend.svg",
    group: "Build",
    blurb: "React, Next.js and TypeScript interfaces that feel effortless on every screen.",
  },
  {
    id: "backend",
    title: "Backend & APIs",
    text: "Node.js, Go, Laravel and Python services with MySQL, PostgreSQL and Redis behind them.",
    icon: "server",
    art: "/art/backend.svg",
    group: "Build",
    blurb: "Node.js, Go, Laravel and Python services with real databases behind them.",
  },
  {
    id: "wordpress",
    title: "WordPress & CMS",
    text: "Custom themes, WooCommerce and content platforms built to be edited without fear.",
    icon: "layers",
    art: "/art/wordpress.svg",
    group: "Publish",
    blurb: "Custom themes, WooCommerce and content platforms editors actually enjoy.",
  },
  {
    id: "speed",
    title: "Performance & Core Web Vitals",
    text: "Audits that find the two or three boring reasons a site is slow, then fix them in order.",
    icon: "gauge",
    art: "/art/speed.svg",
    group: "Publish",
    blurb: "Audits that find the real reasons a site is slow - then fix them in order.",
  },
  {
    id: "hosting",
    title: "Hosting & Servers",
    text: "NGINX, Caddy, PowerDNS and VPS setups on AlmaLinux, Ubuntu or Debian - configured and operated, not just installed.",
    icon: "server",
    art: "/art/hosting.svg",
    group: "Run",
    blurb: "NGINX, Caddy, PowerDNS and VPS setups - configured and operated, not just installed.",
  },
  {
    id: "support",
    title: "Technical Support",
    text: "Clear, reproducible answers to hosting, DNS and email problems - tickets that actually end.",
    icon: "headset",
    art: "/art/support.svg",
    group: "Run",
    blurb: "Clear, reproducible answers to hosting, DNS and email problems.",
  },
  {
    id: "product",
    title: "Full Product Builds",
    text: "From schema to deployment: marketplaces, SaaS tools and platforms like Tools.BD and CodeXSell.",
    icon: "boxes",
    art: "/art/product.svg",
    group: "Products",
    blurb: "Marketplaces, SaaS tools and platforms taken from schema to deployment.",
  },
  {
    id: "dns",
    title: "Domains, DNS & Email",
    text: "PowerDNS clusters, records, deliverability and migrations done properly - SPF, DKIM, DMARC and zero-downtime cutovers.",
    icon: "globe",
    art: "/art/dns.svg",
    group: "Products",
    blurb: "PowerDNS clusters, records, deliverability and migrations - with zero downtime.",
  },
];

export const servicesCta = {
  title: "Not sure where to start?",
  text: "Send me the link to your site or tell me what you’re building. I’ll tell you what I’d fix first - free.",
  cta: { label: "Let’s Talk", href: "#contact" },
};

export const featured = {
  eyebrow: "Featured project · Tools.BD",
  title: "Every domain answer, streamed in one lookup.",
  text: "Free network utilities for developers and support teams: analyse any domain’s DNS, WHOIS and email security, or look up ASN, IP and network-prefix details. Results arrive the moment each record resolves - built in Go with PostgreSQL, Redis, SSE streaming and Caddy.",
  tags: ["Go", "miekg/dns", "PostgreSQL + Redis", "SSE", "Caddy"],
  url: "https://tools.bd/",
  shot: "/img/screens/bd-tools.webp",
  shotAlt: "Tools.BD home page - DNS, WHOIS and ASN intelligence with a recent-scans table",
  domain: "tools.bd",
  primary: { label: "Visit Tools.BD", href: "https://tools.bd/" },
  secondary: { label: "Read the case study", href: "/work/tools-bd/" },
  features: [
    {
      icon: "search",
      title: "Full DNS analysis",
      text: "A, AAAA, MX, TXT, NS and SOA - queried concurrently, not one by one.",
    },
    {
      icon: "shield",
      title: "Email security verdicts",
      text: "SPF, DKIM and DMARC explained in plain language, not raw records.",
    },
    {
      icon: "globe",
      title: "WHOIS, ASN & IP lookups",
      text: "Registration and routing context in a layout anyone can read.",
    },
    {
      icon: "bolt",
      title: "Streamed with SSE",
      text: "Results appear as each record resolves, not after one blocking load.",
    },
  ],
};

export type Project = {
  name: string;
  kind: string;
  category: string;
  year: string;
  description: string;
  tags: string[];
  link: string;
  shot: string;
  featured?: boolean;
  caseSlug?: string;
};

export const workIntro = {
  eyebrow: "Selected work",
  title: "Work that survives <hl>launch day</hl>.",
  sub: "Websites, marketplaces and platforms in React, Next.js, Laravel and WordPress - designed, built or rescued.",
  more: "…plus 15+ more full-stack applications and responsive websites for clients on Upwork & Fiverr.",
};

export const projects: Project[] = [
  {
    name: "Tools.BD",
    kind: "Network & Domain Tools",
    category: "Web Platform",
    year: "2026",
    description:
      "A free suite of network utilities - analyse any domain’s DNS, WHOIS and email security, or look up ASN, IP address and network-prefix details. Instantly. Built on Go with PostgreSQL, Redis and SSE streaming behind Caddy.",
    tags: ["Go", "PostgreSQL + Redis", "SSE", "Caddy"],
    link: "https://tools.bd/",
    shot: "/img/screens/bd-tools.webp",
    featured: true,
    caseSlug: "tools-bd",
  },
  {
    name: "CodeXSell",
    kind: "Digital Products Marketplace",
    category: "Full-stack",
    year: "2026",
    description:
      "A GPL WordPress marketplace with 2000+ themes and plugins on the shelves, membership tiers, download quotas and an auto-updater - the full system, admin panel included, built in Laravel.",
    tags: ["Laravel", "PHP", "Admin Panel", "Memberships"],
    link: "https://codexsell.com/",
    shot: "/img/screens/codexsell.webp",
  },
  {
    name: "AsiaBio Link",
    kind: "URL Shortener",
    category: "Full-stack",
    year: "2026",
    description:
      "A fast, reliable link shortener for developers, digital marketers and power users. Built in Laravel.",
    tags: ["Laravel", "URL Shortener", "Analytics"],
    link: "https://asiabio.link/",
    shot: "/img/screens/asiabio-link.webp",
  },
  {
    name: "BuyAPet UK",
    kind: "Pet Classifieds Marketplace",
    category: "WordPress",
    year: "2025",
    description:
      "A fast-growing UK pet classifieds - puppies, kittens and more. I handled theme updates and speed optimization so browsing stays snappy across hundreds of listings.",
    tags: ["WordPress", "Speed Optimization", "SEO"],
    link: "https://buyapet.co.uk/",
    shot: "/img/screens/buyapet.webp",
  },
  {
    name: "Zeely Realty",
    kind: "Real Estate Platform",
    category: "Full-stack",
    year: "2026",
    description:
      "A buy-and-rent real estate broker platform - property listings, broker workflow and search, as a complete Laravel system.",
    tags: ["Laravel", "PHP", "MySQL", "Listings"],
    link: "https://zeelyrealty.com/",
    shot: "/img/screens/zeely-realty.webp",
  },
  {
    name: "Diploma ICU",
    kind: "Student Blog & Resources",
    category: "WordPress",
    year: "2024",
    description:
      "A blog for Bangladeshi students. I built the custom WordPress theme and wrote the content that grew the audience.",
    tags: ["WordPress", "Theme Development", "Content"],
    link: "https://diploma.icu/",
    shot: "/img/screens/diploma-icu.webp",
  },
  {
    name: "Saajkonna",
    kind: "Beauty E-commerce - Speed",
    category: "Performance",
    year: "2023",
    description:
      "A WooCommerce beauty store with a wide range of brands and nationwide delivery in Bangladesh - I optimized it end to end, and it now loads fast.",
    tags: ["WordPress", "WooCommerce", "Speed Optimization"],
    link: "https://saajkonna.com/",
    shot: "/img/screens/saajkonna.webp",
  },
];

export const banner = {
  title: "Have a slow site or a new idea?",
  text: "Send me the link. I’ll tell you what I’d fix first - no pitch, no obligation.",
  cta: { label: "Send me your link", href: "#contact" },
  badge: { name: "Mehedi Hasan", role: "Web Developer & Support Engineer" },
};

export const about = {
  eyebrow: "About",
  title: "Web development, backed by <hl>real hosting operations</hl>.",
  paragraphs: [
    "I build websites and WordPress systems - and I run the hosting and support side that keeps them working. That means improving a site that already exists as often as starting a new one.",
    "I keep scope clear and delivery careful, then leave the project in a state your team can run on its own: documentation, access and everything needed to operate it.",
  ],
  facts: [
    { label: "Based in", value: "Khulna, Bangladesh" },
    { label: "Current role", value: "Technical Support Engineer · Zorn Ventures Ltd." },
    { label: "Freelance since", value: "2021 · Upwork & Fiverr" },
    { label: "Focus", value: "WordPress performance · AlmaLinux VPS · PowerDNS clusters · Frontend" },
  ],
  card: {
    status: "Available for freelance",
    rows: [
      {
        icon: "briefcase",
        label: "Role",
        value: "Technical Support Engineer · Zorn Ventures Ltd.",
        note: "SatisfyHost & BengalCloud brands",
      },
      {
        icon: "pin",
        label: "Based in",
        value: "Khulna, Bangladesh",
        note: "Working with clients worldwide",
      },
      {
        icon: "cap",
        label: "Studying",
        value: "Diploma in CSE · Mangrove Institute of Science and Technology",
        note: "2023 - 2027 (expected)",
      },
      {
        icon: "globe",
        label: "Languages",
        value: "Bengali · English",
        note: "Native · Professional working proficiency",
      },
    ],
  },
};

export const process = {
  eyebrow: "How I work",
  title: "From first message to a site you can run yourself.",
  sub: "Five steps. You see the work at every one - and you can steer it at any of them.",
  steps: [
    {
      icon: "chat",
      title: "Talk",
      text: "You tell me what you’re building, what’s slow or what’s broken. I ask the questions that shape the scope.",
    },
    {
      icon: "file",
      title: "Scope",
      text: "You get a written plan - features, timeline and what success looks like - before any code is written.",
    },
    {
      icon: "code",
      title: "Build",
      text: "Working versions land as they’re ready. You see progress and steer it early, not at the end.",
    },
    {
      icon: "rocket",
      title: "Launch",
      text: "DNS, SSL, caching and a pre-flight checklist. I handle the go-live so nothing is left half-migrated.",
    },
    {
      icon: "heart",
      title: "Handover",
      text: "Docs, access and a walkthrough so your team can run it alone - with support while they settle in.",
    },
  ],
};

export const stack = {
  eyebrow: "Toolbox",
  title: "The stack behind <hl>reliable</hl> sites.",
  sub: "I keep the tool list boring on purpose: proven pieces that fit together and stay maintainable after the handover.",
  cta: { label: "Talk to me", href: "#contact" },
  tabs: [
    {
      name: "Frontend",
      caption: "Interfaces that feel effortless on every screen.",
      inner: ["typescript", "figma"],
      outer: ["react", "nextjs", "tailwind", "github"],
      names: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Figma", "GitHub"],
    },
    {
      name: "Backend",
      caption: "Application logic and data that stay maintainable.",
      inner: ["php", "python"],
      outer: ["nodejs", "go", "laravel", "postgresql"],
      names: ["Node.js", "Go", "Laravel", "PHP", "Python", "PostgreSQL", "MySQL", "Redis"],
    },
    {
      name: "WordPress",
      caption: "Speed-obsessed WordPress work - audits, caching, tuning.",
      inner: ["litespeed", "cloudflare"],
      outer: ["wordpress", "woocommerce", "cpanel", "ghost"],
      names: ["WordPress", "WooCommerce", "LiteSpeed", "Cloudflare", "cPanel", "Ghost"],
    },
    {
      name: "Hosting",
      caption: "Production servers and PowerDNS clusters I actually operate - AlmaLinux is my favourite.",
      inner: ["almalinux", "powerdns"],
      outer: ["nginx", "caddy", "docker", "cloudflare"],
      names: ["AlmaLinux", "PowerDNS", "NGINX", "Caddy", "Docker", "Cloudflare"],
    },
  ],
  center: "Mehedi Hasan",
  wall: [
    { name: "React", icon: "react" },
    { name: "Next.js", icon: "nextjs" },
    { name: "TypeScript", icon: "typescript" },
    { name: "Tailwind CSS", icon: "tailwind" },
    { name: "Node.js", icon: "nodejs" },
    { name: "Go", icon: "go" },
    { name: "PHP", icon: "php" },
    { name: "Laravel", icon: "laravel" },
    { name: "Python", icon: "python" },
    { name: "MySQL", icon: "mysql" },
    { name: "PostgreSQL", icon: "postgresql" },
    { name: "Redis", icon: "redis" },
    { name: "WordPress", icon: "wordpress" },
    { name: "WooCommerce", icon: "woocommerce" },
    { name: "Ghost", icon: "ghost" },
    { name: "LiteSpeed", icon: "litespeed" },
    { name: "Cloudflare", icon: "cloudflare" },
    { name: "NGINX", icon: "nginx" },
    { name: "Caddy", icon: "caddy" },
    { name: "Docker", icon: "docker" },
    { name: "Ubuntu", icon: "ubuntu" },
    { name: "AlmaLinux", icon: "almalinux" },
    { name: "Debian", icon: "debian" },
    { name: "CloudPanel", icon: "cloudpanel" },
    { name: "cPanel", icon: "cpanel" },
    { name: "WHMCS", icon: "whmcs" },
    { name: "Let's Encrypt", icon: "letsencrypt" },
    { name: "DigitalOcean", icon: "digitalocean" },
    { name: "PowerDNS", icon: "powerdns" },
    { name: "GitHub", icon: "github" },
    { name: "Bash", icon: "gnubash" },
  ],
};

export const experience = {
  eyebrow: "Experience",
  title: "Where I’ve worked.",
  sub: "Hosting support, IT leadership and freelance delivery - often all on the same day.",
  items: [
    {
      company: "Zorn Ventures Limited",
      role: "Technical Support Engineer",
      period: "May 2026 - Present",
      current: true,
      logo: "/img/logos/zorn-ventures.png",
      logoAlt: "Zorn Ventures Limited",
      summary:
        "Supporting the SatisfyHost and BengalCloud brands - helping customers resolve hosting and cloud-service issues through clear, dependable technical guidance.",
      points: [
        "Hosting & cloud troubleshooting across VPS and shared hosting platforms",
        "Operate AlmaLinux servers, PowerDNS clusters and DNS infrastructure behind the hosting brands",
        "Assist customers with domain, DNS and email deliverability issues",
        "Clear, reproducible communication that turns tickets into solutions",
      ],
    },
    {
      company: "TechZ IT",
      role: "Chief Information Officer",
      period: "2025",
      current: false,
      logo: "/img/logos/techzit.png",
      logoAlt: "TechZ IT",
      summary:
        "Led overall IT strategy, infrastructure management and digital transformation initiatives to improve system performance, security and scalability.",
      points: [
        "Oversaw development teams and technology operations",
        "Ensured efficient project delivery, cloud integration and alignment with business goals",
        "Directed infrastructure upgrades that improved security, uptime and scalability",
        "Led digital transformation initiatives across the company’s service lines",
      ],
    },
    {
      company: "Independent · Upwork & Fiverr",
      role: "Freelance Web Developer",
      period: "2021 - Present",
      current: true,
      logo: "/img/logos/upwork.svg",
      logoAlt: "Upwork",
      summary:
        "Delivering responsive websites, custom interfaces and technical improvements for remote clients worldwide.",
      points: [
        "15+ full-stack web applications and sites using Next.js, Laravel and React",
        "Architected a comprehensive academic ERP with Python and MySQL",
        "Specialised in WordPress speed optimisation and robust VPS management",
        "Launched my own products end to end - from Tools.BD network utilities to Laravel SaaS platforms",
      ],
    },
  ],
};

export const education = {
  eyebrow: "Education",
  title: "Always studying the craft.",
  degree: {
    icon: "cap",
    label: "Degree",
    school: "Mangrove Institute of Science and Technology",
    degree: "Diploma in Engineering - Computer Science Technology",
    period: "2023 - 2027 (expected)",
    courses: [
      "Data Structures & Algorithms",
      "Web Development",
      "Database Management Systems",
      "Operating Systems",
      "Computer Networks",
      "Software Engineering",
      "Object-Oriented Programming",
      "Cyber Security",
    ],
  },
  certification: {
    icon: "award",
    label: "Certification",
    authority: "National Skills Development Authority (NSDA)",
    title: "Web Design and Development for Freelancing - Level 3",
    period: "Result published December 2025",
    note: "Client communication · JavaScript development · CSS frameworks · ICT ethics",
  },
  languages: {
    icon: "globe",
    label: "Languages",
    items: [
      { name: "Bengali", level: "Native proficiency" },
      { name: "English", level: "Professional working proficiency" },
    ],
  },
};

export const writing = {
  eyebrow: "Notes",
  title: "Writing on WordPress, hosting and support.",
  sub: "Things I’ve learned doing the work - audits, support tickets, DNS and handovers.",
};

export const contact = {
  eyebrow: "Contact",
  pill: "Available for freelance projects",
  title: "Let’s build something reliable.",
  sub: "Available for freelance projects - from fast marketing sites to full-stack builds and WordPress / VPS optimisation. Tell me what you’re working on.",
  checks: [
    "Clear scope before any code",
    "Working previews while I build",
    "Docs and access at handover",
  ],
  formTitle: "Tell me about your project",
  formNote: "Goes straight to the inbox - or write to the email address on the left.",
  needs: [
    "Full-stack build",
    "Next.js / React site",
    "WordPress site or theme",
    "WordPress speed optimization",
    "Hosting, VPS or DNS",
    "Technical support",
    "Something else",
  ],
  sentTitle: "Thanks - message sent.",
  sentText: "Your message is in my inbox. I'll get back to you by email soon.",
  fallbackTitle: "Your email app should be opening…",
  fallbackText: "If nothing happened, copy the message and send it to the email address on the left.",
  subject: "Project enquiry",
  greeting: "Hello Mehedi,",
  labels: { name: "Your name", email: "Email", need: "What do you need?", message: "Project details" },
  placeholders: {
    name: "Your full name",
    email: "you@company.com",
    need: "Choose one",
    message: "What are you building, what’s slow, or what’s broken?",
  },
  errors: {
    name: "Please write your name.",
    email: "Please check this email address.",
    need: "Please pick one.",
    message: "A sentence or two helps me reply properly.",
  },
  sending: "Sending…",
  failed: "Could not send the message right now. Please email me directly.",
  copied: "Copied",
  copyLabel: "Copy message",
  again: "Send another message",
};

export const faq = {
  eyebrow: "FAQ",
  title: "Quick answers before you write.",
  items: [
    {
      q: "What do you build?",
      a: "Marketing sites, full-stack products in React, Next.js, Laravel and Go, and performance-focused WordPress work - usually designed, built and handed over with documentation included.",
    },
    {
      q: "Can you speed up my existing WordPress site?",
      a: "Yes - performance work is the most common starting point. I measure the baseline first, apply the fixes in the right order and hand over a one-page summary of what changed.",
    },
    {
      q: "Do you work with international clients?",
      a: "Yes. I’m based in Khulna, Bangladesh and work with clients worldwide, asynchronously over Upwork, Fiverr or a direct engagement.",
    },
    {
      q: "What does a project handoff include?",
      a: "Documentation, knowledge transfer and a walkthrough of the codebase, so your team can operate the project confidently afterward. There’s a full post about it on the blog.",
    },
  ],
};

export const footer = {
  blurb:
    "Web developer and support engineer from Khulna, Bangladesh - building fast, reliable websites and the hosting behind them.",
  columns: [
    {
      title: "Services",
      links: [
        { label: "Frontend Development", href: "/services/frontend/" },
        { label: "Backend & APIs", href: "/services/backend/" },
        { label: "WordPress & CMS", href: "/services/wordpress/" },
        { label: "Performance & Core Web Vitals", href: "/services/speed/" },
        { label: "Hosting & Servers", href: "/services/hosting/" },
        { label: "Technical Support", href: "/services/support/" },
        { label: "Full Product Builds", href: "/services/product/" },
        { label: "Domains, DNS & Email", href: "/services/dns/" },
      ],
    },
    {
      title: "Explore",
      links: [
        { label: "All Services", href: "/services/" },
        { label: "Selected Work", href: "/work/" },
        { label: "Case study: Tools.BD", href: "/work/tools-bd/" },
        { label: "Notes", href: "/blog/" },
        { label: "About", href: "/#about" },
        { label: "How I Work", href: "/#process" },
        { label: "Experience", href: "/#experience" },
        { label: "Contact", href: "/#contact" },
      ],
    },
    {
      title: "Profiles",
      links: [
        { label: "GitHub", href: "https://github.com/asma019", external: true },
        { label: "LinkedIn", href: "https://www.linkedin.com/in/mehedims1/", external: true },
        { label: "Upwork", href: "https://upwork.com/freelancers/~01f39b319379efc4d6", external: true },
        { label: "Fiverr", href: "https://www.fiverr.com/mehedims1", external: true },
        { label: "Download CV (PDF)", href: "/Mehedi-Hasan-CV.pdf" },
      ],
    },
  ],
};

export const site = {
  name: "Mehedi Hasan",
  brand: "mehedi hasan",
  title: "Mehedi Hasan - Web Developer & Support Engineer",
  description:
    "Web developer & support engineer from Khulna, Bangladesh. I build fast, reliable websites in React, Next.js and WordPress, backed by real hosting and VPS operations.",
  ogImage: "/og.jpg",
  ogAlt: "mehedi hasan - Web Developer & Support Engineer",
  themeColor: "#155cee",
  /** Content freshness date used for sitemap lastmod and schema dateModified. */
  updated: "2026-12-31",
};
