import Link from "next/link";
import Image from "next/image";
import { AtSign, Mail } from "lucide-react";
import { site } from "@/data/site";
import TikTokIcon from "@/components/shared/TikTokIcon";
import { SERIES } from "@/data/series";

const PAGES = [
  { label: "Catalogue", href: "/catalogue" },
  { label: "About", href: "/about" },
  { label: "Quality", href: "/quality" },
  { label: "Contact", href: "/contact" },
  { label: "Cart", href: "/cart" },
  { label: "Privacy Policy", href: "/privacy" },
];

const CONTACTS = [
  { icon: AtSign, label: "Instagram", href: site.instagram, external: true },
  { icon: TikTokIcon, label: "TikTok", href: site.tiktok, external: true },
  { icon: Mail, label: "nakama.store.morocco@gmail.com", href: "mailto:nakama.store.morocco@gmail.com", external: false },
];

const heading = "mb-4 text-[0.62rem] uppercase tracking-[0.3em] text-[var(--blood)]";
const link = "text-sm text-[#F4F1EA]/65 transition hover:text-white";

export default function Footer() {
  return (
    <footer className="relative isolate overflow-hidden border-t border-[var(--blood)]/15 bg-[#050404]">
      {/* torii under a blood moon */}
      <div aria-hidden className="absolute inset-x-0 bottom-0 -z-10 h-64">
        <div className="absolute bottom-6 left-1/2 size-44 -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(215,20,31,0.55),rgba(120,8,14,0.25)_45%,transparent_70%)] md:size-56" />
        <svg viewBox="0 0 200 120" className="absolute bottom-0 left-1/2 h-36 -translate-x-1/2 fill-black md:h-44" aria-hidden>
          <path d="M18 22 Q100 8 182 22 L182 30 Q100 18 18 30Z M34 40 h132 v7 H34Z M52 30 h10 v90 H52Z M138 30 h10 v90 h-10Z M96 30 h8 v17 h-8Z" />
        </svg>
        <div className="absolute inset-x-0 bottom-0 h-10 bg-black" />
      </div>

      <div className="mx-auto grid max-w-6xl gap-10 px-6 pb-56 pt-14 sm:grid-cols-2 md:grid-cols-4 md:pb-64">
        <div>
          <Link href="/" aria-label="Nakama Store — home" className="inline-block">
            <Image src="/images/redesign/logo-nakama-v2-sm.webp" alt="Nakama" width={360} height={107} className="h-11 w-auto" />
          </Link>
          <p className="mt-4 max-w-[30ch] text-sm leading-relaxed text-[#F4F1EA]/60">
            Morocco&apos;s main destination for premium katanas inspired by the greatest anime universes.
          </p>
          <p className="mt-3 text-xs text-[#F4F1EA]/35">For decoration only. Not a real weapon.</p>
        </div>

        <div>
          <p className={heading}>Collections</p>
          <ul className="flex flex-col gap-2.5">
            {SERIES.map((s) => (
              <li key={s.slug}>
                <Link href={`/collections/${s.slug}`} className={link}>
                  {s.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className={heading}>Navigation</p>
          <ul className="flex flex-col gap-2.5">
            {PAGES.map((p) => (
              <li key={p.href}>
                <Link href={p.href} className={link}>
                  {p.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className={heading}>Contact</p>
          <ul className="flex flex-col gap-3">
            {CONTACTS.map(({ icon: Icon, label, href, external }) => (
              <li key={href}>
                <a
                  href={href}
                  target={external ? "_blank" : undefined}
                  rel={external ? "noopener noreferrer" : undefined}
                  className={`${link} flex items-center gap-3 break-all`}
                >
                  <span className="grid size-8 shrink-0 place-items-center rounded-md border border-[var(--blood)]/30 bg-[var(--blood)]/10">
                    <Icon className="size-4 text-[var(--blood)]" strokeWidth={1.8} />
                  </span>
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <p className="absolute inset-x-0 bottom-3 text-center text-[0.7rem] text-[#F4F1EA]/40">
        © {new Date().getFullYear()} Nakama Store Morocco. All rights reserved.
      </p>
    </footer>
  );
}
