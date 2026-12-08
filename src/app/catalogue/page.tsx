import type { Metadata } from "next";
import { getProducts } from "@/lib/wordpress";
import { isKatana, toKatanaCard } from "@/lib/katanas";
import SeriesGrid from "@/components/sections/SeriesGrid";
import TrustBar from "@/components/sections/TrustBar";
import CatalogueClient from "./CatalogueClient";

export const metadata: Metadata = {
  title: "Catalogue — Nakama Store Morocco",
  description:
    "Every katana in one place: One Piece, Demon Slayer, Naruto and Bleach. Free shipping across Morocco, cash on delivery.",
};

export default async function CataloguePage() {
  // getProducts() returns [] on any error — the client shows an empty state.
  const katanas = (await getProducts()).filter(isKatana).map(toKatanaCard);

  return (
    <>
      <div className="pt-12 md:pt-14">
        <SeriesGrid as="h1" />
      </div>
      <CatalogueClient katanas={katanas} />
      <TrustBar />
    </>
  );
}
