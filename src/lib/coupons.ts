/**
 * Promo codes = WooCommerce coupons (Marketing → Coupons in WP admin).
 * Server-only: reads the coupon with the REST keys and works out the discount.
 * The order route re-checks the code and passes it to WooCommerce, which applies it to the order.
 */

export interface CouponLine {
  productId: number | null;
  unit: number;
  quantity: number;
}

export type CouponResult =
  | { ok: true; code: string; discount: number; freeShipping: boolean; label: string }
  | { ok: false; error: string };

interface WcCoupon {
  code: string;
  amount: string;
  status: string;
  discount_type: "percent" | "fixed_cart" | "fixed_product" | string;
  date_expires_gmt: string | null;
  usage_count: number;
  usage_limit: number | null;
  free_shipping: boolean;
  product_ids: number[];
  excluded_product_ids: number[];
  minimum_amount: string;
  maximum_amount: string;
}

function auth(): string {
  return "Basic " + Buffer.from(`${process.env.WC_CONSUMER_KEY ?? ""}:${process.env.WC_CONSUMER_SECRET ?? ""}`).toString("base64");
}

export function normalizeCode(raw: string): string {
  return raw.trim().toLowerCase();
}

async function fetchCoupon(code: string): Promise<WcCoupon | null> {
  const base = process.env.WC_REST_URL ?? "https://admin.nakamastore.ma/wp-json/wc/v3";
  if (!process.env.WC_CONSUMER_KEY) return null;
  const res = await fetch(`${base}/coupons?code=${encodeURIComponent(code)}`, {
    headers: { Authorization: auth() },
    cache: "no-store",
  });
  if (!res.ok) {
    console.error("[coupon] WooCommerce error", res.status);
    throw new Error("coupon lookup failed");
  }
  const list = (await res.json()) as WcCoupon[];
  return list.find((c) => normalizeCode(c.code) === code) ?? null;
}

const money = (s: string) => {
  const n = parseFloat(s);
  return Number.isFinite(n) ? n : 0;
};

/** Checks the code against WooCommerce and computes the discount on the items (shipping excluded). */
export async function evaluateCoupon(rawCode: string, lines: CouponLine[]): Promise<CouponResult> {
  const code = normalizeCode(rawCode);
  if (!code || code.length > 50) return { ok: false, error: "Please enter a promo code." };

  let c: WcCoupon | null;
  try {
    c = await fetchCoupon(code);
  } catch {
    return { ok: false, error: "We couldn't check this code right now. Please try again." };
  }
  if (!c || c.status !== "publish") return { ok: false, error: "This promo code doesn't exist." };
  if (c.date_expires_gmt && new Date(`${c.date_expires_gmt}Z`).getTime() < Date.now()) {
    return { ok: false, error: "This promo code has expired." };
  }
  if (c.usage_limit != null && c.usage_count >= c.usage_limit) {
    return { ok: false, error: "This promo code has already been used up." };
  }

  const subtotal = lines.reduce((s, l) => s + l.unit * l.quantity, 0);
  const min = money(c.minimum_amount);
  const max = money(c.maximum_amount);
  if (min > 0 && subtotal < min) return { ok: false, error: `This code needs an order of at least ${min} DH.` };
  if (max > 0 && subtotal > max) return { ok: false, error: `This code is valid for orders up to ${max} DH.` };

  // Lines the coupon applies to (product restrictions)
  const eligible = lines.filter(
    (l) =>
      (!c.product_ids.length || (l.productId != null && c.product_ids.includes(l.productId))) &&
      !(l.productId != null && c.excluded_product_ids.includes(l.productId)),
  );
  const eligibleTotal = eligible.reduce((s, l) => s + l.unit * l.quantity, 0);
  if (!eligibleTotal && !c.free_shipping) return { ok: false, error: "This code doesn't apply to the items in your cart." };

  const amount = money(c.amount);
  let discount = 0;
  if (c.discount_type === "percent") discount = (eligibleTotal * amount) / 100;
  else if (c.discount_type === "fixed_product") discount = eligible.reduce((s, l) => s + Math.min(amount, l.unit) * l.quantity, 0);
  else discount = amount; // fixed_cart
  discount = Math.round(Math.min(discount, eligibleTotal));

  const label =
    c.discount_type === "percent" ? `−${amount}%` : discount > 0 ? `−${discount} DH` : c.free_shipping ? "Free delivery" : "";
  return { ok: true, code, discount, freeShipping: !!c.free_shipping, label };
}
