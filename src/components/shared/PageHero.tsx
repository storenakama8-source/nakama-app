/* eslint-disable @next/next/no-img-element -- pre-sized WebP backdrop */
import { cn } from "@/lib/utils";

interface Props {
  title: string;
  /** Mixed-case italic line under the rule */
  subtitle?: string;
  /** Spaced caps line */
  kicker?: string;
  /** Red brush kanji above the title (e.g. 物語 for the story page) */
  kanji?: string;
  /** Scenic backdrop */
  scene?: "fuji" | "lake";
  size?: "lg" | "sm";
  children?: React.ReactNode;
  className?: string;
}

const SCENES = {
  fuji: "/images/redesign/land-fuji.webp",
  lake: "/images/redesign/land-lake.webp",
};

/** Inner-page header: blood-moon landscape fading into the page, kanji + italic caps title. */
export default function PageHero({ title, subtitle, kicker, kanji, scene = "fuji", size = "lg", children, className }: Props) {
  return (
    <header
      className={cn(
        "relative isolate overflow-hidden px-5 text-center",
        size === "lg" ? "pb-12 pt-28 md:pb-16 md:pt-40" : "pb-8 pt-24 md:pb-10 md:pt-32",
        className,
      )}
    >
      <div aria-hidden className="absolute inset-0 -z-10">
        <img src={SCENES[scene]} alt="" fetchPriority="high" className="size-full object-cover object-center opacity-60" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-[#070606]/40 to-[#070606]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_25%,#070606_90%)]" />
      </div>

      {kanji && (
        <p
          lang="ja"
          aria-hidden
          className="mb-2 font-[family-name:var(--font-brush-jp)] text-4xl text-[var(--blood)] [text-shadow:0_0_24px_rgba(215,20,31,0.5)] md:text-5xl"
        >
          {kanji}
        </p>
      )}
      <h1 className={cn("nk-display", size === "lg" ? "text-4xl md:text-6xl" : "text-3xl md:text-5xl")}>{title}</h1>
      <div aria-hidden className="nk-rule mt-3 md:mt-4" />
      {subtitle && <p className="nk-serif mx-auto mt-4 max-w-2xl text-xl text-[#F4F1EA]/90 md:text-2xl">{subtitle}</p>}
      {kicker && <p className="nk-kicker mt-2">{kicker}</p>}
      {children}
    </header>
  );
}
