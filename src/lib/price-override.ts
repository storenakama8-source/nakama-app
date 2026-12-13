/**
 * Owner request (2026-12-13): every product is shown and sold at 0 DH.
 * WooCommerce keeps the real prices — set this back to `null` to use them again.
 * Pure data, safe on client and server. Delivery fee is not affected.
 */
export const PRICE_OVERRIDE: number | null = 0;

/** A real (non-zero) price → the price customers pay right now. */
export const displayPrice = (price: number): number => PRICE_OVERRIDE ?? price;

/**
 * Products from the first website (the Dragon launch). They are gone from WooCommerce,
 * but old visitors can still have them saved in their browser cart.
 */
export const RETIRED_SLUGS: readonly string[] = ["black-dragon", "white-dragon"];
export const isRetired = (slug: string) => RETIRED_SLUGS.includes(slug);
