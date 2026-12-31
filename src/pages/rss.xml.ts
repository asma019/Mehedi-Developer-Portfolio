import type { APIRoute } from "astro";
import { posts, type Block } from "../data/posts";
import { site, profile } from "../data/site";
import { esc, inlineMd } from "../lib/md";

function blockHtml(b: Block): string {
  if (b.type === "h2") return `<h3>${esc(b.text)}</h3>`;
  if (b.type === "p") return `<p>${inlineMd(b.text)}</p>`;
  if (b.type === "quote") return `<blockquote>${inlineMd(b.text)}</blockquote>`;
  if (b.type === "list") return `<ul>${b.items.map((it) => `<li>${inlineMd(it)}</li>`).join("")}</ul>`;
  return `<pre><code>${esc(b.text)}</code></pre>`;
}

export const GET: APIRoute = ({ site: siteUrl }) => {
  const base = (siteUrl ?? new URL("https://mehedims.com")).href.replace(/\/$/, "");
  const sorted = [...posts].sort((a, b) => b.date.localeCompare(a.date));
  const buildDate = new Date(`${sorted[0]?.date ?? site.updated}T00:00:00+06:00`).toUTCString();

  const items = sorted
    .map((p) => {
      const url = `${base}/blog/${p.slug}/`;
      const categories = p.tags.map((t) => `<category>${esc(t)}</category>`).join("");
      const content = [`<p><em>${esc(p.excerpt)}</em></p>`, ...p.body.map(blockHtml)].join("\n");
      return (
        `<item>` +
        `<title>${esc(p.title)}</title>` +
        `<link>${url}</link>` +
        `<guid isPermaLink="true">${url}</guid>` +
        `<pubDate>${new Date(`${p.date}T00:00:00+06:00`).toUTCString()}</pubDate>` +
        `<dc:creator><![CDATA[${profile.name}]]></dc:creator>` +
        `<description>${esc(p.excerpt)}</description>` +
        categories +
        `<content:encoded><![CDATA[${content}]]></content:encoded>` +
        `</item>`
      );
    })
    .join("");

  const xml =
    `<?xml version="1.0" encoding="UTF-8"?>` +
    `<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:content="http://purl.org/rss/1.0/modules/content/" xmlns:dc="http://purl.org/dc/elements/1.1/">` +
    `<channel>` +
    `<title>mehedi hasan - Notes</title>` +
    `<link>${base}/blog/</link>` +
    `<atom:link href="${base}/rss.xml" rel="self" type="application/rss+xml"/>` +
    `<description>${esc(site.description)}</description>` +
    `<language>en</language>` +
    `<managingEditor>${esc(profile.name)}</managingEditor>` +
    `<lastBuildDate>${buildDate}</lastBuildDate>` +
    `<image><url>${base}/icon-512.png</url><title>mehedi hasan - Notes</title><link>${base}/blog/</link></image>` +
    items +
    `</channel></rss>`;

  return new Response(xml, { headers: { "Content-Type": "application/xml; charset=utf-8" } });
};
