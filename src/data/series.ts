/**
 * Anime series = collections.
 *
 * WooCommerce contract (the client must create these when adding products):
 *   - one product category per series, slug === Series.slug      (e.g. "demon-slayer")
 *   - one product category per character, slug === Character.slug (e.g. "rengoku"),
 *     ideally as a child of the series category
 * A product is then tagged with both: its series and its character.
 */

export interface Character {
  slug: string;
  /** Chip label — "Rengoku" */
  label: string;
  /** Subtitle on the product card — "Kyojuro Rengoku" */
  fullName: string;
}

export interface Series {
  slug: string;
  name: string;
  /** One line used for the page meta description */
  tagline: string;
  /** Iconic quote shown under the collection title (owner request 2026-12-14) */
  quote: { text: string; author: string };
  /** Framed catalogue card (logo baked in) */
  card: { src: string; srcSm: string };
  /** Full-bleed collection banner (logo baked in, character on the right) */
  banner: { src: string; srcSm: string; /** 3840px AI-upscaled version for 4K / retina desktops */ src4k?: string };
  /** Accent glow behind the series — tuned to its banner */
  glow: string;
  characters: Character[];
}

const img = (name: string) => ({
  src: `/images/redesign/${name}.webp`,
  srcSm: `/images/redesign/${name}-sm.webp`,
});

export const SERIES: Series[] = [
  {
    slug: "one-piece",
    name: "One Piece",
    tagline: "Legendary katanas inspired by the world of the Straw Hat Pirates.",
    quote: { text: "Ore wa Monkey D. Luffy! Kaizoku ou ni, ore wa naru", author: "Monkey D. Luffy" },
    card: img("card-one-piece-zoro"),
    banner: { ...img("banner-one-piece"), src4k: "/images/redesign/banner-one-piece-4k.webp" },
    glow: "rgba(230, 80, 20, 0.45)",
    characters: [
      { slug: "zoro", label: "Zoro", fullName: "Roronoa Zoro" },
      { slug: "luffy", label: "Luffy", fullName: "Monkey D. Luffy" },
      { slug: "ace", label: "Ace", fullName: "Portgas D. Ace" },
      { slug: "law", label: "Law", fullName: "Trafalgar D. Law" },
      { slug: "shanks", label: "Shanks", fullName: "Akagami no Shanks" },
      { slug: "admirals", label: "Admirals", fullName: "Marine Admirals" },
    ],
  },
  {
    slug: "demon-slayer",
    name: "Demon Slayer",
    tagline: "Authentic katanas inspired by the Demon Slayer Corps.",
    quote: { text: "Hinokami Kagura… Nichiun no Ryuu", author: "Kamado Tanjiro" },
    card: img("card-demon-slayer"),
    banner: img("banner-demon-slayer"),
    glow: "rgba(215, 20, 60, 0.45)",
    characters: [
      { slug: "tanjiro", label: "Tanjiro", fullName: "Tanjiro Kamado" },
      { slug: "rengoku", label: "Rengoku", fullName: "Kyojuro Rengoku" },
      { slug: "zenitsu", label: "Zenitsu", fullName: "Zenitsu Agatsuma" },
      { slug: "shinobu", label: "Shinobu", fullName: "Shinobu Kocho" },
      { slug: "inosuke", label: "Inosuke", fullName: "Inosuke Hashibira" },
      { slug: "giyu", label: "Giyu", fullName: "Giyu Tomioka" },
    ],
  },
  {
    slug: "naruto",
    name: "Naruto",
    tagline: "Iconic katanas from the world of ninjas and legendary shinobi.",
    quote: { text: "Kono sekai ni itami wo… SHINRA TENSEI", author: "Pain" },
    card: img("card-naruto"),
    banner: { ...img("banner-naruto"), src4k: "/images/redesign/banner-naruto-4k.webp" },
    glow: "rgba(240, 110, 20, 0.45)",
    characters: [
      { slug: "sasuke", label: "Sasuke", fullName: "Sasuke Uchiha" },
      { slug: "itachi", label: "Itachi", fullName: "Itachi Uchiha" },
      { slug: "minato", label: "Minato", fullName: "Minato Namikaze" },
      { slug: "naruto-uzumaki", label: "Naruto", fullName: "Naruto Uzumaki" },
      { slug: "orochimaru", label: "Orochimaru", fullName: "Orochimaru" },
      { slug: "boruto", label: "Boruto", fullName: "Boruto Uzumaki" },
    ],
  },
  {
    slug: "bleach",
    name: "Bleach",
    tagline: "Wield the power of Soul Reapers with our Bleach-inspired katanas.",
    quote: { text: "Bankai… Katen Kyokotsu Karamatsu Shinju", author: "Shunsui Kyōraku" },
    card: img("card-bleach"),
    banner: img("banner-bleach"),
    glow: "rgba(200, 30, 40, 0.4)",
    characters: [
      { slug: "ichigo", label: "Ichigo", fullName: "Ichigo Kurosaki" },
      { slug: "byakuya", label: "Byakuya", fullName: "Byakuya Kuchiki" },
      { slug: "aizen", label: "Aizen", fullName: "Sōsuke Aizen" },
      { slug: "toshiro", label: "Toshiro", fullName: "Tōshirō Hitsugaya" },
      { slug: "renji", label: "Renji", fullName: "Abarai Renji" },
    ],
  },
];

export const getSeries = (slug: string) => SERIES.find((s) => s.slug === slug);

/** Categories on a product → its series + character (if tagged). */
export function classifyProduct(categorySlugs: string[]) {
  const series = SERIES.find((s) => categorySlugs.includes(s.slug));
  const pool = series ? series.characters : SERIES.flatMap((s) => s.characters);
  const character = pool.find((c) => categorySlugs.includes(c.slug));
  return { series, character };
}

export const TRUST_ITEMS = [
  { icon: "truck", title: "Fast Delivery", sub: "24–48h Across Morocco" },
  { icon: "shield", title: "Premium Quality", sub: "& Finish" },
  { icon: "box", title: "Secure", sub: "Packaging" },
  { icon: "headset", title: "Dedicated", sub: "Support" },
] as const;
