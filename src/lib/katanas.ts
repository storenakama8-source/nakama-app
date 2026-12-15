import { formatPrice, stripHtml, type WCProduct } from "@/lib/wordpress";
import { classifyProduct } from "@/data/series";
import { accessoryRank } from "@/lib/accessories";
import { PRICE_OVERRIDE } from "@/lib/price-override";
import type { KatanaCardData } from "@/components/product/KatanaCard";

const NON_KATANA = new Set(["accessories", "uncategorized", "mystery-box"]);

export { BUNDLE_RULE } from "@/lib/bundle";

export function categorySlugs(p: WCProduct): string[] {
  return p.productCategories?.nodes?.map((c) => c.slug) ?? [];
}

export function isAccessory(p: WCProduct): boolean {
  return categorySlugs(p).includes("accessories");
}

/** The Mystery Box has its own catalogue card, so it stays out of the katana grids. */
export function isMysteryBox(p: WCProduct): boolean {
  return categorySlugs(p).includes("mystery-box");
}

/** Everything except accessories (stands, wall mounts…) and the Mystery Box. */
export function isKatana(p: WCProduct): boolean {
  return !isAccessory(p) && !isMysteryBox(p);
}

/** "1 399,00 د.م." / "<span>599</span>" → 599. null when unknown. */
export function toAmount(raw: string | null | undefined): number | null {
  const s = formatPrice(raw);
  if (!s) return null;
  const n = parseInt(s.replace(/[^0-9]/g, ""), 10);
  return Number.isFinite(n) && n > 0 ? n : null;
}

/** Marked "Out of stock" in WooCommerce. */
export function isSoldOut(p: WCProduct): boolean {
  return p.stockStatus === "OUT_OF_STOCK";
}

/** A katana that belongs to one of the anime series (not an accessory, box or gift card). */
function isSeriesKatana(p: WCProduct): boolean {
  return isKatana(p) && classifyProduct(categorySlugs(p)).series != null;
}

/** Active price (sale price wins), and the struck-through price when on sale. */
export function pricing(p: WCProduct): { price: number | null; compareAt: number | null } {
  const sale = toAmount(p.salePrice);
  const regular = toAmount(p.regularPrice);
  const active = sale ?? toAmount(p.price) ?? regular;
  // Store-wide price override (see price-override.ts). Series katanas priced 0 in WooCommerce
  // (Law, Aizen, Byakuya…) sell at the override too (owner request 2026-12-15); other unpriced
  // items (gift cards, hidden products) stay unpurchasable.
  if (PRICE_OVERRIDE != null && (active != null || isSeriesKatana(p))) return { price: PRICE_OVERRIDE, compareAt: null };
  return { price: active, compareAt: sale && regular && regular > sale ? regular : null };
}


/** Purchasable accessories (priced ones only — e.g. the gift card is excluded), in display order. */
export function toAccessoryCards(products: WCProduct[]): KatanaCardItem[] {
  return products
    .filter(isAccessory)
    .map(toKatanaCard)
    .filter((a) => a.price != null)
    .sort((a, b) => accessoryRank(a.slug) - accessoryRank(b.slug));
}

export type KatanaCardItem = KatanaCardData & { seriesSlug?: string; characterSlug?: string };

export function toKatanaCard(p: WCProduct): KatanaCardItem {
  const { series, character } = classifyProduct(categorySlugs(p).filter((c) => !NON_KATANA.has(c)));
  return {
    slug: p.slug,
    name: p.name,
    character: character?.fullName,
    seriesName: series?.name,
    seriesSlug: series?.slug,
    characterSlug: character?.slug,
    // Sold-out items priced 0 in WooCommerce are shown as "0 DH" (owner request); they still can't be bought.
    price: pricing(p).price ?? (isSoldOut(p) ? 0 : null),
    compareAt: pricing(p).compareAt,
    image: p.image?.sourceUrl ?? null,
    soldOut: isSoldOut(p),
  };
}

export interface KatanaDetail extends KatanaCardItem {
  databaseId: number;
  gallery: string[];
  /** Plain-text paragraphs from the WooCommerce long description */
  description: string[];
  summary: string;
}

/** WooCommerce HTML description → plain paragraphs (no HTML is ever injected). */
function paragraphs(html: string | null | undefined): string[] {
  if (!html) return [];
  return html
    .split(/<\/p>|<br\s*\/?>|\n{2,}/i)
    .map((chunk) => stripHtml(chunk))
    .filter((t) => t.length > 0);
}

export function toKatanaDetail(p: WCProduct): KatanaDetail {
  const card = toKatanaCard(p);
  const gallery = [p.image?.sourceUrl, ...(p.galleryImages?.nodes?.map((n) => n.sourceUrl) ?? [])].filter(
    (u, i, a): u is string => !!u && a.indexOf(u) === i,
  );
  return {
    ...card,
    databaseId: p.databaseId,
    gallery,
    description: paragraphs(p.description),
    summary: stripHtml(p.shortDescription),
  };
}
