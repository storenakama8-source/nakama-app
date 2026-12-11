/* eslint-disable @next/next/no-img-element -- pre-sized WebP screenshots */
import { REVIEWS } from "@/data/reviews";
import BloodTitle from "@/components/shared/BloodTitle";

/** "Avis Clients": a swipeable row of real customer message screenshots. Hidden until screenshots are added. */
export default function ReviewsSection() {
  if (!REVIEWS.length) return null;

  return (
    <section id="reviews" aria-label="Customer reviews" className="relative scroll-mt-20 py-14 md:py-20">
      <BloodTitle title="Avis Clients" subtitle="What our Nakama say" />

      <ul className="scrollbar-none mx-auto mt-10 flex max-w-6xl snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2 md:px-8">
        {REVIEWS.map((r, i) => (
          <li key={r.src} className="w-[62%] max-w-[260px] shrink-0 snap-center sm:w-[38%] md:w-[23%]">
            <a
              href={r.src}
              target="_blank"
              rel="noopener"
              aria-label={`Open customer review ${i + 1}`}
              className="block overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] transition-colors hover:border-[var(--blood)]"
            >
              <img src={r.src} alt={`Customer review ${i + 1}`} width={r.width} height={r.height} loading="lazy" className="h-auto w-full" />
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
