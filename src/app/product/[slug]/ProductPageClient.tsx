"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { toast } from "sonner";
import {
  ChevronLeft,
  ChevronRight,
  ChevronRight as Crumb,
  MessageCircle,
  ShieldCheck,
  ShoppingCart,
  Truck,
  Package,
  Clock,
  Zap,
  Check,
} from "lucide-react";
import { useCart } from "@/components/providers/CartProvider";
import QtyStepper from "@/components/shared/QtyStepper";
import BloodTitle from "@/components/shared/BloodTitle";
import KatanaCard from "@/components/product/KatanaCard";
import TrustBar from "@/components/sections/TrustBar";
import type { KatanaCardItem, KatanaDetail } from "@/lib/katanas";
import { site } from "@/data/site";
import { packChoiceLabel, sortPackChoice } from "@/lib/packs";

export interface PackPicker {
  pick: number;
  options: { slug: string; name: string; image: string | null }[];
}

const PERKS = [
  { Icon: Truck, title: "Delivery 30 DH", sub: "Anywhere in Morocco" },
  { Icon: Clock, title: "24–48h delivery", sub: "Confirmed by phone" },
  { Icon: Package, title: "Secure packaging", sub: "Arrives display-ready" },
  { Icon: ShieldCheck, title: "Display piece", sub: "Decoration only" },
];

export default function ProductPageClient({
  product,
  related,
  pack,
  accessory = false,
}: {
  product: KatanaDetail;
  related: KatanaCardItem[];
  pack?: PackPicker;
  /** Stands / wall mounts: different section titles and breadcrumb */
  accessory?: boolean;
}) {
  const router = useRouter();
  const { addToCart } = useCart();
  const [qty, setQty] = useState(1);
  const [active, setActive] = useState(0);
  const [zoom, setZoom] = useState<{ x: number; y: number } | null>(null);
  const gallery = product.gallery.length ? product.gallery : [];
  const [picked, setPicked] = useState<string[]>([]);
  const [pickError, setPickError] = useState(false);
  const canBuy = product.price != null;
  const packReady = !pack || picked.length === pack.pick;
  const choice = pack ? sortPackChoice(product.slug, picked) : undefined;

  function togglePick(slug: string) {
    if (!pack) return;
    setPickError(false);
    setPicked((cur) =>
      cur.includes(slug) ? cur.filter((s) => s !== slug) : cur.length < pack.pick ? [...cur, slug] : [...cur.slice(1), slug],
    );
  }

  function add(goToCheckout = false) {
    if (!canBuy) return;
    if (!packReady) {
      setPickError(true);
      document.getElementById("pack-picker")?.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }
    addToCart({
      ...(choice ? { options: choice } : {}),
      slug: product.slug,
      name: product.name,
      nameAr: "",
      nameJa: "",
      price: product.price!,
      image: product.image,
      qty,
    });
    if (goToCheckout) router.push("/checkout");
    else toast.success(`${product.name}${choice ? ` (${packChoiceLabel(product.slug, choice)})` : ""} × ${qty} added to cart`, { action: { label: "View cart", onClick: () => router.push("/cart") } });
  }

  const waText = encodeURIComponent(
    `Hello Nakama Store! I'd like to order: ${product.name}${
      choice?.length ? ` (${packChoiceLabel(product.slug, choice)})` : product.character ? ` (${product.character})` : ""
    } × ${qty}`,
  );

  return (
    <>
      <div className="mx-auto max-w-6xl px-4 pb-28 pt-20 md:px-8 md:pb-20 md:pt-28">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-1.5 text-[0.7rem] uppercase tracking-[0.18em] text-white/45">
          <Link href="/catalogue" className="hover:text-white">
            Catalogue
          </Link>
          {accessory && (
            <>
              <Crumb className="size-3" aria-hidden />
              <Link href="/catalogue#accessories" className="hover:text-white">
                Accessories
              </Link>
            </>
          )}
          {product.seriesSlug && (
            <>
              <Crumb className="size-3" aria-hidden />
              <Link href={`/collections/${product.seriesSlug}`} className="hover:text-white">
                {product.seriesName}
              </Link>
            </>
          )}
          <Crumb className="size-3" aria-hidden />
          <span aria-current="page" className="text-white/80">
            {product.name}
          </span>
        </nav>

        <div className="grid gap-8 lg:grid-cols-[1.15fr_1fr] lg:gap-12">
          {/* ── Gallery ───────────────────────────── */}
          <div className="min-w-0">
            <div
              className="nk-card relative aspect-[4/3] cursor-zoom-in"
              onMouseMove={(e) => {
                const r = e.currentTarget.getBoundingClientRect();
                setZoom({ x: ((e.clientX - r.left) / r.width) * 100, y: ((e.clientY - r.top) / r.height) * 100 });
              }}
              onMouseLeave={() => setZoom(null)}
            >
              <div aria-hidden className="absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,rgba(215,20,31,0.28),transparent_60%)]" />
              <AnimatePresence initial={false} mode="popLayout">
                {gallery[active] ? (
                  <motion.div key={gallery[active]} className="absolute inset-0" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.35 }}>
                    <Image
                      src={gallery[active]}
                      alt={`${product.name}${active ? ` — view ${active + 1}` : ""}`}
                      fill
                      sizes="(min-width: 1024px) 55vw, 100vw"
                      loading="eager"
                      className="object-contain p-3 transition-transform duration-300 ease-out"
                      style={zoom ? { transform: "scale(1.8)", transformOrigin: `${zoom.x}% ${zoom.y}%` } : undefined}
                    />
                  </motion.div>
                ) : (
                  <div className="absolute inset-0 grid place-items-center text-white/40">No photo yet</div>
                )}
              </AnimatePresence>

              {gallery.length > 1 && (
                <>
                  <button
                    type="button"
                    aria-label="Previous photo"
                    onClick={() => setActive((i) => (i - 1 + gallery.length) % gallery.length)}
                    className="absolute left-3 top-1/2 grid size-10 -translate-y-1/2 place-items-center rounded-full bg-black/50 text-white backdrop-blur transition hover:bg-[var(--blood)]"
                  >
                    <ChevronLeft className="size-5" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next photo"
                    onClick={() => setActive((i) => (i + 1) % gallery.length)}
                    className="absolute right-3 top-1/2 grid size-10 -translate-y-1/2 place-items-center rounded-full bg-black/50 text-white backdrop-blur transition hover:bg-[var(--blood)]"
                  >
                    <ChevronRight className="size-5" />
                  </button>
                </>
              )}
            </div>

            {gallery.length > 1 && (
              <ul className="scrollbar-none mt-3 flex gap-2.5 overflow-x-auto pb-1" aria-label="Photos">
                {gallery.map((src, i) => (
                  <li key={src} className="shrink-0">
                    <button
                      type="button"
                      onClick={() => setActive(i)}
                      aria-label={`Show photo ${i + 1}`}
                      aria-current={i === active}
                      className={`relative block h-16 w-20 overflow-hidden rounded-lg border bg-[radial-gradient(circle,rgba(215,20,31,0.22),transparent_75%)] transition md:h-20 md:w-24 ${
                        i === active ? "border-[var(--blood)] shadow-[0_0_14px_var(--blood-glow)]" : "border-white/15 opacity-75 hover:opacity-100"
                      }`}
                    >
                      <Image src={src} alt="" fill sizes="96px" className="object-contain p-1" />
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* ── Buy box ───────────────────────────── */}
          <div className="flex min-w-0 flex-col">
            {product.seriesName && (
              <Link href={`/collections/${product.seriesSlug}`} className="nk-kicker !text-[var(--blood)] hover:!text-[#ff3b44]">
                {product.seriesName} collection
              </Link>
            )}
            <h1 className="nk-display mt-2 text-3xl md:text-5xl">{product.name}</h1>
            {product.character && <p className="nk-serif mt-2 text-xl text-[#F4F1EA]/80 md:text-2xl">{product.character}</p>}
            <div aria-hidden className="mt-4 h-[2px] w-24 bg-gradient-to-r from-[var(--blood)] to-transparent" />

            <p className="mt-5 flex items-baseline gap-3">
              {canBuy ? (
                <>
                  <span className="text-4xl font-bold tracking-wide text-[#F4F1EA]">
                    {product.price}
                    <span className="ml-1.5 text-xl">DH</span>
                  </span>
                  {product.compareAt && <s className="text-lg text-white/40">{product.compareAt} DH</s>}
                  {product.compareAt && product.price && (
                    <span className="rounded-full bg-[var(--blood)] px-2.5 py-0.5 text-xs font-bold text-white">
                      −{Math.round((1 - product.price / product.compareAt) * 100)}%
                    </span>
                  )}
                </>
              ) : (
                <span className="text-lg text-white/60">Price on request</span>
              )}
            </p>

            {product.summary && <p className="mt-5 leading-relaxed text-[#F4F1EA]/75">{product.summary}</p>}

            {pack && (
              <fieldset id="pack-picker" className="mt-7">
                <legend className="flex w-full items-baseline justify-between gap-3 text-sm">
                  <span className="font-semibold uppercase tracking-[0.14em] text-[#F4F1EA]">Choose your {pack.pick} katanas</span>
                  <span className={picked.length === pack.pick ? "text-[#4ade80]" : "text-white/55"}>
                    {picked.length}/{pack.pick} selected
                  </span>
                </legend>
                <ul className="mt-3 grid grid-cols-2 gap-2.5">
                  {pack.options.map((o) => {
                    const on = picked.includes(o.slug);
                    return (
                      <li key={o.slug}>
                        <button
                          type="button"
                          role="checkbox"
                          aria-checked={on}
                          onClick={() => togglePick(o.slug)}
                          className={`group relative flex w-full flex-col overflow-hidden rounded-lg border text-left transition ${
                            on
                              ? "border-[var(--blood)] bg-[var(--blood)]/[0.08] shadow-[0_0_14px_var(--blood-glow)]"
                              : "border-white/15 bg-white/[0.02] hover:border-white/35"
                          }`}
                        >
                          <span className="relative block aspect-[16/9] w-full bg-black">
                            {o.image && <Image src={o.image} alt="" fill sizes="(min-width: 1024px) 220px, 45vw" className="object-cover" />}
                          </span>
                          <span className="flex items-center justify-between gap-2 px-2.5 py-2 text-sm font-medium text-[#F4F1EA]">
                            {o.name}
                            <span
                              aria-hidden
                              className={`grid size-5 shrink-0 place-items-center rounded-full border transition ${
                                on ? "border-[var(--blood)] bg-[var(--blood)] text-white" : "border-white/30 text-transparent"
                              }`}
                            >
                              <Check className="size-3.5" strokeWidth={3} />
                            </span>
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
                {pickError && !packReady && (
                  <p role="alert" className="mt-2 text-sm text-[#ff5a63]">
                    Please choose {pack.pick - picked.length} more katana{pack.pick - picked.length === 1 ? "" : "s"}.
                  </p>
                )}
              </fieldset>
            )}

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <QtyStepper value={qty} onChange={setQty} />
              <button type="button" onClick={() => add(false)} disabled={!canBuy} className="nk-chip flex h-11 items-center gap-2 !rounded-lg !px-5 disabled:opacity-40">
                <ShoppingCart className="size-4" />
                Add to cart
              </button>
            </div>
            <button type="button" onClick={() => add(true)} disabled={!canBuy} className="btn-blood mt-3 w-full disabled:opacity-40">
              <Zap className="size-4" />
              Buy now — pay on delivery
            </button>
            <a
              href={`https://wa.me/${site.whatsapp}?text=${waText}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex items-center justify-center gap-2 text-sm text-white/60 transition hover:text-white"
            >
              <MessageCircle className="size-4 text-[#25D366]" />
              Or order on WhatsApp
            </a>

            <ul className="mt-8 grid grid-cols-2 gap-3">
              {PERKS.map(({ Icon, title, sub }) => (
                <li key={title} className="flex items-start gap-3 rounded-lg border border-white/[0.07] bg-white/[0.02] p-3">
                  <Icon className="mt-0.5 size-5 shrink-0 text-[var(--blood)]" strokeWidth={1.6} />
                  <p className="text-sm leading-tight">
                    <span className="block font-medium text-[#F4F1EA]">{title}</span>
                    <span className="text-xs text-white/50">{sub}</span>
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* ── Story / description ──────────────────── */}
        {product.description.length > 0 && (
          <section className="mx-auto mt-16 max-w-3xl md:mt-24">
            <BloodTitle title={accessory ? "Details" : "The Blade"} variant="wings" />
            <div className="mt-6 space-y-4 text-center leading-relaxed text-[#F4F1EA]/75 md:text-lg">
              {product.description.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </section>
        )}

        {/* ── Related ─────────────────────────────── */}
        {related.length > 0 && (
          <section className="mt-16 md:mt-24">
            <BloodTitle
              title={accessory ? "More accessories" : product.seriesName ? `More from ${product.seriesName}` : "You may also like"}
              variant="wings"
            />
            <ul className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-5">
              {related.map((r) => (
                <li key={r.slug}>
                  <KatanaCard product={r} showSeries />
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>

      <TrustBar />

      {/* ── Mobile sticky buy bar ───────────────────── */}
      {canBuy && <StickyBar name={product.name} price={product.price!} onAdd={() => add(true)} />}
    </>
  );
}

function StickyBar({ name, price, onAdd }: { name: string; price: number; onAdd: () => void }) {
  return (
    <div
      className="fixed inset-x-0 bottom-0 z-40 flex items-center gap-3 border-t border-[var(--blood)]/25 bg-[#070606]/92 px-4 py-3 backdrop-blur-md lg:hidden"
      style={{ paddingBottom: "max(0.75rem, env(safe-area-inset-bottom))" }}
    >
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm text-white/70">{name}</p>
        <p className="font-bold text-[#F4F1EA]">{price} DH</p>
      </div>
      <button type="button" onClick={onAdd} className="btn-blood !px-5 !py-3">
        Buy now
      </button>
    </div>
  );
}
