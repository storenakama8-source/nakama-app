"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { User, Phone, MapPin, Building2, Loader2, Gift, ShieldCheck, Truck, Lock, ArrowRight, ShoppingCart, Tag, X } from "lucide-react";
import { lineKey, useCart } from "@/components/providers/CartProvider";
import { packChoiceLabel } from "@/lib/packs";
import PageHero from "@/components/shared/PageHero";
import Field from "@/components/shared/Field";
import QtyStepper from "@/components/shared/QtyStepper";
import { BUNDLE_RULE } from "@/lib/bundle";
import { SHIPPING_FEE } from "@/lib/shipping";
import { formatPrice } from "@/lib/format";
import { accessoryRank } from "@/lib/accessories";
import { displayPrice } from "@/lib/price-override";
import type { AccessoryProduct } from "@/lib/wordpress";

export interface PrefillItem {
  slug: string;
  name: string;
  price: number;
  image: string | null;
  qty: number;
}

interface Props {
  /** slug → current price in DH (server, from WooCommerce) */
  prices: Record<string, number>;
  accessories: AccessoryProduct[];
  /** Items from ?product= deep links */
  prefill: PrefillItem[];
}

interface Coupon {
  code: string;
  discount: number;
  freeShipping: boolean;
  label: string;
}

type Errors = Partial<Record<"fullName" | "phone" | "city" | "address" | "cart", string>>;

const ADMIN_GRAPHQL = "https://admin.nakamastore.ma/graphql";

export default function CheckoutClient({ prices, accessories: initialAccs, prefill }: Props) {
  const router = useRouter();
  const { items, hydrated, addToCart, updateQty, clearCart } = useCart();

  /* ── Legacy deep-link prefill (once the saved cart is loaded) ── */
  const prefilled = useRef(false);
  useEffect(() => {
    if (!hydrated || prefilled.current) return;
    prefilled.current = true;
    for (const p of prefill) {
      if (!items.some((i) => i.slug === p.slug)) addToCart({ ...p, nameAr: "", nameJa: "" });
    }
  }, [hydrated, prefill, items, addToCart]);

  /* ── Accessories: server list, refreshed in the browser (Hostinger blocks some server→admin requests) ── */
  const [allAccs, setAccs] = useState<AccessoryProduct[]>(initialAccs);
  // Unpriced items (e.g. gift cards) are already left out of the list;
  // ones already in the cart (added from the catalogue) are shown with the cart lines instead
  const accs = useMemo(
    () =>
      allAccs
        .filter((a) => !items.some((i) => i.slug === a.slug))
        .sort((a, b) => accessoryRank(a.slug) - accessoryRank(b.slug)),
    [allAccs, items],
  );
  const [accQty, setAccQty] = useState<Record<string, number>>({});
  useEffect(() => {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 8000);
    fetch(ADMIN_GRAPHQL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      signal: ctrl.signal,
      body: JSON.stringify({
        query: `{ products(first:50, where:{category:"accessories", status:"publish"}) {
          nodes { databaseId slug name image{sourceUrl} ...on SimpleProduct{price} ...on VariableProduct{price} } } }`,
      }),
    })
      .then((r) => r.json())
      .then((d) => {
        type Node = { databaseId: number; slug: string; name: string; image?: { sourceUrl?: string } | null; price?: string | null };
        const nodes: Node[] = d?.data?.products?.nodes ?? [];
        if (!nodes.length) return;
        setAccs(
          nodes
            .map((n) => ({ n, raw: parseInt((formatPrice(n.price) ?? "").replace(/[^0-9]/g, ""), 10) || 0 }))
            // 0-priced items (e.g. gift cards used for the bundle) are not sold on their own
            .filter(({ raw }) => raw > 0)
            .map(({ n, raw }) => ({
              databaseId: n.databaseId,
              slug: n.slug,
              name: n.name,
              price: displayPrice(raw),
              image: n.image?.sourceUrl ?? null,
            })),
        );
      })
      .catch(() => {})
      .finally(() => clearTimeout(timer));
    return () => {
      clearTimeout(timer);
      ctrl.abort();
    };
  }, [initialAccs]);

  /* ── Totals (server prices win over prices stored in the cart) ── */
  const lines = useMemo(() => items.map((i) => ({ ...i, unit: prices[i.slug] ?? displayPrice(i.price) })), [items, prices]);
  const katanaTotal = lines.reduce((s, l) => s + l.unit * l.qty, 0);
  const accTotal = accs.reduce((s, a) => s + a.price * (accQty[a.slug] ?? 0), 0);
  /* ── Promo code (WooCommerce coupon, checked by /api/coupon) ── */
  const orderItems = useMemo(
    () => [
      ...items.map((i) => ({ slug: i.slug, quantity: i.qty, ...(i.options?.length ? { options: i.options } : {}) })),
      ...accs.filter((a) => (accQty[a.slug] ?? 0) > 0).map((a) => ({ slug: a.slug, quantity: accQty[a.slug] })),
    ],
    [items, accs, accQty],
  );
  const [promo, setPromo] = useState("");
  const [coupon, setCoupon] = useState<Coupon | null>(null);
  const [promoErr, setPromoErr] = useState("");
  const [promoBusy, setPromoBusy] = useState(false);
  const itemsKey = JSON.stringify(orderItems);
  const checkedKey = useRef(itemsKey);

  async function checkCoupon(code: string): Promise<Coupon | string> {
    try {
      const res = await fetch("/api/coupon", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code, items: orderItems.map(({ slug, quantity }) => ({ slug, quantity })) }),
      });
      const d = await res.json();
      return d?.ok ? { code: d.code, discount: d.discount, freeShipping: d.freeShipping, label: d.label } : d?.error ?? "Invalid promo code.";
    } catch {
      return "Network error. Please try again.";
    }
  }

  async function applyPromo() {
    if (!promo.trim() || !orderItems.length) return;
    setPromoBusy(true);
    setPromoErr("");
    const r = await checkCoupon(promo.trim());
    setPromoBusy(false);
    if (typeof r === "string") setPromoErr(r);
    else {
      checkedKey.current = itemsKey;
      setCoupon(r);
      setPromo("");
    }
  }

  // Cart changed while a code is applied → recompute the discount
  useEffect(() => {
    if (!coupon || checkedKey.current === itemsKey) return;
    checkedKey.current = itemsKey;
    let live = true;
    checkCoupon(coupon.code).then((r) => {
      if (!live) return;
      if (typeof r === "string") {
        setCoupon(null);
        setPromoErr(r);
      } else setCoupon(r);
    });
    return () => {
      live = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [itemsKey, coupon?.code]);

  const discount = coupon ? Math.min(coupon.discount, katanaTotal + accTotal) : 0;
  const shipping = items.length && !coupon?.freeShipping ? SHIPPING_FEE : 0;
  const total = katanaTotal + accTotal - discount + shipping;
  const hasGift = BUNDLE_RULE.requires.every((s) => items.some((i) => i.slug === s));

  /* ── Form ── */
  const [form, setForm] = useState({ fullName: "", phone: "", city: "", address: "" });
  const [errors, setErrors] = useState<Errors>({});
  const [loading, setLoading] = useState(false);
  const [apiErr, setApiErr] = useState("");
  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement>) => setForm((f) => ({ ...f, [k]: e.target.value }));

  function validate(): boolean {
    const e: Errors = {};
    if (form.fullName.trim().length < 2) e.fullName = "Please enter your full name.";
    if (!/^[0-9+\s\-()]{9,25}$/.test(form.phone.trim())) e.phone = "Please enter a valid phone number.";
    if (form.city.trim().length < 2) e.city = "Please enter your city.";
    if (form.address.trim().length < 5) e.address = "Please enter your full address.";
    if (!items.length) e.cart = "Your cart is empty.";
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  async function submit(ev: React.FormEvent) {
    ev.preventDefault();
    if (!validate()) return;
    setLoading(true);
    setApiErr("");

    try {
      const res = await fetch("/api/order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, items: orderItems, ...(coupon ? { coupon: coupon.code } : {}) }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        if (data.couponError) {
          setCoupon(null);
          setPromoErr(data.error);
        }
        setApiErr(data.error ?? "Something went wrong. Please try again.");
        return;
      }
      try {
        sessionStorage.setItem(
          "nakama-last-order",
          JSON.stringify({
            orderId: data.orderId,
            name: form.fullName,
            items: [
              ...lines.map((l) => ({ name: l.options?.length ? `${l.name} (${packChoiceLabel(l.slug, l.options)})` : l.name, quantity: l.qty, price: l.unit })),
              ...accs.filter((a) => (accQty[a.slug] ?? 0) > 0).map((a) => ({ name: a.name, quantity: accQty[a.slug], price: a.price })),
              ...(discount > 0 && coupon ? [{ name: `Promo code ${coupon.code.toUpperCase()}`, quantity: 1, price: -discount }] : []),
            ],
            gift: data.gift ?? null,
            shipping,
            total,
          }),
        );
      } catch {}
      clearCart();
      router.push(`/thank-you?orderId=${encodeURIComponent(String(data.orderId))}&name=${encodeURIComponent(form.fullName)}`);
    } catch {
      setApiErr("Network error. Please check your connection and try again.");
    } finally {
      setLoading(false);
    }
  }

  /* ── Empty cart (after hydration) ── */
  if (hydrated && items.length === 0 && prefill.length === 0) {
    return (
      <>
        <PageHero title="Checkout" kanji="注文" size="sm" />
        <div className="nk-card mx-auto mb-20 max-w-lg px-6 py-14 text-center">
          <ShoppingCart className="mx-auto size-10 text-[var(--blood)]" strokeWidth={1.4} />
          <h2 className="nk-display mt-4 text-2xl">Nothing to check out</h2>
          <p className="mx-auto mt-3 max-w-[36ch] text-white/60">Your cart is empty. Choose your katana first.</p>
          <Link href="/catalogue" className="btn-blood mt-7">
            Explore the collection
            <ArrowRight className="size-4" />
          </Link>
        </div>
      </>
    );
  }

  return (
    <>
      <PageHero title="Checkout" kanji="注文" size="sm" kicker={`Delivery ${SHIPPING_FEE} DH · 24–48h across Morocco`} />

      <form onSubmit={submit} noValidate className="mx-auto grid max-w-6xl gap-8 px-4 pb-20 md:px-8 lg:grid-cols-[1fr_400px]">
        <div className="flex flex-col gap-8">
          {/* Delivery details */}
          <section className="nk-card p-5 md:p-7" aria-labelledby="delivery-h">
            <h2 id="delivery-h" className="nk-display text-xl md:text-2xl">
              Delivery details
            </h2>
            <p className="mt-1 text-sm text-white/55">We&apos;ll call you to confirm before shipping.</p>
            <div className="mt-6 grid gap-4 md:grid-cols-2">
              <Field label="Full name" icon={User} value={form.fullName} onChange={set("fullName")} error={errors.fullName} autoComplete="name" placeholder="Your full name" />
              <Field label="Phone (WhatsApp)" icon={Phone} type="tel" inputMode="tel" value={form.phone} onChange={set("phone")} error={errors.phone} autoComplete="tel" placeholder="06 XX XX XX XX" />
              <Field label="City" icon={Building2} value={form.city} onChange={set("city")} error={errors.city} autoComplete="address-level2" placeholder="Casablanca, Rabat, Marrakech…" />
              <Field label="Address" icon={MapPin} value={form.address} onChange={set("address")} error={errors.address} autoComplete="street-address" placeholder="Street, building, apartment" />
            </div>
          </section>

          {/* Accessories upsell */}
          {accs.length > 0 && (
            <section className="nk-card p-5 md:p-7" aria-labelledby="acc-h">
              <h2 id="acc-h" className="nk-display text-xl md:text-2xl">
                Complete your display
              </h2>
              <p className="mt-1 text-sm text-white/55">Stands and mounts made for your katana.</p>
              <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                {accs.map((a) => {
                  const q = accQty[a.slug] ?? 0;
                  const isGift = hasGift && a.slug === BUNDLE_RULE.giftSlug;
                  return (
                    <li key={a.slug} className={`flex items-center gap-3 rounded-xl border p-3 transition ${q > 0 ? "border-[var(--blood)]/60 bg-[var(--blood)]/[0.06]" : "border-white/10 bg-white/[0.02]"}`}>
                      <div className="relative size-16 shrink-0 overflow-hidden rounded-lg bg-black">
                        {a.image ? <Image src={a.image} alt="" fill sizes="64px" className="object-cover" /> : <Gift className="m-auto mt-5 size-6 text-white/30" />}
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="line-clamp-2 text-sm font-medium leading-snug text-[#F4F1EA]">{a.name}</p>
                        <p className="text-sm text-white/55">{isGift ? <span className="font-semibold text-[#4ade80]">1 free with your Dragons</span> : `${a.price} DH`}</p>
                      </div>
                      <QtyStepper size="sm" min={0} value={q} onChange={(v) => setAccQty((s) => ({ ...s, [a.slug]: v }))} label={`Quantity of ${a.name}`} />
                    </li>
                  );
                })}
              </ul>
            </section>
          )}
        </div>

        {/* Summary */}
        <aside className="nk-card h-fit p-5 md:p-6 lg:sticky lg:top-24" aria-label="Order summary">
          <h2 className="nk-display text-xl">Your order</h2>
          {errors.cart && <p className="mt-3 text-sm text-[#ff5a63]">{errors.cart}</p>}

          <ul className="mt-5 flex flex-col gap-4">
            {lines.map((l) => (
              <li key={lineKey(l)} className="flex gap-3">
                <div className="relative aspect-[4/3] w-20 shrink-0 overflow-hidden rounded-lg bg-black">
                  {l.image && <Image src={l.image} alt="" fill sizes="80px" className="object-contain p-1" />}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium text-[#F4F1EA]">{l.name}</p>
                  {l.options?.length ? <p className="text-xs text-white/60">{packChoiceLabel(l.slug, l.options)}</p> : null}
                  <div className="mt-1.5 flex items-center justify-between gap-2">
                    <QtyStepper size="sm" value={l.qty} min={0} onChange={(v) => updateQty(lineKey(l), v)} label={`Quantity of ${l.name}`} />
                    <span className="text-sm font-semibold text-[#F4F1EA]">{l.unit * l.qty} DH</span>
                  </div>
                </div>
              </li>
            ))}
          </ul>

          {/* Promo code */}
          {!coupon && (
            <div className="mt-6 border-t border-white/10 pt-5">
              <label htmlFor="promo" className="text-xs font-semibold uppercase tracking-[0.16em] text-white/60">
                Promo code
              </label>
              <div className="mt-2 flex gap-2">
                <div className="relative flex-1">
                  <Tag className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-white/40" />
                  <input
                    id="promo"
                    value={promo}
                    onChange={(e) => {
                      setPromo(e.target.value);
                      setPromoErr("");
                    }}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        e.preventDefault();
                        applyPromo();
                      }
                    }}
                    autoComplete="off"
                    autoCapitalize="characters"
                    maxLength={50}
                    placeholder="Enter your code"
                    aria-invalid={!!promoErr}
                    aria-describedby={promoErr ? "promo-err" : undefined}
                    className="h-11 w-full rounded-lg border border-white/15 bg-white/[0.03] pl-9 pr-3 text-sm uppercase text-[#F4F1EA] placeholder:normal-case placeholder:text-white/35 focus:border-[var(--blood)] focus:outline-none"
                  />
                </div>
                <button
                  type="button"
                  onClick={applyPromo}
                  disabled={promoBusy || !promo.trim() || !items.length}
                  className="nk-chip flex h-11 items-center !rounded-lg !px-4 disabled:opacity-40"
                >
                  {promoBusy ? <Loader2 className="size-4 animate-spin" /> : "Apply"}
                </button>
              </div>
              {promoErr && (
                <p id="promo-err" role="alert" className="mt-2 text-xs text-[#ff5a63]">
                  {promoErr}
                </p>
              )}
            </div>
          )}

          <dl className="mt-6 space-y-2.5 border-t border-white/10 pt-5 text-sm">
            <div className="flex justify-between text-white/70">
              <dt>Katanas</dt>
              <dd className="text-[#F4F1EA]">{katanaTotal} DH</dd>
            </div>
            {accTotal > 0 && (
              <div className="flex justify-between text-white/70">
                <dt>Accessories</dt>
                <dd className="text-[#F4F1EA]">{accTotal} DH</dd>
              </div>
            )}
            <AnimatePresence>
              {hasGift && (
                <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} className="flex justify-between text-white/70">
                  <dt className="flex items-center gap-1.5">
                    <Gift className="size-4 text-[var(--blood)]" /> {BUNDLE_RULE.giftName}
                  </dt>
                  <dd className="font-semibold text-[#4ade80]">Free gift</dd>
                </motion.div>
              )}
            </AnimatePresence>
            {coupon && (
              <div className="flex justify-between text-white/70">
                <dt className="flex items-center gap-1.5">
                  <Tag className="size-4 text-[var(--blood)]" /> {coupon.code.toUpperCase()}
                  <button type="button" onClick={() => setCoupon(null)} aria-label="Remove promo code" className="rounded p-0.5 text-white/50 hover:text-white">
                    <X className="size-3.5" />
                  </button>
                </dt>
                <dd className="font-semibold text-[#4ade80]">{discount > 0 ? `−${discount} DH` : coupon.label}</dd>
              </div>
            )}
            <div className="flex justify-between text-white/70">
              <dt>Shipping</dt>
              <dd className="text-[#F4F1EA]">{shipping ? `${shipping} DH` : items.length ? "Free" : "0 DH"}</dd>
            </div>
            <div className="flex items-baseline justify-between border-t border-white/10 pt-4">
              <dt className="font-semibold text-[#F4F1EA]">Total</dt>
              <dd className="text-2xl font-bold text-[#F4F1EA]">{total} DH</dd>
            </div>
          </dl>

          {apiErr && (
            <p role="alert" className="mt-4 rounded-lg border border-[var(--blood)]/40 bg-[var(--blood)]/10 p-3 text-sm text-[#ffb3b8]">
              {apiErr}
            </p>
          )}

          <button type="submit" disabled={loading || !items.length} className="btn-blood mt-5 w-full disabled:cursor-not-allowed disabled:opacity-50">
            {loading ? <Loader2 className="size-4 animate-spin" /> : <Lock className="size-4" />}
            {loading ? "Placing order…" : "Confirm order"}
          </button>
          <ul className="mt-4 space-y-1.5 text-xs text-white/50">
            <li className="flex items-center gap-2"><ShieldCheck className="size-4 text-[var(--blood)]" /> Your order is confirmed with you on WhatsApp</li>
            <li className="flex items-center gap-2"><Truck className="size-4 text-[var(--blood)]" /> Delivery in 24–48h across Morocco · {SHIPPING_FEE} DH per order</li>
          </ul>
        </aside>
      </form>
    </>
  );
}
