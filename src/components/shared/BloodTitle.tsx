import { cn } from "@/lib/utils";

interface Props {
  title: string;
  /** Italic serif line under the rule — "Explore our katana collections" */
  subtitle?: string;
  /** "blade" = Japanese-style brush caps instead of the italic serif ("Choose your blade") */
  subtitleFont?: "serif" | "blade";
  /** Spaced caps line — "Inspired by the greatest anime universes" */
  kicker?: string;
  as?: "h1" | "h2";
  /** "wings" = title flanked by red lines (Featured Katanas style) */
  variant?: "rule" | "wings";
  className?: string;
}

/** Section heading in the Blood Moon style: italic serif caps + red brush rule. */
export default function BloodTitle({
  title,
  subtitle,
  kicker,
  subtitleFont = "serif",
  as: Tag = "h2",
  variant = "rule",
  className,
}: Props) {
  if (variant === "wings") {
    return (
      <div className={cn("flex items-center justify-center gap-4 md:gap-6", className)}>
        <span aria-hidden className="h-[2px] w-12 md:w-28 bg-gradient-to-r from-transparent to-[var(--blood)]" />
        <Tag className="nk-display text-xl md:text-3xl tracking-[0.12em]">{title}</Tag>
        <span aria-hidden className="h-[2px] w-12 md:w-28 bg-gradient-to-l from-transparent to-[var(--blood)]" />
      </div>
    );
  }

  return (
    <div className={cn("text-center", className)}>
      <Tag className="nk-display text-4xl md:text-6xl">{title}</Tag>
      <div aria-hidden className="nk-rule mt-3 md:mt-4" />
      {subtitle && (
        <p
          className={
            subtitleFont === "blade"
              ? "nk-blade mt-5 text-[1.45rem] text-[#F4F1EA] md:text-4xl"
              : "nk-serif mt-4 text-[1.35rem] text-[#F4F1EA]/90 md:text-3xl"
          }
        >
          {subtitle}
        </p>
      )}
      {kicker && <p className="nk-kicker mt-2">{kicker}</p>}
    </div>
  );
}
