"use client";

import { useSyncExternalStore } from "react";
import Link from "next/link";
import Image from "next/image";
import { Heart, ShoppingCart } from "lucide-react";
import { toast } from "sonner";
import { useCart } from "@/components/providers/CartProvider";
import { cn } from "@/lib/utils";

export interface KatanaCardData {
  slug: string;
  name: string;
  /** "Kyojuro Rengoku" — shown in brackets */
  character?: string;
  /** "Demon Slayer" — shown as spaced caps (catalogue "Featured" rows) */
  seriesName?: string;
  /** Numeric price in DH */
  price: number | null;
  /** Regular price when on sale (shown struck through) */
  compareAt?: number | null;
  image: string | null;
  /** Out of stock in WooCommerce: shown with a "Sold out" badge, can't be added to the cart */
  soldOut?: boolean;
}

const WISHLIST_KEY = "nakama-wishlist";

const WISHLIST_EVENT = "nakama-wishlist-change";

function readWishlist(raw: string): string[] {
  try {
    const v = JSON.parse(raw);
    return Array.isArray(v) ? v : [];
  } catch {
    return [];
  }
}
function wishlistSnapshot(): string {
  try {
    return localStorage.getItem(WISHLIST_KEY) ?? "[]";
  } catch {
    return "[]";
  }
}
function subscribeWishlist(cb: () => void) {
  window.addEventListener("storage", cb);
  window.addEventListener(WISHLIST_EVENT, cb);
  return () => {
    window.removeEventListener("storage", cb);
    window.removeEventListener(WISHLIST_EVENT, cb);
  };
}

/** Product tile: staged katana photo, name, character, price, red cart button. */
export default function KatanaCard({
  product,
  showSeries = false,
  showWishlist = true,
}: {
  product: KatanaCardData;
  showSeries?: boolean;
  showWishlist?: boolean;
}) {
  const { addToCart } = useCart();
  const wishlistRaw = useSyncExternalStore(subscribeWishlist, wishlistSnapshot, () => "[]");
  const liked = readWishlist(wishlistRaw).includes(product.slug);

  function toggleLike() {
    const list = readWishlist(wishlistSnapshot());
    const next = liked ? list.filter((s) => s !== product.slug) : [...list, product.slug];
    try {
      localStorage.setItem(WISHLIST_KEY, JSON.stringify(next));
    } catch {}
    window.dispatchEvent(new Event(WISHLIST_EVENT));
  }

  const canBuy = product.price != null && !product.soldOut;

  function add() {
    if (!canBuy || product.price == null) return;
    addToCart({
      slug: product.slug,
      name: product.name,
      nameAr: "",
      nameJa: "",
      price: product.price,
      image: product.image,
    });
    toast.success(`${product.name} added to cart`);
  }

  const href = `/product/${product.slug}`;

  return (
    <article className="nk-card group flex flex-col">
      {/* Image */}
      <Link href={href} className="relative block aspect-[4/3] overflow-hidden" tabIndex={-1} aria-hidden>
        {product.image ? (
          <Image
            src={product.image}
            alt=""
            fill
            sizes="(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"
            className={cn(
              "object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]",
              product.soldOut && "opacity-60 grayscale-[60%]",
            )}
          />
        ) : (
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(215,20,31,0.25),transparent_65%)]" />
        )}
        {product.soldOut && (
          <span className="absolute left-2.5 top-2.5 z-10 rounded-full bg-black/75 px-2.5 py-1 text-[0.62rem] font-bold uppercase tracking-[0.18em] text-white ring-1 ring-white/25">
            Sold out
          </span>
        )}
        {/* fade the photo into the card body */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-[var(--ink)] to-transparent" />
      </Link>

      {showWishlist && (
        <button
          type="button"
          onClick={toggleLike}
          aria-pressed={liked}
          aria-label={liked ? `Remove ${product.name} from wishlist` : `Add ${product.name} to wishlist`}
          className="absolute right-2.5 top-2.5 grid size-8 place-items-center rounded-full bg-black/25 backdrop-blur-sm transition hover:bg-black/50"
        >
          <Heart
            className={cn("size-[18px] transition", liked ? "fill-[var(--blood)] text-[var(--blood)]" : "text-white")}
            strokeWidth={1.8}
          />
        </button>
      )}

      {/* Body */}
      <div className="flex flex-1 flex-col gap-1 px-3 pb-3 pt-1 md:px-4 md:pb-4">
        <h3 className="text-[0.95rem] font-semibold leading-snug text-[#F4F1EA] md:text-base">
          <Link href={href} className="hover:text-white focus-visible:underline">
            {product.name}
          </Link>
        </h3>
        {product.character && (
          <p className="text-[0.78rem] leading-tight text-[#F4F1EA]/65 md:text-[0.82rem]">({product.character})</p>
        )}
        {showSeries && product.seriesName && (
          <p className="mt-1 text-[0.6rem] uppercase tracking-[0.24em] text-[#F4F1EA]/45">{product.seriesName}</p>
        )}

        <div className="mt-auto flex items-end justify-between gap-2 pt-2">
          <p className="text-lg font-bold tracking-wide text-[#F4F1EA] md:text-xl">
            {product.price != null ? (
              <>
                {product.price}
                <span className="ml-1 text-[0.8em]">DH</span>
                {product.compareAt ? (
                  <s className="ml-2 align-middle text-xs font-normal text-white/40">{product.compareAt} DH</s>
                ) : null}
              </>
            ) : (
              <span className="text-sm font-normal text-[#F4F1EA]/50">Price on request</span>
            )}
          </p>
          <button
            type="button"
            onClick={add}
            disabled={!canBuy}
            className="btn-blood-icon disabled:cursor-not-allowed disabled:opacity-40"
            aria-label={product.soldOut ? `${product.name} is sold out` : `Add ${product.name} to cart`}
          >
            <ShoppingCart className="size-[18px]" strokeWidth={2} />
          </button>
        </div>
      </div>
    </article>
  );
}
