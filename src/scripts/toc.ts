// Highlights the "On this page" link of the heading currently being read.
export default function initToc(root: HTMLElement): void {
  const links = [...root.querySelectorAll<HTMLAnchorElement>("a[href^='#']")];
  const targets = links
    .map((a) => document.getElementById(a.getAttribute("href")!.slice(1)))
    .filter((el): el is HTMLElement => !!el);
  if (!targets.length) return;

  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const hash = `#${entry.target.id}`;
        links.forEach((a) => a.classList.toggle("on", a.getAttribute("href") === hash));
      }
    },
    { rootMargin: "-110px 0px -68% 0px", threshold: 0 },
  );
  targets.forEach((t) => io.observe(t));
}
