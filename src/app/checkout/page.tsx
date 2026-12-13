import type { Metadata } from "next";
import { getAccessoriesProducts, getProducts } from "@/lib/wordpress";
import { isKatana, pricing } from "@/lib/katanas";
import CheckoutClient, { type PrefillItem } from "./CheckoutClient";

export const metadata: Metadata = {
  title: "Checkout — Nakama Store Morocco",
  robots: { index: false },
};

type Search = { product?: string; qty?: string };

const clamp = (v: string | undefined, min: number) => Math.max(min, Math.min(20, parseInt(v ?? "", 10) || 0));

export default async function CheckoutPage({ searchParams }: { searchParams: Promise<Search> }) {
  const sp = await searchParams;
  const [products, accessories] = await Promise.all([getProducts(), getAccessoriesProducts()]);

  // Current server prices, so the summary reflects price changes made in WooCommerce
  const prices: Record<string, number> = {};
  for (const p of products) {
    const { price } = pricing(p);
    if (price != null) prices[p.slug] = price;
  }

  // Deep links used in ads / shared links: /checkout?product=<slug>&qty=N
  // (the old ?black=N&white=N Dragon links are retired)
  const wanted: { slug: string; qty: number }[] = [];
  if (sp.product) wanted.push({ slug: sp.product, qty: Math.max(1, clamp(sp.qty, 1)) });

  const prefill: PrefillItem[] = wanted
    .filter((w) => w.qty > 0)
    .flatMap((w) => {
      const p = products.find((x) => x.slug === w.slug && isKatana(x));
      const price = p ? pricing(p).price : null;
      return p && price != null ? [{ slug: p.slug, name: p.name, price, image: p.image?.sourceUrl ?? null, qty: w.qty }] : [];
    });

  return <CheckoutClient prices={prices} accessories={accessories} prefill={prefill} />;
}
