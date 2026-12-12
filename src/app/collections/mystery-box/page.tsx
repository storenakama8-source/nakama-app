import type { Metadata } from "next";
import { getProducts } from "@/lib/wordpress";
import { isMysteryBox, toKatanaCard } from "@/lib/katanas";
import KatanaCard from "@/components/product/KatanaCard";
import TrustBar from "@/components/sections/TrustBar";

export const metadata: Metadata = {
  title: "Mystery Box — Nakama Store Morocco",
  description: "A surprise katana from One Piece, Naruto, Bleach or Demon Slayer. Delivery across Morocco in 24–48h.",
};

/** Mystery Box "catalogue": same layout as a series collection, listing the products of the mystery-box category. */
export default async function MysteryBoxPage() {
  const products = (await getProducts()).filter(isMysteryBox).map(toKatanaCard).filter((p) => p.price != null);

  return (
    <>
      <header className="relative isolate overflow-hidden pt-16 md:pt-20">
        <div className="relative mx-auto max-w-[1600px]">
          <picture>
            <source media="(min-width: 768px)" srcSet="/images/redesign/banner-mystery-box.webp" />
            <img
              src="/images/redesign/banner-mystery-box-sm.webp"
              alt="Mystery Box collection"
              fetchPriority="high"
              className="block h-auto w-full"
            />
          </picture>
          <div aria-hidden className="absolute inset-x-0 bottom-0 h-[18%] bg-gradient-to-t from-[#070606] to-transparent" />
          <div aria-hidden className="absolute inset-y-0 left-0 hidden w-[4%] bg-gradient-to-r from-[#070606] to-transparent 2xl:block" />
          <div aria-hidden className="absolute inset-y-0 right-0 hidden w-[4%] bg-gradient-to-l from-[#070606] to-transparent 2xl:block" />
        </div>

        <div className="relative mt-5 px-5 text-center md:mt-8">
          <h1 className="nk-display nk-reveal text-[1.75rem] sm:text-4xl md:text-6xl">Mystery Box</h1>
          <div aria-hidden className="nk-rule mt-3" />
          <p className="mx-auto mt-4 max-w-[44ch] text-[0.98rem] leading-relaxed text-[#F4F1EA]/80 md:text-lg">
            Feeling lucky? A surprise katana from one of our anime universes.
          </p>
          <div aria-hidden className="mx-auto mt-5 flex max-w-xs items-center gap-3">
            <span className="h-px flex-1 bg-gradient-to-r from-transparent to-[var(--gold)]" />
            <span className="size-2 rotate-45 border border-[var(--gold)]" />
            <span className="h-px flex-1 bg-gradient-to-l from-transparent to-[var(--gold)]" />
          </div>
        </div>
      </header>

      <section className="mx-auto max-w-6xl px-3 pb-16 pt-6 md:px-8 md:pb-24 md:pt-10">
        {products.length > 0 ? (
          <ul className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-5 lg:grid-cols-4">
            {products.map((p) => (
              <li key={p.slug}>
                <KatanaCard product={p} />
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-center text-[#F4F1EA]/70">The Mystery Box is being prepared. Come back soon.</p>
        )}
      </section>

      <TrustBar />
    </>
  );
}
