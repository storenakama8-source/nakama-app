/* eslint-disable @next/next/no-img-element -- pre-sized WebP art */
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Heart, Sparkles, Users } from "lucide-react";
import PageHero from "@/components/shared/PageHero";
import BloodTitle from "@/components/shared/BloodTitle";
import SeriesGrid from "@/components/sections/SeriesGrid";
import NakamaCrew from "@/components/sections/NakamaCrew";
import TrustBar from "@/components/sections/TrustBar";

export const metadata: Metadata = {
  title: "Our Story — Nakama Store Morocco",
  description: "Nakama means comrade. We bring the legendary blades of anime to fans across Morocco.",
};

const VALUES = [
  {
    Icon: Users,
    title: "Nakama first",
    body: "In anime, nakama are the friends you'd fight for. Every customer is one of ours — we answer every message ourselves.",
  },
  {
    Icon: Sparkles,
    title: "Collector-grade display",
    body: "Each katana is chosen for its detail and presence on a wall, a desk or a gaming setup — built to be seen.",
  },
  {
    Icon: Heart,
    title: "Made for fans",
    body: "One Piece, Demon Slayer, Naruto, Bleach: we're fans too, and we pick the blades we'd want on our own wall.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero title="Our Story" kanji="仲間" subtitle="Nakama — the comrades who walk the same path." kicker="Nakama Store Morocco" />

      <section className="mx-auto grid max-w-6xl items-center gap-10 px-5 pb-16 md:grid-cols-2 md:px-8 md:pb-24">
        <div className="nk-card relative aspect-[4/3] overflow-hidden">
          <img src="/images/redesign/land-lake.webp" alt="" loading="lazy" className="absolute inset-0 size-full object-cover opacity-80" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
          <p lang="ja" aria-hidden className="absolute bottom-5 left-6 font-[family-name:var(--font-brush-jp)] text-6xl text-[var(--blood)] [text-shadow:0_0_28px_rgba(215,20,31,0.6)]">
            刀
          </p>
        </div>
        <div className="space-y-5 text-[#F4F1EA]/80 md:text-lg">
          <p className="nk-kicker !text-[var(--blood)]">Where it started</p>
          <h2 className="nk-display text-2xl md:text-4xl">From the screen to your wall</h2>
          <p>
            Nakama Store started with a simple feeling every anime fan knows: watching Zoro draw three swords, Tanjiro&apos;s
            Nichirin blade catching the light, or Ichigo lifting Zangetsu — and wanting a piece of that legend at home.
          </p>
          <p>
            So we went looking for blades worthy of those moments, and brought them to Morocco. Today we deliver
            display katanas from the greatest series to fans in every city, for free, and you only pay when your
            katana is in your hands.
          </p>
          <p className="nk-serif text-xl text-[#F4F1EA] md:text-2xl">&ldquo;Not just a store — a crew.&rdquo;</p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 pb-16 md:px-8 md:pb-24">
        <BloodTitle title="What we stand for" variant="wings" />
        <ul className="mt-10 grid gap-4 md:grid-cols-3">
          {VALUES.map(({ Icon, title, body }) => (
            <li key={title} className="nk-card p-6 text-center">
              <span className="mx-auto grid size-14 place-items-center rounded-full border border-[var(--blood)]/50 bg-[var(--blood)]/10">
                <Icon className="size-6 text-[var(--blood)]" strokeWidth={1.5} />
              </span>
              <h3 className="nk-display mt-4 text-lg">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/60">{body}</p>
            </li>
          ))}
        </ul>
      </section>

      <SeriesGrid />
      <NakamaCrew />

      <div className="flex justify-center pb-16">
        <Link href="/catalogue" className="btn-blood">
          Find your blade
          <ArrowRight className="size-4" />
        </Link>
      </div>
      <TrustBar />
    </>
  );
}
