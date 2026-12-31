// Contact form. Validates, then POSTs to /api/contact - served by the Node
// server (npm start), the Netlify / Vercel functions or the Cloudflare Pages
// Function, whichever the site is deployed on. If the endpoint is missing
// (pure static preview / static-only host) or unreachable, it falls back to
// the pre-filled mailto flow with a copy-message button.
import { $, $$ } from "./util";
import { deobf } from "./email";

type Cfg = {
  sentTitle: string;
  sentText: string;
  fallbackTitle: string;
  fallbackText: string;
  subject: string;
  greeting: string;
  labels: Record<string, string>;
  errors: Record<string, string>;
  sending: string;
  failed: string;
  copied: string;
  copyLabel: string;
  again: string;
};

type ApiReply = { ok?: boolean; error?: string };

export default function initForm(card: HTMLElement): void {
  const form = $<HTMLFormElement>("form", card);
  if (!form) return;

  let cfg: Cfg;
  try {
    cfg = JSON.parse(card.dataset.cfg || "{}") as Cfg;
  } catch {
    return;
  }
  const to = deobf(card.dataset.mailTo || "");
  const endpoint = card.dataset.endpoint || "/api/contact";

  const field = (name: string) =>
    form.elements.namedItem(name) as HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement;
  const name = field("name") as HTMLInputElement;
  const email = field("email") as HTMLInputElement;
  const need = field("need") as HTMLSelectElement;
  const message = field("message") as HTMLTextAreaElement;
  const honeypot = form.elements.namedItem("company-url") as HTMLInputElement | null;
  const all: HTMLElement[] = [name, email, need, message];

  const submit = form.querySelector<HTMLButtonElement>('button[type="submit"]');
  const submitText = submit?.querySelector("span") ?? null;
  const submitLabel = submitText?.textContent ?? "Send message";
  const errorBox = form.querySelector<HTMLElement>(".fm-err");

  const emailOk = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim());

  const setError = (el: HTMLElement, msg: string) => {
    const err = el.closest(".fd")?.querySelector(".err");
    if (err) err.textContent = msg;
    if (msg) el.setAttribute("aria-invalid", "true");
    else el.removeAttribute("aria-invalid");
  };
  const clearError = () => {
    if (errorBox) errorBox.textContent = "";
  };
  const showError = (msg: string) => {
    if (errorBox) errorBox.textContent = msg;
  };
  const setBusy = (busy: boolean) => {
    if (!submit) return;
    submit.disabled = busy;
    if (submitText) submitText.textContent = busy ? cfg.sending || "Sending…" : submitLabel;
    form.setAttribute("aria-busy", String(busy));
  };
  all.forEach((el) =>
    el.addEventListener("input", () => {
      setError(el, "");
      clearError();
    }),
  );

  let sentTimer: number | undefined;
  let panel: HTMLElement | null = null;

  const reset = () => {
    window.clearTimeout(sentTimer);
    panel?.remove();
    panel = null;
    $$<HTMLElement>(":scope > h3, :scope > form", card).forEach((p) => p.removeAttribute("hidden"));
    card.style.removeProperty("min-height");
    name.value = "";
    email.value = "";
    need.value = "";
    message.value = "";
    all.forEach((el) => setError(el, ""));
    clearError();
    setBusy(false);
  };

  const showPanel = (opts: { title: string; text: string; body?: string; reset?: boolean }) => {
    panel?.remove();
    window.clearTimeout(sentTimer);

    const pieces = $$<HTMLElement>(":scope > h3, :scope > form", card);
    card.style.minHeight = `${card.offsetHeight}px`;
    pieces.forEach((p) => p.setAttribute("hidden", ""));

    panel = document.createElement("div");
    panel.className = "ldt";
    panel.setAttribute("role", "status");

    const title = document.createElement("h3");
    title.textContent = opts.title;
    title.tabIndex = -1;
    const text = document.createElement("p");
    text.textContent = opts.text;
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "b b3 ldt-copy";
    btn.textContent = opts.reset ? cfg.again || "Send another message" : cfg.copyLabel || "Copy message";
    const bar = document.createElement("i");
    bar.setAttribute("aria-hidden", "true");

    panel.append(title, text, btn, bar);
    card.append(panel);
    title.focus({ preventScroll: true });

    if (opts.reset) {
      btn.addEventListener("click", () => {
        reset();
        name.focus();
      });
    } else if (opts.body) {
      btn.addEventListener("click", async () => {
        try {
          await navigator.clipboard.writeText(opts.body!);
          btn.textContent = cfg.copied || "Copied";
          window.setTimeout(() => (btn.textContent = cfg.copyLabel || "Copy message"), 1600);
        } catch {
          btn.textContent = "Could not copy - select the text and copy manually";
        }
      });
    }

    sentTimer = window.setTimeout(reset, 10000);
  };

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    clearError();

    const problems: [HTMLElement, string][] = [];
    if (!name.value.trim()) problems.push([name, cfg.errors.name || "Required"]);
    if (!emailOk(email.value)) problems.push([email, cfg.errors.email || "Check the email address"]);
    if (!need.value) problems.push([need, cfg.errors.need || "Pick one"]);
    if (message.value.trim().length < 10) problems.push([message, cfg.errors.message || "Required"]);
    all.forEach((el) => setError(el, ""));
    if (problems.length) {
      problems.forEach(([el, msg]) => setError(el, msg));
      problems[0]![0].focus();
      return;
    }

    const visitor = name.value.trim();
    const needLabel = need.selectedOptions[0]?.text.trim() ?? need.value;
    const body = [
      cfg.greeting,
      "",
      `${cfg.labels.name}: ${visitor}`,
      `${cfg.labels.email}: ${email.value.trim()}`,
      `${cfg.labels.need}: ${needLabel}`,
      "",
      message.value.trim(),
    ].join("\n");
    const mailto = `mailto:${to}?subject=${encodeURIComponent(`${cfg.subject} - ${visitor}`)}&body=${encodeURIComponent(body)}`;

    const fallback = () => {
      showPanel({ title: cfg.fallbackTitle, text: cfg.fallbackText, body });
      window.setTimeout(() => {
        window.location.href = mailto;
      }, 60);
    };

    setBusy(true);
    let res: Response | null = null;
    try {
      res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          name: visitor,
          email: email.value.trim(),
          need: needLabel,
          message: message.value.trim(),
          website: honeypot?.value ?? "",
        }),
      });
    } catch {
      res = null;
    }
    setBusy(false);
    if (!res) {
      fallback();
      return;
    }

    const type = res.headers.get("content-type") || "";
    const data = type.includes("application/json")
      ? ((await res.json().catch(() => null)) as ApiReply | null)
      : null;

    if (res.ok && data?.ok) {
      showPanel({ title: cfg.sentTitle, text: cfg.sentText, reset: true });
      return;
    }
    // No contact API on this host (static preview or a static-only deploy).
    if (!data || res.status === 404 || res.status === 405) {
      fallback();
      return;
    }
    showError(
      typeof data.error === "string" && data.error
        ? data.error
        : cfg.failed || "Something went wrong. Please try again.",
    );
  });
}
