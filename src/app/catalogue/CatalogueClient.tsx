"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowDownUp, MessageCircle } from "lucide-react";
import BloodTitle from "@/components/shared/BloodTitle";
import KatanaCard from "@/components/product/KatanaCard";
import type { KatanaCardItem } from "@/lib/katanas";
import { SERIES } from "@/data/series";
import { site } from "@/data/site";

type Sort = "featured" | "price-asc" | "price-desc";

const SORTS: { value: Sort; label: string }[] = [
  { value: "featured", label: "Featured" },
  { value: "price-asc", label: "Price: low to high" },
  { value: "price-desc", label: "Price: high to low" },
];

/** "All katanas" grid under the series cards: filter by series, sort by price. */
export default function CatalogueClient({ katanas }: { katanas: KatanaCardItem[] }) {
  const [series, setSeries] = useState<string>("all");
  const [sort, setSort] = useState<Sort>("featured");

  // Only offer series that actually have products, plus "Other" for unclassified ones
  const chips = useMemo(() => {
    const present = SERIES.filter((s) => katanas.some((k) => k.seriesSlug === s.slug)).map((s) => ({ slug: s.slug, label: s.name }));
    const hasOther = katanas.some((k) => !k.seriesSlug);
    return [{ slug: "all", label: "All" }, ...present, ...(hasOther ? [{ slug: "other", label: "Other" }] : [])];
  }, [katanas]);

  const visible = useMemo(() => {
    const list = katanas.filter((k) =>
      series === "all" ? true : series === "other" ? !k.seriesSlug : k.seriesSlug === series,
    );
    if (sort === "featured") return list;
    const dir = sort === "price-asc" ? 1 : -1;
    return [...list].sort((a, b) => ((a.price ?? Infinity) - (b.price ?? Infinity)) * dir);
  }, [katanas, series, sort]);

  return (
    <section id="all" className="mx-auto max-w-6xl scroll-mt-20 px-3 pb-16 md:px-8 md:pb-24">
      <BloodTitle title="All Katanas" variant="wings" />

      <div className="mt-8 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div role="group" aria-label="Filter by series" className="scrollbar-none -mx-3 flex gap-2.5 overflow-x-auto px-3 md:mx-0 md:px-0">
          {chips.map((c) => (
            <button key={c.slug} type="button" className="nk-chip" data-active={series === c.slug} aria-pressed={series === c.slug} onClick={() => setSeries(c.slug)}>
              {c.label}
            </button>
          ))}
        </div>

        <label className="flex items-center gap-2 self-end text-sm text-white/60 md:self-auto">
          <ArrowDownUp className="size-4" aria-hidden />
          <span className="sr-only">Sort</span>
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value as Sort)}
            className="rounded-lg border border-white/15 bg-[#0A0909] px-3 py-2 text-[#F4F1EA] focus:border-[var(--blood)] focus:outline-none"
          >
            {SORTS.map((s) => (
              <option key={s.value} value={s.value}>
                {s.label}
              </option>
            ))}
          </select>
        </label>
      </div>

      <p className="mt-4 text-xs uppercase tracking-[0.22em] text-white/40" aria-live="polite">
        {visible.length} katana{visible.length === 1 ? "" : "s"}
      </p>

      {visible.length > 0 ? (
        <motion.ul layout className="mt-4 grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-5 lg:grid-cols-4">
          <AnimatePresence mode="popLayout">
            {visible.map((k) => (
              <motion.li key={k.slug} layout initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.96 }} transition={{ duration: 0.3 }}>
                <KatanaCard product={k} showSeries />
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>
      ) : (
        <div className="nk-card mx-auto mt-6 max-w-xl px-6 py-12 text-center">
          <p lang="ja" aria-hidden className="font-[family-name:var(--font-brush-jp)] text-4xl text-[var(--blood)]">
            刀
          </p>
          <h2 className="nk-display mt-3 text-xl md:text-2xl">New blades are being forged</h2>
          <p className="mx-auto mt-3 max-w-[40ch] text-[#F4F1EA]/70">
            The collection is being restocked. Message us on WhatsApp to reserve yours.
          </p>
          <a href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noopener noreferrer" className="btn-blood mt-6 !px-5 !py-3">
            <MessageCircle className="size-4" />
            Ask on WhatsApp
          </a>
        </div>
      )}
    </section>
  );
}
