import { NextRequest, NextResponse } from "next/server";
import { checkoutSchema } from "@/lib/validations";
import { resolveProducts } from "@/lib/wordpress";
import { evaluateCoupon, type CouponLine } from "@/lib/coupons";
import { BUNDLE_RULE, isSoldOut, pricing } from "@/lib/katanas";
import { SHIPPING_FEE } from "@/lib/shipping";
import { PRICE_OVERRIDE, isRetired } from "@/lib/price-override";
import { isValidPackChoice, packChoiceLabel, sortPackChoice } from "@/lib/packs";
import { sendOrderEmail, sendWhatsAppNotification, type OrderNotificationItem } from "@/lib/notifications";

/* ── WooCommerce REST helpers ────────────────────────────── */

function wcAuthHeader(): string {
  const key    = process.env.WC_CONSUMER_KEY    ?? "";
  const secret = process.env.WC_CONSUMER_SECRET ?? "";
  return "Basic " + Buffer.from(`${key}:${secret}`).toString("base64");
}

interface WcLineItem {
  product_id: number;
  quantity:   number;
  subtotal?:  string;
  total?:     string;
  meta_data?: { key: string; value: string }[];
}

async function createWooOrder(body: {
  lineItems:  WcLineItem[];
  fullName:   string;
  phone:      string;
  city:       string;
  address:    string;
  orderNote:  string;
  coupon?:    string;
  shipping:   number;
}): Promise<{ id: number } | null> {
  const wcUrl = process.env.WC_REST_URL ?? "https://admin.nakamastore.ma/wp-json/wc/v3";
  if (!process.env.WC_CONSUMER_KEY) return null;

  const [firstName, ...rest] = body.fullName.trim().split(" ");
  const lastName = rest.join(" ") || firstName;

  const payload = {
    status:               "on-hold",
    payment_method:       "cod",
    payment_method_title: "Confirmed on WhatsApp",
    customer_note:        body.orderNote,
    billing: {
      first_name: firstName,
      last_name:  lastName,
      address_1:  body.address,
      city:       body.city,
      country:    "MA",
      phone:      body.phone,
    },
    line_items: body.lineItems,
    ...(body.coupon ? { coupon_lines: [{ code: body.coupon }] } : {}),
    shipping_lines: [
      { method_id: "flat_rate", method_title: "Delivery", total: body.shipping.toFixed(2) },
    ],
  };

  try {
    const res = await fetch(`${wcUrl}/orders`, {
      method:  "POST",
      headers: { "Content-Type": "application/json", "Authorization": wcAuthHeader() },
      body:    JSON.stringify(payload),
    });
    if (!res.ok) {
      console.error("[WC order error]", res.status, await res.text());
      return null;
    }
    return (await res.json()) as { id: number };
  } catch (e) {
    console.error("[WC order fetch error]", e);
    return null;
  }
}

/* ── Route handler ───────────────────────────────────────── */

export async function POST(req: NextRequest) {
  try {
    const body   = await req.json();
    const parsed = checkoutSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid order data.", details: parsed.error.flatten() },
        { status: 400 },
      );
    }

    const { fullName, phone, city, address } = parsed.data;

    // Merge duplicate lines (same slug + same pack choice) defensively
    type Line = { slug: string; options?: string[]; quantity: number };
    const lines = new Map<string, Line>();
    for (const { slug, quantity, options } of parsed.data.items) {
      if (isRetired(slug)) continue; // first-website Dragons, no longer sold
      if (!isValidPackChoice(slug, options)) {
        return NextResponse.json({ error: "Please choose your katanas for the pack." }, { status: 400 });
      }
      const opts = options?.length ? sortPackChoice(slug, options) : undefined;
      const key = opts ? `${slug}:${opts.join(",")}` : slug;
      const prev = lines.get(key);
      lines.set(key, { slug, options: opts, quantity: Math.min(20, (prev?.quantity ?? 0) + quantity) });
    }
    const qtyBySlug = new Map<string, number>();
    for (const l of lines.values()) qtyBySlug.set(l.slug, (qtyBySlug.get(l.slug) ?? 0) + l.quantity);

    // Free gift is decided HERE, never trusted from the client
    const qualifiesForGift = BUNDLE_RULE.requires.every((s) => (qtyBySlug.get(s) ?? 0) >= 1);
    const products = await resolveProducts([
      ...qtyBySlug.keys(),
      ...(qualifiesForGift ? [BUNDLE_RULE.giftSlug] : []),
    ]);

    const lineItems: WcLineItem[] = [];
    const notifItems: OrderNotificationItem[] = [];
    const couponLines: CouponLine[] = [];
    let total = 0;
    let priced = false;

    for (const { slug, quantity, options } of lines.values()) {
      const p = products.get(slug);
      const unit = p ? pricing(p).price : null;
      // Known product without a price (gift cards, hidden items) can't be ordered directly
      if (p && unit == null) continue;
      if (p && isSoldOut(p)) {
        return NextResponse.json({ error: `${p.name} is sold out. Please remove it from your cart.` }, { status: 409 });
      }
      const choice = packChoiceLabel(slug, options);
      if (p?.databaseId) {
        lineItems.push({
          product_id: p.databaseId,
          quantity,
          // Price override: WooCommerce would otherwise bill its own (real) price
          ...(PRICE_OVERRIDE != null && unit != null
            ? { subtotal: (unit * quantity).toFixed(2), total: (unit * quantity).toFixed(2) }
            : {}),
          ...(choice ? { meta_data: [{ key: "Katanas", value: choice }] } : {}),
        });
      }
      // Keep unresolved items in the notification so the order is never silently lost
      const name = p?.name ?? slug.replace(/-/g, " ");
      notifItems.push({ name: choice ? `${name} (${choice})` : name, quantity, unitPrice: unit });
      if (unit != null) {
        total += unit * quantity;
        priced = true;
        couponLines.push({ productId: p?.databaseId ?? null, unit, quantity });
      }
    }

    // Promo code: re-checked here, never trusted from the client
    let coupon: { code: string; discount: number; freeShipping: boolean } | null = null;
    if (parsed.data.coupon) {
      const r = await evaluateCoupon(parsed.data.coupon, couponLines);
      if (!r.ok) return NextResponse.json({ error: r.error, couponError: true }, { status: 400 });
      coupon = r;
      if (r.discount > 0) notifItems.push({ name: `Promo code ${r.code.toUpperCase()}`, quantity: 1, unitPrice: -r.discount });
    }
    const shipping = coupon?.freeShipping ? 0 : SHIPPING_FEE;

    const gift = qualifiesForGift ? products.get(BUNDLE_RULE.giftSlug) : undefined;
    if (gift?.databaseId) lineItems.push({ product_id: gift.databaseId, quantity: 1, total: "0" });
    const giftName = qualifiesForGift ? gift?.name ?? BUNDLE_RULE.giftName : null;

    console.log("[NEW ORDER]", { fullName, city, items: notifItems.map((i) => `${i.name} x${i.quantity}`), gift: giftName });

    const orderNote =
      `Website order. Call customer to confirm.\nDelivery: 24H – 48H. Shipping ${shipping} DH. Customer is sent to WhatsApp to confirm.` +
      (coupon ? `\nPromo code: ${coupon.code.toUpperCase()} (−${coupon.discount} DH${coupon.freeShipping ? ", free delivery" : ""})` : "") +
      (giftName ? `\n\n⚠️ FREE GIFT: ${giftName} included (Black Dragon + White Dragon bundle).` : "");

    let orderId: number | string = `NK-${Date.now()}`;
    if (lineItems.length) {
      const wcOrder = await createWooOrder({ lineItems, fullName, phone, city, address, orderNote, coupon: coupon?.code, shipping });
      if (wcOrder?.id) orderId = wcOrder.id;
    }

    const grandTotal = priced ? Math.max(0, total - (coupon?.discount ?? 0)) + shipping : null;
    const notifData = { orderId, fullName, phone, city, address, items: notifItems, gift: giftName, shipping, total: grandTotal };

    Promise.all([sendOrderEmail(notifData), sendWhatsAppNotification(notifData)]).catch((e) =>
      console.error("[Nakama] Notification error:", e),
    );

    return NextResponse.json({
      success: true,
      orderId,
      gift: giftName,
      shipping,
      discount: coupon?.discount ?? 0,
      total: grandTotal,
      message: "Order received.",
    });
  } catch (err) {
    console.error("[order route]", err);
    return NextResponse.json({ error: "Server error." }, { status: 500 });
  }
}
