/* eslint-disable @next/next/no-img-element -- pre-sized WebP banner with <picture> art direction */
import type { Metadata } from "next";
import { getProducts } from "@/lib/wordpress";
import { isMysteryBox, toKatanaCard } from "@/lib/katanas";
import KatanaCard from "@/components/product/KatanaCard";
import TrustBar from "@/components/sections/TrustBar";

export const metadata: Metadata = {
  title: "Mystery Box — Nakama Store Morocco",
  description: "A surprise katana from One Piece, Naruto, Bleach or Demon Slayer. Delivery across Morocco, cash on delivery.",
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
              className="aspect-[1.55/1] w-full object-cover object-top md:aspect-[2.6/1] md:object-[center_25%] lg:aspect-[3.2/1]"
            />
          </picture>
          <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-[#070606] via-[#070606]/10 to-transparent" />
          <div aria-hidden className="absolute inset-y-0 left-0 w-[8%] bg-gradient-to-r from-[#070606] to-transparent" />
          <div aria-hidden className="absolute inset-y-0 right-0 w-[8%] bg-gradient-to-l from-[#070606] to-transparent" />
        </div>

        <div className="relative -mt-10 px-5 text-center md:-mt-20">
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

      <section className="mx-auto max-w-6xl px-3 pb-16 pt-10 md:px-8 md:pb-24 md:pt-14">
        {products.length > 0 ? (
          <ul className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-5 lg:grid-cols-4">
            {products.map((p) => (
              <li key={p.slug} className={products.length === 1 ? "col-span-2 mx-auto w-full max-w-sm md:col-span-3 lg:col-span-4" : undefined}>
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
