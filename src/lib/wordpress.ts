import { fetchGraphQL } from "./graphql";
import { GET_PRODUCTS, GET_PRODUCT_BY_SLUG } from "./queries/products";
import { displayPrice } from "./price-override";

/* ── Types ────────────────────────────────────────────────── */

export interface WCProduct {
  id: string;
  databaseId: number;
  name: string;
  slug: string;
  description: string;
  shortDescription: string;
  image: { sourceUrl: string } | null;
  galleryImages: { nodes: { sourceUrl: string }[] };
  productCategories: { nodes: { name: string; slug: string }[] };
  price?: string | null;
  regularPrice?: string | null;
  salePrice?: string | null;
  /** IN_STOCK / OUT_OF_STOCK / ON_BACKORDER (simple products) */
  stockStatus?: string | null;
}

interface ProductsData {
  products: { nodes: WCProduct[] };
}

interface ProductData {
  product: WCProduct | null;
}

/* ── Helpers ──────────────────────────────────────────────── */

import { formatPrice, stripHtml } from "./format";

export { formatPrice, stripHtml };

/* ── Display order ───────────────────────────────────────── */

/** Order requested by the client inside each series; products not listed keep WooCommerce's order, after these. */
const DISPLAY_ORDER = [
  // One Piece
  "wado-ichimonji",
  "shusui",
  "sandai-kitetsu",
  "enma",
  "pack-3-zoro",
  // Demon Slayer
  "tanjiro-nichirin-katana",
  "rengoku-katana",
  "zenitsu-katana",
  "shinobu-katana",
];

/** Always shown at the end of their lists, in this order (owner request 2026-12-13). */
const DISPLAY_LAST = [
  "law-kikoku-katana",
  "shanks-gryphon-katana",
  "byakuya-senbonzakura-katana",
  "aizen-katana",
  "boruto-katana",
];

function sortForDisplay(products: WCProduct[]): WCProduct[] {
  const rank = (slug: string) => {
    const last = DISPLAY_LAST.indexOf(slug);
    if (last !== -1) return DISPLAY_ORDER.length + 1 + last;
    const i = DISPLAY_ORDER.indexOf(slug);
    return i === -1 ? DISPLAY_ORDER.length : i;
  };
  return [...products].sort((a, b) => rank(a.slug) - rank(b.slug));
}

/* ── Disk cache (server-side only) ───────────────────────── */

const CACHE_TTL = 30 * 60 * 1000; // 30 minutes

function getCachePath(): string {
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  const path = require("path") as typeof import("path");
  return path.join(process.cwd(), ".nakama-cache", "products.json");
}

function readCache(): WCProduct[] | null {
  if (typeof window !== "undefined") return null;
  try {
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    const fs = require("fs") as typeof import("fs");
    const file = getCachePath();
    if (!fs.existsSync(file)) return null;
    const raw = JSON.parse(fs.readFileSync(file, "utf-8")) as { products: WCProduct[]; savedAt: number };
    if (Date.now() - raw.savedAt > CACHE_TTL) return null;
    return raw.products;
  } catch {
    return null;
  }
}

function writeCache(products: WCProduct[]): void {
  if (typeof window !== "undefined") return;
  try {
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    const fs   = require("fs")   as typeof import("fs");
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    const path = require("path") as typeof import("path");
    const dir  = path.join(process.cwd(), ".nakama-cache");
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(
      path.join(dir, "products.json"),
      JSON.stringify({ products, savedAt: Date.now() }),
      "utf-8"
    );
  } catch (e) {
    console.error("[Nakama] Failed to write product cache:", e);
  }
}

/* ── Accessory product type ───────────────────────────────── */

export interface AccessoryProduct {
  databaseId: number;
  slug:  string;
  name:  string;
  price: number;
  image: string | null;
}

const ACCESSORY_FALLBACK: AccessoryProduct[] = [
  { databaseId: 35,  slug: "display-stand",        name: "Katana Stand",        price: 99,  image: null },
  { databaseId: 37,  slug: "double-display-stand", name: "Double Katana Stand", price: 199, image: null },
  { databaseId: 462, slug: "triple-katana-stand",  name: "Triple Katana Stand", price: 199, image: null },
  { databaseId: 38,  slug: "wall-mount",           name: "Wall Stand",          price: 99,  image: null },
];

/* ── Product fetchers ─────────────────────────────────────── */

export async function getProducts(): Promise<WCProduct[]> {
  try {
    const data = await fetchGraphQL<ProductsData>(GET_PRODUCTS, undefined, 1800);
    const products = sortForDisplay(data.products?.nodes ?? []);
    if (products.length > 0) writeCache(products);
    return products;
  } catch (err) {
    console.error("[Nakama] getProducts() failed.", err);
    const cached = readCache();
    if (cached) {
      console.log("[Nakama] Using disk-cached product data.");
      return cached;
    }
    return [];
  }
}

/** Drops unpriced accessories (gift cards are not sold on their own), then applies the price override. */
function withDisplayPrices(list: AccessoryProduct[]): AccessoryProduct[] {
  return list.filter((a) => a.price > 0).map((a) => ({ ...a, price: displayPrice(a.price) }));
}

export async function getAccessoriesProducts(): Promise<AccessoryProduct[]> {
  try {
    const all = await getProducts();
    const hits = all.filter((p) =>
      p.productCategories?.nodes?.some(
        (c) => c.slug === "accessories" || c.name.toLowerCase() === "accessories"
      )
    );
    if (!hits.length) return withDisplayPrices(ACCESSORY_FALLBACK);
    return withDisplayPrices(
      hits.map((p) => ({
        databaseId: p.databaseId,
        slug:       p.slug,
        name:       p.name,
        price:      parseInt((formatPrice(p.price) ?? "0").replace(/[^0-9]/g, ""), 10) || 0,
        image:      p.image?.sourceUrl ?? null,
      })),
    );
  } catch {
    return withDisplayPrices(ACCESSORY_FALLBACK);
  }
}

export async function getProductBySlug(slug: string): Promise<WCProduct | null> {
  try {
    const data = await fetchGraphQL<ProductData>(GET_PRODUCT_BY_SLUG, { slug }, 1800);
    return data.product ?? null;
  } catch (err) {
    const msg = String(err).toLowerCase();
    if (msg.includes("no product id") || msg.includes("not found")) return null;
    console.error(`[Nakama] getProductBySlug("${slug}") failed.`, err);
    const cached = readCache();
    if (cached) return cached.find((p) => p.slug === slug) ?? null;
    return null;
  }
}

/** Slug → WooCommerce product. Uses the cached catalogue first, then a direct lookup. */
export async function resolveProducts(slugs: string[]): Promise<Map<string, WCProduct>> {
  const all = await getProducts();
  const found = new Map(all.filter((p) => slugs.includes(p.slug)).map((p) => [p.slug, p]));
  const missing = slugs.filter((s) => !found.has(s));
  const lookups = await Promise.all(missing.map((s) => getProductBySlug(s)));
  lookups.forEach((p, i) => p && found.set(missing[i], p));
  return found;
}
