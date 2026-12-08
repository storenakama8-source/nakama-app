"use client";

import { useMemo, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { getSeries } from "@/data/series";
import { site } from "@/data/site";
import KatanaCard, { type KatanaCardData } from "@/components/product/KatanaCard";
import TrustBar from "@/components/sections/TrustBar";

type Item = KatanaCardData & { characterSlug?: string };

// ?c=<character> deep link (from search), read from the URL on the client so the page stays static.
const noopSubscribe = () => () => {};
const readCharParam = () => new URLSearchParams(window.location.search).get("c");

export default function CollectionClient({ seriesSlug, products }: { seriesSlug: string; products: Item[] }) {
  const series = getSeries(seriesSlug)!;
  const urlChar = useSyncExternalStore(noopSubscribe, readCharParam, () => null);
  const [picked, setPicked] = useState<string | null>(null);
  const active = picked ?? (urlChar && series.characters.some((c) => c.slug === urlChar) ? urlChar : "all");

  function pick(slug: string) {
    setPicked(slug);
    const url = new URL(window.location.href);
    if (slug === "all") url.searchParams.delete("c");
    else url.searchParams.set("c", slug);
    window.history.replaceState(null, "", url);
  }

  const visible = useMemo(
    () => (active === "all" ? products : products.filter((p) => p.characterSlug === active)),
    [active, products],
  );

  const activeChar = series.characters.find((c) => c.slug === active);

  return (
    <>
      {/* ── Banner ───────────────────────────────────────── */}
      <header className="relative isolate overflow-hidden pt-16 md:pt-20">
        <div className="relative mx-auto max-w-[1600px]">
          <picture>
            <source
              media="(min-width: 768px)"
              sizes="100vw"
              srcSet={series.banner.src4k ? `${series.banner.src} 1920w, ${series.banner.src4k} 3840w` : series.banner.src}
            />
            <img
              src={series.banner.srcSm}
              alt={`${series.name} collection`}
              fetchPriority="high"
              className="aspect-[1.55/1] w-full object-cover object-[70%_center] md:aspect-[2.6/1] md:object-center lg:aspect-[3.2/1] lg:object-[center_30%]"
            />
          </picture>
          <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-[#070606] via-[#070606]/10 to-transparent" />
          <div aria-hidden className="absolute inset-y-0 left-0 w-[8%] bg-gradient-to-r from-[#070606] to-transparent" />
          <div aria-hidden className="absolute inset-y-0 right-0 w-[8%] bg-gradient-to-l from-[#070606] to-transparent" />
        </div>

        <div className="relative -mt-10 px-5 text-center md:-mt-20">
          <motion.h1
            className="nk-display text-[1.75rem] sm:text-4xl md:text-6xl"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            {series.name} Collection
          </motion.h1>
          <div aria-hidden className="nk-rule mt-3" />
          <p className="mx-auto mt-4 max-w-[44ch] text-[0.98rem] leading-relaxed text-[#F4F1EA]/80 md:text-lg">{series.tagline}</p>
          <div aria-hidden className="mx-auto mt-5 flex max-w-xs items-center gap-3">
            <span className="h-px flex-1 bg-gradient-to-r from-transparent to-[var(--gold)]" />
            <span className="size-2 rotate-45 border border-[var(--gold)]" />
            <span className="h-px flex-1 bg-gradient-to-l from-transparent to-[var(--gold)]" />
          </div>
        </div>
      </header>

      {/* ── Character filter ─────────────────────────────── */}
      <nav
        aria-label={`Filter ${series.name} katanas by character`}
        className="sticky top-16 z-30 mt-7 border-y border-white/[0.05] bg-[#070606]/85 backdrop-blur-md md:top-20"
      >
        <div className="scrollbar-none mx-auto flex max-w-6xl gap-2.5 overflow-x-auto px-4 py-3 md:justify-center md:px-8">
          {[{ slug: "all", label: "All" }, ...series.characters].map((c) => (
            <button key={c.slug} type="button" className="nk-chip" data-active={active === c.slug} aria-pressed={active === c.slug} onClick={() => pick(c.slug)}>
              {c.label}
            </button>
          ))}
        </div>
      </nav>

      {/* ── Grid ─────────────────────────────────────────── */}
      <section className="mx-auto max-w-6xl px-3 pb-16 pt-6 md:px-8 md:pb-24 md:pt-10">
        {visible.length > 0 ? (
          <motion.ul layout className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-5 lg:grid-cols-4">
            <AnimatePresence mode="popLayout">
              {visible.map((p) => (
                <motion.li
                  key={p.slug}
                  layout
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.3 }}
                >
                  <KatanaCard product={p} />
                </motion.li>
              ))}
            </AnimatePresence>
          </motion.ul>
        ) : (
          <EmptyState seriesName={series.name} characterName={activeChar?.fullName} onReset={active !== "all" ? () => pick("all") : undefined} />
        )}
      </section>

      <TrustBar />
    </>
  );
}

function EmptyState({ seriesName, characterName, onReset }: { seriesName: string; characterName?: string; onReset?: () => void }) {
  const subject = characterName ?? seriesName;
  return (
    <div className="nk-card mx-auto max-w-xl px-6 py-12 text-center">
      <p lang="ja" aria-hidden className="font-[family-name:var(--font-brush-jp)] text-4xl text-[var(--blood)]">
        刀
      </p>
      <h2 className="nk-display mt-3 text-xl md:text-2xl">Being forged</h2>
      <p className="mx-auto mt-3 max-w-[40ch] text-[#F4F1EA]/70">
        {`New ${subject} katanas are on their way. Message us on WhatsApp and we'll tell you the moment they land.`}
      </p>
      <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
        <a href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noopener noreferrer" className="btn-blood !px-5 !py-3">
          <MessageCircle className="size-4" />
          Notify me
        </a>
        {onReset ? (
          <button type="button" onClick={onReset} className="nk-chip">
            Show all
          </button>
        ) : (
          <Link href="/#series" className="nk-chip">
            Other series
          </Link>
        )}
      </div>
    </div>
  );
}
