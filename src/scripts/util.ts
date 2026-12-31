export const $ = <T extends Element = HTMLElement>(sel: string, root: ParentNode = document) =>
  root.querySelector(sel) as T | null;

export const $$ = <T extends Element = HTMLElement>(sel: string, root: ParentNode = document) =>
  [...root.querySelectorAll(sel)] as T[];

/** Reduced motion or the debug `data-still` attribute on <html>. */
export const still: boolean = (() => {
  const d = document.documentElement;
  return (
    d.dataset.still !== undefined ||
    (typeof matchMedia === "function" && matchMedia("(prefers-reduced-motion: reduce)").matches)
  );
})();

/** Timing multiplier - `data-pace='{"word":4,"count":2}'` on <html> slows things for review. */
export const pace = (key: string, fallback: number): number => {
  try {
    const map = JSON.parse(document.documentElement.dataset.pace || "{}") as Record<string, number>;
    return (map[key] ?? fallback) * 1000;
  } catch {
    return fallback * 1000;
  }
};

/** Calls cb whenever the element enters/leaves the viewport. */
export const whenVisible = (el: Element, cb: (on: boolean) => void, threshold = 0.12) => {
  const io = new IntersectionObserver(
    (entries) => cb(entries[entries.length - 1]!.isIntersecting),
    { threshold },
  );
  io.observe(el);
  return io;
};

export const nextFrame = (cb: FrameRequestCallback) =>
  typeof requestAnimationFrame === "function"
    ? requestAnimationFrame(cb)
    : (setTimeout(() => cb(performance.now()), 16) as unknown as number);
