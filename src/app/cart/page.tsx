"use client";

import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Gift, ShoppingCart, Trash2, Truck, ShieldCheck, Package } from "lucide-react";
import { lineKey, useCart } from "@/components/providers/CartProvider";
import { packChoiceLabel } from "@/lib/packs";
import PageHero from "@/components/shared/PageHero";
import QtyStepper from "@/components/shared/QtyStepper";
import { BUNDLE_RULE } from "@/lib/bundle";
import { SHIPPING_FEE } from "@/lib/shipping";

export default function CartPage() {
  const { items, totalCount, updateQty, removeFromCart } = useCart();
  const subtotal = items.reduce((sum, i) => sum + i.price * i.qty, 0);
  const hasGift = BUNDLE_RULE.requires.every((s) => items.some((i) => i.slug === s));

  return (
    <>
      <PageHero title="Your Cart" kanji="カート" size="sm" kicker={totalCount ? `${totalCount} item${totalCount === 1 ? "" : "s"}` : undefined} />

      <div className="mx-auto max-w-6xl px-4 pb-20 md:px-8">
        {items.length === 0 ? (
          <div className="nk-card mx-auto max-w-lg px-6 py-14 text-center">
            <ShoppingCart className="mx-auto size-10 text-[var(--blood)]" strokeWidth={1.4} />
            <h2 className="nk-display mt-4 text-2xl">Your cart is empty</h2>
            <p className="mx-auto mt-3 max-w-[36ch] text-white/60">Every legend starts with a first blade. Find yours in the collection.</p>
            <Link href="/catalogue" className="btn-blood mt-7">
              Explore the collection
              <ArrowRight className="size-4" />
            </Link>
          </div>
        ) : (
          <div className="grid gap-8 lg:grid-cols-[1fr_360px]">
            <ul className="flex flex-col gap-3">
              <AnimatePresence initial={false}>
                {items.map((item) => (
                  <motion.li
                    key={lineKey(item)}
                    layout
                    exit={{ opacity: 0, x: -30, height: 0, marginBottom: -12 }}
                    transition={{ duration: 0.25 }}
                    className="nk-card flex gap-3 p-3 md:gap-5 md:p-4"
                  >
                    <Link href={`/product/${item.slug}`} className="relative aspect-[4/3] w-28 shrink-0 overflow-hidden rounded-lg bg-black md:w-40">
                      {item.image ? (
                        <Image src={item.image} alt="" fill sizes="160px" className="object-contain p-1.5" />
                      ) : (
                        <span className="absolute inset-0 bg-[radial-gradient(circle,rgba(215,20,31,0.25),transparent_70%)]" />
                      )}
                    </Link>
                    <div className="flex min-w-0 flex-1 flex-col">
                      <div className="flex items-start justify-between gap-2">
                        <Link href={`/product/${item.slug}`} className="font-semibold leading-snug text-[#F4F1EA] hover:text-white md:text-lg">
                          {item.name}
                        </Link>
                        <button
                          type="button"
                          onClick={() => removeFromCart(lineKey(item))}
                          aria-label={`Remove ${item.name}`}
                          className="grid size-8 shrink-0 place-items-center rounded-full text-white/45 transition hover:bg-white/5 hover:text-[var(--blood)]"
                        >
                          <Trash2 className="size-4" />
                        </button>
                      </div>
                      {item.options?.length ? (
                        <p className="text-sm text-[#F4F1EA]/75">{packChoiceLabel(item.slug, item.options)}</p>
                      ) : null}
                      <p className="text-sm text-white/50">{item.price} DH each</p>
                      <div className="mt-auto flex items-end justify-between gap-2 pt-3">
                        <QtyStepper size="sm" value={item.qty} onChange={(q) => updateQty(lineKey(item), q)} label={`Quantity of ${item.name}`} />
                        <p className="text-lg font-bold text-[#F4F1EA]">{item.price * item.qty} DH</p>
                      </div>
                    </div>
                  </motion.li>
                ))}
              </AnimatePresence>

              <li>
                <Link href="/catalogue" className="mt-2 inline-flex items-center gap-2 text-sm text-white/55 transition hover:text-white">
                  ← Continue shopping
                </Link>
              </li>
            </ul>

            <aside className="nk-card h-fit p-5 md:p-6 lg:sticky lg:top-24" aria-label="Order summary">
              <h2 className="nk-display text-xl">Summary</h2>
              <dl className="mt-5 space-y-3 text-sm">
                <div className="flex justify-between text-white/70">
                  <dt>Subtotal</dt>
                  <dd className="text-[#F4F1EA]">{subtotal} DH</dd>
                </div>
                <div className="flex justify-between text-white/70">
                  <dt>Shipping</dt>
                  <dd className="text-[#F4F1EA]">{SHIPPING_FEE} DH</dd>
                </div>
                {hasGift && (
                  <div className="flex justify-between gap-3 text-white/70">
                    <dt className="flex items-center gap-1.5">
                      <Gift className="size-4 text-[var(--blood)]" /> {BUNDLE_RULE.giftName}
                    </dt>
                    <dd className="font-semibold text-[#4ade80]">Gift</dd>
                  </div>
                )}
                <div className="flex justify-between border-t border-white/10 pt-4 text-base">
                  <dt className="font-semibold text-[#F4F1EA]">Total</dt>
                  <dd className="text-2xl font-bold text-[#F4F1EA]">{subtotal + SHIPPING_FEE} DH</dd>
                </div>
              </dl>
              <Link href="/checkout" className="btn-blood mt-6 w-full">
                Checkout
                <ArrowRight className="size-4" />
              </Link>
              <p className="mt-3 text-center text-xs text-white/45">Cash on delivery · No online payment</p>
              <ul className="mt-5 space-y-2 border-t border-white/10 pt-5 text-xs text-white/55">
                <li className="flex items-center gap-2"><Truck className="size-4 text-[var(--blood)]" /> Delivery in 24–48h across Morocco · {SHIPPING_FEE} DH per order</li>
                <li className="flex items-center gap-2"><Package className="size-4 text-[var(--blood)]" /> Secure, display-ready packaging</li>
                <li className="flex items-center gap-2"><ShieldCheck className="size-4 text-[var(--blood)]" /> Order confirmed by phone before shipping</li>
              </ul>
            </aside>
          </div>
        )}
      </div>
    </>
  );
}
