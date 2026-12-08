import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getProductBySlug, getProducts } from "@/lib/wordpress";
import { isAccessory, isKatana, toKatanaCard, toKatanaDetail } from "@/lib/katanas";
import ProductPageClient from "./ProductPageClient";

type Params = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const p = await getProductBySlug((await params).slug);
  if (!p || isAccessory(p)) return {};
  const d = toKatanaDetail(p);
  return {
    title: `${d.name}${d.character ? ` (${d.character})` : ""} — Nakama Store Morocco`,
    description: d.summary || `${d.name}${d.seriesName ? ` — ${d.seriesName} katana` : ""}. Free shipping across Morocco, cash on delivery.`,
    openGraph: d.image ? { images: [d.image] } : undefined,
  };
}

export default async function ProductPage({ params }: Params) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product || isAccessory(product)) notFound();

  const detail = toKatanaDetail(product);

  // Related: same series first, then other katanas
  const others = (await getProducts()).filter((p) => isKatana(p) && p.slug !== slug).map(toKatanaCard);
  const related = [
    ...others.filter((o) => detail.seriesSlug && o.seriesSlug === detail.seriesSlug),
    ...others.filter((o) => !detail.seriesSlug || o.seriesSlug !== detail.seriesSlug),
  ].slice(0, 4);

  return <ProductPageClient product={detail} related={related} />;
}
