"use client";

import { Suspense, useEffect, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import { CheckCircle2, Gift, MessageCircle, PhoneCall, Truck } from "lucide-react";
import PageHero from "@/components/shared/PageHero";
import InstagramPopup from "@/components/ui/InstagramPopup";
import { site } from "@/data/site";

interface StoredOrder {
  orderId: string | number;
  name: string;
  items: { name: string; quantity: number; price: number }[];
  gift: string | null;
  shipping?: number;
  total: number;
}

const KEY = "nakama-last-order";
const noop = () => () => {};
const readRaw = () => {
  try {
    return sessionStorage.getItem(KEY);
  } catch {
    return null;
  }
};

function parse(raw: string | null): StoredOrder | null {
  if (!raw) return null;
  try {
    const o = JSON.parse(raw);
    return Array.isArray(o?.items) ? (o as StoredOrder) : null; // ignore the old Dragon-only format
  } catch {
    return null;
  }
}

const REDIRECT_SECONDS = 4;

const STEPS = [
  { Icon: PhoneCall, title: "We call you", body: "Our team confirms your order and address by phone or WhatsApp." },
  { Icon: Truck, title: "Fast delivery", body: "Your order arrives in 24–48h anywhere in Morocco." },
];

function ThankYouContent() {
  const params = useSearchParams();
  const raw = useSyncExternalStore(noop, readRaw, () => null);
  const order = parse(raw);

  const orderId = params.get("orderId") ?? order?.orderId ?? "";
  const name = params.get("name") ?? order?.name ?? "";
  const first = name.trim().split(" ")[0];

  const waMsg = encodeURIComponent(
    `🗡️ Order confirmation — Nakama Store Morocco\n\nOrder: #${orderId}\nName: ${name}` +
      (order ? `\n${order.items.map((i) => `• ${i.name} x${i.quantity}`).join("\n")}\nTotal: ${order.total} DH` : "") +
      `\n\nPlease confirm my order. شكراً!`,
  );
  const waHref = `https://wa.me/${site.whatsapp}?text=${waMsg}`;

  /* After a new order, send the customer to WhatsApp to confirm it (once per order). */
  const flagKey = orderId ? `nakama-wa-sent-${orderId}` : "";
  const alreadySent = useSyncExternalStore(
    noop,
    () => {
      try {
        return !flagKey || sessionStorage.getItem(flagKey) === "1";
      } catch {
        return false;
      }
    },
    () => true,
  );
  const [cancelled, setCancelled] = useState(false);
  const [left, setLeft] = useState(REDIRECT_SECONDS);
  const redirecting = !alreadySent && !cancelled;

  useEffect(() => {
    if (!redirecting) return;
    const t = setInterval(() => setLeft((n) => n - 1), 1000);
    return () => clearInterval(t);
  }, [redirecting]);

  useEffect(() => {
    if (!redirecting || left > 0) return;
    try {
      sessionStorage.setItem(flagKey, "1");
    } catch {}
    window.location.href = waHref;
  }, [redirecting, left, flagKey, waHref]);

  return (
    <>
      <PageHero title={first ? `Arigato, ${first}` : "Arigato"} kanji="感謝" subtitle="Your order has been received." kicker={orderId ? `Order #${orderId}` : undefined}>
        <motion.div initial={{ scale: 0.4, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: "spring", stiffness: 220, damping: 14, delay: 0.2 }} className="mt-6 flex justify-center">
          <CheckCircle2 className="size-14 text-[var(--blood)] drop-shadow-[0_0_18px_rgba(215,20,31,0.6)]" strokeWidth={1.4} />
        </motion.div>
      </PageHero>

      <div className="mx-auto grid max-w-5xl gap-6 px-4 pb-20 md:px-8 lg:grid-cols-[1fr_360px]">
        <section className="nk-card p-5 md:p-7" aria-labelledby="next-h">
          <h2 id="next-h" className="nk-display text-xl md:text-2xl">
            What happens next
          </h2>
          <ol className="mt-6 flex flex-col gap-5">
            {STEPS.map(({ Icon, title, body }, i) => (
              <motion.li key={title} initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 + i * 0.12 }} className="flex gap-4">
                <span className="grid size-11 shrink-0 place-items-center rounded-full border border-[var(--blood)]/50 bg-[var(--blood)]/10">
                  <Icon className="size-5 text-[var(--blood)]" strokeWidth={1.6} />
                </span>
                <div>
                  <p className="font-semibold text-[#F4F1EA]">
                    <span className="mr-2 text-[var(--blood)]">0{i + 1}</span>
                    {title}
                  </p>
                  <p className="mt-0.5 text-sm text-white/60">{body}</p>
                </div>
              </motion.li>
            ))}
          </ol>

          {redirecting && (
            <p role="status" className="mt-8 rounded-lg border border-[#25D366]/40 bg-[#25D366]/[0.08] p-3 text-sm text-[#F4F1EA]/85">
              Opening WhatsApp in {Math.max(left, 0)}s to confirm your order…{" "}
              <button type="button" onClick={() => setCancelled(true)} className="underline underline-offset-2 hover:text-white">
                Stay here
              </button>
            </p>
          )}

          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <a href={waHref} className="btn-blood flex-1">
              <MessageCircle className="size-4" />
              Confirm on WhatsApp
            </a>
            <Link href="/catalogue" className="nk-chip flex flex-1 items-center justify-center !rounded-lg !py-3">
              Keep exploring
            </Link>
          </div>
        </section>

        {order && order.items.length > 0 && (
          <aside className="nk-card h-fit p-5 md:p-6" aria-label="Order summary">
            <h2 className="nk-display text-xl">Your order</h2>
            <ul className="mt-5 space-y-3 text-sm">
              {order.items.map((i) => (
                <li key={i.name} className="flex justify-between gap-3">
                  <span className="text-white/75">
                    {i.name} <span className="text-white/40">× {i.quantity}</span>
                  </span>
                  <span className="shrink-0 text-[#F4F1EA]">{i.price * i.quantity} DH</span>
                </li>
              ))}
              {order.gift && (
                <li className="flex justify-between gap-3">
                  <span className="flex items-center gap-1.5 text-white/75">
                    <Gift className="size-4 text-[var(--blood)]" /> {order.gift}
                  </span>
                  <span className="font-semibold text-[#4ade80]">Gift</span>
                </li>
              )}
              <li className="flex justify-between gap-3">
                <span className="text-white/75">Shipping</span>
                <span className="text-[#F4F1EA]">{order.shipping ?? 0} DH</span>
              </li>
            </ul>
            <div className="mt-5 flex items-baseline justify-between border-t border-white/10 pt-4">
              <span className="font-semibold">Total</span>
              <span className="text-2xl font-bold">{order.total} DH</span>
            </div>
          </aside>
        )}
      </div>

      <InstagramPopup delayMs={2500} />
    </>
  );
}

export default function ThankYouPage() {
  return (
    <Suspense>
      <ThankYouContent />
    </Suspense>
  );
}
