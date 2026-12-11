import BloodTitle from "@/components/shared/BloodTitle";
import KatanaCard, { type KatanaCardData } from "@/components/product/KatanaCard";

/** Catalogue "ACCESSORIES" row (stands, wall mounts) — horizontal swipe on mobile, grid on desktop. */
export default function AccessoriesRow({ products }: { products: KatanaCardData[] }) {
  if (!products.length) return null;

  return (
    <section id="accessories" className="relative scroll-mt-20 pb-14 pt-2 md:pb-20">
      <BloodTitle title="Accessories" variant="wings" />

      <ul className="scrollbar-none mx-auto mt-8 flex max-w-6xl snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-2 md:mt-10 md:grid md:grid-cols-4 md:gap-5 md:overflow-visible md:px-8">
        {products.map((p) => (
          <li key={p.slug} className="w-[31%] min-w-[140px] shrink-0 snap-start md:w-auto">
            <KatanaCard product={p} showWishlist={false} />
          </li>
        ))}
      </ul>
    </section>
  );
}
