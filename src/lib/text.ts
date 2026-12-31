/** Splits "some text <hl>highlighted</hl> more" into parts with word counts. */
export function parseHl(text: string): {
  before: string;
  hl: string;
  after: string;
  beforeCount: number;
  hlCount: number;
} {
  const m = text.match(/^(.*?)<hl>(.*?)<\/hl>(.*)$/s);
  const count = (s: string) => (s.trim() ? s.trim().split(/\s+/).length : 0);
  if (!m) return { before: text, hl: "", after: "", beforeCount: count(text), hlCount: 0 };
  const before = (m[1] ?? "").trim();
  const hl = (m[2] ?? "").trim();
  const after = (m[3] ?? "").trim();
  return { before, hl, after, beforeCount: count(before), hlCount: count(hl) };
}

/** Splits "plain **emphasised** plain" into segments for the scroll-linked statement. */
export function statementSegments(text: string): { bold: boolean; words: string[] }[] {
  return text
    .split(/\*\*(.+?)\*\*/g)
    .filter((part) => part.trim().length > 0)
    .map((part, i) => ({ bold: i % 2 === 1, words: part.trim().split(/\s+/) }));
}

export function formatDate(iso: string): string {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
}
