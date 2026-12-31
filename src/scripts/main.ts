/* ══════════════════════════════════════════════════════════════════
   MAIN - always-loaded boot script (≈14 KB).
   Staged so first paint is never blocked:
     1. email wiring + nav (immediate)
     2. reveal observers, counters, scroll-linked words
     3. UI: veil, footer accordion, marquee hover, glow grid
     4. lazy modules loaded 500px before they scroll into view
     5. decorative scripts (sky shader, word swap) after first interaction or 6s
   ══════════════════════════════════════════════════════════════════ */
import { wireEmails } from "./email";
import { $, $$, pace, still, whenVisible } from "./util";

/* ── Nav: sliding highlight, shrink-on-scroll, mega menu, mobile sheet ── */
function initNav(): void {
  const nav = $<HTMLElement>("#nav");
  if (!nav) return;
  const links = $<HTMLElement>(".links", nav)!;
  const thumb = $<HTMLElement>(".thumb", links)!;
  const items = $$<HTMLElement>("a, button", links);
  const svc = $<HTMLButtonElement>("button", links)!;
  const mega = $<HTMLElement>("#mega")!;
  const burger = $<HTMLButtonElement>(".burger", nav)!;
  const sheet = $<HTMLElement>("#sheet")!;

  let hovered: HTMLElement | null = null;
  let megaOpen = false;
  let sheetOpen = false;
  let leaveTimer: number | undefined;

  const place = (force = false) => {
    const target = megaOpen ? svc : hovered ?? items.find((el) => el.hasAttribute("aria-current"));
    if (target && target.offsetWidth) {
      if (force || thumb.style.opacity !== "1") thumb.style.transition = "none";
      thumb.style.opacity = "1";
      thumb.style.transform = `translateX(${target.offsetLeft}px)`;
      thumb.style.width = `${target.offsetWidth}px`;
      void thumb.offsetWidth;
      thumb.style.transition = "";
    } else {
      thumb.style.opacity = "0";
    }
  };

  const fit = (force = false) => {
    const shrunk = innerWidth > 1060 && scrollY > 130;
    nav.classList.toggle("t", shrunk);
    if (innerWidth <= 1060) {
      nav.style.width = "";
      return;
    }
    const max = Math.min(1160, innerWidth - 32);
    if (!shrunk) {
      nav.style.width = `${max}px`;
      return;
    }
    const logo = $<HTMLElement>(".logo", nav)!.offsetWidth;
    const right = $<HTMLElement>(".r", nav)!.offsetWidth;
    const content = logo + links.scrollWidth + right + 54; // padding 26 + two 14px gaps
    nav.style.width = `${Math.min(max, content)}px`;
    if (force) void nav.offsetWidth;
  };

  const setMega = (open: boolean) => {
    window.clearTimeout(leaveTimer);
    if (open === megaOpen) return;
    megaOpen = open;
    svc.setAttribute("aria-expanded", String(open));
    mega.inert = !open;
    mega.classList.toggle("o", open);
    place();
  };

  const setSheet = (open: boolean) => {
    if (open === sheetOpen) return;
    sheetOpen = open;
    nav.classList.toggle("m", open);
    burger.setAttribute("aria-expanded", String(open));
    sheet.inert = !open;
    sheet.style.height = open ? `${innerHeight - nav.getBoundingClientRect().top - 70}px` : "0";
    document.documentElement.classList.toggle("lock", open);
  };

  items.forEach((el) =>
    el.addEventListener("pointerenter", (e) => {
      if ((e as PointerEvent).pointerType !== "mouse") return;
      hovered = el;
      if (el !== svc) setMega(false);
      place();
    }),
  );
  links.addEventListener("pointerleave", () => {
    hovered = null;
    place();
  });

  svc.addEventListener("click", (e) => {
    const fromMouse = (e as MouseEvent).detail > 0 && matchMedia("(hover: hover)").matches;
    setMega(fromMouse || !megaOpen);
  });

  for (const el of [svc, mega]) {
    el.addEventListener("pointerenter", (e) => {
      if ((e as PointerEvent).pointerType === "mouse") setMega(true);
    });
    el.addEventListener("pointerleave", (e) => {
      if ((e as PointerEvent).pointerType !== "mouse") return;
      window.clearTimeout(leaveTimer);
      leaveTimer = window.setTimeout(() => setMega(false), 180);
    });
  }
  mega.addEventListener("focusout", (e) => {
    const to = (e as FocusEvent).relatedTarget as Node | null;
    if (!mega.contains(to) && to !== svc) setMega(false);
  });
  $$("a", mega).forEach((a) => a.addEventListener("click", () => setMega(false)));

  burger.addEventListener("click", () => setSheet(!sheetOpen));
  for (const acc of $$<HTMLElement>(".acc", sheet)) {
    const b = $<HTMLButtonElement>("button", acc)!;
    b.addEventListener("click", () => {
      const open = acc.classList.toggle("o");
      b.setAttribute("aria-expanded", String(open));
    });
  }
  $$("a", sheet).forEach((a) => a.addEventListener("click", () => setSheet(false)));

  addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    if (megaOpen) {
      setMega(false);
      svc.focus();
    }
    if (sheetOpen) {
      setSheet(false);
      burger.focus();
    }
  });
  addEventListener("pointerdown", (e) => {
    const target = e.target as Node;
    if (!nav.contains(target) && !mega.contains(target)) {
      setMega(false);
      setSheet(false);
    }
  });
  addEventListener("scroll", () => fit(), { passive: true });
  addEventListener("resize", () => {
    if (innerWidth > 1060) setSheet(false);
    fit(true);
    place(true);
  });
  addEventListener("pagehide", () => {
    setMega(false);
    setSheet(false);
  });

  requestAnimationFrame(() => {
    fit();
    place(true);
  });
  document.fonts?.ready.then(() => {
    fit();
    place(true);
  });
}

/* ── Reveal primitives ── */
function countUp(el: HTMLElement): void {
  const text = el.textContent ?? "";
  const match = text.match(/[\d.,]+/);
  if (!match) return;
  const raw = match[0];
  const target = parseFloat(raw.replace(/,/g, ""));
  if (!Number.isFinite(target)) return;
  const decimals = (raw.split(".")[1] || "").length;

  whenVisible(
    el,
    (on) => {
      if (!on) return;
      const start = performance.now();
      const duration = pace("count", 1.4);
      const tick = (now: number) => {
        const p = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - p, 4);
        el.textContent = p < 1 ? text.replace(raw, (target * eased).toFixed(decimals)) : text;
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    },
    0.6,
  );
}

function scrollWords(el: HTMLElement): void {
  const words = $$<HTMLElement>(".lw", el);
  if (!words.length) return;
  let current = 0;
  let active = false;
  let raf = 0;

  const tick = () => {
    const r = el.getBoundingClientRect();
    const target = Math.max(
      0,
      Math.min(1, (innerHeight * 0.86 - r.top) / (innerHeight * 0.5 + r.height * 0.35)),
    );
    current += (target - current) * 0.09;
    const moving = Math.abs(target - current) > 0.0008;
    if (!moving) current = target;
    const c = current * (words.length + 7);
    words.forEach((word, i) => {
      const a = Math.max(0, Math.min(1, (c - i) / 7));
      word.style.opacity = String(0.2 + 0.8 * a);
      word.style.transform = a < 1 ? `translateY(${(1 - a) * 7}px)` : "";
    });
    raf = moving ? requestAnimationFrame(tick) : 0;
  };
  const run = () => {
    if (!raf) raf = requestAnimationFrame(tick);
  };

  whenVisible(
    el,
    (on) => {
      active = on;
      if (on) run();
    },
    0,
  );
  addEventListener("scroll", () => active && run(), { passive: true });
  run();
}

/* ── Service illustrations: hold animations off-screen, play when visible ── */
function initArt(): void {
  const arts = $$<HTMLElement>(".cell .art[data-art]");
  if (!arts.length || still) return;
  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        (entry.target as HTMLElement).classList.toggle("hold", !entry.isIntersecting);
      }
    },
    { threshold: 0.12 },
  );
  arts.forEach((art) => {
    art.classList.add("hold");
    io.observe(art);
  });
}

function initReveals(): void {
  initArt();
  // Headings: words rise in when 12% of the heading is visible.
  const wordsIO = new IntersectionObserver(
    (entries) => {
      for (const { isIntersecting, target } of entries) {
        if (!isIntersecting) continue;
        target.classList.add("in");
        wordsIO.unobserve(target);
      }
    },
    { threshold: 0.12 },
  );
  $$(".bw, .giant").forEach((el) => wordsIO.observe(el));

  // Marquees pause when scrolled out of view.
  $$("[data-marquee]").forEach((el) => whenVisible(el, (on) => el.classList.toggle("off", !on)));

  // `.rv` blocks fade/slide in with a 90ms stagger per batch.
  const rvIO = new IntersectionObserver(
    (entries) => {
      entries
        .filter((e) => e.isIntersecting)
        .forEach(({ target }, i) => {
          const el = target as HTMLElement;
          el.style.transitionDelay = `${i * 90}ms`;
          el.classList.add("in");
          rvIO.unobserve(el);
          setTimeout(() => {
            el.style.transitionDelay = "";
            el.classList.remove("rv", "in");
          }, 1400 + i * 90);
        });
    },
    { threshold: 0.08 },
  );
  $$(".rv").forEach((el) => rvIO.observe(el));

  if (still) return;
  $$("[data-count]").forEach(countUp);
  $$(".big").forEach(scrollWords);
}

/* ── UI: veil, footer accordion, marquee hover, glow grid, card spotlight ── */
function initUI(): void {
  const veil = $(".veil");
  const footer = $("footer.site");
  if (veil && footer) {
    new IntersectionObserver(([entry]) => veil.classList.toggle("off", !!entry?.isIntersecting)).observe(footer);
  }

  // Footer columns collapse to accordions on phones.
  const fg = $(".fg");
  if (fg) {
    const small = matchMedia("(max-width: 560px)");
    const heads = $$<HTMLButtonElement>(".fg > div:not(:first-child) > h3 > button", fg);
    const cols = $$<HTMLElement>(".fg > div:not(:first-child)", fg);
    const sync = () => {
      heads.forEach((b, i) => {
        b.disabled = !small.matches;
        if (!small.matches) {
          b.setAttribute("aria-expanded", "true");
          cols[i]?.classList.remove("o");
        } else {
          b.setAttribute("aria-expanded", String(cols[i]?.classList.contains("o") ?? false));
        }
      });
    };
    heads.forEach((b, i) => {
      b.addEventListener("click", () => {
        if (!small.matches) return;
        const open = cols[i]!.classList.toggle("o");
        b.setAttribute("aria-expanded", String(open));
      });
    });
    small.addEventListener("change", sync);
    sync();
  }

  if (!still) {
    // Marquee slows to 12% speed while hovered (eases back on leave).
    for (const el of $$("[data-marquee]")) {
      const list = $<HTMLElement>("ul", el);
      if (!list) continue;
      let target = 1;
      let current = 1;
      let raf = 0;
      const tick = () => {
        current += (target - current) * 0.06;
        if (Math.abs(target - current) < 0.01) current = target;
        const anim = list.getAnimations()[0];
        if (anim) anim.playbackRate = current;
        raf = current === target ? 0 : requestAnimationFrame(tick);
      };
      const go = (v: number) => {
        target = v;
        if (!raf) raf = requestAnimationFrame(tick);
      };
      el.addEventListener("pointerenter", () => go(0.12));
      el.addEventListener("pointerleave", () => go(1));
    }

    // Cursor-following glow grid + snapping glass tiles.
    const TILE = 46;
    for (const el of $$("[data-glow]")) {
      const layer = document.createElement("div");
      layer.className = "igr";
      layer.setAttribute("aria-hidden", "true");
      el.prepend(layer);
      let col = -1;
      let row = -1;
      el.addEventListener("pointermove", (e) => {
        const me = e as PointerEvent;
        if (me.pointerType !== "mouse") return;
        const r = layer.getBoundingClientRect();
        const x = me.clientX - r.left;
        const y = me.clientY - r.top;
        layer.style.setProperty("--gx", `${x}px`);
        layer.style.setProperty("--gy", `${y}px`);
        const tx = Math.floor(x / TILE);
        const ty = Math.floor(y / TILE);
        if (tx === col && ty === row) return;
        col = tx;
        row = ty;
        const tile = document.createElement("i");
        tile.style.left = `${tx * TILE}px`;
        tile.style.top = `${ty * TILE}px`;
        layer.append(tile);
        window.setTimeout(() => tile.remove(), 1100);
      });
      el.addEventListener("pointerleave", () => {
        col = -1;
        row = -1;
      });
    }

    // Card spotlight variables for the radial highlight.
    for (const cell of $$(".cell")) {
      cell.addEventListener("pointermove", (e) => {
        const me = e as PointerEvent;
        const r = cell.getBoundingClientRect();
        cell.style.setProperty("--mx", `${me.clientX - r.left}px`);
        cell.style.setProperty("--my", `${me.clientY - r.top}px`);
      });
    }
  }
}

/* ── Lazy modules: imported 500px before they scroll into view ── */
const lazyModules: Record<string, () => Promise<{ default: (el: HTMLElement) => void }>> = {
  "[data-steps]": () => import("./steps"),
  "[data-faq]": () => import("./faq"),
  "[data-orbit]": () => import("./orbit"),
  "[data-filter-root]": () => import("./filter"),
  "[data-toc]": () => import("./toc"),
  "[data-lead-form]": () => import("./form"),
};

function initLazy(): void {
  const jobs = Object.entries(lazyModules).flatMap(([selector, load]) =>
    $$(selector).map((el) => ({ el, load })),
  );
  if (!jobs.length) return;
  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const job = jobs.find((j) => j.el === entry.target);
        if (!job) continue;
        io.unobserve(entry.target);
        job.load().then((m) => m.default(job.el));
      }
    },
    { rootMargin: "500px 0px" },
  );
  jobs.forEach((job) => io.observe(job.el));
}

/* ── Decorative scripts start after the first interaction or 6s ── */
function startDecor(): void {
  if (still) return;
  let started = false;
  const go = () => {
    if (started) return;
    started = true;
    const skies = $$<HTMLCanvasElement>("[data-sky]");
    if (skies.length) import("./sky").then((m) => skies.forEach((c) => m.startSky(c)));
    const swaps = $$<HTMLElement>("[data-swap]");
    if (swaps.length) import("./word-swap").then((m) => swaps.forEach((s) => m.default(s)));
  };

  const ac = new AbortController();
  const trigger = () => {
    if (ac.signal.aborted) return;
    ac.abort();
    go();
  };
  const events = ["pointermove", "pointerdown", "touchstart", "wheel", "scroll", "keydown"] as const;
  for (const ev of events) addEventListener(ev, trigger, { passive: true, signal: ac.signal });
  setTimeout(trigger, 6000);
}

const idle = (cb: () => void) => {
  if ("requestIdleCallback" in window) (window as Window & typeof globalThis).requestIdleCallback(cb, { timeout: 2500 });
  else setTimeout(cb, 400);
};

const nextTask = () => new Promise<void>((resolve) => setTimeout(resolve, 0));

async function boot(): Promise<void> {
  initReveals();
  await nextTask();
  initUI();
  await nextTask();
  initLazy();
  idle(startDecor);
}

// Immediate: links and text must never flash the encoded email.
wireEmails();
initNav();

const doc = document as Document & { prerendering?: boolean };
if (doc.prerendering) {
  document.addEventListener("prerenderingchange", () => void boot(), { once: true });
} else {
  void boot();
}
