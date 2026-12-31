// FAQ accordion: click to toggle, or rest the mouse on a closed question for
// a moment. Height is reserved so opening an answer never shifts the page.
import { $, $$, whenVisible } from "./util";

export default function initFaq(root: HTMLElement): void {
  const items = $$<HTMLElement>(".qa", root);
  if (!items.length) return;

  let lastChange = -1e4;
  let pointer = { x: 0, y: 0 };
  let last = { x: -99, y: -99 };
  let hoverTarget: HTMLElement | null = null;
  let openTimer: number | undefined;

  const panelOf = (item: HTMLElement) => $<HTMLElement>(".qp", item)!;
  const buttonOf = (item: HTMLElement) => $<HTMLButtonElement>("button", item)!;
  const itemFrom = (target: EventTarget | null) =>
    ((target as Element | null)?.closest?.(".qa") as HTMLElement | null) ?? null;

  const set = (openItem: HTMLElement | null) => {
    items.forEach((item) => {
      const open = item === openItem;
      item.classList.toggle("on", open);
      buttonOf(item).setAttribute("aria-expanded", String(open));
      panelOf(item).inert = !open;
    });
    lastChange = performance.now();
    last = pointer;
    hoverTarget = null;
  };

  items.forEach((item, i) => {
    panelOf(item).inert = i > 0;
    buttonOf(item).addEventListener("click", (e) => {
      window.clearTimeout(openTimer);
      const me = e as MouseEvent;
      if (me.detail) pointer = { x: me.clientX, y: me.clientY };
      const isOpen = item.classList.contains("on");
      // A second click right after hover-open shouldn't immediately close it.
      if (isOpen && me.detail && performance.now() - lastChange < 800) return;
      set(isOpen ? null : item);
    });
  });

  // Hover-to-open, with a delay that shrinks the longer you've been still.
  root.addEventListener("pointermove", (e) => {
    const me = e as PointerEvent;
    if (me.pointerType !== "mouse") return;
    pointer = { x: me.clientX, y: me.clientY };
    if (Math.hypot(pointer.x - last.x, pointer.y - last.y) < 10) return;
    const item = itemFrom(e.target);
    if (item === hoverTarget) return;
    hoverTarget = item;
    window.clearTimeout(openTimer);
    if (item && !item.classList.contains("on")) {
      openTimer = window.setTimeout(
        () => {
          const now = itemFrom(document.elementFromPoint(pointer.x, pointer.y));
          hoverTarget = null;
          if (now && root.contains(now) && !now.classList.contains("on")) set(now);
        },
        Math.max(170, 520 - (performance.now() - lastChange)),
      );
    }
  });
  root.addEventListener("pointerleave", () => {
    window.clearTimeout(openTimer);
    hoverTarget = null;
    last = { x: -99, y: -99 };
  });

  // Reserve the height of the tallest answer to prevent layout shift.
  whenVisible(root, () => {
    const heads = items.reduce((n, it) => n + buttonOf(it).offsetHeight + 1, 0);
    const body = Math.max(...items.map((it) => $<HTMLElement>(".qp p", it)!.offsetHeight));
    root.style.minHeight = `${heads + body + 2}px`;
  });

  set(items[0] ?? null);
}
