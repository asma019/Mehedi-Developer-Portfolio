// Stack section: auto-advancing tabs + orbiting logo rings.
// Tabs switch the visible node set, the caption and the name pills; the
// background tab bar shows a progress line over the tab's `data-dur`.
import { $, $$, still, whenVisible } from "./util";

export default function initOrbit(root: HTMLElement): void {
  const tabsEl = $<HTMLElement>(".tabs", root);
  const capEl = $<HTMLElement>(".ocap", root);
  if (!tabsEl) return;

  const buttons = $$<HTMLButtonElement>("button", tabsEl);
  const sets = $$<HTMLElement>("[data-set]", root);
  const nameSets = $$<HTMLElement>("[data-names]", root);

  let index = 0;
  let hovering = false;
  let focused = false;
  let visible = false;
  let timer: number | undefined;
  let switchTimer: number | undefined;
  let hoverTimer: number | undefined;

  // Continuous orbit rotation - outer and inner rings turn in opposite
  // directions; each node counter-rotates so its logo stays upright.
  if (!still) {
    sets.forEach((set) => {
      $$<HTMLElement>(".o1, .o2", set).forEach((ring, n) => {
        const dir = n ? 1 : -1;
        const dur = n ? 76000 : 118000;
        ring.animate(
          [{ transform: "rotate(0deg)" }, { transform: `rotate(${360 * dir}deg)` }],
          { duration: dur, iterations: Infinity },
        );
        $$<HTMLElement>("li > div", ring).forEach((node) => {
          node.animate(
            [{ transform: "rotate(0deg)" }, { transform: `rotate(${-360 * dir}deg)` }],
            { duration: dur, iterations: Infinity },
          );
        });
      });
    });
  }

  const apply = (n: number) => {
    sets.forEach((s, i) => s.toggleAttribute("hidden", i !== n));
    nameSets.forEach((s, i) => s.classList.toggle("gone", i !== n));
  };

  const durOf = (n: number) => Number(buttons[n]?.dataset.dur) || 5500;

  const cycle = () => {
    window.clearTimeout(timer);
    const on = !still && !hovering && !focused && visible && !document.hidden;
    tabsEl.classList.remove("auto");
    void tabsEl.offsetWidth;
    tabsEl.classList.toggle("auto", on);
    if (on) {
      const d = durOf(index);
      tabsEl.style.setProperty("--d", `${d / 1000}s`);
      timer = window.setTimeout(() => select((index + 1) % buttons.length), d);
    }
  };

  const select = (n: number, user = false) => {
    if (n === index && !user) return;
    const prev = index;
    index = n;
    buttons.forEach((b, i) => {
      b.setAttribute("aria-selected", String(i === n));
      b.tabIndex = i === n ? 0 : -1;
    });
    if (capEl) capEl.textContent = buttons[n]?.dataset.caption || "";
    window.clearTimeout(switchTimer);

    if (still || n === prev || sets.length === 0) {
      apply(n);
      cycle();
      return;
    }

    // Fade the old nodes out, then swap sets and pop the new nodes in.
    const oldNodes = $$<HTMLElement>(".nd", sets[prev]!);
    oldNodes.forEach((node) => {
      node.animate(
        [
          { opacity: 1, transform: "translate(-50%, -50%)" },
          { opacity: 0, transform: "translate(-50%, -50%) scale(.75)" },
        ],
        { duration: 340, easing: "ease-in-out" },
      );
    });
    switchTimer = window.setTimeout(() => {
      apply(n);
      $$<HTMLElement>(".nd", sets[n]!).forEach((node, i) => {
        node.animate(
          [
            { opacity: 0, transform: "translate(-50%, -50%) scale(.6)" },
            { opacity: 1, transform: "translate(-50%, -50%) scale(1)" },
          ],
          {
            duration: 850,
            delay: i * 65,
            fill: "backwards",
            easing: "cubic-bezier(.22,1,.36,1)",
          },
        );
      });
      cycle();
    }, 340);
  };

  buttons.forEach((b, i) => {
    b.addEventListener("click", () => select(i, true));
    b.addEventListener("pointerenter", (e) => {
      if ((e as PointerEvent).pointerType !== "mouse") return;
      window.clearTimeout(hoverTimer);
      hoverTimer = window.setTimeout(() => {
        if (i !== index) select(i, true);
      }, 190);
    });
    b.addEventListener("keydown", (e) => {
      const dir = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
      if (!dir) return;
      e.preventDefault();
      const next = (index + dir + buttons.length) % buttons.length;
      select(next, true);
      buttons[next]!.focus();
    });
  });

  tabsEl.addEventListener("pointerenter", (e) => {
    if ((e as PointerEvent).pointerType !== "mouse") return;
    hovering = true;
    cycle();
  });
  tabsEl.addEventListener("pointerleave", () => {
    window.clearTimeout(hoverTimer);
    hovering = false;
    cycle();
  });
  tabsEl.addEventListener("focusin", (e) => {
    if ((e.target as HTMLElement).matches(":focus-visible")) {
      focused = true;
      cycle();
    }
  });
  tabsEl.addEventListener("focusout", () => {
    focused = tabsEl.matches(":hover");
    cycle();
  });
  document.addEventListener("visibilitychange", cycle);
  whenVisible(root, (on) => {
    visible = on;
    cycle();
  });

  apply(0);
  cycle();
}
