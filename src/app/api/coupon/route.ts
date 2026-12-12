import { NextRequest, NextResponse } from "next/server";
import { couponCheckSchema } from "@/lib/validations";
import { resolveProducts } from "@/lib/wordpress";
import { pricing } from "@/lib/katanas";
import { evaluateCoupon, type CouponLine } from "@/lib/coupons";

/** POST { code, items: [{ slug, quantity }] } → discount for this cart (prices come from WooCommerce, not the client). */
export async function POST(req: NextRequest) {
  const parsed = couponCheckSchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ ok: false, error: "Please enter a promo code." }, { status: 400 });

  const { code, items } = parsed.data;
  const products = await resolveProducts([...new Set(items.map((i) => i.slug))]);
  const lines: CouponLine[] = [];
  for (const { slug, quantity } of items) {
    const p = products.get(slug);
    const unit = p ? pricing(p).price : null;
    if (p && unit != null) lines.push({ productId: p.databaseId, unit, quantity });
  }

  const result = await evaluateCoupon(code, lines);
  return NextResponse.json(result, { status: result.ok ? 200 : 400 });
}
