// Work index filter chips. Matching cards are moved to the front of the grid
// (so the nth-child hairline borders line up), the rest are hidden, and the
// matching cards fade up in a quick stagger.
import { $, $$, still } from "./util";

export default function initFilter(root: HTMLElement): void {
  const chips = $$<HTMLButtonElement>("button[data-filter]", root);
  const grid = $<HTMLElement>("[data-filter-grid]", root);
  const count = $<HTMLElement>("[data-filter-count]", root);
  if (!chips.length || !grid) return;

  const cards = $$<HTMLElement>("[data-cat]", grid);
  // `data-cat` may hold several comma-separated categories ("WordPress, Performance").
  const hasCat = (c: HTMLElement, cat: string) =>
    cat === "all" ||
    (c.dataset.cat || "")
      .split(",")
      .map((s) => s.trim())
      .includes(cat);
  const cardCount = (cat: string) => cards.filter((c) => hasCat(c, cat)).length;

  // Fill the counts printed in the chips.
  chips.forEach((chip) => {
    const n = cardCount(chip.dataset.filter || "all");
    const sup = chip.querySelector("sup");
    if (sup) sup.textContent = String(n);
  });

  const apply = (cat: string, animate = true) => {
    const match = (c: HTMLElement) => hasCat(c, cat);
    const on = cards.filter(match);
    const off = cards.filter((c) => !match(c));
    off.forEach((c) => (c.hidden = true));
    grid.append(...on, ...off);
    if (count) count.textContent = `${on.length} project${on.length === 1 ? "" : "s"}`;
    chips.forEach((c) => c.setAttribute("aria-pressed", String(c.dataset.filter === cat)));

    if (animate && !still) {
      on.forEach((card, i) => {
        card.animate(
          [
            { opacity: 0, transform: "translateY(8px)" },
            { opacity: 1, transform: "none" },
          ],
          {
            duration: 520,
            delay: Math.min(i * 45, 230),
            fill: "backwards",
            easing: "cubic-bezier(.22,1,.36,1)",
          },
        );
      });
    }
  };

  chips.forEach((chip) => chip.addEventListener("click", () => apply(chip.dataset.filter || "all")));

  const initial = chips.find((c) => c.getAttribute("aria-pressed") === "true")?.dataset.filter || "all";
  apply(initial, false);
}
