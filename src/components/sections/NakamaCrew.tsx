/* eslint-disable @next/next/no-img-element -- pre-sized transparent WebPs */
import { AtSign } from "lucide-react";
import { site } from "@/data/site";
import TikTokIcon from "@/components/shared/TikTokIcon";

const CREW = [
  { src: "/images/redesign/robe-sasuke.webp", alt: "Sasuke in a Nakama robe", cls: "hidden md:block md:-mr-10 md:mt-16 md:w-[22%]" },
  { src: "/images/redesign/robe-zoro.webp", alt: "Zoro in a Nakama robe", cls: "w-[50%] -mr-6 md:-mr-8 md:w-[27%] z-10" },
  { src: "/images/redesign/robe-tanjiro.webp", alt: "Tanjiro in a Nakama robe", cls: "w-[50%] -ml-6 mt-6 md:ml-0 md:-mr-8 md:mt-4 md:w-[25%]" },
  { src: "/images/redesign/robe-ichigo.webp", alt: "Ichigo in a Nakama robe", cls: "hidden md:block md:mt-12 md:w-[24%]" },
];

/** Brand band: what "nakama" means, with the crew wearing the Nakama crest. */
export default function NakamaCrew() {
  return (
    <section className="relative isolate overflow-hidden border-t border-white/[0.06] pt-16 md:pt-24">
      <div aria-hidden className="absolute inset-0 -z-10">
        <img src="/images/redesign/land-lake.webp" alt="" loading="lazy" className="size-full object-cover object-center opacity-45" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#070606] via-[#070606]/40 to-[#070606]" />
      </div>

      <div className="mx-auto max-w-3xl px-6 text-center">
        <p lang="ja" aria-hidden className="font-[family-name:var(--font-brush-jp)] text-5xl text-[var(--blood)] [text-shadow:0_0_24px_rgba(215,20,31,0.5)] md:text-6xl">
          仲間
        </p>
        <h2 className="nk-display mt-3 text-3xl md:text-5xl">Join the Nakama</h2>
        <div aria-hidden className="nk-rule mt-4" />
        <p className="mx-auto mt-5 max-w-[46ch] leading-relaxed text-[#F4F1EA]/80 md:text-lg">
          In Japanese, <em className="nk-serif text-[1.15em] text-[#F4F1EA]">nakama</em> means comrades — the crew you would
          follow into any battle. Every katana we ship carries that bond, from our hands to yours, anywhere in Morocco.
        </p>
        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <a
            href={site.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-[var(--hairline)] px-6 py-3 text-[0.72rem] uppercase tracking-[0.24em] text-[#F4F1EA]/85 transition hover:border-[var(--blood)] hover:text-white"
          >
            <AtSign className="size-4 text-[var(--blood)]" />
            Follow the crew
          </a>
          <a
            href={site.tiktok}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-[var(--hairline)] px-6 py-3 text-[0.72rem] uppercase tracking-[0.24em] text-[#F4F1EA]/85 transition hover:border-[var(--blood)] hover:text-white"
          >
            <TikTokIcon className="size-4 text-[var(--blood)]" />
            Watch on TikTok
          </a>
        </div>
      </div>

      <div className="mx-auto mt-10 flex max-w-5xl items-end justify-center px-2 md:mt-6">
        {CREW.map((c) => (
          <img
            key={c.src}
            src={c.src}
            alt={c.alt}
            loading="lazy"
            width={700}
            height={1050}
            className={`nk-reveal h-auto relative drop-shadow-[0_24px_30px_rgba(0,0,0,0.7)] [mask-image:linear-gradient(to_bottom,black_80%,transparent)] ${c.cls}`}
          />
        ))}
      </div>
    </section>
  );
}
