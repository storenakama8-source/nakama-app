/**
 * Free gift rule (kept from the Dragon launch): Black Dragon + White Dragon in one order
 * → free Double Display Stand. Pure data so it can be used on client and server.
 * The order API applies it server-side; the client only displays it.
 */
export const BUNDLE_RULE = {
  requires: ["black-dragon", "white-dragon"],
  giftSlug: "double-display-stand",
  giftName: "Double Display Stand",
} as const;
