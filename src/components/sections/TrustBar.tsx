import { Truck, ShieldCheck, Package, Headset, type LucideIcon } from "lucide-react";
import { TRUST_ITEMS } from "@/data/series";
import { cn } from "@/lib/utils";

const ICONS: Record<(typeof TRUST_ITEMS)[number]["icon"], LucideIcon> = {
  truck: Truck,
  shield: ShieldCheck,
  box: Package,
  headset: Headset,
};

/** Four-up reassurance strip: shipping · quality · COD · support. */
export default function TrustBar({ className }: { className?: string }) {
  return (
    <section
      aria-label="Why shop with Nakama"
      className={cn(
        "relative border-y border-white/[0.07] bg-gradient-to-b from-black/40 to-black/70 backdrop-blur-sm",
        className,
      )}
    >
      <ul className="mx-auto grid max-w-5xl grid-cols-4 divide-x divide-white/10 py-5 md:py-7">
        {TRUST_ITEMS.map(({ icon, title, sub }) => {
          const Icon = ICONS[icon];
          return (
            <li key={title} className="flex flex-col items-center gap-2 px-1 text-center md:flex-row md:justify-center md:gap-3 md:text-left">
              <Icon className="size-7 shrink-0 text-[#F4F1EA] md:size-8" strokeWidth={1.3} />
              <p className="text-[0.68rem] leading-tight text-[#F4F1EA]/90 md:text-sm">
                <span className="block font-medium">{title}</span>
                <span className="block text-[#F4F1EA]/60">{sub}</span>
              </p>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
