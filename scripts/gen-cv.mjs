/**
 * Renders scripts/cv/cv.html to public/Mehedi-Hasan-CV.pdf (A4, 2 pages) and
 * writes docs/screens/cv-page-1.png + cv-page-2.png for reference.
 *
 *   npm run cv
 *
 * Uses Playwright's Chromium (one-time setup: `npx playwright install chromium`).
 * Edit scripts/cv/cv.html to change the CV, then run this again.
 */
import { chromium } from "playwright";
import { fileURLToPath, pathToFileURL } from "node:url";
import { dirname, join } from "node:path";
import { mkdirSync, readFileSync, statSync } from "node:fs";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const htmlUrl = pathToFileURL(join(root, "scripts/cv/cv.html")).href;
const pdfPath = join(root, "public/Mehedi-Hasan-CV.pdf");
const shotDir = join(root, "docs/screens");

mkdirSync(shotDir, { recursive: true });

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 900, height: 1200 }, deviceScaleFactor: 2 });
await page.goto(htmlUrl, { waitUntil: "networkidle" });
await page.evaluate(() => document.fonts.ready);
await page.waitForTimeout(250);

// Refuse to write a clipped PDF: every page must fit inside its sheet.
const overflow = await page.evaluate(() =>
  [...document.querySelectorAll(".page")].map((p, i) => {
    const sheet = p.querySelector(".sheet");
    const body = p.querySelector(".pbody");
    return {
      page: i + 1,
      sheet: sheet.scrollHeight - sheet.clientHeight,
      body: body ? body.scrollHeight - body.clientHeight : 0,
    };
  }),
);
const bad = overflow.filter((o) => o.sheet > 1 || o.body > 1);
if (bad.length) {
  console.error("CV overflows its page:", JSON.stringify(bad));
  await browser.close();
  process.exit(1);
}

// Reference screenshots (same layout as print, one PNG per page)
const pages = page.locator(".page");
const count = await pages.count();
for (let i = 0; i < count; i++) {
  await pages.nth(i).screenshot({ path: join(shotDir, `cv-page-${i + 1}.png`) });
}

await page.pdf({
  path: pdfPath,
  printBackground: true,
  preferCSSPageSize: true,
  margin: { top: "0", right: "0", bottom: "0", left: "0" },
  tagged: true,
  outline: true,
});
await browser.close();

const pdf = readFileSync(pdfPath);
const pdfPages = (pdf.toString("latin1").match(/\/Type\s*\/Page\b(?!s)/g) || []).length;
console.log(`CV written: ${pdfPath}`);
console.log(`  ${count} HTML page(s), ${pdfPages} PDF page(s), ${(statSync(pdfPath).size / 1024).toFixed(1)} kB`);
console.log(`  previews: docs/screens/cv-page-1.png .. cv-page-${count}.png`);
