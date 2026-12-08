import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Droplets, Leaf, Package, Shield, Star, Truck } from "lucide-react";
import PageHero from "@/components/shared/PageHero";
import BloodTitle from "@/components/shared/BloodTitle";
import TrustBar from "@/components/sections/TrustBar";

export const metadata: Metadata = {
  title: "Quality & Care — Nakama Store Morocco",
  description: "Decorative wood, lacquered detail, secure packaging and free delivery across Morocco. How to care for your katana.",
};

const SPECS = [
  { Icon: Leaf, label: "Material", value: "Decorative wood", note: "Shaped and finished for visual display" },
  { Icon: Star, label: "Finish", value: "Lacquered detail", note: "Smooth lacquered surface with elegant detail work" },
  { Icon: Shield, label: "Purpose", value: "Display only", note: "Made for room decoration and collection — not a weapon" },
  { Icon: Package, label: "Packaging", value: "Secure & premium", note: "Protective packaging, arrives display-ready" },
  { Icon: Truck, label: "Delivery", value: "Free across Morocco", note: "To your door in 24–48h at no extra cost" },
  { Icon: CheckCircle2, label: "Inspection", value: "Checked before shipping", note: "Every katana is inspected before it leaves" },
];

const CARE = [
  { Icon: Droplets, tip: "Keep dry", detail: "Avoid moisture and humidity. Do not expose to rain or wet surfaces." },
  { Icon: Leaf, tip: "Clean gently", detail: "Wipe with a soft dry cloth. Avoid harsh chemicals or abrasive materials." },
  { Icon: Shield, tip: "Display safely", detail: "Use a proper wall mount or display stand. Keep out of reach of children." },
  { Icon: CheckCircle2, tip: "Handle with care", detail: "Hold by the handle when moving. Avoid impacts on the lacquered surface." },
];

export default function QualityPage() {
  return (
    <>
      <PageHero
        title="Quality"
        kanji="匠"
        scene="lake"
        subtitle="Every detail designed for visual impact and lasting display."
        kicker="Craft · Finish · Care"
      />

      <section className="mx-auto max-w-6xl px-4 pb-16 md:px-8 md:pb-24">
        <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 lg:gap-4">
          {SPECS.map(({ Icon, label, value, note }) => (
            <li key={label} className="nk-card flex gap-4 p-5">
              <Icon className="mt-1 size-6 shrink-0 text-[var(--blood)]" strokeWidth={1.5} />
              <div>
                <p className="nk-kicker">{label}</p>
                <p className="nk-display mt-1 text-lg">{value}</p>
                <p className="mt-1 text-sm text-white/55">{note}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="mx-auto max-w-4xl px-4 pb-16 md:px-8 md:pb-24">
        <BloodTitle title="Care Guide" variant="wings" subtitle="Keep your blade looking legendary." />
        <ol className="mt-10 grid gap-4 sm:grid-cols-2">
          {CARE.map(({ Icon, tip, detail }, i) => (
            <li key={tip} className="relative overflow-hidden rounded-xl border border-white/[0.08] bg-white/[0.02] p-5">
              <span aria-hidden className="absolute -right-2 -top-4 font-[family-name:var(--font-cinzel)] text-7xl italic text-white/[0.04]">
                0{i + 1}
              </span>
              <Icon className="size-5 text-[var(--blood)]" strokeWidth={1.6} />
              <h3 className="mt-3 font-semibold text-[#F4F1EA]">{tip}</h3>
              <p className="mt-1 text-sm text-white/60">{detail}</p>
            </li>
          ))}
        </ol>

        <p className="mx-auto mt-10 max-w-xl rounded-xl border border-[var(--blood)]/30 bg-[var(--blood)]/[0.06] p-4 text-center text-sm text-white/70">
          Our katanas are decorative pieces for display and collection. They are not sharpened and are not intended for
          practice or combat.
        </p>

        <div className="mt-10 flex justify-center">
          <Link href="/catalogue" className="btn-blood">
            Explore the collection
            <ArrowRight className="size-4" />
          </Link>
        </div>
      </section>

      <TrustBar />
    </>
  );
}
