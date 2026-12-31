// Central structured-data helpers. Every JSON-LD block across the site is
// built here from the same content that is rendered on the page, so the
// markup can never drift from what visitors see.
import { site, socials, services, projects, faq, education, profile, writing } from "../data/site";
import { posts, type Post } from "../data/posts";
import type { CaseData } from "../data/cases";

export const SITE_URL = "https://mehedims.com";
export const PERSON_ID = `${SITE_URL}/#person`;
export const WEBSITE_ID = `${SITE_URL}/#website`;
export const BLOG_ID = `${SITE_URL}/blog/#blog`;
export const abs = (path: string) => (path.startsWith("http") ? path : `${SITE_URL}${path.startsWith("/") ? "" : "/"}${path}`);
const iso = (day: string) => `${day}T00:00:00+06:00`;

/* ── Core entities ─────────────────────────────────────────────── */

export function person() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": PERSON_ID,
    name: profile.name,
    alternateName: ["mehedi hasan", "mehedims"],
    url: `${SITE_URL}/`,
    image: { "@type": "ImageObject", url: abs(profile.photo), width: 941, height: 847 },
    jobTitle: profile.role,
    description: site.description,
    address: { "@type": "PostalAddress", addressLocality: "Khulna", addressRegion: "Khulna", addressCountry: "BD" },
    worksFor: { "@type": "Organization", name: "Zorn Ventures Limited" },
    alumniOf: { "@type": "CollegeOrUniversity", name: education.degree.school },
    hasCredential: [
      {
        "@type": "EducationalOccupationalCredential",
        name: education.certification.title,
        credentialCategory: "certificate",
        recognizedBy: { "@type": "Organization", name: education.certification.authority },
      },
    ],
    knowsLanguage: education.languages.items.map((l) => l.name),
    sameAs: socials.map((s) => s.href),
    knowsAbout: [
      "Web Development",
      "React",
      "Next.js",
      "TypeScript",
      "Node.js",
      "Go",
      "Laravel",
      "PHP",
      "Python",
      "WordPress",
      "WooCommerce",
      "Core Web Vitals",
      "Technical SEO",
      "NGINX",
      "Caddy",
      "AlmaLinux",
      "Ubuntu",
      "Debian",
      "VPS Hosting",
      "PowerDNS",
      "DNS",
      "cPanel",
      "CloudPanel",
      "WHMCS",
      "Email Deliverability",
      "Technical Support",
    ],
  };
}

export function website() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    name: profile.name,
    alternateName: "mehedi hasan",
    url: `${SITE_URL}/`,
    description: site.description,
    inLanguage: "en",
    publisher: { "@id": PERSON_ID },
    copyrightYear: 2026,
    copyrightHolder: { "@id": PERSON_ID },
  };
}

export function profilePage() {
  return {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    "@id": `${SITE_URL}/#webpage`,
    url: `${SITE_URL}/`,
    name: site.title,
    description: site.description,
    isPartOf: { "@id": WEBSITE_ID },
    about: { "@id": PERSON_ID },
    mainEntity: { "@id": PERSON_ID },
    inLanguage: "en",
    dateModified: iso(site.updated),
    primaryImageOfPage: { "@type": "ImageObject", url: abs(site.ogImage), width: 1200, height: 630 },
  };
}

/* ── Reusable pieces ───────────────────────────────────────────── */

export function breadcrumb(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: abs(it.path),
    })),
  };
}

export function faqPage(items: { q: string; a: string }[] = faq.items, id = `${SITE_URL}/#faq`) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": id,
    isPartOf: { "@id": WEBSITE_ID },
    mainEntity: items.map((it) => ({
      "@type": "Question",
      name: it.q,
      acceptedAnswer: { "@type": "Answer", text: it.a },
    })),
  };
}

/** A Service node pointing at its dedicated page (/services/<id>/). */
export function serviceNode(
  s: { id: string; title: string; text: string; group?: string },
  extra: { stack?: string[]; description?: string } = {},
) {
  const url = `${SITE_URL}/services/${s.id}/`;
  return {
    "@type": "Service",
    "@id": `${url}#service`,
    name: s.title,
    serviceType: s.title,
    description: extra.description ?? s.text,
    url,
    provider: { "@id": PERSON_ID },
    areaServed: { "@type": "Place", name: "Worldwide" },
    ...(s.group ? { category: s.group } : {}),
    ...(extra.stack?.length ? { keywords: extra.stack.join(", ") } : {}),
    isPartOf: { "@id": WEBSITE_ID },
  };
}

export function servicePageSchema(
  s: { id: string; title: string; text: string; group?: string },
  extra: { stack?: string[]; description?: string },
) {
  return { "@context": "https://schema.org", ...serviceNode(s, extra) };
}

export function servicesList(id = `${SITE_URL}/#services`) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "@id": id,
    name: "Services",
    numberOfItems: services.length,
    itemListOrder: "https://schema.org/ItemListOrderAscending",
    itemListElement: services.map((s, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: serviceNode(s),
    })),
  };
}

export function projectsList() {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "@id": `${SITE_URL}/work/#list`,
    name: "Selected work",
    numberOfItems: projects.length,
    itemListOrder: "https://schema.org/ItemListOrderAscending",
    itemListElement: projects.map((p, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: {
        "@type": "CreativeWork",
        "@id": p.caseSlug ? `${SITE_URL}/work/${p.caseSlug}/#case` : `${SITE_URL}/work/#${p.name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`,
        name: p.name,
        description: p.description,
        url: p.caseSlug ? `${SITE_URL}/work/${p.caseSlug}/` : p.link,
        sameAs: p.link,
        image: { "@type": "ImageObject", url: abs(p.shot), width: 1280, height: 800 },
        genre: p.kind,
        keywords: p.tags.join(", "),
        dateCreated: p.year,
        creator: { "@id": PERSON_ID },
      },
    })),
  };
}

export function caseStudy(c: CaseData) {
  const url = `${SITE_URL}/work/${c.slug}/`;
  return {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    "@id": `${url}#case`,
    name: c.name,
    headline: c.title,
    description: c.summary,
    url,
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    image: { "@type": "ImageObject", url: abs(`/img/og/${c.slug}.jpg`), width: 1200, height: 630 },
    dateCreated: c.year,
    genre: c.kind,
    keywords: [c.kind, ...c.stack].join(", "),
    creator: { "@id": PERSON_ID },
    author: { "@id": PERSON_ID },
    sameAs: c.url,
    isPartOf: { "@id": WEBSITE_ID },
  };
}

export function blogCollection() {
  const sorted = [...posts].sort((a, b) => b.date.localeCompare(a.date));
  return {
    "@context": "https://schema.org",
    "@type": "Blog",
    "@id": BLOG_ID,
    name: "mehedi hasan - Notes",
    url: `${SITE_URL}/blog/`,
    description: writing.sub,
    inLanguage: "en",
    isPartOf: { "@id": WEBSITE_ID },
    author: { "@id": PERSON_ID },
    publisher: { "@id": PERSON_ID },
    blogPost: sorted.map((p) => ({
      "@type": "BlogPosting",
      "@id": `${SITE_URL}/blog/${p.slug}/#article`,
      headline: p.title,
      url: `${SITE_URL}/blog/${p.slug}/`,
      datePublished: p.date,
      image: { "@type": "ImageObject", url: abs(`/img/og/${p.slug}.jpg`), width: 1200, height: 630 },
    })),
  };
}

export function wordCount(post: Post): number {
  return post.body.reduce((n, b) => {
    if (b.type === "list") return n + b.items.join(" ").split(/\s+/).length;
    return n + b.text.split(/\s+/).length;
  }, 0);
}

export function blogPost(post: Post) {
  const url = `${SITE_URL}/blog/${post.slug}/`;
  const minutes = parseInt(post.readingTime, 10) || 5;
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `${url}#article`,
    headline: post.title,
    name: post.title,
    description: post.excerpt,
    url,
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    image: { "@type": "ImageObject", url: abs(`/img/og/${post.slug}.jpg`), width: 1200, height: 630 },
    datePublished: iso(post.date),
    dateModified: iso(post.date),
    author: { "@id": PERSON_ID },
    publisher: { "@id": PERSON_ID },
    isPartOf: { "@id": BLOG_ID },
    inLanguage: "en",
    articleSection: post.tags[0],
    keywords: post.tags.join(", "),
    wordCount: wordCount(post),
    timeRequired: `PT${minutes}M`,
    copyrightHolder: { "@id": PERSON_ID },
  };
}

export function collectionPage(opts: { id: string; name: string; url: string; description: string; mainEntity: string }) {
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": opts.id,
    name: opts.name,
    url: opts.url,
    description: opts.description,
    isPartOf: { "@id": WEBSITE_ID },
    about: { "@id": PERSON_ID },
    mainEntity: { "@id": opts.mainEntity },
    inLanguage: "en",
    dateModified: iso(site.updated),
  };
}

export function websiteLinks() {
  return [
    { rel: "me", href: "https://github.com/asma019" },
    { rel: "me", href: "https://www.linkedin.com/in/mehedims1/" },
    { rel: "me", href: "https://upwork.com/freelancers/~01f39b319379efc4d6" },
    { rel: "me", href: "https://www.fiverr.com/mehedims1" },
  ];
}
