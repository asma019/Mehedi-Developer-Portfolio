// Browser side of the email obfuscation (XOR key 91 - mirrors src/lib/email.ts).
const KEY = 91;

export const deobf = (hex: string): string => {
  const pairs = hex.trim().match(/../g);
  return pairs ? pairs.map((h) => String.fromCharCode(parseInt(h, 16) ^ KEY)).join("") : "";
};

/** Fills `[data-mail]` text and wires `[data-mail-link]` mailto hrefs. */
export function wireEmails(root: ParentNode = document): void {
  root.querySelectorAll<HTMLElement>("[data-mail]").forEach((el) => {
    const hex = (el.dataset.mail || el.textContent || "").trim();
    if (hex) el.textContent = deobf(hex);
  });
  root.querySelectorAll<HTMLAnchorElement>("[data-mail-link]").forEach((a) => {
    const hex = a.dataset.mailLink || "";
    if (hex) a.href = "mailto:" + deobf(hex);
  });
}
