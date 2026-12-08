import { formatPrice, type WCProduct } from "@/lib/wordpress";
import { classifyProduct } from "@/data/series";
import type { KatanaCardData } from "@/components/product/KatanaCard";

const NON_KATANA = new Set(["accessories", "uncategorized"]);

export function categorySlugs(p: WCProduct): string[] {
  return p.productCategories?.nodes?.map((c) => c.slug) ?? [];
}

/** Everything except accessories (stands, wall mounts…). */
export function isKatana(p: WCProduct): boolean {
  const cats = categorySlugs(p);
  return !cats.some((c) => c === "accessories");
}

export function toKatanaCard(p: WCProduct): KatanaCardData & { seriesSlug?: string; characterSlug?: string } {
  const { series, character } = classifyProduct(categorySlugs(p).filter((c) => !NON_KATANA.has(c)));
  const raw = formatPrice(p.price);
  const n = raw ? parseInt(raw.replace(/[^0-9]/g, ""), 10) : NaN;
  return {
    slug: p.slug,
    name: p.name,
    character: character?.fullName,
    seriesName: series?.name,
    seriesSlug: series?.slug,
    characterSlug: character?.slug,
    price: Number.isFinite(n) ? n : null,
    image: p.image?.sourceUrl ?? null,
  };
}
