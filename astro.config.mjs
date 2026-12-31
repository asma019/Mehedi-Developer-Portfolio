// @ts-check
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

// Keep these in sync with src/data/posts.ts and src/data/site.ts.
const UPDATED = "2026-12-31";
const POST_DATES = {
  "wordpress-performance-audits": "2026-10-20",
  "reproducible-support-questions": "2026-10-20",
  "smoother-project-handoffs": "2026-10-20",
  "dns-records-that-matter": "2026-10-20",
};

// https://astro.build/config
export default defineConfig({
  site: "https://mehedims.com",
  output: "static",
  // Every page carries its own complete CSS inline in <head> (no render-blocking
  // stylesheet request) - the same approach cart.care uses.
  build: { inlineStylesheets: "always" },
  // Astro's prefetch runtime: prefetch internal links on hover / focus.
  prefetch: { prefetchAll: true, defaultStrategy: "hover" },
  integrations: [
    sitemap({
      filter: (page) => !/\/404\/?$/.test(page) && !page.endsWith("llms-full.txt"),
      serialize(item) {
        const { pathname } = new URL(item.url);
        let lastmod = new Date(`${UPDATED}T00:00:00Z`);
        let changefreq = "monthly";
        let priority = 0.7;

        if (pathname === "/") {
          changefreq = "weekly";
          priority = 1.0;
        } else if (pathname === "/services/") {
          priority = 0.9;
        } else if (pathname.startsWith("/services/")) {
          priority = 0.8;
        } else if (pathname === "/work/") {
          priority = 0.9;
        } else if (pathname === "/blog/") {
          changefreq = "weekly";
          priority = 0.8;
        } else if (pathname.startsWith("/work/")) {
          priority = 0.8;
        } else if (pathname.startsWith("/blog/")) {
          const slug = pathname.split("/")[2];
          if (slug && POST_DATES[slug]) lastmod = new Date(`${POST_DATES[slug]}T00:00:00Z`);
          changefreq = "monthly";
          priority = 0.7;
        }
        return { ...item, lastmod, changefreq, priority };
      },
    }),
  ],
});
