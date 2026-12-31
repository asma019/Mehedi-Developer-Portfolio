// /llms-full.txt - the whole site as clean Markdown, built from the same data
// files that render the pages. Linked from llms.txt for AI assistants.
import type { APIRoute } from "astro";
import {
  hero,
  stats,
  about,
  services,
  servicesIntro,
  process,
  stack,
  featured,
  projects,
  experience,
  education,
  faq,
  contact,
  profile,
  socials,
} from "../data/site";
import { posts } from "../data/posts";
import { cases } from "../data/cases";
import { servicePages } from "../data/servicePages";

const SITE = "https://mehedims.com";

export const GET: APIRoute = () => {
  const out: string[] = [];
  const w = (...lines: string[]) => out.push(...lines);

  w(
    "# mehedi hasan - full site content",
    "",
    `> ${siteLine()}`,
    "",
    `Canonical: ${SITE}/`,
    `Generated from the live content data; last updated ${new Date().toISOString().slice(0, 10)}.`,
    "",
  );

  w("## Profile", "");
  w(`- Name: ${profile.name} (${profile.brand})`);
  w(`- Role: ${profile.role}`);
  w(`- Location: ${profile.location} (working with clients worldwide)`);
  w(`- Availability: ${profile.availability}`);
  w(`- Phone: ${profile.phone}`);
  w(`- Website: ${profile.websiteUrl}`);
  w(`- CV: ${SITE}${profile.cv}`);
  for (const s of socials) w(`- ${s.label}: ${s.href}`);
  w("");

  w("## Hero", "", `${hero.line1} ${hero.rotating[0]}`, "", hero.sub, "");
  w(`${stats.map((s) => `${s.value} ${s.label}`).join(" · ")}`, "");

  w("## About", "", about.paragraphs.join("\n\n"), "");
  for (const f of about.facts) w(`- ${f.label}: ${f.value}`);
  w("");

  w("## Services", "", servicesIntro.sub, "");
  services.forEach((s, i) => w(`${i + 1}. **${s.title}** - ${s.text} (${SITE}/services/${s.id}/)`));
  w("");
  w("### Service pages in detail", "");
  for (const s of services) {
    const sp = servicePages[s.id];
    if (!sp) continue;
    w(`#### ${s.title}`, "", `${SITE}/services/${s.id}/`, "", sp.heroSub, "");
    w(`- Included: ${sp.included.map((i) => i.title).join(", ")}.`);
    w(`- Stack: ${sp.stack.join(", ")}.`);
    for (const f of sp.faqs) w(`- Q: ${f.q} A: ${f.a}`);
    w("");
  }

  w("## How I work", "", process.sub, "");
  process.steps.forEach((s, i) => w(`${i + 1}. **${s.title}** - ${s.text}`));
  w("");

  w("## Toolbox", "", stack.sub, "");
  for (const t of stack.tabs) w(`- ${t.name}: ${t.names.join(", ")}`);
  w("");

  w("## Featured project: Tools.BD", "", featured.text, "");
  w(`- Live: ${featured.url}`);
  w(`- Case study: ${SITE}${featured.secondary.href}`);
  w(`- Stack: ${featured.tags.join(", ")}`);
  w(`- ${SITE}/work/tools-bd/`, "");

  w("## Selected work", "");
  for (const p of projects) {
    w(`### ${p.name} (${p.year}) - ${p.kind}`, "", p.description, "");
    w(`- Category: ${p.category}`);
    w(`- Tags: ${p.tags.join(", ")}`);
    w(`- Live: ${p.link}`);
    if (p.caseSlug) w(`- Case study: ${SITE}/work/${p.caseSlug}/`);
    w("");
  }

  for (const c of Object.values(cases)) {
    w(`## Case study: ${c.name}`, "", `${c.title}`, "", c.summary, "");
    w(`- Role: ${c.role} · Year: ${c.year} · Live: ${c.url}`);
    w(`- Stack: ${c.stack.join(", ")}`, "");
    for (const sec of c.sections) {
      w(`### ${sec.heading}`, "");
      for (const b of sec.body) w(b, "");
      for (const b of sec.bullets ?? []) w(`- ${b}`);
      if (sec.bullets?.length) w("");
    }
    w("### What it delivers", "");
    for (const r of c.results) w(`- ${r}`);
    w("");
  }

  w("## Experience", "");
  for (const j of experience.items) {
    w(`### ${j.role} - ${j.company} (${j.period})`, "", j.summary, "");
    for (const p of j.points) w(`- ${p}`);
    w("");
  }

  w("## Education & certifications", "");
  w(`- ${education.degree.degree}, ${education.degree.school} (${education.degree.period})`);
  w(`  Courses: ${education.degree.courses.join(", ")}`);
  w(`- ${education.certification.title} - ${education.certification.authority} (${education.certification.period})`);
  w(`  ${education.certification.note}`);
  for (const l of education.languages.items) w(`- Language: ${l.name} - ${l.level}`);
  w("");

  w("## FAQ", "");
  for (const it of faq.items) w(`### ${it.q}`, "", it.a, "");

  w("## Contact", "", contact.sub, "");
  w(`- Email: see ${SITE}/#contact (address is obfuscated on the page to reduce spam)`);
  w(`- Phone: ${profile.phone}`);
  w(`- Contact form: ${SITE}/#contact`);
  w("");

  w("## Notes (full text)", "");
  for (const post of posts) {
    w(`### ${post.title}`, "", `${SITE}/blog/${post.slug}/ · ${post.date} · ${post.readingTime} read · ${post.tags.join(", ")}`, "", post.excerpt, "");
    for (const b of post.body) {
      if (b.type === "h2") w(`#### ${b.text}`, "");
      else if (b.type === "p") w(b.text, "");
      else if (b.type === "quote") w(`> ${b.text}`, "");
      else if (b.type === "list") {
        for (const it of b.items) w(`- ${it}`);
        w("");
      } else if (b.type === "code") w("```", b.text, "```", "");
    }
  }

  return new Response(out.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
};

function siteLine(): string {
  return "Fast, reliable websites built with React, Next.js, Laravel, Go and WordPress - backed by real VPS, hosting and cloud operations experience. Based in Khulna, Bangladesh; working with clients worldwide.";
}
