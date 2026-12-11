/** Pure text/price helpers, safe to import from client components (no Node APIs). */

export function stripHtml(html: string | null | undefined): string {
  if (!html) return "";
  return html
    .replace(/<[^>]*>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    // Numeric entities — WordPress "smart quotes" (&#8217; &#8220; &#8211;…)
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
    .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)))
    .replace(/&amp;/g, "&")
    .replace(/\s+/g, " ")
    .trim();
}

export function formatPrice(raw: string | null | undefined): string | null {
  if (!raw) return null;
  const text = stripHtml(raw);
  const match = text.match(/([\d\s,]+(?:\.\d{1,2})?)/);
  if (!match) return text;
  return match[1]
    .replace(/\s/g, "")
    .replace(/\.00$/, "")
    .replace(/,00$/, "")
    .trim();
}
