import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getProductBySlug, getProducts } from "@/lib/wordpress";
import { isAccessory, isKatana, toAccessoryCards, toKatanaCard, toKatanaDetail } from "@/lib/katanas";
import { getPack } from "@/lib/packs";
import ProductPageClient, { type PackPicker } from "./ProductPageClient";

type Params = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const p = await getProductBySlug((await params).slug);
  if (!p) return {};
  const d = toKatanaDetail(p);
  return {
    title: `${d.name}${d.character ? ` (${d.character})` : ""} — Nakama Store Morocco`,
    description: d.summary || `${d.name}${d.seriesName ? ` — ${d.seriesName} katana` : ""}. Delivery across Morocco, cash on delivery.`,
    openGraph: d.image ? { images: [d.image] } : undefined,
  };
}

export default async function ProductPage({ params }: Params) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) notFound();
  const accessory = isAccessory(product);

  const detail = toKatanaDetail(product);
  // Accessories without a price (e.g. the gift card) are not sold on their own
  if (accessory && detail.price == null) notFound();

  const all = await getProducts();

  // "Build your own" pack: show each option with its own product photo
  const rule = getPack(slug);
  const pack: PackPicker | undefined = rule && {
    pick: rule.pick,
    options: rule.options.map((o) => ({ ...o, image: all.find((p) => p.slug === o.slug)?.image?.sourceUrl ?? null })),
  };

  if (accessory) {
    const related = toAccessoryCards(all).filter((a) => a.slug !== slug).slice(0, 4);
    return <ProductPageClient product={detail} related={related} accessory />;
  }

  // Related: same series first, then other katanas
  const others = all.filter((p) => isKatana(p) && p.slug !== slug).map(toKatanaCard);
  const related = [
    ...others.filter((o) => detail.seriesSlug && o.seriesSlug === detail.seriesSlug),
    ...others.filter((o) => !detail.seriesSlug || o.seriesSlug !== detail.seriesSlug),
  ].slice(0, 4);

  return <ProductPageClient product={detail} related={related} pack={pack} />;
}
