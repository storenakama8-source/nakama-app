/* eslint-disable @next/next/no-img-element -- pre-sized WebPs + <picture> art direction */
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { SERIES } from "@/data/series";
import BloodTitle from "@/components/shared/BloodTitle";

/**
 * "CATALOGUE" block: sakura / torii / blood-moon header + one framed card per series.
 * The framed banners already carry each series logo, so we only add a hover state
 * and an "enter" affordance on top.
 */
export default function SeriesGrid({ id = "series", as = "h2" }: { id?: string; as?: "h1" | "h2" }) {
  return (
    <section id={id} className="relative scroll-mt-20 overflow-hidden pb-14 pt-16 md:pb-20 md:pt-24">
      {/* scenic backdrop: Fuji, torii and moon fading into the page */}
      <div aria-hidden className="absolute inset-x-0 top-0 -z-10 h-[420px] md:h-[520px]">
        <img src="/images/redesign/land-fuji.webp" alt="" loading="lazy" className="size-full object-cover object-center opacity-70" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#070606] via-transparent to-[#070606]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,#070606_85%)]" />
      </div>

      <div className="mx-auto max-w-6xl px-4 md:px-8">
        <BloodTitle
          as={as}
          title="Catalogue"
          subtitle="Explore our katana collections"
          kicker="Inspired by the greatest anime universes"
        />

        <ul className="mt-10 grid gap-4 sm:grid-cols-2 md:mt-14 md:gap-6">
          {SERIES.map((s, i) => (
            <li key={s.slug} className="nk-reveal" style={{ animationDelay: `${i * 90}ms` }}>
              <Link
                href={`/collections/${s.slug}`}
                aria-label={`${s.name} collection`}
                className="group relative block overflow-hidden rounded-[1.1rem] transition-transform duration-500 hover:-translate-y-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--blood)]"
              >
                {/* glow tuned to the series art */}
                <span
                  aria-hidden
                  className="absolute inset-4 -z-10 rounded-[1.1rem] opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100"
                  style={{ background: s.glow }}
                />
                <picture>
                  <source media="(min-width: 640px)" srcSet={s.card.src} />
                  <img
                    src={s.card.srcSm}
                    alt=""
                    loading="lazy"
                    width={1200}
                    height={600}
                    className="aspect-[2/1] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.035]"
                  />
                </picture>
                {/* sheen sweep */}
                <span
                  aria-hidden
                  className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/10 to-transparent transition-transform duration-1000 ease-out group-hover:translate-x-full"
                />
                <span className="absolute bottom-[9%] right-[5%] grid size-9 place-items-center rounded-full border border-white/25 bg-black/40 text-white backdrop-blur-sm transition-all duration-300 group-hover:border-[var(--blood)] group-hover:bg-[var(--blood)]">
                  <ChevronRight className="size-5" />
                </span>
              </Link>
            </li>
          ))}

          {/* Mystery Box: same frame as the series cards, centred on its own row */}
          <li className="nk-reveal sm:col-span-2" style={{ animationDelay: `${SERIES.length * 90}ms` }}>
            <Link
              href="/collections/mystery-box"
              aria-label="Mystery Box collection"
              className="group relative mx-auto block overflow-hidden rounded-[1.1rem] transition-transform duration-500 hover:-translate-y-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--blood)] sm:w-[calc(50%-0.5rem)] md:w-[calc(50%-0.75rem)]"
            >
              <span
                aria-hidden
                className="absolute inset-4 -z-10 rounded-[1.1rem] opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100"
                style={{ background: "rgba(230, 60, 20, 0.45)" }}
              />
              <picture>
                <source media="(min-width: 640px)" srcSet="/images/redesign/card-mystery-box.webp" />
                <img
                  src="/images/redesign/card-mystery-box-sm.webp"
                  alt=""
                  loading="lazy"
                  width={1200}
                  height={600}
                  className="aspect-[2/1] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.035]"
                />
              </picture>
              <span
                aria-hidden
                className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/10 to-transparent transition-transform duration-1000 ease-out group-hover:translate-x-full"
              />
              <span className="absolute bottom-[9%] left-[5%] rounded-full border border-white/25 bg-black/50 px-3 py-1 text-xs font-semibold tracking-wide text-white backdrop-blur-sm">
                399 DH
              </span>
              <span className="absolute bottom-[9%] right-[5%] grid size-9 place-items-center rounded-full border border-white/25 bg-black/40 text-white backdrop-blur-sm transition-all duration-300 group-hover:border-[var(--blood)] group-hover:bg-[var(--blood)]">
                <ChevronRight className="size-5" />
              </span>
            </Link>
          </li>
        </ul>
      </div>
    </section>
  );
}
