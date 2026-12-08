import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SERIES, getSeries } from "@/data/series";
import { getProducts } from "@/lib/wordpress";
import { categorySlugs, isKatana, toKatanaCard } from "@/lib/katanas";
import CollectionClient from "./CollectionClient";

export function generateStaticParams() {
  return SERIES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const series = getSeries((await params).slug);
  if (!series) return {};
  return {
    title: `${series.name} Katanas — Nakama Store Morocco`,
    description: `${series.tagline} Free shipping across Morocco, cash on delivery.`,
  };
}

export default async function CollectionPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const series = getSeries(slug);
  if (!series) notFound();

  const products = (await getProducts())
    .filter((p) => isKatana(p) && categorySlugs(p).includes(series.slug))
    .map(toKatanaCard);

  return <CollectionClient seriesSlug={series.slug} products={products} />;
}
