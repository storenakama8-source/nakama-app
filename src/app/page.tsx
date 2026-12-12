import BloodMoonHero from "@/components/sections/BloodMoonHero";
import TrustBar from "@/components/sections/TrustBar";
import SeriesGrid from "@/components/sections/SeriesGrid";
import FeaturedKatanas from "@/components/sections/FeaturedKatanas";
import NakamaCrew from "@/components/sections/NakamaCrew";
import ReviewsSection from "@/components/sections/ReviewsSection";
import AccessoriesRow from "@/components/sections/AccessoriesRow";
import { getProducts } from "@/lib/wordpress";
import { isKatana, toAccessoryCards, toKatanaCard } from "@/lib/katanas";

export default async function Home() {
  const products = await getProducts();
  const katanas = products.filter(isKatana).map(toKatanaCard);
  const accessories = toAccessoryCards(products);
  // Featured = the first in-stock katana of each series, then the rest. Max 4.
  const inStock = katanas.filter((k) => !k.soldOut);
  const firstOfSeries = inStock.filter((k, i) => k.seriesSlug && inStock.findIndex((o) => o.seriesSlug === k.seriesSlug) === i);
  const featured = [...firstOfSeries, ...inStock.filter((k) => !firstOfSeries.includes(k))].slice(0, 4);

  return (
    <>
      <BloodMoonHero />
      <TrustBar />
      <SeriesGrid />
      <FeaturedKatanas products={featured} />
      <AccessoriesRow products={accessories} />
      <ReviewsSection />
      <NakamaCrew />
    </>
  );
}
