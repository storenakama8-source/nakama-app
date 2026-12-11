import type { Metadata } from "next";
import { getProducts } from "@/lib/wordpress";
import { isKatana, toAccessoryCards, toKatanaCard } from "@/lib/katanas";
import AccessoriesRow from "@/components/sections/AccessoriesRow";
import SeriesGrid from "@/components/sections/SeriesGrid";
import TrustBar from "@/components/sections/TrustBar";
import CatalogueClient from "./CatalogueClient";

export const metadata: Metadata = {
  title: "Catalogue — Nakama Store Morocco",
  description:
    "Every katana in one place: One Piece, Demon Slayer, Naruto and Bleach. Delivery across Morocco, cash on delivery.",
};

export default async function CataloguePage() {
  // getProducts() returns [] on any error — the client shows an empty state.
  const products = await getProducts();
  const katanas = products.filter(isKatana).map(toKatanaCard);
  const accessories = toAccessoryCards(products);

  return (
    <>
      <div className="pt-12 md:pt-14">
        <SeriesGrid as="h1" />
      </div>
      <AccessoriesRow products={accessories} />
      <CatalogueClient katanas={katanas} />
      <TrustBar />
    </>
  );
}
