import Link from "next/link";
import { ArrowRight } from "lucide-react";
import BloodTitle from "@/components/shared/BloodTitle";
import KatanaCard, { type KatanaCardData } from "@/components/product/KatanaCard";

/** "FEATURED KATANAS" row — horizontal swipe on mobile, grid on desktop. */
export default function FeaturedKatanas({ products }: { products: KatanaCardData[] }) {
  if (!products.length) return null;

  return (
    <section className="relative pb-16 pt-4 md:pb-24">
      <BloodTitle title="Featured Katanas" variant="wings" />

      <ul className="scrollbar-none mx-auto mt-8 flex max-w-6xl snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-2 md:mt-10 md:grid md:grid-cols-4 md:gap-5 md:overflow-visible md:px-8">
        {products.map((p) => (
          <li key={p.slug} className="w-[46%] shrink-0 snap-start sm:w-[31%] md:w-auto">
            <KatanaCard product={p} showSeries showWishlist={false} />
          </li>
        ))}
      </ul>

      <div className="mt-8 flex justify-center">
        <Link
          href="/catalogue"
          className="group inline-flex items-center gap-2 text-[0.72rem] uppercase tracking-[0.26em] text-[#F4F1EA]/70 transition hover:text-white"
        >
          View all katanas
          <ArrowRight className="size-4 text-[var(--blood)] transition-transform group-hover:translate-x-1" />
        </Link>
      </div>
    </section>
  );
}
