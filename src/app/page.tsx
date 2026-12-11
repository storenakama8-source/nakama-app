import BloodMoonHero from "@/components/sections/BloodMoonHero";
import TrustBar from "@/components/sections/TrustBar";
import SeriesGrid from "@/components/sections/SeriesGrid";
import FeaturedKatanas from "@/components/sections/FeaturedKatanas";
import NakamaCrew from "@/components/sections/NakamaCrew";
import ReviewsSection from "@/components/sections/ReviewsSection";
import { getProducts } from "@/lib/wordpress";
import { isKatana, toKatanaCard } from "@/lib/katanas";

export default async function Home() {
  // Featured = katanas that belong to a series first, then the rest. Max 4.
  const katanas = (await getProducts()).filter(isKatana).map(toKatanaCard);
  const featured = [...katanas.filter((k) => k.seriesSlug), ...katanas.filter((k) => !k.seriesSlug)].slice(0, 4);

  return (
    <>
      <BloodMoonHero />
      <TrustBar />
      <SeriesGrid />
      <FeaturedKatanas products={featured} />
      <ReviewsSection />
      <NakamaCrew />
    </>
  );
}
