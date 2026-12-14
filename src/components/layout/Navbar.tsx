"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ShoppingCart, Menu, X, Search, ChevronRight, AtSign, Mail } from "lucide-react";
import { useCart } from "@/components/providers/CartProvider";
import { SERIES } from "@/data/series";
import { site } from "@/data/site";
import TikTokIcon from "@/components/shared/TikTokIcon";

const NAV_LINKS = [
  { label: "Catalogue", href: "/catalogue" },
  { label: "About", href: "/about" },
  { label: "Quality", href: "/quality" },
  { label: "Contact", href: "/contact" },
];

const CONTACTS = [
  { icon: AtSign, label: "Instagram", href: site.instagram, external: true },
  { icon: TikTokIcon, label: "TikTok", href: site.tiktok, external: true },
  { icon: Mail, label: "nakama.store.morocco@gmail.com", href: "mailto:nakama.store.morocco@gmail.com", external: false },
];

const iconBtn =
  "relative grid size-10 place-items-center rounded-full text-[#F4F1EA] transition hover:bg-white/[0.06] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--blood)]";

export default function Navbar() {
  const { totalCount } = useCart();
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Esc closes; lock scroll while an overlay is open
  useEffect(() => {
    const open = menuOpen || searchOpen;
    document.documentElement.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
        setSearchOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = "";
    };
  }, [menuOpen, searchOpen]);

  return (
    <>
      <header
        className="fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-500"
        style={{
          backgroundColor: scrolled ? "rgba(7,6,6,0.78)" : "transparent",
          borderBottom: `1px solid ${scrolled ? "rgba(215,20,31,0.18)" : "transparent"}`,
          backdropFilter: scrolled ? "blur(16px)" : "none",
          WebkitBackdropFilter: scrolled ? "blur(16px)" : "none",
        }}
      >
        {/* top-down shade keeps icons legible over bright hero art */}
        {!scrolled && (
          <div aria-hidden className="pointer-events-none absolute inset-0 -bottom-8 bg-gradient-to-b from-black/70 to-transparent" />
        )}

        <div className="relative mx-auto flex h-16 max-w-screen-2xl items-center px-3 md:h-[80px] md:px-8">
          {/* LEFT */}
          <div className="flex w-1/3 items-center gap-6">
            <button className={iconBtn} aria-label="Open menu" aria-expanded={menuOpen} onClick={() => setMenuOpen(true)}>
              <Menu className="size-[26px]" strokeWidth={1.6} />
            </button>
            <nav className="hidden items-center gap-7 lg:flex" aria-label="Main navigation">
              {NAV_LINKS.map(({ label, href }) => (
                <Link
                  key={href}
                  href={href}
                  className="text-[0.7rem] uppercase tracking-[0.22em] text-[#F4F1EA]/70 transition hover:text-white aria-[current=page]:text-white"
                  aria-current={pathname === href ? "page" : undefined}
                >
                  {label}
                </Link>
              ))}
            </nav>
          </div>

          {/* CENTER: logo */}
          <div className="flex flex-1 justify-center">
            <Link href="/" aria-label="Nakama Store — home" className="inline-flex">
              <Image
                src="/images/redesign/logo-nakama-v2-sm.webp"
                alt="Nakama"
                width={360}
                height={107}
                fetchPriority="high"
                className="h-9 w-auto md:h-12"
              />
            </Link>
          </div>

          {/* RIGHT */}
          <div className="flex w-1/3 items-center justify-end gap-1 md:gap-2">
            <button className={iconBtn} aria-label="Search" onClick={() => setSearchOpen(true)}>
              <Search className="size-[22px]" strokeWidth={1.8} />
            </button>
            <Link href="/cart" className={iconBtn} aria-label={`Cart, ${totalCount} item${totalCount === 1 ? "" : "s"}`}>
              <ShoppingCart className="size-[24px]" strokeWidth={1.7} />
              <span className="absolute -right-0.5 top-0 grid min-w-[18px] place-items-center rounded-full bg-[var(--blood)] px-1 text-[0.62rem] font-bold leading-[18px] text-white shadow-[0_0_10px_var(--blood-glow)]">
                {totalCount > 9 ? "9+" : totalCount}
              </span>
            </Link>
          </div>
        </div>
      </header>

      <AnimatePresence>{menuOpen && <MenuDrawer onClose={() => setMenuOpen(false)} totalCount={totalCount} />}</AnimatePresence>
      <AnimatePresence>{searchOpen && <SearchOverlay onClose={() => setSearchOpen(false)} />}</AnimatePresence>
    </>
  );
}

/* ── Side drawer ─────────────────────────────────────────────── */

function MenuDrawer({ onClose, totalCount }: { onClose: () => void; totalCount: number }) {
  return (
    <>
      <motion.div
        className="fixed inset-0 z-[60] bg-black/60 backdrop-blur-sm"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      />
      <motion.aside
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        className="fixed inset-y-0 left-0 z-[61] flex w-[min(340px,88vw)] flex-col overflow-hidden border-r border-[var(--blood)]/20 bg-[#070606]"
        initial={{ x: "-100%" }}
        animate={{ x: 0 }}
        exit={{ x: "-100%" }}
        transition={{ type: "tween", duration: 0.35, ease: [0.4, 0, 0.2, 1] }}
      >
        {/* moon glow */}
        <div aria-hidden className="pointer-events-none absolute -right-24 -top-24 size-72 rounded-full bg-[radial-gradient(circle,rgba(215,20,31,0.35),transparent_65%)]" />

        <div className="relative flex items-center justify-between border-b border-white/[0.07] px-5 py-4">
          <Image src="/images/redesign/logo-nakama-v2-sm.webp" alt="Nakama" width={360} height={107} className="h-9 w-auto" />
          <button className={iconBtn} onClick={onClose} aria-label="Close menu">
            <X className="size-5" />
          </button>
        </div>

        <div className="relative flex-1 overflow-y-auto px-5 py-5">
          <p className="nk-kicker !text-[0.6rem] !text-[var(--blood)]">Collections</p>
          <ul className="mt-3 grid grid-cols-2 gap-2.5">
            {SERIES.map((s) => (
              <li key={s.slug}>
                <Link
                  href={`/collections/${s.slug}`}
                  onClick={onClose}
                  className="group relative block aspect-square overflow-hidden rounded-lg border border-[var(--hairline)]"
                >
                  <Image src={s.banner.srcSm} alt={s.name} fill sizes="160px" className="object-cover object-[100%_30%] transition duration-500 group-hover:scale-105" />
                  <span className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent" />
                  <span className="absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-black/90 to-transparent" />
                  <span className="nk-display absolute bottom-1.5 left-2 text-[0.72rem] !tracking-[0.06em]">{s.name}</span>
                </Link>
              </li>
            ))}
          </ul>

          <p className="nk-kicker mt-7 !text-[0.6rem] !text-[var(--blood)]">Navigation</p>
          <nav className="mt-2">
            {[{ label: "Home", href: "/" }, ...NAV_LINKS, { label: `Cart${totalCount ? ` (${totalCount})` : ""}`, href: "/cart" }].map(
              ({ label, href }) => (
                <Link
                  key={href}
                  href={href}
                  onClick={onClose}
                  className="flex items-center justify-between border-b border-white/[0.06] py-3 text-[0.95rem] tracking-wide text-[#F4F1EA]/80 transition hover:text-white"
                >
                  {label}
                  <ChevronRight className="size-4 opacity-40" />
                </Link>
              ),
            )}
          </nav>
        </div>

        <div className="relative border-t border-white/[0.07] px-5 py-4" style={{ paddingBottom: "max(1rem, env(safe-area-inset-bottom))" }}>
          <p className="nk-kicker !text-[0.6rem] !text-[var(--blood)]">Contact</p>
          <div className="mt-3 flex flex-col gap-2.5">
            {CONTACTS.map(({ icon: Icon, label, href, external }) => (
              <a
                key={href}
                href={href}
                target={external ? "_blank" : undefined}
                rel={external ? "noopener noreferrer" : undefined}
                className="flex items-center gap-3 text-[0.78rem] text-[#F4F1EA]/65 transition hover:text-white"
              >
                <span className="grid size-7 place-items-center rounded-md border border-[var(--blood)]/30 bg-[var(--blood)]/10">
                  <Icon className="size-3.5 text-[var(--blood)]" strokeWidth={1.8} />
                </span>
                {label}
              </a>
            ))}
          </div>
        </div>
      </motion.aside>
    </>
  );
}

/* ── Search overlay: instant suggestions from series + characters ── */

type Hit = { key: string; label: string; sub: string; href: string };

function SearchOverlay({ onClose }: { onClose: () => void }) {
  const [q, setQ] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  useEffect(() => inputRef.current?.focus(), []);

  const hits = useMemo<Hit[]>(() => {
    const all: Hit[] = SERIES.flatMap((s) => [
      { key: s.slug, label: s.name, sub: "Collection", href: `/collections/${s.slug}` },
      ...s.characters.map((c) => ({
        key: `${s.slug}/${c.slug}`,
        label: c.fullName,
        sub: s.name,
        href: `/collections/${s.slug}?c=${c.slug}`,
      })),
    ]);
    const term = q.trim().toLowerCase();
    if (!term) return all.filter((h) => h.sub === "Collection");
    return all.filter((h) => `${h.label} ${h.sub}`.toLowerCase().includes(term)).slice(0, 8);
  }, [q]);

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label="Search"
      className="fixed inset-0 z-[70] bg-black/85 backdrop-blur-md"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        className="mx-auto mt-20 w-[min(640px,92vw)] md:mt-28"
        initial={{ y: -16, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b-2 border-[var(--blood)] pb-3">
          <Search className="size-6 text-[var(--blood)]" />
          <input
            ref={inputRef}
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search a series or a character…"
            className="nk-serif flex-1 bg-transparent text-2xl text-white placeholder:text-white/35 focus:outline-none md:text-2xl"
            aria-label="Search a series or a character"
          />
          <button className={iconBtn} onClick={onClose} aria-label="Close search">
            <X className="size-5" />
          </button>
        </div>
        <ul className="mt-4 flex flex-col">
          {hits.map((h) => (
            <li key={h.key}>
              <Link href={h.href} onClick={onClose} className="flex items-center justify-between rounded-md px-3 py-3 transition hover:bg-white/[0.05]">
                <span className="text-[#F4F1EA]">{h.label}</span>
                <span className="text-[0.62rem] uppercase tracking-[0.24em] text-white/40">{h.sub}</span>
              </Link>
            </li>
          ))}
          {hits.length === 0 && <li className="px-3 py-3 text-white/45">No match for “{q}”.</li>}
        </ul>
      </motion.div>
    </motion.div>
  );
}
