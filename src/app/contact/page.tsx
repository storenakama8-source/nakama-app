"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { AtSign, Building2, CheckCircle2, Loader2, Mail, MessageCircle, Phone, Send, User, Clock } from "lucide-react";
import PageHero from "@/components/shared/PageHero";
import Field from "@/components/shared/Field";
import TrustBar from "@/components/sections/TrustBar";
import { site } from "@/data/site";
import TikTokIcon from "@/components/shared/TikTokIcon";

const EMAIL = "nakama.store.morocco@gmail.com";

const CHANNELS = [
  { Icon: MessageCircle, title: "WhatsApp", sub: "Fastest reply", href: `https://wa.me/${site.whatsapp}`, accent: "#25D366" },
  { Icon: AtSign, title: "Instagram", sub: "@nakama_store_morocco", href: site.instagram, accent: "#E1306C" },
  { Icon: TikTokIcon, title: "TikTok", sub: "@nakamasm", href: site.tiktok, accent: "#25F4EE" },
  { Icon: Mail, title: "Email", sub: EMAIL, href: `mailto:${EMAIL}`, accent: "var(--blood)" },
];

type Form = { name: string; phone: string; city: string; message: string };
type Errors = Partial<Record<keyof Form, string>>;

export default function ContactPage() {
  const [form, setForm] = useState<Form>({ name: "", phone: "", city: "", message: "" });
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [apiErr, setApiErr] = useState("");
  const set = (k: keyof Form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setForm((f) => ({ ...f, [k]: e.target.value }));

  async function submit(ev: React.FormEvent) {
    ev.preventDefault();
    const e: Errors = {};
    if (form.name.trim().length < 2) e.name = "Please enter your name.";
    if (!/^[0-9+\s\-()]{9,25}$/.test(form.phone.trim())) e.phone = "Please enter a valid phone number.";
    if (form.city.trim().length < 2) e.city = "Please enter your city.";
    setErrors(e);
    if (Object.keys(e).length) return;

    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setApiErr(data.error ?? "We couldn't send your message. Please message us on WhatsApp.");
        setStatus("error");
        return;
      }
      setStatus("sent");
    } catch {
      setApiErr("Network error. Please try again or message us on WhatsApp.");
      setStatus("error");
    }
  }

  return (
    <>
      <PageHero title="Contact" kanji="連絡" subtitle="Questions, orders or custom requests — we answer every message." kicker="Nakama Store Morocco" />

      <div className="mx-auto grid max-w-6xl gap-6 px-4 pb-20 md:px-8 lg:grid-cols-[360px_1fr]">
        <aside className="flex flex-col gap-3">
          {CHANNELS.map(({ Icon, title, sub, href, accent }) => (
            <a
              key={title}
              href={href}
              target={href.startsWith("http") ? "_blank" : undefined}
              rel="noopener noreferrer"
              className="nk-card group flex items-center gap-4 p-4 transition hover:border-[var(--blood)]/60"
            >
              <span className="grid size-12 shrink-0 place-items-center rounded-full border border-white/10 bg-white/[0.03]" style={{ color: accent }}>
                <Icon className="size-5" strokeWidth={1.7} />
              </span>
              <span className="min-w-0">
                <span className="block font-semibold text-[#F4F1EA]">{title}</span>
                <span className="block truncate text-sm text-white/55">{sub}</span>
              </span>
            </a>
          ))}
          <div className="flex items-start gap-3 rounded-xl border border-white/[0.07] bg-white/[0.02] p-4 text-sm text-white/60">
            <Clock className="mt-0.5 size-4 shrink-0 text-[var(--blood)]" />
            <p>We reply every day, usually within a few hours. Delivery across Morocco in 24–48h.</p>
          </div>
        </aside>

        <section className="nk-card p-5 md:p-8" aria-labelledby="form-h">
          <AnimatePresence mode="wait">
            {status === "sent" ? (
              <motion.div key="ok" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="py-10 text-center">
                <CheckCircle2 className="mx-auto size-14 text-[var(--blood)]" strokeWidth={1.4} />
                <h2 className="nk-display mt-4 text-2xl">Message sent</h2>
                <p className="mx-auto mt-3 max-w-[38ch] text-white/60">Arigato, {form.name.split(" ")[0]}! We&apos;ll get back to you on {form.phone} very soon.</p>
                <a href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noopener noreferrer" className="btn-blood mt-7">
                  <MessageCircle className="size-4" />
                  Chat on WhatsApp now
                </a>
              </motion.div>
            ) : (
              <motion.form key="form" onSubmit={submit} noValidate exit={{ opacity: 0, y: -10 }}>
                <h2 id="form-h" className="nk-display text-xl md:text-2xl">
                  Send us a message
                </h2>
                <div className="mt-6 grid gap-4 md:grid-cols-2">
                  <Field label="Name" icon={User} value={form.name} onChange={set("name")} error={errors.name} autoComplete="name" placeholder="Your name" />
                  <Field label="Phone (WhatsApp)" icon={Phone} type="tel" inputMode="tel" value={form.phone} onChange={set("phone")} error={errors.phone} autoComplete="tel" placeholder="06 XX XX XX XX" />
                  <Field label="City" icon={Building2} value={form.city} onChange={set("city")} error={errors.city} autoComplete="address-level2" placeholder="Your city in Morocco" className="md:col-span-2" />
                  <Field multiline label="Message" value={form.message} onChange={set("message")} placeholder="Which katana are you looking for?" maxLength={2000} className="md:col-span-2" />
                </div>
                {status === "error" && (
                  <p role="alert" className="mt-4 rounded-lg border border-[var(--blood)]/40 bg-[var(--blood)]/10 p-3 text-sm text-[#ffb3b8]">
                    {apiErr}
                  </p>
                )}
                <button type="submit" disabled={status === "sending"} className="btn-blood mt-6 w-full md:w-auto disabled:opacity-60">
                  {status === "sending" ? <Loader2 className="size-4 animate-spin" /> : <Send className="size-4" />}
                  {status === "sending" ? "Sending…" : "Send message"}
                </button>
              </motion.form>
            )}
          </AnimatePresence>
        </section>
      </div>

      <TrustBar />
    </>
  );
}
