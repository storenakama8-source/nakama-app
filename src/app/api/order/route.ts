import { NextRequest, NextResponse } from "next/server";
import { checkoutSchema } from "@/lib/validations";
import { getProducts, getProductBySlug, type WCProduct } from "@/lib/wordpress";
import { BUNDLE_RULE, pricing } from "@/lib/katanas";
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
  total?:     string;
}

async function createWooOrder(body: {
  lineItems:  WcLineItem[];
  fullName:   string;
  phone:      string;
  city:       string;
  address:    string;
  orderNote:  string;
}): Promise<{ id: number } | null> {
  const wcUrl = process.env.WC_REST_URL ?? "https://admin.nakamastore.ma/wp-json/wc/v3";
  if (!process.env.WC_CONSUMER_KEY) return null;

  const [firstName, ...rest] = body.fullName.trim().split(" ");
  const lastName = rest.join(" ") || firstName;

  const payload = {
    status:               "on-hold",
    payment_method:       "cod",
    payment_method_title: "Cash on Delivery",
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

/** Slug → WooCommerce product. Uses the cached catalogue first, then a direct lookup. */
async function resolveProducts(slugs: string[]): Promise<Map<string, WCProduct>> {
  const all = await getProducts();
  const found = new Map(all.filter((p) => slugs.includes(p.slug)).map((p) => [p.slug, p]));
  const missing = slugs.filter((s) => !found.has(s));
  const lookups = await Promise.all(missing.map((s) => getProductBySlug(s)));
  lookups.forEach((p, i) => p && found.set(missing[i], p));
  return found;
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

    // Merge duplicate slugs defensively
    const qtyBySlug = new Map<string, number>();
    for (const { slug, quantity } of parsed.data.items) {
      qtyBySlug.set(slug, Math.min(20, (qtyBySlug.get(slug) ?? 0) + quantity));
    }

    // Free gift is decided HERE, never trusted from the client
    const qualifiesForGift = BUNDLE_RULE.requires.every((s) => (qtyBySlug.get(s) ?? 0) >= 1);
    const products = await resolveProducts([
      ...qtyBySlug.keys(),
      ...(qualifiesForGift ? [BUNDLE_RULE.giftSlug] : []),
    ]);

    const lineItems: WcLineItem[] = [];
    const notifItems: OrderNotificationItem[] = [];
    let total = 0;

    for (const [slug, quantity] of qtyBySlug) {
      const p = products.get(slug);
      const unit = p ? pricing(p).price : null;
      // Known product without a price (gift cards, hidden items) can't be ordered directly
      if (p && unit == null) continue;
      if (p?.databaseId) lineItems.push({ product_id: p.databaseId, quantity });
      // Keep unresolved items in the notification so the order is never silently lost
      notifItems.push({ name: p?.name ?? slug.replace(/-/g, " "), quantity, unitPrice: unit });
      if (unit != null) total += unit * quantity;
    }

    const gift = qualifiesForGift ? products.get(BUNDLE_RULE.giftSlug) : undefined;
    if (gift?.databaseId) lineItems.push({ product_id: gift.databaseId, quantity: 1, total: "0" });
    const giftName = qualifiesForGift ? gift?.name ?? BUNDLE_RULE.giftName : null;

    console.log("[NEW ORDER]", { fullName, city, items: notifItems.map((i) => `${i.name} x${i.quantity}`), gift: giftName });

    const orderNote =
      "Website order. Call customer to confirm.\nDelivery: 24H – 48H. Free delivery. Cash on delivery." +
      (giftName ? `\n\n⚠️ FREE GIFT: ${giftName} included (Black Dragon + White Dragon bundle).` : "");

    let orderId: number | string = `NK-${Date.now()}`;
    if (lineItems.length) {
      const wcOrder = await createWooOrder({ lineItems, fullName, phone, city, address, orderNote });
      if (wcOrder?.id) orderId = wcOrder.id;
    }

    const notifData = { orderId, fullName, phone, city, address, items: notifItems, gift: giftName, total: total || null };

    Promise.all([sendOrderEmail(notifData), sendWhatsAppNotification(notifData)]).catch((e) =>
      console.error("[Nakama] Notification error:", e),
    );

    return NextResponse.json({
      success: true,
      orderId,
      gift: giftName,
      total: total || null,
      message: "Order received.",
    });
  } catch (err) {
    console.error("[order route]", err);
    return NextResponse.json({ error: "Server error." }, { status: 500 });
  }
}
