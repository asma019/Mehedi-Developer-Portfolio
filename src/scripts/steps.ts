// Auto-advancing process steps. The active step gets `.on`; `run` on the
// wrapper plays its blue bar over the step duration; hovering switches to
// `hv` (bar fills quickly, no advancing). Clicking jumps and pauses 6s.
import { $$, still, whenVisible } from "./util";

export default function initSteps(el: HTMLElement): void {
  const duration = Number(el.dataset.steps) || 3200;
  const wrap = (el.closest(".steps") as HTMLElement) ?? (el.parentElement as HTMLElement);
  const buttons = $$<HTMLButtonElement>("button", el);
  if (!buttons.length) return;

  let index = 0;
  let inView = false;
  let hovered = false;
  let timer: number | undefined;
  let resumeTimer: number | undefined;

  const mark = () => {
    buttons.forEach((b, i) => {
      b.classList.toggle("on", i === index);
      b.setAttribute("aria-pressed", String(i === index));
    });
  };

  const restart = () => {
    window.clearTimeout(timer);
    const running = inView && !hovered && !still;
    wrap.classList.remove("run", "hv");
    void wrap.offsetWidth; // restart the bar transition
    wrap.classList.toggle("run", running);
    wrap.classList.toggle("hv", hovered && inView);
    if (running) timer = window.setTimeout(() => go((index + 1) % buttons.length), duration);
  };

  const go = (next: number) => {
    index = next;
    mark();
    restart();
  };

  buttons.forEach((b, i) => {
    b.addEventListener("pointerenter", (e) => {
      if ((e as PointerEvent).pointerType !== "mouse") return;
      window.clearTimeout(resumeTimer);
      hovered = true;
      if (i !== index) index = i;
      mark();
      restart();
    });
    b.addEventListener("click", () => {
      window.clearTimeout(resumeTimer);
      hovered = true;
      index = i;
      mark();
      restart();
      resumeTimer = window.setTimeout(() => {
        hovered = false;
        restart();
      }, 6000);
    });
  });

  el.addEventListener("pointerleave", () => {
    if (!hovered) return;
    window.clearTimeout(resumeTimer);
    hovered = false;
    restart();
  });

  whenVisible(el, (on) => {
    if (on === inView) return;
    inView = on;
    restart();
  });

  mark();
  restart();
}
