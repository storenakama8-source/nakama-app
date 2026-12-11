/**
 * "Build your own" packs: a WooCommerce product sold at a fixed price where the
 * customer picks N katanas from a fixed list. Pure data, used on client and server.
 * The order API re-validates the choice; the client is never trusted.
 */
export interface PackOption {
  slug: string;
  name: string;
}

export interface PackRule {
  /** How many katanas the customer must pick */
  pick: number;
  options: PackOption[];
}

export const PACKS: Record<string, PackRule> = {
  "pack-3-zoro": {
    pick: 3,
    options: [
      { slug: "wado-ichimonji", name: "Wado Ichimonji" },
      { slug: "enma", name: "Enma" },
      { slug: "sandai-kitetsu", name: "Sandai Kitetsu" },
      { slug: "shusui", name: "Shusui" },
    ],
  },
};

export const getPack = (slug: string): PackRule | undefined => PACKS[slug];

/** Valid when it's exactly `pick` distinct slugs from the pack's list. */
export function isValidPackChoice(slug: string, options: string[] | undefined): boolean {
  const pack = PACKS[slug];
  if (!pack) return !options?.length;
  if (!options || options.length !== pack.pick || new Set(options).size !== pack.pick) return false;
  return options.every((o) => pack.options.some((p) => p.slug === o));
}

/** Canonical order (the pack's own order) so the same choice always maps to the same cart line. */
export function sortPackChoice(slug: string, options: string[]): string[] {
  const order = PACKS[slug]?.options.map((o) => o.slug) ?? [];
  return [...options].sort((a, b) => order.indexOf(a) - order.indexOf(b));
}

/** Slugs → display names: "Wado Ichimonji + Enma + Shusui" */
export function packChoiceLabel(slug: string, options: string[] | undefined): string {
  if (!options?.length) return "";
  const pack = PACKS[slug];
  return sortPackChoice(slug, options)
    .map((o) => pack?.options.find((p) => p.slug === o)?.name ?? o)
    .join(" + ");
}
