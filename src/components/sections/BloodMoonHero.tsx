"use client";

/* eslint-disable @next/next/no-img-element --
   Images are pre-sized WebPs (next.config has images.unoptimized) and we need
   <picture> art direction for mobile vs desktop crops. */

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type PanInfo,
} from "framer-motion";
import { ArrowRight } from "lucide-react";

const SLIDES = [
  {
    id: "nakama",
    chars: { lg: "/images/redesign/hero-chars-1.webp", sm: "/images/redesign/hero-mobile-1.webp" },
    alt: "Zoro, Sasuke, Ichigo and Rengoku under a blood moon",
    /* 仲間 placement on mobile — sits in the gap between the heroes */
    kanjiMobile: "left-[38%] top-[30%]",
    eyebrow: "Welcome to",
    title: "Nakama Store",
    body: (
      <>
        Morocco&apos;s main destination for <span className="nk-hl">PREMIUM KATANAS</span> inspired by the greatest anime
        universes.
      </>
    ),
    cta: { label: "Explore the collection", href: "/catalogue" },
  },
  {
    /* Announces the new collection (client request) */
    id: "new-collection",
    chars: { lg: "/images/redesign/hero-chars-2.webp", sm: "/images/redesign/hero-mobile-2.webp" },
    alt: "Naruto, Ichigo, Luffy and Tanjiro ready for battle",
    kanjiMobile: "left-[6%] top-[33%]",
    eyebrow: "",
    title: "New Collection",
    body: (
      <>
        Discover our latest premium katana models across four legendary anime worlds:
        <span className="nk-hl mt-1.5 block whitespace-nowrap text-[0.84rem] font-semibold tracking-wide md:text-base">
          ONE PIECE • DEMON SLAYER • BLEACH • NARUTO
        </span>
      </>
    ),
    cta: { label: "Explore the collection", href: "/catalogue" },
  },
] as const;

const AUTOPLAY_MS = 3000;

/* Deterministic petal field (no Math.random → no hydration mismatch) */
const PETALS = Array.from({ length: 16 }, (_, i) => ({
  left: (i * 37) % 100,
  delay: (i * 1.7) % 11,
  duration: 9 + ((i * 3) % 7),
  size: 7 + ((i * 5) % 8),
  drift: ((i % 2 ? 1 : -1) * (30 + ((i * 13) % 60))),
}));

export default function BloodMoonHero() {
  const [index, setIndex] = useState(0);
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const slide = SLIDES[index];

  const go = useCallback((dir: number) => setIndex((i) => (i + dir + SLIDES.length) % SLIDES.length), []);

  useEffect(() => {
    if (reduce) return;
    const t = setTimeout(() => go(1), AUTOPLAY_MS);
    return () => clearTimeout(t);
  }, [index, reduce, go]);

  /* Scroll parallax — layers drift at different speeds */
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "18%"]);
  const charsY = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "10%"]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : -60]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.7], [1, reduce ? 1 : 0]);

  /* Pointer parallax (desktop only — touch never fires pointermove without press) */
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 60, damping: 20 });
  const sy = useSpring(my, { stiffness: 60, damping: 20 });
  const charsX = useTransform(sx, (v) => v * -18);
  const charsTilt = useTransform(sy, (v) => v * -8);
  const moonX = useTransform(sx, (v) => v * 10);
  const kanjiX = useTransform(sx, (v) => v * 26);

  function onPointerMove(e: React.PointerEvent) {
    if (reduce || e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  }

  function onPanEnd(_: unknown, info: PanInfo) {
    if (Math.abs(info.offset.x) > 50 && Math.abs(info.offset.x) > Math.abs(info.offset.y)) go(info.offset.x < 0 ? 1 : -1);
  }

  return (
    <motion.section
      ref={ref}
      aria-roledescription="carousel"
      aria-label="Featured"
      className="relative isolate flex min-h-[calc(100svh-6.5rem)] flex-col justify-center overflow-hidden bg-black pb-8 pt-[4.5rem] md:block md:h-[calc(100svh-5.75rem)] md:min-h-[640px] md:p-0"
      onPointerMove={onPointerMove}
      onMouseLeave={() => {
        mx.set(0);
        my.set(0);
      }}
      onPanEnd={onPanEnd}
      style={{ touchAction: "pan-y" }}
    >
      {/* ── Layer 1: landscape ─────────────────────────────── */}
      <motion.div className="absolute inset-0 -z-30" style={{ y: bgY }}>
        <picture>
          <source media="(min-width: 768px)" srcSet="/images/redesign/hero-bg-desktop.webp" />
          <img
            src="/images/redesign/hero-land-mobile.webp"
            alt=""
            fetchPriority="high"
            className="size-full scale-[1.08] object-cover object-bottom md:object-center"
          />
        </picture>
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/10 to-black" />
      </motion.div>

      {/* ── Layer 2: breathing blood-moon glow ─────────────── */}
      <motion.div
        aria-hidden
        className="absolute -z-20 left-1/2 top-[14%] size-[70vw] max-w-[620px] -translate-x-1/2 rounded-full md:left-[64%] md:top-[6%] md:size-[44vw]"
        style={{ x: moonX, background: "radial-gradient(circle, rgba(215,20,31,0.38) 0%, rgba(120,8,14,0.18) 40%, transparent 68%)" }}
        animate={reduce ? undefined : { scale: [1, 1.06, 1], opacity: [0.85, 1, 0.85] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* ── Mobile characters: in the flow, under the header, above the copy ── */}
      <div aria-hidden className="relative -mb-12 grid w-full overflow-hidden md:hidden">
        <AnimatePresence initial={false}>
          <motion.img
            key={slide.id}
            src={slide.chars.sm}
            alt=""
            draggable={false}
            className="w-full select-none [grid-area:1/1] [mask-image:linear-gradient(to_bottom,transparent,black_10%,black_62%,transparent_98%)]"
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduce ? 0 : 0.9, ease: [0.22, 1, 0.36, 1] }}
          />
        </AnimatePresence>
      </div>

      {/* ── Layer 3: characters ───────────────────────────────
           Mobile: the full group artwork (IMG_2873 / IMG_2890) as in the mockup.
           Desktop: transparent cut-outs so the heroes float over the landscape. */}
      <motion.div className="absolute inset-x-0 top-0 -z-10 hidden h-full md:block" style={{ y: charsY }}>
        <AnimatePresence initial={false}>
          <motion.div
            key={slide.id}
            className="absolute inset-x-0 top-6 flex justify-center md:inset-y-0 md:left-auto md:right-[-4%] md:top-10 md:w-[64%]"
            initial={{ opacity: 0, scale: 1.06, filter: "blur(6px)" }}
            animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
            exit={{ opacity: 0, scale: 0.98, filter: "blur(4px)" }}
            transition={{ duration: reduce ? 0 : 1.1, ease: [0.22, 1, 0.36, 1] }}
          >
            <motion.picture style={{ x: charsX, y: charsTilt }} className="block w-[114%] max-w-none md:w-full">
              <source media="(min-width: 768px)" srcSet={slide.chars.lg} />
              <img
                src={slide.chars.sm}
                alt={slide.alt}
                className="w-full select-none [mask-image:linear-gradient(to_bottom,transparent,black_14%,black_60%,transparent_97%)] md:drop-shadow-[0_20px_40px_rgba(0,0,0,0.6)] md:[mask-image:linear-gradient(to_bottom,black_60%,transparent_96%),linear-gradient(to_right,transparent,black_12%)] md:[mask-composite:intersect]"
                draggable={false}
              />
            </motion.picture>
          </motion.div>
        </AnimatePresence>
      </motion.div>

      {/* ── Layer 4: kanji 仲間 ("nakama" — comrades) ──────── */}
      <motion.p
        aria-hidden
        lang="ja"
        className={`pointer-events-none absolute hidden md:block ${slide.kanjiMobile} -z-0 transition-[left,top] duration-700 font-[family-name:var(--font-brush-jp)] text-[clamp(2.6rem,11vw,3.4rem)] leading-[1.05] text-[var(--blood)] [text-shadow:0_0_24px_rgba(215,20,31,0.55),0_2px_2px_rgba(0,0,0,0.8)] [writing-mode:vertical-rl] md:left-[37%] md:top-[44%] md:text-[clamp(3rem,4.4vw,4.6rem)]`}
        style={{ x: kanjiX }}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 0.95, y: 0 }}
        transition={{ delay: 0.5, duration: 1.2 }}
      >
        仲間
      </motion.p>

      {/* ── Layer 5: drifting sakura petals ───────────────── */}
      {!reduce && (
        <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
          {PETALS.map((p, i) => (
            <span
              key={i}
              className="nk-petal"
              style={
                {
                  left: `${p.left}%`,
                  width: p.size,
                  height: p.size * 0.72,
                  animationDelay: `${p.delay}s`,
                  animationDuration: `${p.duration}s`,
                  "--drift": `${p.drift}px`,
                } as React.CSSProperties
              }
            />
          ))}
        </div>
      )}

      {/* ── Layer 6: copy ─────────────────────────────────── */}
      <motion.div
        className="relative z-10 px-6 text-center md:absolute md:inset-y-0 md:left-[max(2rem,calc((100vw-80rem)/2))] md:right-auto md:flex md:w-[40%] md:max-w-[560px] md:flex-col md:justify-center md:px-0 md:pb-0 md:text-left"
        style={{ y: textY, opacity: textOpacity }}
      >
        {/* All slides share one grid cell: the block keeps the height of the tallest slide,
            so the picture above never moves when the slide changes. */}
        <div className="grid">
          {SLIDES.map((sl, i) => {
            const on = i === index;
            const Title = i === 0 ? "h1" : "p";
            return (
              <motion.div
                key={sl.id}
                aria-hidden={!on}
                inert={!on}
                className={`[grid-area:1/1] ${on ? "" : "pointer-events-none"}`}
                initial="hidden"
                animate={on ? "show" : "hidden"}
                variants={{
                  hidden: { opacity: 0, transition: { duration: 0.25 } },
                  show: { opacity: 1, transition: { staggerChildren: reduce ? 0 : 0.09, delayChildren: 0.15 } },
                }}
              >
                {sl.eyebrow && (
                  <Rise reduce={reduce}>
                    <p className="nk-display text-[1.65rem] !not-italic tracking-[0.08em] md:text-4xl">{sl.eyebrow}</p>
                  </Rise>
                )}
                <Rise reduce={reduce}>
                  <Title className="nk-display mt-1 whitespace-nowrap text-[clamp(1.7rem,8.6vw,2.6rem)] md:text-[clamp(2.8rem,4.3vw,4.4rem)]">
                    {sl.title}
                  </Title>
                </Rise>
                <Rise reduce={reduce}>
                  {/* 仲間 between two red rules (mobile; desktop keeps the floating vertical kanji) */}
                  <div aria-hidden className="mx-auto mt-2 flex max-w-[16rem] items-center gap-3 md:hidden">
                    <span className="h-px flex-1 bg-gradient-to-r from-transparent to-[var(--blood)]" />
                    <span lang="ja" className="font-[family-name:var(--font-brush-jp)] text-2xl leading-none text-[var(--blood)] [text-shadow:0_0_14px_rgba(215,20,31,0.55)]">
                      仲間
                    </span>
                    <span className="h-px flex-1 bg-gradient-to-l from-transparent to-[var(--blood)]" />
                  </div>
                </Rise>
                <Rise reduce={reduce}>
                  <p className="mx-auto mt-3 max-w-[32ch] text-[1.05rem] leading-relaxed text-[#F4F1EA]/90 md:mx-0 md:max-w-[38ch] md:text-lg">
                    {sl.body}
                  </p>
                </Rise>
                <Rise reduce={reduce}>
                  <Link href={sl.cta.href} tabIndex={on ? undefined : -1} className="btn-blood group mt-7 w-full max-w-[400px] md:w-auto">
                    {sl.cta.label}
                    <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </Rise>
              </motion.div>
            );
          })}
        </div>

        {/* dots */}
        <div className="mt-7 flex justify-center gap-2 md:justify-start" role="tablist" aria-label="Choose slide">
          {SLIDES.map((s, i) => (
            <button
              key={s.id}
              role="tab"
              aria-selected={i === index}
              aria-label={`Slide ${i + 1}: ${s.title}`}
              onClick={() => setIndex(i)}
              className="group grid h-6 place-items-center"
            >
              <span
                className={`block h-[5px] rounded-full transition-all duration-500 ${
                  i === index ? "w-7 bg-[var(--blood)] shadow-[0_0_10px_var(--blood-glow)]" : "w-5 bg-white/70 group-hover:bg-white"
                }`}
              />
            </button>
          ))}
        </div>
      </motion.div>
    </motion.section>
  );
}

function Rise({ children, reduce }: { children: React.ReactNode; reduce: boolean | null }) {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: reduce ? 0 : 22 },
        show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
      }}
    >
      {children}
    </motion.div>
  );
}
