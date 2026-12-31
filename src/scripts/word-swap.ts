// Rotating word for headings (`.rot` inside <h1>) and pills (`.rt2`).
// The element holds a JSON list of phrases in data-swap; a fresh <span> is
// appended, the container width animates to it, and the old span blurs out
// upwards while the new one blurs in from below.
import { whenVisible } from "./util";

export default function initSwap(el: HTMLElement): void {
  let words: string[] = [];
  try {
    words = JSON.parse(el.dataset.swap || "[]") as string[];
  } catch {
    return;
  }
  if (!Array.isArray(words) || words.length < 2) return;

  const blur = el.classList.contains("rt2") ? "blur(3px)" : "blur(6px)";
  const timing: KeyframeAnimationOptions = {
    duration: 900,
    easing: "cubic-bezier(.3,.7,.2,1)",
    fill: "both",
  };
  const every = Number(el.dataset.swapMs) || 3600;
  let index = 0;
  let visible = true;

  const size = () => {
    const last = el.lastElementChild as HTMLElement | null;
    if (last) el.style.width = `${last.offsetWidth}px`;
  };

  document.fonts?.ready.then(size);
  const parent = el.parentElement;
  if (parent) new ResizeObserver(size).observe(parent);
  whenVisible(el, (on) => (visible = on));

  setInterval(() => {
    if (!visible || document.hidden) return;
    index = (index + 1) % words.length;
    const prev = el.lastElementChild as HTMLElement | null;
    const next = document.createElement("span");
    next.textContent = words[index]!;
    el.append(next);
    size();

    const out = prev?.animate(
      [
        { transform: "none", opacity: 1, filter: "blur(0)" },
        { transform: "translateY(-85%)", opacity: 0, filter: blur },
      ],
      timing,
    );
    if (out) out.onfinish = () => prev?.remove();

    next.animate(
      [
        { transform: "translateY(85%)", opacity: 0, filter: blur },
        { transform: "none", opacity: 1, filter: "blur(0)" },
      ],
      timing,
    );
  }, every);
}
